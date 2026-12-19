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
  { id: '24-29', label: '24–29 lat' },
  { id: '30-36', label: '30–36 lat' },
  { id: '37-44', label: '37–45+ lat' },
  { id: 'any', label: 'Wiek nie gra roli' },
];

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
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

  // Preload upcoming step avatars gently in background after Step 1 paints
  useEffect(() => {
    if (step !== 2) return;
    const toPreload = ['kasia', 'klaudia', 'agnieszka', 'karolina', 'wiktoria'] as PersonaId[];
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
    const duration = 1500;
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
    }, 135);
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

  // Dynamic time-aware Polish greeting (safe at 10:00 AM and 11:00 PM alike)
  const activeHeaderLabel = useMemo(() => {
    const h = new Date().getHours();
    return h >= 18 || h < 4 ? `Dziś wieczorem ${city.locative}` : `Teraz aktywne ${city.locative}`;
  }, [city.locative]);

  return (
    <div className="min-h-dvh bg-[#120F0E] text-[#F5EFEA] flex flex-col">
      <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col px-4 pt-3 pb-6 sm:px-5">
        {/* Compact Top Bar */}
        <header className="flex items-center justify-between gap-2 py-1.5">
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="font-display shrink-0 text-[20px] font-bold text-[#F5EFEA]">
              Blisko
            </span>
            <span className="max-w-[165px] truncate text-xs font-medium text-[#9E8E85]">
              {city.display}
            </span>
          </div>

          {stepIndex !== null ? (
            <span className="font-mono-tabular shrink-0 text-xs font-medium text-[#9E8E85]">
              {String(stepIndex).padStart(2, '0')} / 03
            </span>
          ) : (
            <span className="shrink-0 text-xs font-medium text-[#7BC79A]">
              Tryb dyskretny · 18+
            </span>
          )}
        </header>

        {/* Progress Hairline */}
        <div className="mt-1 h-[3px] w-full overflow-hidden rounded-full bg-[#2F2724]">
          <div
            className="h-full rounded-full bg-[#C7344B] transition-[width] duration-200 ease-out"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Active Stage */}
        <main className="mt-3.5 flex-1">
          {step === 1 && (
            <div>
              {/* Compact Hook Card: fits all 4 Q1 answers cleanly Above the Fold on 360x620 */}
              {ctx.variant === 'a' || ctx.name ? (
                <div className="mb-3.5 flex items-center gap-3 rounded-[20px] bg-[#1C1715] p-3">
                  <img
                    src={leadPersona.avatarWebp}
                    alt={`${leadPersona.name}, ${leadPersona.age}`}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold text-[#7BC79A]">Online dziś</span>
                      <span className="font-mono-tabular text-[11px] text-[#9E8E85]">
                        {leadPersona.distanceKm}
                      </span>
                    </div>
                    <p className="text-[15px] font-bold leading-snug text-[#F5EFEA]">
                      {leadPersona.name}, {leadPersona.age}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#CBBDB4]">
                      {leadPersona.bio}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mb-3.5 flex items-center justify-between gap-3 rounded-[20px] bg-[#1C1715] px-3.5 py-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#E2B57E]">{activeHeaderLabel}</p>
                    <p className="mt-0.5 text-xs text-[#CBBDB4]">
                      17 aktywnych profili w Twojej okolicy
                    </p>
                  </div>
                  <div className="flex -space-x-2 shrink-0">
                    {radarAvatars.map((p) => (
                      <img
                        key={p.id}
                        src={p.avatarWebp}
                        alt={p.name}
                        width={38}
                        height={38}
                        className="h-[38px] w-[38px] rounded-full object-cover ring-2 ring-[#1C1715]"
                      />
                    ))}
                  </div>
                </div>
              )}

              <h1 className="font-display text-[23px] leading-[1.16] font-bold text-[#F5EFEA] sm:text-[26px]">
                {ctx.variant === 'a' || ctx.name
                  ? `${leadPersona.name} i 16 kobiet ${city.locative} są dziś online`
                  : `Kogo chcesz poznać ${city.locative}?`}
              </h1>

              <p className="mt-1.5 text-[14px] leading-snug text-[#CBBDB4]">
                3 szybkie pytania, bez numeru telefonu. Pełna dyskrecja.
              </p>

              <p className="mt-4 text-[13px] font-semibold text-[#F4A5AE]">
                Czego dokładnie szukasz?
              </p>

              <div className="mt-2.5 space-y-2">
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
                      className={`tap-detent flex min-h-[50px] w-full items-center justify-between rounded-[16px] px-4 py-3 text-left text-[15px] font-semibold ${
                        isSelected
                          ? 'bg-[#261F1D] text-[#F5EFEA] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] text-[#F5EFEA] hover:bg-[#241E1C]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isSelected ? 'bg-[#C7344B] text-white' : 'bg-[#2B2320] text-transparent'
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
            <div className="pt-2">
              <h1 className="font-display text-[25px] leading-[1.15] font-bold text-[#F5EFEA]">
                Jaki wiek najbardziej Ci odpowiada?
              </h1>
              <p className="mt-2 text-[14px] leading-snug text-[#CBBDB4]">
                Pokażemy aktywne profile {city.locative} w wybranym wieku.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {Q2_OPTIONS.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() =>
                        advanceStep(
                          opt.id,
                          () => setAnswers((prev) => ({ ...prev, age: opt.id })),
                          3,
                        )
                      }
                      className={`tap-detent flex min-h-[68px] flex-col items-center justify-center rounded-[18px] px-3 py-4 text-center text-[15px] font-semibold ${
                        isSelected
                          ? 'bg-[#261F1D] text-[#F5EFEA] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] text-[#F5EFEA] hover:bg-[#241E1C]'
                      }`}
                    >
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="pt-1">
              <h1 className="font-display text-[24px] leading-[1.15] font-bold text-[#F5EFEA]">
                Który klimat najbardziej Ci leży?
              </h1>
              <p className="mt-1.5 text-[14px] leading-snug text-[#CBBDB4]">
                Kliknij opcję najbliższą temu, na co masz dziś ochotę.
              </p>

              <div className="mt-4 space-y-2.5">
                {VIBE_PERSONA_ORDER.map((id) => {
                  const p = PERSONAS[id];
                  const isSelected = selectedOption === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() =>
                        advanceStep(
                          id,
                          () => setAnswers((prev) => ({ ...prev, vibe: id })),
                          'matching',
                        )
                      }
                      className={`tap-detent flex w-full items-center gap-3.5 rounded-[18px] p-3 text-left ${
                        isSelected
                          ? 'bg-[#261F1D] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] hover:bg-[#241E1C]'
                      }`}
                    >
                      <img
                        src={p.avatarWebp}
                        alt={p.vibeTitle}
                        width={72}
                        height={72}
                        className="h-[72px] w-[72px] shrink-0 rounded-[14px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-bold text-[#F5EFEA]">{p.vibeTitle}</p>
                        <p className="mt-0.5 text-[13px] leading-snug text-[#CBBDB4]">
                          {p.vibeSubtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 'matching' && (
            <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
              <span className="font-mono-tabular text-4xl font-semibold text-[#E2B57E]">
                {matchProgress}%
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold text-[#F5EFEA]">
                Szukamy dopasowań
              </h2>

              <div className="mt-5 w-full max-w-[290px] space-y-2 text-left text-[13px]">
                <div className={`flex items-center gap-2 ${matchProgress >= 20 ? 'text-[#F5EFEA]' : 'text-[#9E8E85]'}`}>
                  <CheckIcon className={`h-4 w-4 shrink-0 ${matchProgress >= 20 ? 'text-[#7BC79A]' : 'text-[#2F2724]'}`} />
                  <span>Lokalizacja: {city.display}</span>
                </div>
                <div className={`flex items-center gap-2 ${matchProgress >= 58 ? 'text-[#F5EFEA]' : 'text-[#9E8E85]'}`}>
                  <CheckIcon className={`h-4 w-4 shrink-0 ${matchProgress >= 58 ? 'text-[#7BC79A]' : 'text-[#2F2724]'}`} />
                  <span>Sprawdzamy wiek i dostępność na dziś</span>
                </div>
                <div className={`flex items-center gap-2 ${matchProgress >= 92 ? 'text-[#F5EFEA]' : 'text-[#9E8E85]'}`}>
                  <CheckIcon className={`h-4 w-4 shrink-0 ${matchProgress >= 92 ? 'text-[#7BC79A]' : 'text-[#2F2724]'}`} />
                  <span>Gotowe. Wybrano Top 3 z 17 profili</span>
                </div>
              </div>

              <div className="mt-6 h-[4px] w-full max-w-[290px] overflow-hidden rounded-full bg-[#2F2724]">
                <div
                  className="h-full rounded-full bg-[#C7344B]"
                  style={{ width: `${matchProgress}%` }}
                />
              </div>
            </div>
          )}

          {step === 'result' && (
            <div>
              <p className="text-xs font-semibold text-[#E2B57E]">
                Gotowe · {city.display} · Top 3 z 17 profili
              </p>

              <h1 className="font-display mt-1 text-[23px] leading-[1.15] font-bold text-[#F5EFEA] sm:text-[25px]">
                3 kobiety {city.locative} pasują do Ciebie
              </h1>

              <p className="mt-1.5 text-[13px] leading-snug text-[#CBBDB4]">
                Kliknij wybrany profil, aby założyć darmowe konto i zobaczyć wszystkie zdjęcia.
              </p>

              {/* Clickable Match Cards: zero dead clicks, compact so CTA sits Above the Fold */}
              <div className="mt-3.5 space-y-2.5">
                {orderedMatches.map((p) => {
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
                      className="tap-detent flex items-center gap-3 rounded-[18px] bg-[#1C1715] p-2.5 hover:bg-[#241E1C]"
                    >
                      <img
                        src={p.avatarWebp}
                        alt={`${p.name}, ${p.age}`}
                        width={60}
                        height={60}
                        className="h-[60px] w-[60px] shrink-0 rounded-[14px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[15px] font-bold text-[#F5EFEA]">
                            {p.name}, {p.age}
                          </p>
                          <span className="font-mono-tabular shrink-0 text-[11px] font-semibold text-[#E2B57E]">
                            {p.displayMatchPercent}%
                          </span>
                        </div>

                        <div className="mt-0.5 flex flex-nowrap items-center gap-1.5 overflow-hidden text-[11px] whitespace-nowrap">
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

                      <span className="shrink-0 rounded-full bg-[#2B2320] px-3 py-1.5 text-[12px] font-semibold text-[#F5EFEA]">
                        Napisz
                      </span>
                    </a>
                  );
                })}
              </div>

              {/* Sticky Above-the-Fold Single Primary Pill CTA */}
              <div className="sticky bottom-3 mt-4 rounded-[20px] bg-[#120F0E]/95 pt-1 pb-1 backdrop-blur-sm">
                <a
                  href={primaryCtaUrl}
                  onClick={handleLinkClick}
                  rel="noopener"
                  className="tap-detent flex h-[54px] w-full items-center justify-center rounded-full bg-[#C7344B] px-5 text-[15px] font-bold text-white shadow-lg shadow-black/40 hover:bg-[#B2293F]"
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
        <footer className="mt-8 border-t border-[#2F2724] pt-4 text-center text-[11px] leading-relaxed text-[#9E8E85]">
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
