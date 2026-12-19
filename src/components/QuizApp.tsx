import { useEffect, useMemo, useRef, useState } from 'react';
import { resolvePolishCity } from '../data/cities';
import {
  buildOrderedMatches,
  PERSONAS,
  PersonaId,
  resolvePersonaByName,
  VIBE_PERSONA_ORDER,
} from '../data/personas';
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
  vibe: PersonaId | null;
}

const Q1_OPTIONS = [
  { id: 'flirt', label: 'Luźna rozmowa i flirt' },
  { id: 'evening', label: 'Wypad na wino albo drinka' },
  { id: 'casual', label: 'Dyskretnie, bez zobowiązań' },
  { id: 'serious', label: 'Ktoś konkretny na dłużej' },
];

const Q2_OPTIONS = [
  { id: '24-29', main: '24–29', sub: 'lat' },
  { id: '30-36', main: '30–36', sub: 'lat' },
  { id: '37-44', main: '37–45+', sub: 'lat' },
  { id: 'any', main: 'Dowolny', sub: 'wiek nie gra roli' },
];

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function QuizApp({ ctx }: QuizAppProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuizAnswers>({
    intent: '',
    age: '',
    vibe: null,
  });
  const [matchProgress, setMatchProgress] = useState(0);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const timerRef = useRef<number | null>(null);

  const city = useMemo(() => resolvePolishCity(ctx.rawCity), [ctx.rawCity]);
  const leadPersona = useMemo(() => resolvePersonaByName(ctx.name), [ctx.name]);

  const orderedMatches = useMemo(
    () => buildOrderedMatches(leadPersona.id, answers.vibe, answers.age || null),
    [leadPersona.id, answers.vibe, answers.age],
  );

  const liveConfigured = useMemo(() => isLiveOfferConfigured(), []);

  useEffect(() => {
    return attachOptionalBackRedirect(ctx);
  }, [ctx]);

  // Background preload upcoming portraits right after Step 1 interaction
  useEffect(() => {
    if (step !== 2) return;
    const toPreload = ['kasia', 'klaudia', 'agnieszka', 'karolina', 'wiktoria', 'natalia'] as PersonaId[];
    toPreload.forEach((id) => {
      const img = new Image();
      img.src = PERSONAS[id].avatarWebp;
    });
  }, [step]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (step !== 'matching') return;

    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setMatchProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setStep('result');
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step]);

  const advanceStep = (optionId: string, updater: () => void, nextStep: Step) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionId);
    updater();
    timerRef.current = window.setTimeout(() => {
      setSelectedOption(null);
      setStep(nextStep);
    }, 170);
  };

  const stepIndex = step === 1 ? 1 : step === 2 ? 2 : step === 3 ? 3 : null;

  const progressWidth =
    step === 1
      ? '33%'
      : step === 2
        ? '66%'
        : step === 3
          ? '100%'
          : step === 'matching'
            ? `${matchProgress}%`
            : '100%';

  const topMatch = orderedMatches[0] ?? leadPersona;

  const primaryCtaUrl = buildOutboundClickUrl(ctx, {
    personaId: topMatch.id,
    source: 'cta',
    answers: {
      intent: answers.intent,
      age: answers.age,
    },
  });

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!liveConfigured) {
      e.preventDefault();
    }
  };

  const radarAvatars = useMemo(() => {
    const stack: PersonaId[] = [leadPersona.id];
    const defaults: PersonaId[] = ['kasia', 'klaudia', 'agnieszka', 'maja'];
    for (const id of defaults) {
      if (stack.length >= 3) break;
      if (!stack.includes(id)) stack.push(id);
    }
    return stack.map((id) => PERSONAS[id]);
  }, [leadPersona.id]);

  const activeHeaderLabel = useMemo(() => {
    const h = new Date().getHours();
    return h >= 18 || h < 4 ? `Dziś wieczorem ${city.locative}` : `Aktywne teraz ${city.locative}`;
  }, [city.locative]);

  // SVG ring circumference for matching progress ring (r=44)
  const ringCircumference = 2 * Math.PI * 44;
  const ringOffset = ringCircumference * (1 - matchProgress / 100);

  return (
    <div className="canvas-ambient min-h-dvh text-[#F5EFEA] flex flex-col">
      <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col px-4 pt-2.5 pb-6 sm:px-5">
        {/* Top Editorial Bar */}
        <header className="flex items-center justify-between gap-2 py-1.5">
          <div className="flex min-w-0 items-baseline gap-2.5">
            <span className="font-editorial shrink-0 text-[22px] font-medium text-[#F5EFEA]">
              Blisko
            </span>
            <span className="max-w-[165px] truncate text-xs font-medium text-[#9E8E85]">
              {city.display}
            </span>
          </div>

          {stepIndex !== null ? (
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    dot === stepIndex
                      ? 'w-5 bg-[#C7344B]'
                      : dot < stepIndex
                        ? 'w-2 bg-[#E2B57E]'
                        : 'w-2 bg-[#2F2724]'
                  }`}
                />
              ))}
              <span className="font-mono-tabular ml-1 text-[11px] font-medium text-[#9E8E85]">
                0{stepIndex}/03
              </span>
            </div>
          ) : (
            <span className="shrink-0 text-[11px] font-semibold text-[#7BC79A]">
              Tryb dyskretny · 18+
            </span>
          )}
        </header>

        {/* Subtle Progress Hairline */}
        <div className="mt-1 h-[2px] w-full overflow-hidden rounded-full bg-[#2A2220]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C7344B] to-[#E2B57E] transition-[width] duration-300 ease-out"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Active Stage */}
        <main className="mt-3 flex-1">
          {step === 1 && (
            <div>
              {/* Editorial Full-Bleed Portrait Hero Card — renders immediately at 0ms opacity 1 */}
              {ctx.variant === 'a' || ctx.name ? (
                <div className="relative mb-3.5 h-[132px] overflow-hidden rounded-[22px] bg-[#1C1715]">
                  <img
                    src={leadPersona.heroBannerWebp}
                    alt={`${leadPersona.name}, ${leadPersona.age}`}
                    width={420}
                    height={280}
                    className="h-full w-full object-cover object-[50%_22%]"
                  />
                  {/* Warm espresso bottom scrim for effortless contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120F0E] via-[#120F0E]/45 to-transparent" />

                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-[#120F0E]/75 px-2.5 py-1 text-[11px] backdrop-blur-md">
                    <span className="font-semibold text-[#7BC79A]">Online dziś</span>
                    <span className="text-[#9E8E85]">·</span>
                    <span className="font-mono-tabular text-[#F5EFEA]">{leadPersona.distanceKm}</span>
                  </div>

                  <div className="absolute right-3.5 bottom-2.5 left-3.5">
                    <p className="text-[16px] font-bold leading-tight text-[#F5EFEA]">
                      {leadPersona.name}, {leadPersona.age}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[12px] text-[#E6DCD5]">
                      {leadPersona.bio}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mb-3.5 flex items-center justify-between gap-3 rounded-[22px] bg-[#1C1715] px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#E2B57E]">{activeHeaderLabel}</p>
                    <p className="mt-0.5 text-xs text-[#CBBDB4]">
                      17 aktywnych profili w Twojej okolicy
                    </p>
                  </div>
                  <div className="flex -space-x-2.5 shrink-0">
                    {radarAvatars.map((p) => (
                      <img
                        key={p.id}
                        src={p.avatarWebp}
                        alt={p.name}
                        width={42}
                        height={42}
                        className="h-[42px] w-[42px] rounded-full object-cover ring-2 ring-[#1C1715]"
                      />
                    ))}
                  </div>
                </div>
              )}

              <h1 className="font-editorial text-[24px] leading-[1.14] font-medium text-[#F5EFEA] sm:text-[26px]">
                {ctx.variant === 'a' || ctx.name
                  ? `${leadPersona.name} i 16 kobiet ${city.locative} są dziś online`
                  : `Kogo chcesz poznać ${city.locative}?`}
              </h1>

              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[13px] font-semibold text-[#F4A5AE]">
                  Czego dokładnie szukasz?
                </p>
                <span className="text-[11px] text-[#9E8E85]">Bez numeru tel.</span>
              </div>

              <div className="mt-2 space-y-2">
                {Q1_OPTIONS.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() =>
                        advanceStep(
                          opt.id,
                          () => setAnswers((prev) => ({ ...prev, intent: opt.id })),
                          2,
                        )
                      }
                      className={`tap-detent group flex min-h-[48px] w-full items-center justify-between rounded-[16px] px-4 py-2.5 text-left text-[15px] font-semibold ${
                        isSelected
                          ? 'bg-[#2A211F] text-[#F5EFEA] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] text-[#F5EFEA] hover:bg-[#231C1A]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isSelected
                            ? 'animate-check-pop bg-[#C7344B] text-white'
                            : 'bg-[#2A2220] text-transparent group-hover:bg-[#352B28]'
                        }`}
                      >
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div key="step-2" className="animate-stage-enter pt-2">
              <p className="text-xs font-semibold text-[#E2B57E]">Krok 2 z 3 · Preferencje</p>
              <h1 className="font-editorial mt-1.5 text-[26px] leading-[1.14] font-medium text-[#F5EFEA]">
                Jaki wiek najbardziej Ci odpowiada?
              </h1>
              <p className="mt-2 text-[14px] leading-snug text-[#CBBDB4]">
                Pokażemy aktywne profile {city.locative} w wybranym przedziale.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {Q2_OPTIONS.map((opt, idx) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedOption !== null}
                      style={{ animationDelay: `${idx * 45}ms` }}
                      onClick={() =>
                        advanceStep(
                          opt.id,
                          () => setAnswers((prev) => ({ ...prev, age: opt.id })),
                          3,
                        )
                      }
                      className={`animate-card-stagger tap-detent flex min-h-[82px] flex-col items-center justify-center rounded-[20px] px-3 py-4 text-center ${
                        isSelected
                          ? 'bg-[#2A211F] text-[#F5EFEA] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] text-[#F5EFEA] hover:bg-[#231C1A]'
                      }`}
                    >
                      <span className="font-editorial text-[22px] font-medium leading-none text-[#F5EFEA]">
                        {opt.main}
                      </span>
                      <span className="mt-1.5 text-[12px] font-medium text-[#9E8E85]">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div key="step-3" className="animate-stage-enter pt-1">
              <p className="text-xs font-semibold text-[#E2B57E]">Ostatni krok · Wybierz klimat</p>
              <h1 className="font-editorial mt-1 text-[25px] leading-[1.14] font-medium text-[#F5EFEA]">
                Który klimat najbardziej Ci leży?
              </h1>
              <p className="mt-1.5 text-[13px] leading-snug text-[#CBBDB4]">
                Kliknij kartę najbliższą temu, na co masz dziś ochotę.
              </p>

              {/* Editorial Split Full-Bleed Portrait Cards */}
              <div className="mt-4 space-y-3">
                {VIBE_PERSONA_ORDER.map((id, idx) => {
                  const p = PERSONAS[id];
                  const isSelected = selectedOption === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={selectedOption !== null}
                      style={{ animationDelay: `${idx * 55}ms` }}
                      onClick={() =>
                        advanceStep(
                          id,
                          () => setAnswers((prev) => ({ ...prev, vibe: id })),
                          'matching',
                        )
                      }
                      className={`animate-card-stagger tap-detent group flex h-[96px] w-full items-stretch overflow-hidden rounded-[20px] text-left ${
                        isSelected
                          ? 'bg-[#2A211F] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] hover:bg-[#231C1A]'
                      }`}
                    >
                      <div className="relative w-[104px] shrink-0 overflow-hidden">
                        <img
                          src={p.avatarWebp}
                          alt={p.vibeTitle}
                          width={104}
                          height={96}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#1C1715] to-transparent" />
                      </div>

                      <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3.5 py-3">
                        <div className="min-w-0">
                          <p className="text-[15px] font-bold text-[#F5EFEA]">{p.vibeTitle}</p>
                          <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-[#CBBDB4]">
                            {p.vibeSubtitle}
                          </p>
                        </div>
                        <ChevronRightIcon className="h-4 w-4 shrink-0 text-[#9E8E85] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#F5EFEA]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 'matching' && (
            <div key="matching" className="animate-stage-enter flex min-h-[360px] flex-col items-center justify-center text-center">
              {/* Cascading Match Avatar Preview */}
              <div className="mb-5 flex -space-x-3">
                {orderedMatches.map((p, idx) => (
                  <img
                    key={p.id}
                    src={p.avatarWebp}
                    alt={p.name}
                    width={52}
                    height={52}
                    style={{ animationDelay: `${idx * 90}ms` }}
                    className="animate-card-stagger h-[52px] w-[52px] rounded-full object-cover ring-2 ring-[#120F0E]"
                  />
                ))}
              </div>

              {/* Crisp Animated Progress Ring */}
              <div className="relative flex h-[104px] w-[104px] items-center justify-center">
                <svg className="-rotate-90 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="#2A2220"
                    strokeWidth="4"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="#C7344B"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="font-mono-tabular absolute text-[22px] font-semibold text-[#E2B57E]">
                  {matchProgress}%
                </span>
              </div>

              <h2 className="font-editorial mt-4 text-[24px] font-medium text-[#F5EFEA]">
                Szukamy dopasowań
              </h2>

              <div className="mt-4 w-full max-w-[285px] space-y-2 text-left text-[13px]">
                <div className={`flex items-center gap-2.5 transition-colors duration-200 ${matchProgress >= 18 ? 'text-[#F5EFEA]' : 'text-[#9E8E85]/60'}`}>
                  <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${matchProgress >= 18 ? 'animate-check-pop bg-[#7BC79A]/20 text-[#7BC79A]' : 'bg-[#2A2220] text-transparent'}`}>
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span>Lokalizacja: {city.display}</span>
                </div>
                <div className={`flex items-center gap-2.5 transition-colors duration-200 ${matchProgress >= 56 ? 'text-[#F5EFEA]' : 'text-[#9E8E85]/60'}`}>
                  <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${matchProgress >= 56 ? 'animate-check-pop bg-[#7BC79A]/20 text-[#7BC79A]' : 'bg-[#2A2220] text-transparent'}`}>
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span>Wiek i dostępność na dziś</span>
                </div>
                <div className={`flex items-center gap-2.5 transition-colors duration-200 ${matchProgress >= 90 ? 'text-[#F5EFEA]' : 'text-[#9E8E85]/60'}`}>
                  <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${matchProgress >= 90 ? 'animate-check-pop bg-[#7BC79A]/20 text-[#7BC79A]' : 'bg-[#2A2220] text-transparent'}`}>
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span>Wybrano Top 3 z 17 profili</span>
                </div>
              </div>
            </div>
          )}

          {step === 'result' && (
            <div key="result" className="animate-stage-enter">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#E2B57E]">
                Gotowe · {city.display} · Top 3 z 17 profili
              </p>

              <h1 className="font-editorial mt-1 text-[23px] leading-[1.14] font-medium text-[#F5EFEA] sm:text-[25px]">
                3 kobiety {city.locative} pasują do Ciebie
              </h1>

              <p className="mt-1 text-[13px] leading-snug text-[#CBBDB4]">
                Kliknij profil, aby założyć darmowe konto i zobaczyć pełne zdjęcia.
              </p>

              {/* Clickable Match Cards with Featured #1 Match + Staggered Entrance */}
              <div className="mt-3 space-y-2.5">
                {orderedMatches.map((p, idx) => {
                  const isTop = idx === 0;
                  const cardHref = buildOutboundClickUrl(ctx, {
                    personaId: p.id,
                    source: 'card',
                    answers: {
                      intent: answers.intent,
                      age: answers.age,
                    },
                  });

                  return (
                    <a
                      key={p.id}
                      href={cardHref}
                      onClick={handleLinkClick}
                      rel="noopener"
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className={`animate-card-stagger tap-detent group flex items-center gap-3 rounded-[20px] p-2.5 ${
                        isTop
                          ? 'bg-[#221B19] ring-1 ring-[#E2B57E]/30 hover:bg-[#29211E]'
                          : 'bg-[#1C1715] hover:bg-[#231C1A]'
                      }`}
                    >
                      <img
                        src={p.avatarWebp}
                        alt={`${p.name}, ${p.age}`}
                        width={isTop ? 64 : 56}
                        height={isTop ? 64 : 56}
                        className={`${
                          isTop ? 'h-[58px] w-[58px] sm:h-[66px] sm:w-[66px]' : 'h-[54px] w-[54px] sm:h-[58px] sm:w-[58px]'
                        } shrink-0 rounded-[14px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <p className="truncate text-[15px] font-bold text-[#F5EFEA]">
                            {p.name}, {p.age}
                          </p>
                          <span className="font-mono-tabular shrink-0 text-[11px] font-semibold text-[#E2B57E]">
                            {p.displayMatchPercent}%
                          </span>
                        </div>

                        <div className="mt-0.5 flex flex-nowrap items-center gap-1 overflow-hidden text-[11px] whitespace-nowrap">
                          <span className="font-semibold text-[#7BC79A]">Online</span>
                          <span className="text-[#9E8E85]">·</span>
                          <span className="font-mono-tabular text-[#9E8E85]">{p.distanceKm}</span>
                          <span className="text-[#9E8E85]">·</span>
                          <span className="text-[#CBBDB4]">
                            +{p.photoCount} {p.photoCount >= 5 ? 'zdjęć' : 'zdjęcia'}
                          </span>
                        </div>

                        <p className="mt-1 truncate text-[12px] text-[#CBBDB4]">{p.bio}</p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                          isTop
                            ? 'bg-[#C7344B]/20 text-[#F4A5AE] group-hover:bg-[#C7344B] group-hover:text-white'
                            : 'bg-[#2A2220] text-[#F5EFEA] group-hover:bg-[#362C29]'
                        }`}
                      >
                        Napisz
                      </span>
                    </a>
                  );
                })}
              </div>

              {/* Sticky Above-the-Fold Single Primary Pill CTA */}
              <div className="sticky bottom-3 mt-4 rounded-[20px] bg-[#120F0E]/92 pt-1 pb-1 backdrop-blur-md">
                <a
                  href={primaryCtaUrl}
                  onClick={handleLinkClick}
                  rel="noopener"
                  className="cta-magnetic flex h-[54px] w-full items-center justify-center rounded-full bg-[#C7344B] px-5 text-[15px] font-bold text-white hover:bg-[#B2293F]"
                >
                  Zobacz pełne profile za darmo
                </a>

                <div className="mt-2.5 flex items-center justify-center gap-4 text-[11px] text-[#9E8E85]">
                  <span className="inline-flex items-center gap-1">
                    <LockIcon className="h-3.5 w-3.5 text-[#CBBDB4]" />
                    Pełna dyskrecja
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldIcon className="h-3.5 w-3.5 text-[#CBBDB4]" />
                    Bez karty i SMS · 30 sek.
                  </span>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Quiet 18+ & RODO Institutional Footer */}
        <footer className="mt-7 border-t border-[#2A2220] pt-4 text-center text-[11px] leading-relaxed text-[#9E8E85]">
          <p>
            Serwis wyłącznie dla osób pełnoletnich (18+). Blisko prezentuje poglądowe profile i
            kieruje do zweryfikowanych partnerskich platform randkowych dopasowanych do Twoich
            preferencji.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="hover:text-[#CBBDB4]"
            >
              Polityka prywatności
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalTab('terms')}
              className="hover:text-[#CBBDB4]"
            >
              Regulamin
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalTab('cookies')}
              className="hover:text-[#CBBDB4]"
            >
              Polityka cookies
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalTab('contact')}
              className="hover:text-[#CBBDB4]"
            >
              Kontakt
            </button>
          </div>
          <p className="mt-1.5 text-[#9E8E85]/80">© 2026 Blisko · Zgodność z RODO (UE)</p>
        </footer>
      </div>

      <LegalModal tab={legalTab} onClose={() => setLegalTab(null)} />
    </div>
  );
}
