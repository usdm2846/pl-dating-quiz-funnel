import campaignConfig from '../config/campaign.json';

export interface CampaignContext {
  rawCity: string | null;
  name: string | null;
  /** Hero look id from ?look= (see src/data/looks.ts). */
  look: string | null;
  variant: 'a' | 'b';
  creativeId: string | null;
  bannerId: string | null;
  zoneId: string | null;
  clickId: string | null;
  devPreview: boolean;
}

export function parseCampaignContext(): CampaignContext {
  const params = new URLSearchParams(window.location.search);
  const vRaw = (params.get('v') ?? campaignConfig.defaultVariant).toLowerCase();
  const variant: 'a' | 'b' = vRaw === 'b' ? 'b' : 'a';
  const bannerId = params.get('bid') ?? params.get('bannerid') ?? null;

  const bannerMap = (campaignConfig.bannerPersonaMap ?? {}) as Record<string, string>;
  const mappedValue = bannerId && bannerMap[bannerId] ? bannerMap[bannerId] : null;
  const name = params.get('name') ?? mappedValue ?? null;
  const look = params.get('look') ?? mappedValue ?? null;

  return {
    rawCity: params.get('city') ?? null,
    name,
    look,
    variant,
    creativeId: params.get('c') ?? null,
    bannerId,
    zoneId: params.get('zone') ?? params.get('zoneid') ?? null,
    clickId: params.get('cid') ?? params.get('clickid') ?? null,
    devPreview: import.meta.env.DEV && params.get('preview') === 'ads',
  };
}

function isPlaceholderUrl(url: string): boolean {
  return !url || url.includes('REPLACE_WITH_');
}

export function getSupportEmail(): string {
  return campaignConfig.supportEmail || 'kontakt@blisko.pl';
}

export function isLiveOfferConfigured(): boolean {
  return (
    !isPlaceholderUrl(campaignConfig.bemobClickUrl) ||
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
  const base = options?.isBackButton
    ? campaignConfig.backButtonClickUrl
    : campaignConfig.bemobClickUrl;

  const chosen = isPlaceholderUrl(base) ? campaignConfig.fallbackSmartlinkUrl : base;

  if (isPlaceholderUrl(chosen)) {
    return '#';
  }

  try {
    const url = new URL(chosen);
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
