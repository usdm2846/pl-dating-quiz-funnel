export type PersonaId =
  | 'kasia'
  | 'agnieszka'
  | 'klaudia'
  | 'maja'
  | 'karolina'
  | 'natalia'
  | 'wiktoria';

export type AudienceSegment =
  | 'ЦА-1: Raw Phone Selfie (25-42)'
  | 'ЦА-2: Dojrzałe 35+ (35-55+)'
  | 'ЦА-3: Bold Evening Flirt (25-48)'
  | 'ЦА-4: Warm Local Date (28-50)';

export interface Persona {
  id: PersonaId;
  name: string;
  age: number;
  ageGroup: '24-29' | '30-36' | '37-44';
  distanceKm: string;
  matchPercent: number;
  avatarWebp: string;
  vibeTitle: string;
  vibeSubtitle: string;
  bio: string;
  segmentLabel: string;
}

export interface PushCreativeSpec {
  id: string;
  round: 'Round 1 (Launch 4 ЦА)' | 'Round 2 (Day-4 Refresh)';
  segment: AudienceSegment;
  angle: string;
  personaId: PersonaId;
  title: string;
  description: string;
  keywordsUsed: string[];
  iconFile: string;
  bannerFile: string;
  iconPreview: string;
  bannerPreview: string;
  queryParams: string;
  variant: 'a' | 'b';
  whyItConverts: string;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  kasia: {
    id: 'kasia',
    name: 'Kasia',
    age: 26,
    ageGroup: '24-29',
    distanceKm: '1.8 km',
    matchPercent: 97,
    avatarWebp: '/assets/personas/kasia_avatar.webp',
    vibeTitle: 'Swobodnie i naturalnie',
    vibeSubtitle: 'Zero sztywności, luźny czat i spontaniczny flirt',
    bio: 'Wolne popołudnie w domu, chętnie z kimś popiszę bez zobowiązań.',
    segmentLabel: 'Naturalne selfie',
  },
  agnieszka: {
    id: 'agnieszka',
    name: 'Agnieszka',
    age: 39,
    ageGroup: '37-44',
    distanceKm: '2.6 km',
    matchPercent: 95,
    avatarWebp: '/assets/personas/agnieszka_avatar.webp',
    vibeTitle: 'Konkret bez gier',
    vibeSubtitle: 'Dojrzała rozmowa, 100% dyskrecji i jasne zasady',
    bio: 'Wiem, czego szukam. Cenię dyskrecję, kulturę i spotkanie na żywo.',
    segmentLabel: 'Dojrzała 35+',
  },
  klaudia: {
    id: 'klaudia',
    name: 'Klaudia',
    age: 29,
    ageGroup: '24-29',
    distanceKm: '2.2 km',
    matchPercent: 96,
    avatarWebp: '/assets/personas/klaudia_avatar.webp',
    vibeTitle: 'Wieczorny flirt',
    vibeSubtitle: '100% dyskrecji, chemia i plan na dzisiejszy wieczór',
    bio: 'Mam ochotę na niezobowiązujący wieczór i dobrą chemię bez presji.',
    segmentLabel: 'Wieczorny flirt',
  },
  maja: {
    id: 'maja',
    name: 'Maja',
    age: 28,
    ageGroup: '24-29',
    distanceKm: '2.1 km',
    matchPercent: 94,
    avatarWebp: '/assets/personas/maja_avatar.webp',
    vibeTitle: 'Wieczór przy winie',
    vibeSubtitle: 'Kameralny bar, swobodna rozmowa i lekki flirt',
    bio: 'Mam wolny wieczór i ochotę na dobrą rozmowę przy lampce wina.',
    segmentLabel: 'Kameralna randka',
  },
  karolina: {
    id: 'karolina',
    name: 'Karolina',
    age: 31,
    ageGroup: '30-36',
    distanceKm: '2.8 km',
    matchPercent: 93,
    avatarWebp: '/assets/personas/karolina_avatar.webp',
    vibeTitle: 'Wyjście na miasto',
    vibeSubtitle: 'Spontaniczny plan i energia po zmroku',
    bio: 'Lubię konkretne propozycje zamiast tygodni pisania bez celu.',
    segmentLabel: 'Miasto po zmroku',
  },
  natalia: {
    id: 'natalia',
    name: 'Natalia',
    age: 27,
    ageGroup: '24-29',
    distanceKm: '3.4 km',
    matchPercent: 91,
    avatarWebp: '/assets/personas/natalia_avatar.webp',
    vibeTitle: 'Spokojna rozmowa',
    vibeSubtitle: 'Ciepły wieczór bez pośpiechu i zbędnych deklaracji',
    bio: 'Dziś spokojniej w domu, chętnie poznam kogoś z okolicy.',
    segmentLabel: 'Blisko Ciebie',
  },
  wiktoria: {
    id: 'wiktoria',
    name: 'Wiktoria',
    age: 33,
    ageGroup: '30-36',
    distanceKm: '1.9 km',
    matchPercent: 94,
    avatarWebp: '/assets/personas/wiktoria_avatar.webp',
    vibeTitle: 'Kolacja w bistro',
    vibeSubtitle: 'Dobre towarzystwo, dyskrecja i poczucie humoru',
    bio: 'Cenię poczucie humoru, dyskrecję i swobodną atmosferę na żywo.',
    segmentLabel: 'Dyskretna znajomość',
  },
};

export const VIBE_PERSONA_ORDER: PersonaId[] = ['kasia', 'klaudia', 'agnieszka'];

export function resolvePersonaByName(rawName: string | null | undefined): Persona {
  if (!rawName) return PERSONAS.kasia;
  const key = rawName.trim().toLowerCase() as PersonaId;
  return PERSONAS[key] ?? PERSONAS.kasia;
}

export function buildOrderedMatches(
  leadId: PersonaId,
  vibeId: PersonaId | null,
  ageChoice: string | null,
): Persona[] {
  const ordered: PersonaId[] = [leadId];

  if (vibeId && !ordered.includes(vibeId)) {
    ordered.push(vibeId);
  }

  let agePreferredPool: PersonaId[] = ['klaudia', 'agnieszka', 'maja', 'kasia', 'wiktoria', 'karolina'];
  if (ageChoice === '37-44') {
    agePreferredPool = ['agnieszka', 'wiktoria', 'karolina', 'maja', 'klaudia'];
  } else if (ageChoice === '30-36') {
    agePreferredPool = ['karolina', 'wiktoria', 'agnieszka', 'klaudia', 'maja'];
  } else if (ageChoice === '24-29') {
    agePreferredPool = ['kasia', 'klaudia', 'maja', 'natalia', 'karolina'];
  }

  for (const candidate of agePreferredPool) {
    if (ordered.length >= 3) break;
    if (!ordered.includes(candidate)) {
      ordered.push(candidate);
    }
  }

  return ordered.slice(0, 3).map((id) => PERSONAS[id]);
}

export const PUSH_CREATIVES: PushCreativeSpec[] = [
  {
    id: 'T1',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Raw Amateur Selfie + Free Flirt',
    personaId: 'kasia',
    title: 'Kasia (26) napisała do Ciebie',
    description: 'Darmowy czat i flirt bez zobowiązań',
    keywordsUsed: ['darmowy', 'flirt', 'bez zobowiązań'],
    iconFile: 'creatives/propellerads/icons/kasia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_t1_kasia_selfie_720x480.jpg',
    iconPreview: '/assets/personas/kasia_avatar.webp',
    bannerPreview: '/assets/banners/banner_t1_kasia_selfie.webp',
    queryParams: '?city={city}&name=Kasia&v=a&c=t1',
    variant: 'a',
    whyItConverts: 'Сырое аматорское селфи на телефон без боке воспринимается как реальное сообщение от соседки, а не баннер -> максимальный CTR 2.5%-3.5%.',
  },
  {
    id: 'T2',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-2: Dojrzałe 35+ (35-55+)',
    angle: 'Mature 35+ Geo + Discretion',
    personaId: 'agnieszka',
    title: '{city}: dojrzałe kobiety',
    description: 'Agnieszka (39) szuka kontaktu blisko',
    keywordsUsed: ['{city}', 'dojrzałe kobiety', 'blisko'],
    iconFile: 'creatives/propellerads/icons/agnieszka_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_t2_agnieszka_evening_720x480.jpg',
    iconPreview: '/assets/personas/agnieszka_avatar.webp',
    bannerPreview: '/assets/banners/banner_t2_agnieszka_evening.webp',
    queryParams: '?city={city}&name=Agnieszka&v=b&c=t2',
    variant: 'b',
    whyItConverts: 'Бьёт в золотую ЦА Польши 35-55+: мужчины старшего возраста не верят 22-летним моделям, но охотно регистрируются у реальной 39-летней польки (eCPL $1.50-$2.20).',
  },
  {
    id: 'T3',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-3: Bold Evening Flirt (25-48)',
    angle: 'Spicy SFW Glamour + 100% Discretion',
    personaId: 'klaudia',
    title: 'Klaudia (29): wolny wieczór?',
    description: '100% dyskrecji, bez zbędnych deklaracji',
    keywordsUsed: ['100% dyskrecji', 'wolny wieczór', 'bez deklaracji'],
    iconFile: 'creatives/propellerads/icons/klaudia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_t3_klaudia_evening_720x480.jpg',
    iconPreview: '/assets/personas/klaudia_avatar.webp',
    bannerPreview: '/assets/banners/banner_t3_klaudia_evening.webp',
    queryParams: '?city={city}&name=Klaudia&v=a&c=t3',
    variant: 'a',
    whyItConverts: 'Яркое вечернее селфи со вспышкой в алом платье (проходит Mainstream без бана) + главный триггер польского casual-рынка «100% dyskrecji».',
  },
  {
    id: 'T4',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Local Geo-Match + Free Access',
    personaId: 'maja',
    title: '{city}: 3 nowe profile',
    description: 'Maja (28) czeka na darmowe dopasowanie',
    keywordsUsed: ['{city}', 'darmowe', 'dopasowanie'],
    iconFile: 'creatives/propellerads/icons/maja_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_a1_maja_winebar_720x480.jpg',
    iconPreview: '/assets/personas/maja_avatar.webp',
    bannerPreview: '/assets/banners/banner_a1_maja_winebar.webp',
    queryParams: '?city={city}&name=Maja&v=b&c=t4',
    variant: 'b',
    whyItConverts: 'Тёплый винный лайфстайл + слово «darmowe» (высокий поисковый интент в PL) дают стабильно высокий пробой квиза (LP CTR 55%+).',
  },
  {
    id: 'R1',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Local Evening Balcony',
    personaId: 'karolina',
    title: '{city}: wolny wieczór?',
    description: 'Karolina (31) jest teraz blisko Ciebie',
    keywordsUsed: ['{city}', 'blisko Ciebie'],
    iconFile: 'creatives/propellerads/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_b1_karolina_balcony_720x480.jpg',
    iconPreview: '/assets/personas/karolina_avatar.webp',
    bannerPreview: '/assets/banners/banner_b1_karolina_balcony.webp',
    queryParams: '?city={city}&name=Karolina&v=b&c=r1',
    variant: 'b',
    whyItConverts: 'Замена на День 4 для вайтлист-зон на вечерний прайм-тайм (19:00-23:30 CET).',
  },
  {
    id: 'R2',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Cozy Home Evening',
    personaId: 'natalia',
    title: 'Natalia (27): wino dziś?',
    description: 'Nie chcę spędzać tego wieczoru sama',
    keywordsUsed: ['wino dziś', 'wieczór'],
    iconFile: 'creatives/propellerads/icons/natalia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_c1_natalia_window_720x480.jpg',
    iconPreview: '/assets/personas/natalia_avatar.webp',
    bannerPreview: '/assets/banners/banner_c1_natalia_window.webp',
    queryParams: '?city={city}&name=Natalia&v=a&c=r2',
    variant: 'a',
    whyItConverts: 'Домашний уютный образ «девушки по соседству» для поддержания CTR после выгорания T1.',
  },
  {
    id: 'R3',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-2: Dojrzałe 35+ (35-55+)',
    angle: 'Discreet Bistro Match',
    personaId: 'wiktoria',
    title: 'Masz 3 nowe dopasowania',
    description: 'Wiktoria (33) ceni konkret i dyskrecję',
    keywordsUsed: ['dopasowania', 'dyskrecję'],
    iconFile: 'creatives/propellerads/icons/wiktoria_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_d1_wiktoria_bistro_720x480.jpg',
    iconPreview: '/assets/personas/wiktoria_avatar.webp',
    bannerPreview: '/assets/banners/banner_d1_wiktoria_bistro.webp',
    queryParams: '?city={city}&name=Wiktoria&v=b&c=r3',
    variant: 'b',
    whyItConverts: 'Прямой мост к квизу для аудитории 30-45 с упором на дискретность и конкретику.',
  },
  {
    id: 'R4',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-3: Bold Evening Flirt (25-48)',
    angle: 'Going Out Urgency',
    personaId: 'karolina',
    title: 'Karolina (31) jest blisko',
    description: 'Napiszesz, zanim wyjdę z domu?',
    keywordsUsed: ['blisko', 'wieczór'],
    iconFile: 'creatives/propellerads/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_a2_karolina_lounge_720x480.jpg',
    iconPreview: '/assets/personas/karolina_avatar.webp',
    bannerPreview: '/assets/banners/banner_a2_karolina_lounge.webp',
    queryParams: '?city={city}&name=Karolina&v=a&c=r4',
    variant: 'a',
    whyItConverts: 'Мягкая вечерняя срочность («напишешь, пока я не вышла из дома?») для удержания высокого CTR.',
  },
];
