export type PersonaId =
  | 'kasia'
  | 'agnieszka'
  | 'klaudia'
  | 'maja'
  | 'karolina'
  | 'natalia'
  | 'wiktoria';

export interface Persona {
  id: PersonaId;
  name: string;
  genitiveName: string;
  age: number;
  ageGroup: '24-29' | '30-36' | '37-44';
  distanceKm: string;
  photoCount: number;
  avatarWebp: string;
  heroBannerWebp: string;
  vibeTitle: string;
  vibeSubtitle: string;
  bio: string;
}

export interface MatchedPersona extends Persona {
  displayMatchPercent: number;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  kasia: {
    id: 'kasia',
    name: 'Kasia',
    genitiveName: 'Kasi',
    age: 26,
    ageGroup: '24-29',
    distanceKm: '1,8 km',
    photoCount: 4,
    avatarWebp: '/assets/personas/kasia_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_t1_kasia_selfie.webp',
    vibeTitle: 'Na pełnym luzie',
    vibeSubtitle: 'Bez spięcia, normalna rozmowa i lekki flirt',
    bio: 'Nudzę się dziś w domu. Pogadajmy na luzie, byle nie samo „hej, co tam” ;)',
  },
  agnieszka: {
    id: 'agnieszka',
    name: 'Agnieszka',
    genitiveName: 'Agnieszki',
    age: 39,
    ageGroup: '37-44',
    distanceKm: '2,6 km',
    photoCount: 5,
    avatarWebp: '/assets/personas/agnieszka_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_t2_agnieszka_evening.webp',
    vibeTitle: 'Konkret, bez gierek',
    vibeSubtitle: 'Dojrzała kobieta, pełna dyskrecja i spotkanie na żywo',
    bio: 'Nie mam czasu na tygodnie pisania. Kawa albo wino, konkret i pełna dyskrecja.',
  },
  klaudia: {
    id: 'klaudia',
    name: 'Klaudia',
    genitiveName: 'Klaudii',
    age: 29,
    ageGroup: '24-29',
    distanceKm: '2,2 km',
    photoCount: 4,
    avatarWebp: '/assets/personas/klaudia_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_t3_klaudia_evening.webp',
    vibeTitle: 'Wieczór z pazurem',
    vibeSubtitle: 'Pełna dyskrecja, iskra i spontaniczny wypad na drinka',
    bio: 'Lubię spontaniczne wieczory, dobrego drinka i facetów, którzy nie boją się zagadać.',
  },
  maja: {
    id: 'maja',
    name: 'Maja',
    genitiveName: 'Mai',
    age: 30,
    ageGroup: '30-36',
    distanceKm: '2,1 km',
    photoCount: 3,
    avatarWebp: '/assets/personas/maja_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_a1_maja_winebar.webp',
    vibeTitle: 'Kawa albo wino',
    vibeSubtitle: 'Kameralna knajpka, luz i zero pośpiechu',
    bio: 'Wolny wieczór i zero planów. Znasz jakąś fajną knajpkę w okolicy, czy mam wybrać ja?',
  },
  karolina: {
    id: 'karolina',
    name: 'Karolina',
    genitiveName: 'Karoliny',
    age: 31,
    ageGroup: '30-36',
    distanceKm: '2,8 km',
    photoCount: 4,
    avatarWebp: '/assets/personas/karolina_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_b1_karolina_balcony.webp',
    vibeTitle: 'Spontan na mieście',
    vibeSubtitle: 'Szybkie wyjście po pracy, drink i zero nudy',
    bio: 'Wolę godzinę na żywo niż tydzień pisania. Jeśli masz pomysł na wieczór, daj znać.',
  },
  natalia: {
    id: 'natalia',
    name: 'Natalia',
    genitiveName: 'Natalii',
    age: 27,
    ageGroup: '24-29',
    distanceKm: '3,4 km',
    photoCount: 3,
    avatarWebp: '/assets/personas/natalia_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_c1_natalia_window.webp',
    vibeTitle: 'Spokojnie, blisko',
    vibeSubtitle: 'Ciepły wieczór, normalna rozmowa i zero spięcia',
    bio: 'Dziś zamiast klubu wolę koc, dobre wino i fajną rozmowę z kimś z okolicy.',
  },
  wiktoria: {
    id: 'wiktoria',
    name: 'Wiktoria',
    genitiveName: 'Wiktorii',
    age: 33,
    ageGroup: '30-36',
    distanceKm: '1,9 km',
    photoCount: 4,
    avatarWebp: '/assets/personas/wiktoria_avatar.webp',
    heroBannerWebp: '/assets/banners/banner_d1_wiktoria_bistro.webp',
    vibeTitle: 'Kameralny wieczór',
    vibeSubtitle: 'Dobre towarzystwo, dystans do siebie i pełna dyskrecja',
    bio: 'Najpierw wino i dobra rozmowa, reszta wyjdzie w praniu. Pełna dyskrecja.',
  },
};

export const VIBE_PERSONA_ORDER: PersonaId[] = ['kasia', 'klaudia', 'agnieszka'];

export function resolvePersonaByName(rawName: string | null | undefined): Persona {
  if (!rawName) return PERSONAS.kasia;
  const key = rawName.trim().toLowerCase() as PersonaId;
  return PERSONAS[key] ?? PERSONAS.kasia;
}

const DESCENDING_SCORES = [98, 95, 92] as const;

export function buildOrderedMatches(
  leadId: PersonaId,
  vibeId: PersonaId | null,
  ageChoice: string | null,
): MatchedPersona[] {
  const ordered: PersonaId[] = [];
  const lead = PERSONAS[leadId];

  const leadMatchesAge =
    !ageChoice || ageChoice === 'any' || lead.ageGroup === ageChoice;

  if (leadMatchesAge) {
    ordered.push(leadId);
  }

  if (vibeId && !ordered.includes(vibeId)) {
    ordered.push(vibeId);
  }

  let agePreferredPool: PersonaId[] = ['kasia', 'klaudia', 'agnieszka', 'karolina', 'wiktoria'];
  if (ageChoice === '37-44') {
    agePreferredPool = ['agnieszka', 'wiktoria', 'karolina', 'maja', 'klaudia'];
  } else if (ageChoice === '30-36') {
    agePreferredPool = ['karolina', 'wiktoria', 'maja', 'agnieszka', 'klaudia'];
  } else if (ageChoice === '24-29') {
    agePreferredPool = ['kasia', 'klaudia', 'natalia', 'karolina', 'maja'];
  }

  for (const candidate of agePreferredPool) {
    if (ordered.length >= 3) break;
    if (!ordered.includes(candidate)) {
      ordered.push(candidate);
    }
  }

  if (!ordered.includes(leadId) && ordered.length < 3) {
    ordered.push(leadId);
  }

  return ordered.slice(0, 3).map((id, idx) => ({
    ...PERSONAS[id],
    displayMatchPercent: DESCENDING_SCORES[idx] ?? 91,
  }));
}
