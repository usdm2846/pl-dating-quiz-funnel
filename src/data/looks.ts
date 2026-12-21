// Illustrative photos for the pre-lander (generated, not real users).
// The hero shown on step 1 is picked per creative: ?look=<id> wins, then
// ?name=<persona name> (or the banner map in campaign.json), else DEFAULT_LOOK.
// Keep the id/name map in sync with the preload script in index.html.

export type LookId = 'klaudia' | 'kasia' | 'karolina' | 'city' | 'mature' | 'cafe';

export interface Look {
  id: LookId;
  /** 1080×1920 hero, used full-bleed on step 1. */
  image: string;
  /** 640×1138 card, used in the carousel and on the result card. */
  card: string;
  /** object-position that keeps the face clear of the bottom-aligned UI. */
  focus: string;
  vibeTitle: string;
  vibeSubtitle: string;
  /** Result copy. `loc` is a locative phrase such as "w Warszawie". */
  resultText: (loc: string) => string;
}

const asset = (id: LookId) => ({
  image: `/assets/looks/${id}.webp`,
  card: `/assets/looks/${id}-card.webp`,
});

export const LOOKS: Record<LookId, Look> = {
  klaudia: {
    id: 'klaudia',
    ...asset('klaudia'),
    focus: '50% 18%',
    vibeTitle: 'Noc w mieście',
    vibeSubtitle: 'Koktajle, flirt i zobaczymy, co dalej',
    resultText: (loc) =>
      `Koktajl, dobra muzyka i flirt bez planu na resztę nocy. Sprawdź, kto ${loc} szuka dziś tego samego.`,
  },
  karolina: {
    id: 'karolina',
    ...asset('karolina'),
    focus: '50% 30%',
    vibeTitle: 'Spontan po pracy',
    vibeSubtitle: 'Drink na mieście, zero planów',
    resultText: (loc) =>
      `Szybki drink po pracy, który może zamienić się w cały wieczór. Zobacz, kto ${loc} ma dziś czas.`,
  },
  city: {
    id: 'city',
    ...asset('city'),
    focus: '50% 30%',
    vibeTitle: 'Spacer po Starym Mieście',
    vibeSubtitle: 'Romantycznie, bez pośpiechu',
    resultText: (loc) =>
      `Wieczorny spacer i rozmowa, która sama się klei. Poznaj osoby ${loc}, które lubią takie randki.`,
  },
  mature: {
    id: 'mature',
    ...asset('mature'),
    focus: '50% 14%',
    vibeTitle: 'Wino przy świecach',
    vibeSubtitle: 'Kameralnie, z klasą',
    resultText: (loc) =>
      `Kieliszek wina, dobra kolacja i ktoś, kto wie, czego chce. Sprawdź, kto ${loc} szuka dojrzałej znajomości.`,
  },
  cafe: {
    id: 'cafe',
    ...asset('cafe'),
    focus: '50% 22%',
    vibeTitle: 'Kawa, która się przeciąga',
    vibeSubtitle: 'Na luzie, w ciągu dnia',
    resultText: (loc) =>
      `Jedna kawa, a potem druga — bez presji i bez nudy. Zobacz, kto ${loc} ma ochotę na luźne spotkanie.`,
  },
  kasia: {
    id: 'kasia',
    ...asset('kasia'),
    focus: '50% 6%',
    vibeTitle: 'Flirt na czacie',
    vibeSubtitle: 'Najpierw pisanie, potem zobaczymy',
    resultText: (loc) =>
      `Najpierw kilka wiadomości, potem może spotkanie. Zobacz, kto ${loc} lubi zaczynać od rozmowy.`,
  },
};

export const DEFAULT_LOOK: LookId = 'klaudia';

/** Carousel order after the lead look. */
const LOOK_ORDER: LookId[] = ['klaudia', 'karolina', 'city', 'mature', 'cafe', 'kasia'];

/** Persona names used in push creatives → the look that matches their face or mood. */
const NAME_TO_LOOK: Record<string, LookId> = {
  klaudia: 'klaudia',
  kasia: 'kasia',
  karolina: 'karolina',
  wiktoria: 'karolina',
  agnieszka: 'mature',
  maja: 'cafe',
  natalia: 'cafe',
};

function normalizeKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ł/g, 'l')
    .trim();
}

export function resolveLeadLook(look: string | null, name: string | null): Look {
  if (look) {
    const key = normalizeKey(look) as LookId;
    if (key in LOOKS) return LOOKS[key];
  }
  if (name) {
    const mapped = NAME_TO_LOOK[normalizeKey(name)];
    if (mapped) return LOOKS[mapped];
  }
  return LOOKS[DEFAULT_LOOK];
}

export function orderedLooks(leadId: LookId): Look[] {
  return [leadId, ...LOOK_ORDER.filter((id) => id !== leadId)].map((id) => LOOKS[id]);
}
