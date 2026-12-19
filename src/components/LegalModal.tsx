import { useEffect } from 'react';
import { getSupportEmail } from '../lib/tracking';

export type LegalTab = 'privacy' | 'terms' | 'cookies' | 'contact' | null;

interface LegalModalProps {
  tab: LegalTab;
  onClose: () => void;
}

export function LegalModal({ tab, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!tab) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [tab, onClose]);

  if (!tab) return null;

  const email = getSupportEmail();

  const LEGAL_COPY: Record<Exclude<LegalTab, null>, { title: string; paragraphs: string[] }> = {
    privacy: {
      title: 'Polityka prywatności (RODO)',
      paragraphs: [
        'Serwis Blisko służy do wstępnego dopasowania preferencji użytkownika oraz przekierowania do zewnętrznych partnerskich platform randkowych przeznaczonych wyłącznie dla osób pełnoletnich (18+).',
        'W tym formularzu nie zbieramy Twojego imienia, adresu e-mail ani numeru telefonu. Wybory dokonane w quizie są przetwarzane wyłącznie lokalnie w przeglądarce.',
        'Po przejściu na zewnętrzną platformę partnerską administratorem danych osobowych staje się operator wybranej platformy zgodnie z jej polityką prywatności i przepisami RODO (UE 2016/679).',
      ],
    },
    terms: {
      title: 'Regulamin serwisu (18+)',
      paragraphs: [
        'Korzystanie z serwisu Blisko jest bezpłatne i dozwolone wyłącznie dla osób, które ukończyły 18 lat.',
        'Prezentowane profile, opisy i zdjęcia mają charakter poglądowy oraz ilustracyjny, aby ułatwić wybór preferowanego typu znajomości przed rejestracją na partnerskiej platformie randkowej.',
        'Serwis Blisko jest wydawcą afiliacyjnym i otrzymuje wynagrodzenie za bezpłatne rejestracje użytkowników na polecanych portalach partnerskich.',
      ],
    },
    cookies: {
      title: 'Polityka cookies',
      paragraphs: [
        'Serwis wykorzystuje niezbędne parametry techniczne URL (np. identyfikator kampanii oraz lokalizację) do poprawnego wyświetlenia strony oraz rozliczenia kampanii reklamowych.',
        'Możesz w dowolnym momencie ograniczyć lub wyłączyć obsługę plików cookies w ustawieniach swojej przeglądarki.',
      ],
    },
    contact: {
      title: 'Kontakt i zgłoszenia',
      paragraphs: [
        `W sprawach związanych z działaniem serwisu, ochroną prywatności (RODO) lub zgłoszeniami prosimy o kontakt: ${email}.`,
        'Odpowiadamy na zgłoszenia w dni robocze w ciągu 48 godzin.',
      ],
    },
  };

  const content = LEGAL_COPY[tab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[24px] bg-[#1C1715] p-6 text-[#F5EFEA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="legal-modal-title" className="font-display text-xl font-bold">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#261F1D] text-[#CBBDB4] hover:text-[#F5EFEA]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBBDB4]">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="tap-detent mt-6 w-full rounded-full bg-[#261F1D] py-3 text-sm font-semibold text-[#F5EFEA] hover:bg-[#322926]"
        >
          Rozumiem
        </button>
      </div>
    </div>
  );
}
