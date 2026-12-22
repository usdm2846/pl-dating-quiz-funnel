import campaignConfig from '../config/campaign.json';
import { Locale, resolveLocale } from '../data/i18n';

interface LocaleCampaignOverride {
  defaultCity?: string;
  supportEmail?: string;
  bemobClickUrl?: string;
  backButtonClickUrl?: string;
  fallbackSmartlinkUrl?: string;
}

const LOCALE_OVERRIDES = (
  (campaignConfig as { locales?: Partial<Record<Locale, LocaleCampaignOverride>> }).locales ?? {}
);

export interface CampaignContext {
  locale: Locale;
  rawCity: string | null;
  name: string | null;
  /** Hero look id from ?look= (see src/data/looks.ts). */
  look: string | null;
  variant: 'a' | 'b';
  creativeId: string | null;
  bannerId: string | null;
  zoneId: string | null;
  clickId: string | null;
  /** Cookieless BeMob session token (?bemobdata=...) for ITP / cookie-blocked Android browsers. */
  bemobData: string | null;
  devPreview: boolean;
}

function cleanParam(val: string | null): string | null {
  if (!val) return null;
  const trimmed = val.trim();
  if (!trimmed || trimmed.includes('{') || trimmed.includes('}')) return null;
  return trimmed;
}

function getParamCI(params: URLSearchParams, ...names: string[]): string | null {
  const byLower = new Map<string, string>();
  for (const [key, value] of params.entries()) {
    const cleaned = cleanParam(value);
    if (cleaned === null) continue;
    const lower = key.toLowerCase();
    if (!byLower.has(lower)) {
      byLower.set(lower, cleaned);
    }
  }
  for (const name of names) {
    const hit = byLower.get(name.toLowerCase());
    if (hit !== undefined) return hit;
  }
  return null;
}

export function parseCampaignContext(): CampaignContext {
  const params = new URLSearchParams(window.location.search);
  const locale = resolveLocale(
    window.location.search,
    window.location.pathname,
    window.location.hostname,
  );
  const vRaw = (getParamCI(params, 'v') ?? campaignConfig.defaultVariant).toLowerCase();
  const variant: 'a' | 'b' = vRaw === 'b' ? 'b' : 'a';
  const bannerId = getParamCI(params, 'bid', 'bannerid');

  const bannerMap = (campaignConfig.bannerPersonaMap ?? {}) as Record<string, string>;
  const mappedValue = bannerId && bannerMap[bannerId] ? bannerMap[bannerId] : null;
  const name = getParamCI(params, 'name') ?? mappedValue ?? null;
  const look = getParamCI(params, 'look') ?? mappedValue ?? null;

  return {
    locale,
    rawCity: getParamCI(params, 'city'),
    name,
    look,
    variant,
    creativeId: getParamCI(params, 'c'),
    bannerId,
    zoneId: getParamCI(params, 'zone', 'zoneid'),
    clickId: getParamCI(params, 'cid', 'clickid'),
    bemobData: getParamCI(params, 'bemobdata'),
    devPreview: import.meta.env.DEV && (getParamCI(params, 'preview') ?? '').toLowerCase() === 'ads',
  };
}

function isPlaceholderUrl(url: string | undefined): boolean {
  const trimmed = url?.trim();
  return !trimmed || trimmed.includes('REPLACE_WITH_') || !/^https?:\/\//i.test(trimmed);
}

export function getSupportEmail(locale: Locale = 'pl'): string {
  const override = LOCALE_OVERRIDES[locale]?.supportEmail;
  if (override) return override;
  return campaignConfig.supportEmail || (locale === 'cs' ? 'kontakt@pobliz.online' : 'kontakt@bliskopl.online');
}

export function isLiveOfferConfigured(locale: Locale = 'pl'): boolean {
  const override = LOCALE_OVERRIDES[locale];
  return (
    !isPlaceholderUrl(override?.bemobClickUrl) ||
    !isPlaceholderUrl(campaignConfig.bemobClickUrl) ||
    !isPlaceholderUrl(override?.fallbackSmartlinkUrl) ||
    !isPlaceholderUrl(campaignConfig.fallbackSmartlinkUrl)
  );
}

export function getOutboundOrigin(locale: Locale = 'pl'): string | null {
  const override = LOCALE_OVERRIDES[locale];
  const raw =
    (!isPlaceholderUrl(override?.bemobClickUrl) ? override?.bemobClickUrl : null) ??
    (!isPlaceholderUrl(campaignConfig.bemobClickUrl) ? campaignConfig.bemobClickUrl : null) ??
    (!isPlaceholderUrl(override?.fallbackSmartlinkUrl) ? override?.fallbackSmartlinkUrl : null) ??
    (!isPlaceholderUrl(campaignConfig.fallbackSmartlinkUrl) ? campaignConfig.fallbackSmartlinkUrl : null);

  if (!raw) return null;
  try {
    return new URL(raw.trim()).origin;
  } catch {
    return null;
  }
}

export function buildOutboundClickUrl(
  ctx: CampaignContext,
  options?: {
    isBackButton?: boolean;
    personaId?: string;
    source?: 'cta' | 'card' | 'peers' | 'back';
    answers?: Record<string, string>;
  },
): string {
  const override = LOCALE_OVERRIDES[ctx.locale];
  const preferredBase = options?.isBackButton
    ? (!isPlaceholderUrl(override?.backButtonClickUrl)
        ? override?.backButtonClickUrl
        : campaignConfig.backButtonClickUrl)
    : (!isPlaceholderUrl(override?.bemobClickUrl)
        ? override?.bemobClickUrl
        : campaignConfig.bemobClickUrl);

  const fallback = !isPlaceholderUrl(override?.fallbackSmartlinkUrl)
    ? override?.fallbackSmartlinkUrl
    : campaignConfig.fallbackSmartlinkUrl;

  const chosen = isPlaceholderUrl(preferredBase) ? fallback : preferredBase;

  if (!chosen || isPlaceholderUrl(chosen)) {
    return '#';
  }

  try {
    const url = new URL(chosen.trim());
    if (ctx.bemobData && !url.searchParams.has('bemobdata')) {
      url.searchParams.set('bemobdata', ctx.bemobData);
    }
    if (ctx.clickId && !url.searchParams.has('cid')) {
      url.searchParams.set('cid', ctx.clickId);
    }
    if (ctx.zoneId && !url.searchParams.has('zone')) {
      url.searchParams.set('zone', ctx.zoneId);
    }
    if (ctx.bannerId && !url.searchParams.has('bid')) {
      url.searchParams.set('bid', ctx.bannerId);
    }
    if (ctx.creativeId && !url.searchParams.has('c')) {
      url.searchParams.set('c', ctx.creativeId);
    }
    if (ctx.variant && !url.searchParams.has('v')) {
      url.searchParams.set('v', ctx.variant);
    }
    if (ctx.locale && !url.searchParams.has('geo')) {
      url.searchParams.set('geo', ctx.locale === 'cs' ? 'cz' : 'pl');
    }
    if (options?.personaId) {
      url.searchParams.set('p', options.personaId);
    }
    if (options?.source) {
      url.searchParams.set('src', options.source);
    }
    if (options?.answers?.intent) {
      url.searchParams.set('intent', options.answers.intent);
    }
    if (options?.answers?.age) {
      url.searchParams.set('age', options.answers.age);
    }
    return url.toString();
  } catch {
    return chosen.trim();
  }
}

export function attachOptionalBackRedirect(ctx: CampaignContext): () => void {
  if (ctx.devPreview || !campaignConfig.enableBackButtonRedirect) {
    return () => {};
  }

  const backUrl = buildOutboundClickUrl(ctx, { isBackButton: true, source: 'back' });
  if (backUrl === '#') {
    return () => {};
  }

  let armed = false;
  const armOnGesture = () => {
    if (armed) return;
    armed = true;
    try {
      window.history.pushState({ bliskoBack: 1 }, '', window.location.href);
    } catch {
      // ignore history errors
    }
  };

  const onPopState = () => {
    if (armed) {
      window.location.replace(backUrl);
    }
  };

  window.addEventListener('pointerdown', armOnGesture, { once: true, passive: true });
  window.addEventListener('popstate', onPopState);

  return () => {
    window.removeEventListener('pointerdown', armOnGesture);
    window.removeEventListener('popstate', onPopState);
  };
}
