import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { CityForms, resolvePolishCity } from '../data/cities';
import { LookId, LOOKS, orderedLooks, resolveLeadLook } from '../data/looks';
import {
  attachOptionalBackRedirect,
  buildOutboundClickUrl,
  CampaignContext,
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

const Q1_OPTIONS = [
  { id: 'flirt', label: 'Luźna rozmowa i flirt', chip: 'Flirt' },
  { id: 'evening', label: 'Wypad na wino albo drinka', chip: 'Wino / drink' },
  { id: 'casual', label: 'Coś bez zobowiązań', chip: 'Bez zobowiązań' },
  { id: 'serious', label: 'Ktoś na dłużej', chip: 'Na dłużej' },
];

const Q2_OPTIONS = [
  { id: '24-29', main: '24–29', sub: 'lat', chip: '24–29 lat' },
  { id: '30-36', main: '30–36', sub: 'lat', chip: '30–36 lat' },
  { id: '37-44', main: '37–45+', sub: 'lat', chip: '37–45+ lat' },
  { id: 'any', main: 'Dowolny', sub: 'wiek nie gra roli', chip: 'Każdy wiek' },
];

const SELECT_DELAY_MS = 170;
const MATCH_TICK_MS = 340;
const MATCH_TOTAL_MS = 1400;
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
            className="block h-full rounded-full bg-white transition-[width] duration-500 ease-out"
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
  onBack,
}: {
  progress?: number;
  city: CityForms;
  onBack?: () => void;
}) {
  return (
    <header className="relative z-20 px-4 pt-[max(10px,env(safe-area-inset-top))]">
      {progress !== undefined && <StoryProgress filled={progress} />}
      <div className="mt-3 flex h-9 items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Wróć"
              className="tap-detent -ml-1 grid h-9 w-9 place-items-center rounded-full text-white/90 hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          <span className="text-[20px] font-extrabold tracking-[-0.03em] text-white">
            blisko<span className="text-[#E11D5C]">.</span>
          </span>
        </div>
        {!city.isFallback && (
          <span className="glass inline-flex h-8 max-w-[58%] items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-white">
            <Pin className="h-3.5 w-3.5 shrink-0 text-[#FF8FB0]" />
            <span className="truncate">{city.display}</span>
          </span>
        )}
      </div>
    </header>
  );
}

function StepChip({ children }: { children: ReactNode }) {
  return (
    <span className="glass inline-flex h-7 items-center rounded-full px-3 text-[12px] font-semibold tracking-[0.01em] text-white/90">
      {children}
    </span>
  );
}

function LegalLinks({ onOpen, className = '' }: { onOpen: (tab: LegalTab) => void; className?: string }) {
  const links: [Exclude<LegalTab, null>, string][] = [
    ['privacy', 'Prywatność'],
    ['terms', 'Regulamin'],
    ['cookies', 'Cookies'],
    ['contact', 'Kontakt'],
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
  const [step, setStep] = useState<Step>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({ intent: '', age: '', vibe: null });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [activeCard, setActiveCard] = useState(0);
  const [matchTick, setMatchTick] = useState(0);
  const timersRef = useRef<number[]>([]);
  const railRef = useRef<HTMLDivElement>(null);

  const city = useMemo(() => resolvePolishCity(ctx.rawCity), [ctx.rawCity]);
  const lead = useMemo(() => resolveLeadLook(ctx.look, ctx.name), [ctx.look, ctx.name]);
  const carousel = useMemo(() => orderedLooks(lead.id), [lead.id]);
  const liveConfigured = useMemo(() => isLiveOfferConfigured(), []);
  const chosen = answers.vibe ? LOOKS[answers.vibe] : lead;

  const isMorning = useMemo(() => {
    const h = new Date().getHours();
    return h >= 5 && h < 12;
  }, []);

  useEffect(() => attachOptionalBackRedirect(ctx), [ctx]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  // Warm the carousel photos while the visitor answers question 2.
  useEffect(() => {
    if (step !== 2) return;
    carousel.forEach((l) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = l.card;
    });
  }, [step, carousel]);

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

  const onRailScroll = () => {
    const rail = railRef.current;
    const first = rail?.querySelector<HTMLElement>('[data-card]');
    if (!rail || !first) return;
    const idx = Math.round(rail.scrollLeft / (first.offsetWidth + CARD_GAP_PX));
    setActiveCard(Math.max(0, Math.min(carousel.length - 1, idx)));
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

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!liveConfigured) {
      e.preventDefault();
    }
  };

  const intentChip = Q1_OPTIONS.find((o) => o.id === answers.intent)?.chip;
  const ageChip = Q2_OPTIONS.find((o) => o.id === answers.age)?.chip;
  const ctaLabel = city.isFallback ? 'Pokaż profile w okolicy' : `Pokaż profile ${city.locative}`;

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

          <TopBar progress={1} city={city} />

          <div className="relative z-10 mt-auto px-4 pb-[max(10px,env(safe-area-inset-bottom))] animate-stage-enter">
            <StepChip>Pytanie 1 z 3 · 30 sek.</StepChip>
            <h1 className="mt-3 text-[34px] leading-[1.04] font-extrabold tracking-[-0.025em] text-balance short:mt-2 short:text-[28px]">
              {city.isFallback ? (
                isMorning ? 'Masz plany na wieczór?' : 'Masz wolny wieczór?'
              ) : (
                <>
                  {isMorning ? 'Plany na wieczór' : 'Wolny wieczór'}{' '}
                  <span className="text-[#FF8FB0]">{city.locative}</span>?
                </>
              )}
            </h1>
            <p className="mt-2 text-[15px] leading-snug text-white/80 short:hidden">
              Powiedz, czego szukasz — pokażemy, gdzie najłatwiej to znaleźć.
            </p>

            <div className="mt-4 flex flex-col gap-2.5 short:mt-3 short:gap-2">
              {Q1_OPTIONS.map((o, i) => {
                const isSel = selectedOption === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => advance(o.id, (a) => ({ ...a, intent: o.id }), 2)}
                    className={`tap-detent animate-card-stagger flex h-[54px] w-full items-center justify-between rounded-2xl px-4 text-left text-[16px] font-semibold short:h-12 short:text-[15px] ${
                      isSel ? 'bg-[#E11D5C] text-white' : 'glass text-white hover:bg-white/20'
                    }`}
                    style={{ animationDelay: `${60 + i * 45}ms` }}
                  >
                    <span>{o.label}</span>
                    {isSel ? (
                      <Check className="animate-check-pop h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-white/70" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-center text-[11.5px] font-medium text-white/60 short:mt-2">
              18+ · Za darmo · Zdjęcie poglądowe
            </p>
            <LegalLinks onOpen={setLegalTab} />
          </div>
        </section>
      )}

      {step === 2 && (
        <section key="s2" className="relative flex min-h-[100dvh] flex-col">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={lead.image}
              alt=""
              className="h-full w-full scale-105 object-cover blur-[7px] brightness-[0.5]"
              style={{ objectPosition: lead.focus }}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0B0C]/50 via-[#0E0B0C]/20 to-[#0E0B0C]"
            aria-hidden="true"
          />

          <TopBar progress={2} city={city} onBack={() => setStep(1)} />

          <div className="relative z-10 mt-auto px-4 pb-[max(10px,env(safe-area-inset-bottom))] animate-stage-enter">
            <StepChip>Pytanie 2 z 3</StepChip>
            <h1 className="mt-3 text-[30px] leading-[1.06] font-extrabold tracking-[-0.025em] text-balance short:text-[26px]">
              Jaki wiek najbardziej Ci odpowiada?
            </h1>
            <p className="mt-2 text-[15px] leading-snug text-white/80">
              Weźmiemy to pod uwagę przy wyborze serwisu.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 short:mt-4">
              {Q2_OPTIONS.map((o, i) => {
                const isSel = selectedOption === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => advance(o.id, (a) => ({ ...a, age: o.id }), 3)}
                    className={`tap-detent animate-card-stagger relative flex h-[92px] flex-col items-start justify-center rounded-2xl px-4 text-left short:h-[80px] ${
                      isSel ? 'bg-[#E11D5C]' : 'glass hover:bg-white/20'
                    }`}
                    style={{ animationDelay: `${60 + i * 45}ms` }}
                  >
                    <span className="text-[26px] leading-none font-extrabold tracking-[-0.02em]">{o.main}</span>
                    <span className="mt-1.5 text-[13px] font-medium text-white/75">{o.sub}</span>
                    {isSel && <Check className="animate-check-pop absolute top-3 right-3 h-5 w-5" />}
                  </button>
                );
              })}
            </div>

            <LegalLinks onOpen={setLegalTab} className="mt-4" />
          </div>
        </section>
      )}

      {step === 3 && (
        <section key="s3" className="vibe-bg relative flex min-h-[100dvh] flex-col">
          <TopBar progress={3} city={city} onBack={() => setStep(2)} />

          <div className="relative z-10 px-4 pt-3 animate-stage-enter short:pt-1">
            <StepChip>Pytanie 3 z 3</StepChip>
            <h1 className="mt-3 text-[30px] leading-[1.06] font-extrabold tracking-[-0.025em] short:mt-2 short:text-[26px]">
              Który wieczór wybierasz?
            </h1>
            <p className="mt-1.5 text-[15px] leading-snug text-white/75">
              Przesuń i stuknij zdjęcie, które Ci pasuje.
            </p>
          </div>

          <div
            ref={railRef}
            onScroll={onRailScroll}
            className="no-scrollbar relative z-10 mt-5 flex snap-x snap-mandatory overflow-x-auto short:mt-3"
            style={
              {
                '--cw': 'min(76%, calc((100dvh - 292px) * 0.62))',
                gap: `${CARD_GAP_PX}px`,
              } as CSSProperties
            }
          >
            <div aria-hidden="true" className="shrink-0" style={{ width: `calc((100% - var(--cw)) / 2 - ${CARD_GAP_PX}px)` }} />
            {carousel.map((l, i) => {
              const isSel = selectedOption === l.id;
              return (
                <button
                  key={l.id}
                  data-card
                  type="button"
                  onClick={() => advance(l.id, (a) => ({ ...a, vibe: l.id }), 'matching')}
                  aria-label={`${l.vibeTitle} — ${l.vibeSubtitle}`}
                  className={`tap-detent relative shrink-0 snap-center overflow-hidden rounded-[26px] text-left shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)] ring-1 transition-[box-shadow] ${
                    isSel ? 'ring-[3px] ring-[#E11D5C]' : 'ring-white/10'
                  }`}
                  style={{ width: 'var(--cw)', aspectRatio: '0.62' }}
                >
                  <img
                    src={l.card}
                    alt=""
                    loading={i < 2 ? 'eager' : 'lazy'}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: l.focus }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[21px] leading-[1.1] font-extrabold tracking-[-0.02em] short:text-[18px]">
                      {l.vibeTitle}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-snug text-white/80 short:text-[12.5px]">{l.vibeSubtitle}</p>
                    <span
                      className={`mt-3 inline-flex h-10 items-center gap-1 rounded-full px-4 text-[14px] font-bold short:mt-2 short:h-9 ${
                        isSel ? 'bg-[#E11D5C] text-white' : 'bg-white text-[#0E0B0C]'
                      }`}
                    >
                      {isSel ? <Check className="h-4 w-4" /> : null}
                      Wybieram ten
                      {!isSel && <ChevronRight className="h-4 w-4" />}
                    </span>
                  </div>
                </button>
              );
            })}
            <div aria-hidden="true" className="shrink-0" style={{ width: `calc((100% - var(--cw)) / 2 - ${CARD_GAP_PX}px)` }} />
          </div>

          <div className="relative z-10 mt-4 flex justify-center gap-1.5 short:mt-3" aria-label="Wybierz kartę">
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

          <div className="relative z-10 mt-auto px-4 pt-3 pb-[max(10px,env(safe-area-inset-bottom))]">
            <p className="text-center text-[11.5px] font-medium text-white/55">Zdjęcia poglądowe · 18+</p>
            <LegalLinks onOpen={setLegalTab} />
          </div>
        </section>
      )}

      {step === 'matching' && (
        <section key="sm" className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6" aria-live="polite">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={chosen.card}
              alt=""
              className="h-full w-full scale-110 object-cover blur-[24px] brightness-[0.4]"
              style={{ objectPosition: chosen.focus }}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[#0E0B0C]/40" aria-hidden="true" />

          <div className="relative z-10 flex w-full max-w-[320px] flex-col items-center animate-stage-enter">
            <div className="relative h-[120px] w-[120px]">
              <span className="match-ring absolute inset-0 rounded-full" aria-hidden="true" />
              <img
                src={chosen.card}
                alt=""
                className="absolute inset-[6px] h-[108px] w-[108px] rounded-full object-cover"
                style={{ objectPosition: chosen.focus }}
              />
            </div>
            <h2 className="mt-6 text-[26px] font-extrabold tracking-[-0.02em]">Dobieramy serwis…</h2>
            <ul className="mt-5 w-full space-y-2.5">
              {[
                { label: 'Miasto', value: city.display },
                { label: 'Wiek', value: ageChip ?? '—' },
                { label: 'Klimat', value: chosen.vibeTitle },
              ].map((row, i) => {
                const done = matchTick > i;
                return (
                  <li
                    key={row.label}
                    className={`glass flex h-12 items-center gap-3 rounded-2xl px-4 transition-opacity duration-300 ${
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
                    <span className="ml-auto truncate text-[14px] font-semibold">{row.value}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {step === 'result' && (
        <section key="sr" className="relative flex min-h-[100dvh] flex-col">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={chosen.card}
              alt=""
              className="h-full w-full scale-110 object-cover blur-[26px] brightness-[0.38]"
              style={{ objectPosition: chosen.focus }}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0B0C]/30 via-[#0E0B0C]/40 to-[#0E0B0C]"
            aria-hidden="true"
          />

          <TopBar city={city} />

          <div className="relative z-10 flex flex-1 flex-col px-4 pt-3 animate-stage-enter">
            <article className="glass overflow-hidden rounded-[28px]">
              <a
                href={cardHref}
                onClick={handleLinkClick}
                rel="noopener"
                className="relative block h-[40dvh] min-h-[220px] overflow-hidden short:h-[34dvh] short:min-h-[180px]"
                aria-label={ctaLabel}
              >
                <img
                  src={chosen.card}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ objectPosition: chosen.focus }}
                />
                <span className="absolute top-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
                  Zdjęcie poglądowe
                </span>
                <span
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent"
                  aria-hidden="true"
                />
              </a>
              <div className="px-4 pt-4 pb-4 short:pt-3 short:pb-3">
                <p className="text-[12px] font-bold tracking-[0.14em] text-[#FF8FB0]">TWÓJ WIECZÓR</p>
                <h1 className="mt-1 text-[26px] leading-[1.08] font-extrabold tracking-[-0.02em] short:text-[22px]">
                  {chosen.vibeTitle}
                </h1>
                <p className="mt-2 text-[15px] leading-snug text-white/85 short:text-[14px]">
                  {chosen.resultText(city.locative)}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[intentChip, ageChip, city.isFallback ? null : city.display]
                    .filter((c): c is string => Boolean(c))
                    .map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[12px] font-semibold text-white/90"
                      >
                        {c}
                      </span>
                    ))}
                </div>
              </div>
            </article>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="mx-auto mt-2 px-3 py-2 text-[13px] font-semibold text-white/60 underline decoration-white/25 underline-offset-4 hover:text-white/85"
            >
              Wybierz inny wieczór
            </button>

            <div className="sticky bottom-0 z-20 mt-auto -mx-4 bg-gradient-to-t from-[#0E0B0C] via-[#0E0B0C]/95 to-transparent px-4 pt-4 pb-[max(10px,env(safe-area-inset-bottom))]">
              <a
                href={ctaHref}
                onClick={handleLinkClick}
                rel="noopener"
                className="cta-glow tap-detent flex h-[60px] w-full items-center justify-center gap-2 rounded-2xl bg-[#E11D5C] px-5 text-[19px] font-extrabold tracking-[-0.01em] text-white hover:bg-[#C9124F]"
              >
                <span className="truncate">{ctaLabel}</span>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </a>
              <p className="mt-2 text-center text-[12px] font-medium text-white/70">
                Partnerski serwis randkowy · rejestracja za darmo
              </p>
              <div className="mt-1 flex items-center justify-center gap-4 text-[11.5px] text-white/55">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5" />
                  Dyskretnie
                </span>
                <span className="inline-flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" />
                  Tylko 18+
                </span>
              </div>
              {import.meta.env.DEV && !liveConfigured && (
                <p className="mt-2 text-center text-[11px] text-amber-300/80">
                  Tryb testowy: link oferty nie jest jeszcze ustawiony (campaign.json).
                </p>
              )}
            </div>

            <footer className="pb-[max(14px,env(safe-area-inset-bottom))] text-center text-[11px] leading-relaxed text-white/50">
              <p>
                Zdjęcia mają charakter poglądowy. Blisko nie jest serwisem randkowym — kierujemy do
                partnerskich serwisów dla osób pełnoletnich.
              </p>
              <LegalLinks onOpen={setLegalTab} className="mt-1" />
              <p className="mt-1 text-white/40">© 2026 Blisko · RODO (UE)</p>
            </footer>
          </div>
        </section>
      )}

      <LegalModal tab={legalTab} onClose={() => setLegalTab(null)} />
    </div>
  );
}
