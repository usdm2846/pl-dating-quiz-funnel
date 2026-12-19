import campaignConfig from '../config/campaign.json';

export interface CampaignContext {
  rawCity: string | null;
  name: string | null;
  variant: 'a' | 'b';
  creativeId: string | null;
  zoneId: string | null;
  clickId: string | null;
  clickOverride: string | null;
  isAdStudioPreview: boolean;
}

export function parseCampaignContext(): CampaignContext {
  const params = new URLSearchParams(window.location.search);
  const vRaw = (params.get('v') ?? campaignConfig.defaultVariant).toLowerCase();
  const variant: 'a' | 'b' = vRaw === 'b' ? 'b' : 'a';

  return {
    rawCity: params.get('city') ?? null,
    name: params.get('name') ?? null,
    variant,
    creativeId: params.get('c') ?? null,
    zoneId: params.get('zone') ?? params.get('zoneid') ?? null,
    clickId: params.get('cid') ?? params.get('clickid') ?? null,
    clickOverride: params.get('click') ?? null,
    isAdStudioPreview: params.get('preview') === 'ads',
  };
}

function isPlaceholderUrl(url: string): boolean {
  return !url || url.includes('REPLACE_WITH_');
}

export function buildOutboundClickUrl(
  ctx: CampaignContext,
  options?: { isBackButton?: boolean; answers?: Record<string, string> },
): string {
  const base =
    ctx.clickOverride ??
    (options?.isBackButton ? campaignConfig.backButtonClickUrl : campaignConfig.bemobClickUrl);

  const chosen = isPlaceholderUrl(base) ? campaignConfig.fallbackSmartlinkUrl : base;

  if (isPlaceholderUrl(chosen)) {
    return '#offer-not-configured';
  }

  try {
    const url = new URL(chosen);
    if (ctx.creativeId && !url.searchParams.has('c')) {
      url.searchParams.set('c', ctx.creativeId);
    }
    if (ctx.variant && !url.searchParams.has('v')) {
      url.searchParams.set('v', ctx.variant);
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

export function isLiveOfferConfigured(ctx: CampaignContext): boolean {
  if (ctx.clickOverride && !isPlaceholderUrl(ctx.clickOverride)) return true;
  return (
    !isPlaceholderUrl(campaignConfig.bemobClickUrl) ||
    !isPlaceholderUrl(campaignConfig.fallbackSmartlinkUrl)
  );
}

export function attachBackButtonRedirect(ctx: CampaignContext): () => void {
  if (ctx.isAdStudioPreview || !campaignConfig.enableBackButtonRedirect) {
    return () => {};
  }

  const backUrl = buildOutboundClickUrl(ctx, { isBackButton: true });
  if (backUrl === '#offer-not-configured') {
    return () => {};
  }

  try {
    window.history.pushState({ bliskoTrap: true }, '', window.location.href);
  } catch {
    return () => {};
  }

  const onPopState = () => {
    window.location.replace(backUrl);
  };

  window.addEventListener('popstate', onPopState);
  return () => {
    window.removeEventListener('popstate', onPopState);
  };
}
