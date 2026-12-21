// Illustrative editorial portraits for the full-screen story flow.
// The hero shown on step 1 is picked per creative: ?look=<id> wins, then
// ?name=<persona name> (or the banner map in campaign.json), else DEFAULT_LOOK.
// Keep the id/name map in sync with the preload script in index.html.

export type LookId = 'klaudia' | 'kasia' | 'karolina' | 'city' | 'mature' | 'cafe';
export type AgeBucket = '24-29' | '30-36' | '37-44';

export interface Look {
  id: LookId;
  /** 1080x1920 hero, used full-bleed on step 1. */
  image: string;
  /** 640x1138 card, used in the carousel and on the result card. */
  card: string;
  /** object-position that keeps the face clear of the bottom-aligned UI. */
  focus: string;
  ageBucket: AgeBucket;
  ageBadge: string;
  /** Crisp 1-line atmospheric badge shown on the result photo. */
  badge: string;
  vibeTitle: string;
  vibeSubtitle: string;
  /** Short 2-line result copy. `loc` is a locative phrase such as "w Warszawie". */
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
    ageBucket: '24-29',
    ageBadge: '24–29 lat',
    badge: 'Półmrok i chemia',
    vibeTitle: 'Koktajl i czysta chemia',
    vibeSubtitle: 'Dwa drinki i zero planu na resztę nocy',
    resultText: (loc) =>
      `Dwa koktajle, półmrok i chemia bez gadania. Zobacz kobiety ${loc} na dziś.`,
  },
  karolina: {
    id: 'karolina',
    ...asset('karolina'),
    focus: '50% 30%',
    ageBucket: '30-36',
    ageBadge: '30–36 lat',
    badge: 'Spontan po 18:00',
    vibeTitle: 'Drink po pracy i iskra',
    vibeSubtitle: 'Jeden drink, reszta wyjdzie sama',
    resultText: (loc) =>
      `Koniec pracy, czas na spontan. Zobacz pewne siebie kobiety ${loc} na drinka.`,
  },
  city: {
    id: 'city',
    ...asset('city'),
    focus: '50% 30%',
    ageBucket: '30-36',
    ageBadge: '30–36 lat',
    badge: 'Spacer wśród świateł',
    vibeTitle: 'Spacer i prawdziwa iskra',
    vibeSubtitle: 'Ciepły uśmiech, długa rozmowa i nic na siłę',
    resultText: (loc) =>
      `Rozmowa, która klei się od pierwszej minuty. Zobacz otwarte kobiety ${loc}.`,
  },
  mature: {
    id: 'mature',
    ...asset('mature'),
    focus: '50% 28%',
    ageBucket: '37-44',
    ageBadge: '37–45+ lat',
    badge: 'Dojrzałe 35+ · z klasą',
    vibeTitle: 'Wino i zero gierek',
    vibeSubtitle: 'Kameralny stolik, klasa i pełna dyskrecja',
    resultText: (loc) =>
      `Kieliszek wina, klasa i zero zbędnych gierek. Zobacz dojrzałe profile ${loc}.`,
  },
  cafe: {
    id: 'cafe',
    ...asset('cafe'),
    focus: '50% 30%',
    ageBucket: '24-29',
    ageBadge: '24–29 lat',
    badge: 'Śmiech przy kawie',
    vibeTitle: 'Kawa, śmiech i coś więcej',
    vibeSubtitle: 'Jedno latte, dużo śmiechu i zero nudy',
    resultText: (loc) =>
      `Zaczyna się od luźnej kawy, a kończy planem na wieczór. Profile ${loc}.`,
  },
  kasia: {
    id: 'kasia',
    ...asset('kasia'),
    focus: '50% 6%',
    ageBucket: '24-29',
    ageBadge: '24–29 lat',
    badge: 'Ciepły wieczór w domu',
    vibeTitle: 'Ciepły flirt z kanapy',
    vibeSubtitle: 'Naturalnie, po ludzku i bez żadnego spięcia',
    resultText: (loc) =>
      `Zero pozerstwa, tylko naturalna rozmowa i flirt. Aktywne kobiety ${loc}.`,
  },
};

export const DEFAULT_LOOK: LookId = 'klaudia';

const LOOK_ORDER: LookId[] = ['klaudia', 'karolina', 'city', 'mature', 'cafe', 'kasia'];

/** Persona names & direct look keys used in push creatives -> look that matches their face/mood. */
const NAME_TO_LOOK: Record<string, LookId> = {
  klaudia: 'klaudia',
  kasia: 'kasia',
  karolina: 'karolina',
  city: 'city',
  mature: 'mature',
  cafe: 'cafe',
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
    const key = normalizeKey(name);
    if (key in LOOKS) return LOOKS[key as LookId];
    const mapped = NAME_TO_LOOK[key];
    if (mapped) return LOOKS[mapped];
  }
  return LOOKS[DEFAULT_LOOK];
}

export function orderedLooks(leadId: LookId): Look[] {
  return [leadId, ...LOOK_ORDER.filter((id) => id !== leadId)].map((id) => LOOKS[id]);
}

/**
 * Age-smart & intent-smart carousel ordering so Step 3 immediately reflects
 * the visitor's Step 1 & Step 2 answers (e.g. picking 37-45+ puts `mature` #1).
 */
export function orderedLooksForQuiz(leadId: LookId, age: string, intent: string): Look[] {
  let baseOrder: LookId[];

  if (age === '37-44') {
    baseOrder =
      intent === 'casual'
        ? ['mature', 'karolina', 'city', 'klaudia', 'cafe', 'kasia']
        : ['mature', 'city', 'karolina', 'klaudia', 'cafe', 'kasia'];
  } else if (age === '30-36') {
    baseOrder =
      intent === 'serious'
        ? ['city', 'karolina', 'mature', 'cafe', 'klaudia', 'kasia']
        : ['karolina', 'city', 'klaudia', 'mature', 'cafe', 'kasia'];
  } else if (age === '24-29') {
    if (intent === 'flirt') {
      baseOrder = ['kasia', 'klaudia', 'cafe', 'karolina', 'city', 'mature'];
    } else if (intent === 'serious') {
      baseOrder = ['cafe', 'city', 'kasia', 'klaudia', 'karolina', 'mature'];
    } else {
      baseOrder = ['klaudia', 'kasia', 'cafe', 'karolina', 'city', 'mature'];
    }
    // Preserve push creative continuity if the lead photo belongs to 24-29
    if (LOOKS[leadId].ageBucket === '24-29') {
      baseOrder = [leadId, ...baseOrder.filter((id) => id !== leadId)];
    }
  } else {
    // 'any' or empty: preserve lead creative #1, order remaining by intent
    const intentRest: LookId[] =
      intent === 'flirt'
        ? ['kasia', 'klaudia', 'karolina', 'cafe', 'mature', 'city']
        : intent === 'serious'
          ? ['city', 'cafe', 'mature', 'karolina', 'kasia', 'klaudia']
          : intent === 'casual'
            ? ['klaudia', 'karolina', 'mature', 'kasia', 'cafe', 'city']
            : LOOK_ORDER;
    baseOrder = [leadId, ...intentRest.filter((id) => id !== leadId)];
  }

  // Deduplicate cleanly while preserving priority order
  const unique = Array.from(new Set(baseOrder));
  return unique.map((id) => LOOKS[id]);
}
