import { X } from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'cookies' | 'contact' | null;

interface LegalModalProps {
  tab: LegalTab;
  onClose: () => void;
}

const LEGAL_COPY: Record<Exclude<LegalTab, null>, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Polityka prywatności (RODO)',
    paragraphs: [
      'Serwis Blisko służy do wstępnego dopasowania preferencji użytkownika oraz przekierowania do zewnętrznych partnerskich platform randkowych przeznaczonych wyłącznie dla osób pełnoletnich (18+).',
      'Nie zbieramy w tym formularzu Twojego imienia, adresu e-mail ani numeru telefonu. Wybory dokonane w quizie są przetwarzane wyłącznie lokalnie w przeglądarce w celu dopasowania rekomendacji.',
      'Po przejściu na zewnętrzną platformę partnerską administratorem danych osobowych staje się operator tej platformy zgodnie z jej polityką prywatności i przepisami RODO (UE 2016/679).',
    ],
  },
  terms: {
    title: 'Regulamin serwisu (18+)',
    paragraphs: [
      'Korzystanie z serwisu Blisko jest bezpłatne i dozwolone wyłącznie dla osób, które ukończyły 18 lat.',
      'Prezentowane profile i opisy mają charakter poglądowy oraz ilustracyjny, aby ułatwić wybór preferowanego typu znajomości przed rejestracją na partnerskiej platformie randkowej.',
      'Serwis Blisko otrzymuje wynagrodzenie afiliacyjne z tytułu bezpłatnych rejestracji na polecanych portalach partnerskich. Nie wpływa to na koszt korzystania z serwisu dla użytkownika.',
    ],
  },
  cookies: {
    title: 'Polityka cookies',
    paragraphs: [
      'Używamy wyłącznie niezbędnych parametrów technicznych i analitycznych (np. identyfikatora kampanii i miasta przekazanego z linku), aby poprawnie wyświetlić lokalizację oraz zmierzyć skuteczność kampanii.',
      'Możesz w dowolnym momencie wyłączyć obsługę plików cookies w ustawieniach swojej przeglądarki internetowej.',
    ],
  },
  contact: {
    title: 'Kontakt i zgłoszenia',
    paragraphs: [
      'W sprawach związanych z działaniem serwisu, ochroną prywatności (RODO) lub współpracą prosimy o kontakt z zespołem administracji: kontakt@blisko-pl.example.',
      'Odpowiadamy na zgłoszenia w dni robocze w ciągu 48 godzin.',
    ],
  },
};

export function LegalModal({ tab, onClose }: LegalModalProps) {
  if (!tab) return null;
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
          <h2 id="legal-modal-title" className="font-display text-xl font-medium tracking-[-0.015em]">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#261F1D] text-[#CBBDB4] hover:text-[#F5EFEA]"
          >
            <X className="h-4 w-4" />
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
