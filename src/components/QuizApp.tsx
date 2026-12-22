import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { CityForms, resolvePolishCity } from '../data/cities';
import { resolveCzechCity, TIER1_CZ_CITIES, TIER2_CZ_CITIES } from '../data/citiesCz';
import { Locale, LocaleCopy, UI_COPY } from '../data/i18n';
import { getLook, LookId, LOOKS, orderedLooksForQuiz, resolveLeadLook } from '../data/looks';
import {
  attachOptionalBackRedirect,
  buildOutboundClickUrl,
  CampaignContext,
  getOutboundOrigin,
  isLiveOfferConfigured,
} from '../lib/tracking';
import { LegalModal, LegalTab } from './LegalModal';

interface QuizAppProps {
  ctx: CampaignContext;
}

type Step = 1 | 2 | 3 | 'matching' | 'result';

interface QuizAnswers {
  intent: string;
  age: string;
  vibe: LookId | null;
}

interface LocalStats {
  onlineTotal: number;
  matchCount: number;
  onlineNow: number;
  ageCounts: [number, number, number];
}

const MAJOR_PL_CITIES = new Set([
  'Warszawa',
  'Kraków',
  'Wrocław',
  'Gdańsk',
  'Poznań',
  'Łódź',
  'Katowice',
  'Szczecin',
  'Lublin',
  'Bydgoszcz',
]);

function computeLocalStats(city: CityForms, age: string, locale: Locale): LocalStats {
  let hash = 0;
  const seed = `${locale}:${city.display}:${age || 'all'}`;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  if (locale === 'cs') {
    // 3-tier Czech city calibration: Prague (>1M), regional hubs (100k-400k), medium/small towns
    let onlineTotal: number;
    let baseMatch: number;
    let onlineNow: number;

    if (TIER1_CZ_CITIES.has(city.display)) {
      onlineTotal = 38 + (hash % 15); // 38-52
      baseMatch = 17 + (hash % 8); // 17-24
      onlineNow = 7 + (hash % 5); // 7-11
    } else if (TIER2_CZ_CITIES.has(city.display)) {
      onlineTotal = 22 + (hash % 12); // 22-33
      baseMatch = 12 + (hash % 6); // 12-17
      onlineNow = 4 + (hash % 4); // 4-7
    } else {
      onlineTotal = 11 + (hash % 8); // 11-18
      baseMatch = 8 + (hash % 4); // 8-11
      onlineNow = 3 + (hash % 3); // 3-5
    }

    const matchCount = age === '37-44' ? Math.max(7, baseMatch - 2) : baseMatch;
    const a1 = Math.max(3, Math.round(onlineTotal * 0.36));
    const a2 = Math.max(3, Math.round(onlineTotal * 0.38));
    const a3 = Math.max(3, onlineTotal - a1 - a2);

    return { onlineTotal, matchCount, onlineNow, ageCounts: [a1, a2, a3] };
  }

  const isMajor = MAJOR_PL_CITIES.has(city.display);
  const onlineTotal = isMajor ? 34 + (hash % 13) : 19 + (hash % 10);
  const baseMatch = isMajor ? 16 + (hash % 7) : 12 + (hash % 6);
  const matchCount = age === '37-44' ? Math.max(11, baseMatch - 2) : baseMatch;
  const onlineNow = isMajor ? 6 + (hash % 4) : 4 + (hash % 3);

  const a1 = Math.max(5, Math.round(onlineTotal * 0.36));
  const a2 = Math.max(5, Math.round(onlineTotal * 0.38));
  const a3 = Math.max(4, onlineTotal - a1 - a2);

  return { onlineTotal, matchCount, onlineNow, ageCounts: [a1, a2, a3] };
}

const SELECT_DELAY_MS = 130;
const MATCH_TICK_MS = 260;
const MATCH_TOTAL_MS = 1080;
const CARD_GAP_PX = 12;

/* ---------- icons ---------- */

function Svg({ className, children, width = 2.2 }: { className?: string; children: ReactNode; width?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ChevronRight = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="m9 18 6-6-6-6" />
  </Svg>
);
const ChevronLeft = ({ className }: { className?: string }) => (
  <Svg className={className}>
    <path d="m15 18-6-6 6-6" />
  </Svg>
);
const ArrowRight = ({ className }: { className?: string }) => (
  <Svg className={className} width={2.6}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);
const Check = ({ className }: { className?: string }) => (
  <Svg className={className} width={2.8}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
);
const Pin = ({ className }: { className?: string }) => (
  <Svg className={className} width={2}>
    <path d="M20 10c0 4.99-5.54 10.19-7.4 11.79a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </Svg>
);
const Lock = ({ className }: { className?: string }) => (
  <Svg className={className} width={2}>
    <rect width="18" height="11" x="3" y="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </Svg>
);
const Shield = ({ className }: { className?: string }) => (
  <Svg className={className} width={2}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

/* ---------- small building blocks ---------- */

function StoryProgress({ filled }: { filled: number }) {
  return (
    <div className="flex gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={filled}>
      {[1, 2, 3].map((n) => (
        <span key={n} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
          <span
            className="block h-full rounded-full bg-white transition-[width] duration-400 ease-out"
            style={{ width: n <= filled ? '100%' : '0%' }}
          />
        </span>
      ))}
    </div>
  );
}

function TopBar({
  progress,
  city,
  onlineTotal,
  copy,
  mode = 'quiz',
  onBack,
}: {
  progress?: number;
  city: CityForms;
  onlineTotal: number;
  copy: LocaleCopy;
  mode?: 'quiz' | 'result';
  onBack?: () => void;
}) {
  return (
    <header className="relative z-20 px-4 pt-[max(10px,env(safe-area-inset-top))]">
      {progress !== undefined && <StoryProgress filled={progress} />}
      <div className={`${progress !== undefined ? 'mt-2.5' : 'mt-1.5'} flex h-9 items-center justify-between gap-2.5`}>
        <div className="flex items-center gap-1.5">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label={copy.backAria}
              className="tap-detent -ml-1 grid h-9 w-9 place-items-center rounded-full text-white/90 hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          <span className="text-[20px] font-extrabold tracking-[-0.03em] text-white">
            {copy.brandWordmark}
            <span className="text-[#E11D5C]">.</span>
          </span>
        </div>

        {mode === 'quiz' ? (
          <span className="glass inline-flex h-8 max-w-[66%] items-center gap-2 rounded-full px-3 text-[12.5px] font-semibold text-white">
            <span className="live-dot h-2 w-2 shrink-0 rounded-full" aria-hidden="true" />
            <span className="shrink-0">{onlineTotal} online</span>
            <span className="text-white/40" aria-hidden="true">·</span>
            <span className="truncate text-white/90">
              {city.isFallback ? copy.topQuizFallbackCity : city.display}
            </span>
          </span>
        ) : (
          <span className="glass inline-flex h-8 max-w-[66%] items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold text-white">
            <Pin className="h-3.5 w-3.5 shrink-0 text-[#FF8FB0]" />
            <span className="truncate">
              {city.isFallback ? copy.topResultFallbackCity : `${copy.brandDisplay} · ${city.display}`}
            </span>
          </span>
        )}
      </div>
    </header>
  );
}

function StepChip({ children, live = false }: { children: ReactNode; live?: boolean }) {
  return (
    <span className="glass inline-flex h-7 max-w-full items-center gap-2 rounded-full px-3 text-[12px] font-semibold tracking-[0.01em] text-white/95">
      {live && <span className="live-dot h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />}
      <span className="truncate">{children}</span>
    </span>
  );
}

function LegalLinks({
  copy,
  onOpen,
  className = '',
}: {
  copy: LocaleCopy;
  onOpen: (tab: LegalTab) => void;
  className?: string;
}) {
  const links: [Exclude<LegalTab, null>, string][] = [
    ['privacy', copy.legalNav.privacy],
    ['terms', copy.legalNav.terms],
    ['cookies', copy.legalNav.cookies],
    ['contact', copy.legalNav.contact],
  ];
  return (
    <nav className={`flex flex-wrap items-center justify-center gap-x-1 text-[11px] text-white/55 ${className}`}>
      {links.map(([tab, label], i) => (
        <span key={tab} className="inline-flex items-center gap-x-1">
          {i > 0 && <span aria-hidden="true">·</span>}
          <button type="button" onClick={() => onOpen(tab)} className="px-0.5 py-1 hover:text-white/85">
            {label}
          </button>
        </span>
      ))}
    </nav>
  );
}

/* ---------- main ---------- */

export function QuizApp({ ctx }: QuizAppProps) {
  const locale = ctx.locale;
  const copy = UI_COPY[locale];

  const [step, setStep] = useState<Step>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({ intent: '', age: '', vibe: null });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [activeCard, setActiveCard] = useState(0);
  const [matchTick, setMatchTick] = useState(0);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const timersRef = useRef<number[]>([]);
  const railRef = useRef<HTMLDivElement>(null);

  const city = useMemo(
    () => (locale === 'cs' ? resolveCzechCity(ctx.rawCity) : resolvePolishCity(ctx.rawCity)),
    [locale, ctx.rawCity],
  );
  const lead = useMemo(
    () => resolveLeadLook(ctx.look, ctx.name, locale),
    [ctx.look, ctx.name, locale],
  );
  const carousel = useMemo(
    () => orderedLooksForQuiz(lead.id, answers.age, answers.intent, locale),
    [lead.id, answers.age, answers.intent, locale],
  );
  const stats = useMemo(
    () => computeLocalStats(city, answers.age, locale),
    [city, answers.age, locale],
  );
  const liveConfigured = useMemo(() => isLiveOfferConfigured(locale), [locale]);
  const chosen = answers.vibe ? getLook(answers.vibe, locale) : carousel[0] ?? lead;

  const peerLooks = useMemo(
    () => carousel.filter((l) => l.id !== chosen.id).slice(0, 4),
    [carousel, chosen.id],
  );

  const { isMorning, isLateNight, isCafeLook } = useMemo(() => {
    const h = new Date().getHours();
    return {
      isMorning: h >= 5 && h < 12,
      isLateNight: h >= 23 || h < 5,
      isCafeLook: lead.id === 'cafe',
    };
  }, [lead.id]);

  // Keep <html lang> and <title> strictly synced with active locale.
  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title = copy.pageTitle;
  }, [copy.htmlLang, copy.pageTitle]);

  useEffect(() => attachOptionalBackRedirect(ctx), [ctx]);

  // Reset redirect spinner if user returns via browser BFCache.
  useEffect(() => {
    const onPageShow = () => setIsRedirecting(false);
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  // Warm all 6 carousel card photos quietly 800ms after Step 1 paints so Step 3 opens at 0ms.
  useEffect(() => {
    const t = window.setTimeout(() => {
      Object.values(LOOKS).forEach((l) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = l.card;
      });
    }, 800);
    return () => window.clearTimeout(t);
  }, []);

  // Preconnect to BeMob / offer origin before the final CTA tap (cuts 250-450ms TLS handshake on 4G).
  useEffect(() => {
    if (step !== 3 && step !== 'matching' && step !== 'result') return;
    const origin = getOutboundOrigin(locale);
    if (!origin || document.getElementById('outbound-preconnect')) return;
    const dns = document.createElement('link');
    dns.rel = 'dns-prefetch';
    dns.href = origin;
    const pre = document.createElement('link');
    pre.id = 'outbound-preconnect';
    pre.rel = 'preconnect';
    pre.href = origin;
    document.head.appendChild(dns);
    document.head.appendChild(pre);
  }, [step, locale]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (step === 3) {
      setActiveCard(0);
      railRef.current?.scrollTo({ left: 0 });
    }
    if (step === 'matching') {
      setMatchTick(0);
      [1, 2, 3].forEach((n) => later(() => setMatchTick(n), n * MATCH_TICK_MS));
      later(() => setStep('result'), MATCH_TOTAL_MS);
    }
  }, [step]);

  const advance = (optionId: string, update: (a: QuizAnswers) => QuizAnswers, next: Step) => {
    if (selectedOption) return;
    setSelectedOption(optionId);
    setAnswers(update);
    later(() => {
      setSelectedOption(null);
      setStep(next);
    }, SELECT_DELAY_MS);
  };

  const goBackTo = (prev: Step) => {
    clearTimers();
    setSelectedOption(null);
    setStep(prev);
  };

  const onRailScroll = () => {
    const rail = railRef.current;
    const first = rail?.querySelector<HTMLElement>('[data-card]');
    if (!rail || !first) return;
    const idx = Math.round(rail.scrollLeft / (first.offsetWidth + CARD_GAP_PX));
    const clamped = Math.max(0, Math.min(carousel.length - 1, idx));
    setActiveCard(clamped);
  };

  const scrollToCard = (i: number) => {
    const rail = railRef.current;
    const first = rail?.querySelector<HTMLElement>('[data-card]');
    if (!rail || !first) return;
    rail.scrollTo({ left: i * (first.offsetWidth + CARD_GAP_PX), behavior: 'smooth' });
  };

  const outboundAnswers = { intent: answers.intent, age: answers.age };
  const ctaHref = buildOutboundClickUrl(ctx, { personaId: chosen.id, source: 'cta', answers: outboundAnswers });
  const cardHref = buildOutboundClickUrl(ctx, { personaId: chosen.id, source: 'card', answers: outboundAnswers });
  const peersHref = buildOutboundClickUrl(ctx, { personaId: chosen.id, source: 'peers', answers: outboundAnswers });

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!liveConfigured || isRedirecting) {
      e.preventDefault();
      return;
    }
    setIsRedirecting(true);
    later(() => setIsRedirecting(false), 6000);
  };

  const intentChip = copy.q1Options.find((o) => o.id === answers.intent)?.chip;
  const ageChip = copy.q2Options.find((o) => o.id === answers.age)?.chip;
  const ctaLabel = copy.resultPrimaryCta(stats.matchCount);
  const step1ChipLabel =
    !city.isFallback && city.locative.length <= 26
      ? copy.step1ChipWithLoc(city.locative)
      : copy.step1ChipFallback;

  const step1FallbackH1 = isLateNight
    ? copy.step1LateNightFallbackH1
    : isMorning
      ? copy.step1MorningFallbackH1
      : copy.step1EveningFallbackH1;

  const step1CityPrefix = isLateNight
    ? copy.step1LateNightPrefix
    : isMorning
      ? copy.step1MorningPrefix
      : copy.step1EveningPrefix;

  return (
    <div className="relative mx-auto min-h-[100dvh] w-full max-w-[480px] overflow-x-clip bg-[#0E0B0C] text-white">
      {step === 1 && (
        <section key="s1" className="relative flex min-h-[100dvh] flex-col">
          <div className="absolute inset-x-0 top-0 h-[78%] overflow-hidden" aria-hidden="true">
            <img
              src={lead.image}
              alt=""
              fetchPriority="high"
              className="hero-drift h-full w-full object-cover"
              style={{ objectPosition: lead.focus }}
            />
          </div>
          <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

          <TopBar progress={1} city={city} onlineTotal={stats.onlineTotal} copy={copy} />

          <div className="relative z-10 mt-auto px-4 pb-[max(10px,env(safe-area-inset-bottom))] animate-stage-enter">
            <StepChip live>{step1ChipLabel}</StepChip>

            <h1 className="mt-2.5 text-[33px] leading-[1.04] font-extrabold tracking-[-0.025em] text-balance short:mt-2 short:text-[27px]">
              {isCafeLook ? (
                city.isFallback ? (
                  copy.step1CafeFallbackH1
                ) : (
                  <>
                    {copy.step1CafePrefix} <span className="text-[#FF8FB0]">{city.locative}</span>?
                  </>
                )
              ) : city.isFallback ? (
                step1FallbackH1
              ) : (
                <>
                  {step1CityPrefix} <span className="text-[#FF8FB0]">{city.locative}</span>?
                </>
              )}
            </h1>

            <p className="mt-1.5 text-[14.5px] leading-snug text-white/85 short:hidden">
              {copy.step1Subtitle}
            </p>

            <div className="mt-3.5 flex flex-col gap-2.5 short:mt-2.5 short:gap-2">
              {copy.q1Options.map((o, i) => {
                const isSel = selectedOption === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => advance(o.id, (a) => ({ ...a, intent: o.id }), 2)}
                    className={`tap-detent animate-card-stagger flex h-[52px] w-full items-center justify-between rounded-2xl px-4 text-left text-[15.5px] font-semibold short:h-[46px] short:text-[14.5px] ${
                      isSel ? 'bg-[#E11D5C] text-white' : 'glass-fast text-white hover:bg-white/20'
                    }`}
                    style={{ animationDelay: `${45 + i * 35}ms` }}
                  >
                    <span>{o.label}</span>
                    {isSel ? (
                      <Check className="animate-check-pop h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-[#FF8FB0]" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-center text-[11.5px] font-medium text-white/65 short:mt-2">
              {copy.step1FooterReassurance}
            </p>
            <LegalLinks copy={copy} onOpen={setLegalTab} />
          </div>
        </section>
      )}

      {step === 2 && (
        <section key="s2" className="relative flex min-h-[100dvh] flex-col">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={lead.image}
              alt=""
              className="h-full w-full scale-105 object-cover blur-[6px] brightness-[0.46]"
              style={{ objectPosition: lead.focus }}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0B0C]/50 via-[#0E0B0C]/25 to-[#0E0B0C]"
            aria-hidden="true"
          />

          <TopBar progress={2} city={city} onlineTotal={stats.onlineTotal} copy={copy} onBack={() => goBackTo(1)} />

          <div className="relative z-10 mt-auto px-4 pb-[max(10px,env(safe-area-inset-bottom))] animate-stage-enter">
            <StepChip>{copy.step2Chip(intentChip)}</StepChip>
            <h1 className="mt-3 text-[30px] leading-[1.06] font-extrabold tracking-[-0.025em] text-balance short:text-[26px]">
              {copy.step2H1}
            </h1>
            <p className="mt-2 text-[14.5px] leading-snug text-white/80">
              {copy.step2Subtitle(city)}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 short:mt-4">
              {copy.q2Options.map((o, i) => {
                const isSel = selectedOption === o.id;
                const subText = i < 3 ? copy.q2AgeSubText(stats.ageCounts[i]) : copy.q2AnySubText;
                return (
                  <button
                    key={o.id}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => advance(o.id, (a) => ({ ...a, age: o.id }), 3)}
                    className={`tap-detent animate-card-stagger relative flex h-[90px] flex-col items-start justify-center rounded-2xl px-4 text-left short:h-[78px] ${
                      isSel ? 'bg-[#E11D5C]' : 'glass-fast hover:bg-white/20'
                    }`}
                    style={{ animationDelay: `${45 + i * 35}ms` }}
                  >
                    <span className="text-[25px] leading-none font-extrabold tracking-[-0.02em]">{o.main}</span>
                    <span className="mt-1.5 text-[12.5px] font-medium text-white/80">{subText}</span>
                    {isSel && <Check className="animate-check-pop absolute top-3 right-3 h-5 w-5" />}
                  </button>
                );
              })}
            </div>

            <LegalLinks copy={copy} onOpen={setLegalTab} className="mt-4" />
          </div>
        </section>
      )}

      {step === 3 && (
        <section key="s3" className="vibe-bg relative flex min-h-[100dvh] flex-col">
          <TopBar progress={3} city={city} onlineTotal={stats.onlineTotal} copy={copy} onBack={() => goBackTo(2)} />

          <div className="relative z-10 px-4 pt-2.5 animate-stage-enter short:pt-1">
            <StepChip>{copy.step3Chip(ageChip)}</StepChip>
            <h1 className="mt-2.5 text-[29px] leading-[1.06] font-extrabold tracking-[-0.025em] short:mt-2 short:text-[25px]">
              {copy.step3H1}
            </h1>
            <p className="mt-1 text-[14.5px] leading-snug text-white/75">
              {copy.step3Subtitle}
            </p>
          </div>

          <div
            ref={railRef}
            onScroll={onRailScroll}
            className="no-scrollbar relative z-10 mt-4 flex snap-x snap-mandatory overflow-x-auto short:mt-2.5"
            style={
              {
                '--cw': 'min(78%, calc((100dvh - 280px) * 0.66))',
                gap: `${CARD_GAP_PX}px`,
              } as CSSProperties
            }
          >
            <div aria-hidden="true" className="shrink-0" style={{ width: `calc((100% - var(--cw)) / 2 - ${CARD_GAP_PX}px)` }} />
            {carousel.map((l, i) => {
              const isSel = selectedOption === l.id;
              const isActive = i === activeCard;
              return (
                <button
                  key={l.id}
                  data-card
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => {
                    if (!isActive) {
                      scrollToCard(i);
                      return;
                    }
                    advance(l.id, (a) => ({ ...a, vibe: l.id }), 'matching');
                  }}
                  aria-label={`${l.vibeTitle}: ${l.vibeSubtitle}`}
                  className={`tap-detent relative shrink-0 snap-center overflow-hidden rounded-[26px] text-left shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)] ring-1 transition-[transform,opacity,box-shadow] duration-200 ${
                    isSel
                      ? 'scale-100 opacity-100 ring-[3px] ring-[#E11D5C]'
                      : isActive
                        ? 'scale-100 opacity-100 ring-white/18'
                        : 'scale-[0.95] opacity-70 ring-white/10'
                  }`}
                  style={{ width: 'var(--cw)', aspectRatio: '0.66' }}
                >
                  <img
                    src={l.card}
                    alt=""
                    loading={i < 3 ? 'eager' : 'lazy'}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: l.focus }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/18 to-black/25"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-md">
                      <span className="live-dot h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                      {i < 3 ? copy.step3BadgeOnline : copy.step3BadgeToday} · {l.ageBadge}
                    </span>
                    {isActive && (
                      <span className="rounded-full bg-black/50 px-2 py-1 text-[11px] font-semibold text-white/85 backdrop-blur-md">
                        {i + 1} / {carousel.length}
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[20px] leading-[1.1] font-extrabold tracking-[-0.02em] short:text-[18px]">
                      {l.vibeTitle}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-white/85 short:text-[12px]">
                      {l.vibeSubtitle}
                    </p>
                    <span
                      className={`mt-3 inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-bold short:mt-2 short:h-9 ${
                        isSel || isActive ? 'bg-[#E11D5C] text-white' : 'bg-white/90 text-[#0E0B0C]'
                      }`}
                    >
                      {isSel ? <Check className="h-4 w-4" /> : null}
                      {copy.step3CardCta}
                      {!isSel && <ChevronRight className="h-4 w-4" />}
                    </span>
                  </div>
                </button>
              );
            })}
            <div aria-hidden="true" className="shrink-0" style={{ width: `calc((100% - var(--cw)) / 2 - ${CARD_GAP_PX}px)` }} />
          </div>

          <div className="relative z-10 mt-3.5 flex justify-center gap-1.5 short:mt-2" aria-label={copy.step3DotsAria}>
            {carousel.map((l, i) => (
              <button
                key={l.id}
                type="button"
                onClick={() => scrollToCard(i)}
                aria-label={l.vibeTitle}
                aria-current={i === activeCard}
                className="grid h-6 place-items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === activeCard ? 'w-5 bg-white' : 'w-1.5 bg-white/35'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="relative z-10 mt-auto px-4 pt-2 pb-[max(10px,env(safe-area-inset-bottom))]">
            <p className="text-center text-[11.5px] font-medium text-white/60">
              {copy.step3FooterReassurance}
            </p>
            <LegalLinks copy={copy} onOpen={setLegalTab} />
          </div>
        </section>
      )}

      {step === 'matching' && (
        <section key="sm" className="result-ambient relative flex min-h-[100dvh] flex-col items-center justify-center px-6" aria-live="polite">
          <div className="relative z-10 flex w-full max-w-[325px] flex-col items-center animate-stage-enter">
            <div className="relative h-[120px] w-[120px]">
              <span className="match-ring absolute inset-0 rounded-full" aria-hidden="true" />
              <img
                src={chosen.card}
                alt=""
                className="absolute inset-[6px] h-[108px] w-[108px] rounded-full object-cover"
                style={{ objectPosition: chosen.focus }}
              />
            </div>

            <h2 className={`mt-5 text-[26px] font-extrabold tracking-[-0.02em] transition-colors ${matchTick >= 3 ? 'text-[#FF8FB0]' : 'text-white'}`}>
              {matchTick >= 3 ? copy.matchingTitleDone : copy.matchingTitleBusy}
            </h2>

            <p className="mt-1.5 text-center text-[13.5px] font-medium text-white/75">
              {matchTick === 0 && copy.matchingTick0(city)}
              {matchTick === 1 && copy.matchingTick1}
              {matchTick === 2 && copy.matchingTick2(chosen.vibeTitle)}
              {matchTick >= 3 && copy.matchingTick3(stats.matchCount)}
            </p>

            <ul className="mt-5 w-full space-y-2.5">
              {[
                { label: copy.matchingRowArea, value: city.isFallback ? copy.matchingAreaFallback : city.display, highlight: false },
                { label: copy.matchingRowAge, value: ageChip ?? copy.matchingAgeFallback, highlight: false },
                { label: copy.matchingRowActive, value: copy.matchingProfilesCount(stats.matchCount), highlight: true },
              ].map((row, i) => {
                const done = matchTick > i;
                return (
                  <li
                    key={row.label}
                    className={`glass-fast flex h-12 items-center gap-3 rounded-2xl px-4 transition-opacity duration-300 ${
                      done ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                        done ? 'bg-[#E11D5C]' : 'border border-white/40'
                      }`}
                    >
                      {done && <Check className="animate-check-pop h-3.5 w-3.5" />}
                    </span>
                    <span className="text-[14px] text-white/70">{row.label}</span>
                    <span
                      className={`ml-auto truncate text-[14px] font-semibold ${
                        row.highlight && done ? 'font-bold text-[#FF8FB0]' : 'text-white'
                      }`}
                    >
                      {row.value}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {step === 'result' && (
        <section key="sr" className="result-ambient relative flex min-h-[100dvh] flex-col">
          <TopBar city={city} onlineTotal={stats.onlineTotal} copy={copy} mode="result" />

          <div className="relative z-10 flex flex-1 flex-col px-4 pt-2.5 animate-stage-enter short:pt-1.5">
            <article className="glass overflow-hidden rounded-[26px]">
              <a
                href={cardHref}
                onClick={handleLinkClick}
                rel="noopener"
                className="relative block h-[31dvh] min-h-[188px] max-h-[260px] overflow-hidden short:h-[24dvh] short:min-h-[146px] short:max-h-[168px]"
                aria-label={ctaLabel}
              >
                <img
                  src={chosen.card}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ objectPosition: chosen.focus }}
                />

                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-md">
                    <span className="live-dot h-2 w-2 rounded-full" aria-hidden="true" />
                    {copy.resultOnlineNow(stats.onlineNow)}
                  </span>
                  <span className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md">
                    {chosen.badge}
                  </span>
                </div>

                <span
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-2.5 left-3.5 inline-flex items-center gap-1 text-[12px] font-semibold text-white/95">
                  {copy.resultPhotoCue}
                  <ChevronRight className="h-3.5 w-3.5 text-[#FF8FB0]" />
                </span>
              </a>

              <div className="px-4 pt-3.5 pb-3.5 short:px-3.5 short:pt-2.5 short:pb-2.5">
                <p className="truncate text-[11px] font-extrabold tracking-[0.1em] text-[#FF8FB0] uppercase">
                  {copy.resultEyebrowPrefix} · {chosen.vibeTitle}
                </p>
                <h1 className="mt-1 text-[24px] leading-[1.08] font-extrabold tracking-[-0.02em] short:text-[20px]">
                  {copy.resultHeadline(stats.matchCount, city)}
                </h1>
                <p className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-white/85 short:mt-1 short:text-[13px]">
                  {chosen.resultText(city.locative)}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1.5 short:hidden">
                  {[intentChip, ageChip]
                    .filter((c): c is string => Boolean(c))
                    .map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-white/18 bg-white/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-white/90"
                      >
                        {c}
                      </span>
                    ))}
                </div>

                {/* Clickable Matched Peer Avatar Strip (Zeigarnik curiosity + social proof) */}
                <a
                  href={peersHref}
                  onClick={handleLinkClick}
                  rel="noopener"
                  className="tap-detent mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/14 bg-white/[0.08] px-3 py-2 hover:bg-white/[0.13] short:mt-2 short:py-1.5"
                >
                  <div className="flex items-center">
                    <div className="flex -space-x-2">
                      {peerLooks.map((peer, idx) => (
                        <img
                          key={peer.id}
                          src={peer.card}
                          alt=""
                          width={32}
                          height={32}
                          className={`h-8 w-8 rounded-full object-cover ring-2 ring-[#191214] short:h-7 short:w-7 ${
                            idx === peerLooks.length - 1 ? 'blur-[1.5px] brightness-90' : ''
                          }`}
                          style={{ objectPosition: peer.focus }}
                        />
                      ))}
                    </div>
                    <span className="ml-2 inline-flex h-6 items-center rounded-full bg-[#E11D5C]/90 px-2 text-[11px] font-extrabold text-white">
                      +{Math.max(2, stats.matchCount - peerLooks.length)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[12.5px] font-bold text-[#FF8FB0]">
                    {copy.resultPeersCta}
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </article>

            {/* Sticky Above-the-Fold Primary CTA + SOI Registration Pre-Sell */}
            <div className="sticky bottom-0 z-20 mt-auto -mx-4 bg-gradient-to-t from-[#0E0B0C] via-[#0E0B0C]/95 to-transparent px-4 pt-3 pb-[max(10px,env(safe-area-inset-bottom))] short:pt-2">
              <a
                href={ctaHref}
                onClick={handleLinkClick}
                rel="noopener"
                aria-busy={isRedirecting}
                className={`cta-primary tap-detent flex h-[58px] w-full items-center justify-center gap-2 rounded-2xl bg-[#E11D5C] px-4 text-[17.5px] font-extrabold tracking-[-0.01em] text-white hover:bg-[#C9124F] short:h-[52px] short:text-[16px] ${
                  isRedirecting ? 'opacity-90' : ''
                }`}
              >
                {isRedirecting ? (
                  <>
                    <span
                      className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white/35 border-t-white"
                      aria-hidden="true"
                    />
                    <span className="truncate">{copy.resultRedirecting}</span>
                  </>
                ) : (
                  <>
                    <span className="truncate">{ctaLabel}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" />
                  </>
                )}
              </a>

              <p className="mt-2 text-center text-[12px] font-semibold text-white/90 short:mt-1.5 short:text-[11.5px]">
                {copy.resultSoiPrimary}
                <span className="short:hidden">{copy.resultSoiContinuation}</span>
              </p>

              <div className="mt-1 flex items-center justify-center gap-3.5 text-[11px] font-medium text-white/65">
                <span className="inline-flex items-center gap-1 text-[#7BC79A]">
                  <Check className="h-3.5 w-3.5" />
                  {copy.trustNoCard}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3" />
                  {copy.trustDiscreet}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  {copy.trustAdult}
                </span>
              </div>

              {import.meta.env.DEV && !liveConfigured && (
                <p className="mt-1.5 text-center text-[11px] text-amber-300/80">
                  {copy.devOfferNotSet}
                </p>
              )}
            </div>

            <footer className="pt-3 pb-[max(14px,env(safe-area-inset-bottom))] text-center text-[11px] leading-relaxed text-white/50">
              <p>{copy.footerDisclaimer}</p>
              <LegalLinks copy={copy} onOpen={setLegalTab} className="mt-1" />
              <p className="mt-1 text-white/40">{copy.footerCopyright}</p>
            </footer>
          </div>
        </section>
      )}

      <LegalModal tab={legalTab} locale={locale} onClose={() => setLegalTab(null)} />
    </div>
  );
}
