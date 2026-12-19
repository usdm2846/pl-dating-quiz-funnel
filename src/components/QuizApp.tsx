import { useEffect, useMemo, useState } from 'react';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import { resolvePolishCity } from '../data/cities';
import {
  buildOrderedMatches,
  PERSONAS,
  PersonaId,
  resolvePersonaByName,
  VIBE_PERSONA_ORDER,
} from '../data/personas';
import {
  attachBackButtonRedirect,
  buildOutboundClickUrl,
  CampaignContext,
  isLiveOfferConfigured,
} from '../lib/tracking';
import { LegalModal, LegalTab } from './LegalModal';

interface QuizAppProps {
  ctx: CampaignContext;
}

type Step = 1 | 2 | 3 | 4 | 'matching' | 'result';

interface QuizAnswers {
  intent: string;
  age: string;
  timing: string;
  vibe: PersonaId | null;
}

const Q1_OPTIONS = [
  { id: 'flirt', label: 'Swobodna rozmowa i lekki flirt' },
  { id: 'evening', label: 'Spontaniczne spotkanie na wieczór' },
  { id: 'casual', label: 'Znajomość bez zbędnych zobowiązań' },
  { id: 'serious', label: 'Ktoś konkretny na dłużej' },
];

const Q2_OPTIONS = [
  { id: '24-29', label: '24 - 29 lat' },
  { id: '30-36', label: '30 - 36 lat' },
  { id: '37-44', label: '37 - 44 lat' },
  { id: 'any', label: 'Nie ma dla mnie znaczenia' },
];

const Q3_OPTIONS = [
  { id: 'tonight', label: 'Jeszcze dziś wieczorem' },
  { id: 'weekend', label: 'W najbliższy weekend' },
  { id: 'spontaneous', label: 'Spontanicznie w tygodniu' },
];

export function QuizApp({ ctx }: QuizAppProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuizAnswers>({
    intent: '',
    age: '',
    timing: '',
    vibe: null,
  });
  const [matchProgress, setMatchProgress] = useState(0);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [demoNotice, setDemoNotice] = useState(false);

  const city = useMemo(() => resolvePolishCity(ctx.rawCity), [ctx.rawCity]);
  const leadPersona = useMemo(() => resolvePersonaByName(ctx.name), [ctx.name]);

  const orderedMatches = useMemo(
    () => buildOrderedMatches(leadPersona.id, answers.vibe, answers.age || null),
    [leadPersona.id, answers.vibe, answers.age],
  );

  const liveConfigured = useMemo(() => isLiveOfferConfigured(ctx), [ctx]);

  useEffect(() => {
    return attachBackButtonRedirect(ctx);
  }, [ctx]);

  useEffect(() => {
    if (step !== 'matching') return;

    const start = performance.now();
    const duration = 1600;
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
    setSelectedOption(optionId);
    updater();
    window.setTimeout(() => {
      setSelectedOption(null);
      setStep(nextStep);
    }, 150);
  };

  const stepIndex =
    step === 1 ? 1 : step === 2 ? 2 : step === 3 ? 3 : step === 4 ? 4 : null;

  const progressWidth =
    step === 1
      ? '25%'
      : step === 2
        ? '50%'
        : step === 3
          ? '75%'
          : step === 4
            ? '100%'
            : step === 'matching'
              ? `${matchProgress}%`
              : '100%';

  const matchingBeat =
    matchProgress < 38
      ? `Sprawdzamy aktywne profile ${city.locative}...`
      : matchProgress < 76
        ? 'Dopasowujemy przedział wieku, dyskrecję i klimat...'
        : 'Gotowe. Znaleźliśmy 3 pasujące profile.';

  const outboundUrl = buildOutboundClickUrl(ctx, {
    answers: {
      intent: answers.intent,
      age: answers.age,
    },
  });

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!liveConfigured) {
      e.preventDefault();
      setDemoNotice(true);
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

  return (
    <div className="min-h-dvh bg-[#120F0E] text-[#F5EFEA] flex flex-col">
      <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col px-5 pt-4 pb-8">
        {/* Top Bar Chrome */}
        <header className="flex items-center justify-between py-2">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#F5EFEA]">
              Blisko
            </span>
            <span className="text-xs font-medium text-[#9E8E85]">{city.display}</span>
          </div>

          {stepIndex !== null ? (
            <span className="font-mono-tabular text-xs font-medium tracking-[0.02em] text-[#9E8E85]">
              {String(stepIndex).padStart(2, '0')} / 04
            </span>
          ) : (
            <span className="font-mono-tabular text-xs font-medium tracking-[0.02em] text-[#7BC79A]">
              18+ · RODO
            </span>
          )}
        </header>

        {/* Subtle Progress Hairline */}
        <div className="mt-1 h-[3px] w-full overflow-hidden rounded-full bg-[#2F2724]">
          <div
            className="h-full rounded-full bg-[#C7344B] transition-[width] duration-200 ease-out"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Main Active Stage */}
        <main className="mt-5 flex-1">
          {step === 1 && (
            <div>
              {/* Dual A/B Entry Hook */}
              {ctx.variant === 'a' ? (
                <div className="mb-5 flex items-center gap-3.5 rounded-[22px] bg-[#1C1715] p-3.5">
                  <img
                    src={leadPersona.avatarWebp}
                    alt={`${leadPersona.name}, ${leadPersona.age}`}
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#7BC79A]">Aktywna teraz</span>
                      <span className="font-mono-tabular text-xs text-[#9E8E85]">
                        {leadPersona.distanceKm}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-base font-semibold text-[#F5EFEA]">
                      {leadPersona.name}, {leadPersona.age}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#CBBDB4]">{leadPersona.bio}</p>
                  </div>
                </div>
              ) : (
                <div className="mb-5 flex items-center justify-between gap-3 rounded-[22px] bg-[#1C1715] px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#E2B57E]">
                      Dziś wieczorem {city.locative}
                    </p>
                    <p className="mt-1 text-xs text-[#CBBDB4]">
                      3 aktywne profile w promieniu 5 km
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

              <h1 className="font-display text-[28px] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFEA]">
                {ctx.variant === 'a'
                  ? `${leadPersona.name} i 2 inne kobiety ${city.locative} czekają na dopasowanie`
                  : `Kogo chcesz poznać dziś ${city.locative}`}
              </h1>

              <p className="mt-2.5 text-[15px] leading-[1.45] text-[#CBBDB4]">
                {ctx.variant === 'a'
                  ? 'Odpowiedz na 4 krótkie pytania, aby zobaczyć pasujące profile. 100% dyskrecji.'
                  : 'Bezpłatny dobór w 20 sekund bez podawania numeru telefonu.'}
              </p>

              <p className="mt-6 text-sm font-semibold text-[#F4A5AE]">
                Jaki klimat znajomości jest Ci teraz najbliższy?
              </p>

              <div className="mt-3 space-y-2.5">
                {Q1_OPTIONS.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        advanceStep(
                          opt.id,
                          () => setAnswers((prev) => ({ ...prev, intent: opt.id })),
                          2,
                        )
                      }
                      className={`tap-detent flex min-h-[54px] w-full items-center justify-between rounded-[18px] px-4 py-3.5 text-left text-[15px] font-medium ${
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
                        <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="pt-2">
              <h1 className="font-display text-[28px] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFEA]">
                Jaki przedział wieku interesuje Cię najbardziej?
              </h1>
              <p className="mt-2.5 text-[15px] leading-[1.45] text-[#CBBDB4]">
                Dopasujemy aktywne profile {city.locative} do Twojego wyboru.
              </p>

              <div className="mt-6 space-y-2.5">
                {Q2_OPTIONS.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        advanceStep(
                          opt.id,
                          () => setAnswers((prev) => ({ ...prev, age: opt.id })),
                          3,
                        )
                      }
                      className={`tap-detent flex min-h-[54px] w-full items-center justify-between rounded-[18px] px-4 py-3.5 text-left text-[15px] font-medium ${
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
                        <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="pt-2">
              <h1 className="font-display text-[28px] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFEA]">
                Kiedy najczęściej masz czas na spotkanie lub rozmowę?
              </h1>
              <p className="mt-2.5 text-[15px] leading-[1.45] text-[#CBBDB4]">
                Większość rozmów {city.locative} zaczyna się między 19:00 a 23:00.
              </p>

              <div className="mt-6 space-y-2.5">
                {Q3_OPTIONS.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        advanceStep(
                          opt.id,
                          () => setAnswers((prev) => ({ ...prev, timing: opt.id })),
                          4,
                        )
                      }
                      className={`tap-detent flex min-h-[56px] w-full items-center justify-between rounded-[18px] px-4 py-3.5 text-left text-[15px] font-medium ${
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
                        <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="pt-2">
              <h1 className="font-display text-[28px] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFEA]">
                Który styl znajomości przyciąga Cię najbardziej?
              </h1>
              <p className="mt-2.5 text-[15px] leading-[1.45] text-[#CBBDB4]">
                Wybierz klimat, który najlepiej pasuje do Twojego wieczoru.
              </p>

              <div className="mt-5 space-y-3">
                {VIBE_PERSONA_ORDER.map((id) => {
                  const p = PERSONAS[id];
                  const isSelected = selectedOption === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        advanceStep(
                          id,
                          () => setAnswers((prev) => ({ ...prev, vibe: id })),
                          'matching',
                        )
                      }
                      className={`tap-detent flex w-full items-center gap-3.5 rounded-[20px] p-3 text-left ${
                        isSelected
                          ? 'bg-[#261F1D] ring-[1.5px] ring-[#C7344B]'
                          : 'bg-[#1C1715] hover:bg-[#241E1C]'
                      }`}
                    >
                      <img
                        src={p.avatarWebp}
                        alt={p.vibeTitle}
                        width={76}
                        height={76}
                        className="h-[76px] w-[76px] shrink-0 rounded-[14px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[16px] font-semibold text-[#F5EFEA]">{p.vibeTitle}</p>
                        <p className="mt-1 text-[13px] leading-snug text-[#CBBDB4]">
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
            <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
              <span className="font-mono-tabular text-4xl font-medium tracking-[-0.02em] text-[#E2B57E]">
                {matchProgress}%
              </span>
              <h2 className="font-display mt-4 text-2xl font-medium tracking-[-0.015em] text-[#F5EFEA]">
                Dobieramy profile
              </h2>
              <p className="mt-2 max-w-[300px] text-sm text-[#CBBDB4]">{matchingBeat}</p>
              <div className="mt-6 h-[4px] w-full max-w-[260px] overflow-hidden rounded-full bg-[#2F2724]">
                <div
                  className="h-full rounded-full bg-[#C7344B]"
                  style={{ width: `${matchProgress}%` }}
                />
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="pt-1">
              <p className="text-xs font-semibold text-[#E2B57E]">
                Dopasowanie zakończone · {city.display}
              </p>

              <h1 className="font-display mt-1.5 text-[27px] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFEA]">
                3 kobiety {city.locative} pasują do Twoich odpowiedzi
              </h1>

              <p className="mt-2 text-[14px] leading-[1.45] text-[#CBBDB4]">
                Załóż bezpłatne konto, aby otworzyć pełne zdjęcia i rozpocząć dyskretną rozmowę.
              </p>

              {/* 3 Matched Profile Cards */}
              <div className="mt-5 space-y-3">
                {orderedMatches.map((p, idx) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3.5 rounded-[22px] bg-[#1C1715] p-3.5"
                  >
                    <img
                      src={p.avatarWebp}
                      alt={`${p.name}, ${p.age}`}
                      width={72}
                      height={72}
                      className="h-[72px] w-[72px] shrink-0 rounded-[16px] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[16px] font-semibold text-[#F5EFEA]">
                          {p.name}, {p.age}
                        </p>
                        <span className="font-mono-tabular shrink-0 text-xs font-medium text-[#E2B57E]">
                          {p.matchPercent}%
                        </span>
                      </div>

                      <div className="mt-0.5 flex items-center gap-2 text-xs">
                        <span className="font-medium text-[#7BC79A]">
                          {idx === 0 ? 'Aktywna teraz' : 'Online dziś'}
                        </span>
                        <span className="text-[#9E8E85]">·</span>
                        <span className="font-mono-tabular text-[#9E8E85]">{p.distanceKm}</span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-[#CBBDB4]">
                        {p.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Single Magnetic Velvet Crimson Pill CTA */}
              <div className="mt-6">
                <a
                  href={outboundUrl}
                  onClick={handleCtaClick}
                  rel="noopener noreferrer"
                  className="tap-detent flex h-[56px] w-full items-center justify-center rounded-full bg-[#C7344B] px-6 text-[16px] font-semibold text-white hover:bg-[#B2293F]"
                >
                  Odbierz darmowy dostęp
                </a>

                <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#9E8E85]">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#CBBDB4]" />
                    100% dyskrecji
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#CBBDB4]" />
                    Darmowa rejestracja 30 sek
                  </span>
                </div>

                {demoNotice && (
                  <div className="mt-4 rounded-[16px] bg-[#261F1D] p-3.5 text-left text-xs leading-relaxed text-[#CBBDB4]">
                    <p className="font-semibold text-[#E2B57E]">Tryb podglądu (brak linku BeMob)</p>
                    <p className="mt-1">
                      Wpisz swój aktywny BeMob Click URL lub Trafee Smartlink w pliku{' '}
                      <code className="font-mono-tabular text-[#F5EFEA]">
                        src/config/campaign.json
                      </code>
                      , aby przycisk przekierowywał żywy ruch.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Quiet 18+ & GDPR Institutional Footer */}
        <footer className="mt-10 border-t border-[#2F2724] pt-4 text-center text-[11px] leading-relaxed text-[#9E8E85]">
          <p>
            Serwis wyłącznie dla osób pełnoletnich (18+). Blisko prezentuje przykładowe profile i
            kieruje do zweryfikowanych partnerskich platform randkowych dopasowanych do Twoich
            preferencji.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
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
          <p className="mt-2 text-[#9E8E85]/80">© 2026 Blisko · Zgodność z RODO (UE)</p>
        </footer>
      </div>

      <LegalModal tab={legalTab} onClose={() => setLegalTab(null)} />
    </div>
  );
}
