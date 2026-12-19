import type { PersonaId } from './personas';

export type AudienceSegment =
  | 'ЦА-1: Raw Phone Selfie (25-42)'
  | 'ЦА-2: Dojrzałe 35+ (35-55+)'
  | 'ЦА-3: Bold Evening Flirt (25-48)'
  | 'ЦА-4: Warm Local Date (28-50)';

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

export const PUSH_CREATIVES: PushCreativeSpec[] = [
  {
    id: 'T1',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Raw Opaque Selfie + Human Chat Hook',
    personaId: 'kasia',
    title: 'Kasia (26) · profil blisko',
    description: 'Hej, nudzę się dziś w domu. Popiszemy?',
    keywordsUsed: ['blisko', 'popiszemy', 'raw selfie'],
    iconFile: 'creatives/propellerads/icons/kasia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_t1_kasia_selfie_720x480.jpg',
    iconPreview: '/assets/personas/kasia_avatar.webp',
    bannerPreview: '/assets/banners/banner_t1_kasia_selfie.webp',
    queryParams: '?city={city}&name=Kasia&v=a&c=t1',
    variant: 'a',
    whyItConverts:
      'Живое аматорское селфи в плотной хлопковой футболке (100% Mainstream pass) + живая реплика от 1-го лица без рекламных штампов.',
  },
  {
    id: 'T2',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-2: Dojrzałe 35+ (35-55+)',
    angle: 'Mature 35+ Evening Silk + Discretion',
    personaId: 'agnieszka',
    title: '{city}: dojrzałe 35+',
    description: 'Agnieszka (39): dyskretnie, bez gierek',
    keywordsUsed: ['{city}', 'dojrzałe 35+', 'bez gierek'],
    iconFile: 'creatives/propellerads/icons/agnieszka_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_t2_agnieszka_evening_720x480.jpg',
    iconPreview: '/assets/personas/agnieszka_avatar.webp',
    bannerPreview: '/assets/banners/banner_t2_agnieszka_evening.webp',
    queryParams: '?city={city}&name=Agnieszka&v=a&c=t2',
    variant: 'a',
    whyItConverts:
      'Влезает в 30 символов даже на Bielsko-Biała и Dąbrowa Górnicza + ядерные триггеры 35-55+ (dyskretnie, bez gierek) + крупный вечерний портрет.',
  },
  {
    id: 'T3',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-3: Bold Evening Flirt (25-48)',
    angle: 'Evening Red Satin + Blazer (Mainstream-Safe)',
    personaId: 'klaudia',
    title: 'Klaudia (29): wolny wieczór?',
    description: 'Pełna dyskrecja, zero spięcia. Piszesz?',
    keywordsUsed: ['wolny wieczór', 'pełna dyskrecja', 'zero spięcia'],
    iconFile: 'creatives/propellerads/icons/klaudia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_t3_klaudia_evening_720x480.jpg',
    iconPreview: '/assets/personas/klaudia_avatar.webp',
    bannerPreview: '/assets/banners/banner_t3_klaudia_evening.webp',
    queryParams: '?city={city}&name=Klaudia&v=a&c=t3',
    variant: 'a',
    whyItConverts:
      'Стоп-скролл в алом платье + чёрный пиджак без кровати в зеркале (чистый Mainstream) и живой польский «zero spięcia. Piszesz?».',
  },
  {
    id: 'T4',
    round: 'Round 1 (Launch 4 ЦА)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Local Geo + Free Signup Hook',
    personaId: 'maja',
    title: '{city}: 3 nowe profile',
    description: 'Maja (30): kawa czy wino? Za darmo',
    keywordsUsed: ['{city}', 'kawa czy wino', 'za darmo'],
    iconFile: 'creatives/propellerads/icons/maja_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_a1_maja_winebar_720x480.jpg',
    iconPreview: '/assets/personas/maja_avatar.webp',
    bannerPreview: '/assets/banners/banner_a1_maja_winebar.webp',
    queryParams: '?city={city}&name=Maja&v=b&c=t4',
    variant: 'b',
    whyItConverts:
      'Локальный город + выбор без давления (kawa czy wino?) + честный триггер za darmo без ложного обещания бесплатного чата.',
  },
  {
    id: 'R1',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Local Evening Choice',
    personaId: 'karolina',
    title: '{city}: kawa czy wino?',
    description: 'Karolina (31) jest 2 km stąd. Piszesz?',
    keywordsUsed: ['{city}', '2 km stąd'],
    iconFile: 'creatives/propellerads/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_b1_karolina_balcony_720x480.jpg',
    iconPreview: '/assets/personas/karolina_avatar.webp',
    bannerPreview: '/assets/banners/banner_b1_karolina_balcony.webp',
    queryParams: '?city={city}&name=Karolina&v=a&c=r1',
    variant: 'a',
    whyItConverts:
      'Ротация Дня 4 на вайтлист-зонах: конкретная близость (2 km stąd) и вовлекающий вопрос на вечерний прайм-тайм.',
  },
  {
    id: 'R2',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Late-Night Warm Hook (20:00-00:30)',
    personaId: 'natalia',
    title: 'Natalia (27): nie śpisz?',
    description: 'Spokojny wieczór w domu. Popiszemy?',
    keywordsUsed: ['nie śpisz', 'popiszemy'],
    iconFile: 'creatives/propellerads/icons/natalia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_c1_natalia_window_720x480.jpg',
    iconPreview: '/assets/personas/natalia_avatar.webp',
    bannerPreview: '/assets/banners/banner_c1_natalia_window.webp',
    queryParams: '?city={city}&name=Natalia&v=a&c=r2',
    variant: 'a',
    whyItConverts:
      'Главный вечерний дофаминовый триггер в Польше (nie śpisz?), запускать в вечернее окно 19:00-00:30 CET.',
  },
  {
    id: 'R3',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-2: Dojrzałe 35+ (35-55+)',
    angle: 'Discreet Bistro No-BS',
    personaId: 'wiktoria',
    title: 'Nowe profile w okolicy',
    description: 'Wiktoria (33): dyskretnie, bez ściemy',
    keywordsUsed: ['dyskretnie', 'bez ściemy'],
    iconFile: 'creatives/propellerads/icons/wiktoria_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_d1_wiktoria_bistro_720x480.jpg',
    iconPreview: '/assets/personas/wiktoria_avatar.webp',
    bannerPreview: '/assets/banners/banner_d1_wiktoria_bistro.webp',
    queryParams: '?city={city}&name=Wiktoria&v=a&c=r3',
    variant: 'a',
    whyItConverts:
      'Нативное польское «bez ściemy» (без лапши/вранья) отлично конвертит мужскую аудиторию 30-50 на 2-м круге.',
  },
  {
    id: 'R4',
    round: 'Round 2 (Day-4 Refresh)',
    segment: 'ЦА-3: Bold Evening Flirt (25-48)',
    angle: 'Going Out Urgency',
    personaId: 'karolina',
    title: 'Karolina (31) jest 2 km stąd',
    description: 'Napiszesz, zanim wyjdę z domu?',
    keywordsUsed: ['2 km stąd', 'wieczór'],
    iconFile: 'creatives/propellerads/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_a2_karolina_lounge_720x480.jpg',
    iconPreview: '/assets/personas/karolina_avatar.webp',
    bannerPreview: '/assets/banners/banner_a2_karolina_lounge.webp',
    queryParams: '?city={city}&name=Karolina&v=a&c=r4',
    variant: 'a',
    whyItConverts:
      'Мягкая вечерняя срочность (Napiszesz, zanim wyjdę z domu?), сохраняет высокий CTR после выгорания T3.',
  },
];
