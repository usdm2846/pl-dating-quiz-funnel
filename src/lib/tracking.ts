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
  /** Optional cookieless BeMob session token (?bemobdata=...) for ITP / cookie-blocked browsers. */
  bemobData: string | null;
  devPreview: boolean;
}

export function parseCampaignContext(): CampaignContext {
  const params = new URLSearchParams(window.location.search);
  const locale = resolveLocale(
    window.location.search,
    window.location.pathname,
    window.location.hostname,
  );
  const vRaw = (params.get('v') ?? campaignConfig.defaultVariant).toLowerCase();
  const variant: 'a' | 'b' = vRaw === 'b' ? 'b' : 'a';
  const bannerId = params.get('bid') ?? params.get('bannerid') ?? null;

  const bannerMap = (campaignConfig.bannerPersonaMap ?? {}) as Record<string, string>;
  const mappedValue = bannerId && bannerMap[bannerId] ? bannerMap[bannerId] : null;
  const name = params.get('name') ?? mappedValue ?? null;
  const look = params.get('look') ?? mappedValue ?? null;

  return {
    locale,
    rawCity: params.get('city') ?? null,
    name,
    look,
    variant,
    creativeId: params.get('c') ?? null,
    bannerId,
    zoneId: params.get('zone') ?? params.get('zoneid') ?? null,
    clickId: params.get('cid') ?? params.get('clickid') ?? null,
    bemobData: params.get('bemobdata') ?? null,
    devPreview: import.meta.env.DEV && params.get('preview') === 'ads',
  };
}

function isPlaceholderUrl(url: string | undefined): boolean {
  return !url || url.includes('REPLACE_WITH_');
}

export function getSupportEmail(locale: Locale = 'pl'): string {
  const override = LOCALE_OVERRIDES[locale]?.supportEmail;
  if (override) return override;
  return campaignConfig.supportEmail || (locale === 'cs' ? 'kontakt@blizkocz.online' : 'kontakt@blisko.pl');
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
    const url = new URL(chosen);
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
    return chosen;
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
