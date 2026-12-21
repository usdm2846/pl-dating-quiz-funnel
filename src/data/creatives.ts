import type { PersonaId } from './personas';
import type { LookId } from './looks';

export type AudienceSegment =
  | 'ЦА-1: Raw Phone Selfie (25-42)'
  | 'ЦА-1: Daytime Coffee (24-38)'
  | 'ЦА-2: Dojrzałe 35+ (35-55+)'
  | 'ЦА-2: Zralé 35+ (35-55+)'
  | 'ЦА-3: Bold Evening Flirt (25-48)'
  | 'ЦА-4: Warm Local Date (28-50)';

export interface PushCreativeSpec {
  id: string;
  round:
    | 'Round 1 (Launch 4 ЦА)'
    | 'Round 2 (Day-4 Refresh)'
    | 'Round 3 (New looks)'
    | 'Round CZ (Phase 1 Launch)'
    | 'Round CZ (Day-3 Refresh)';
  segment: AudienceSegment;
  angle: string;
  personaId?: PersonaId;
  /** Hero photo on the pre-lander; the ad uses the same photo for message match. */
  lookId?: LookId;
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
    description: 'Karolina (31) blisko Ciebie. Piszesz?',
    keywordsUsed: ['{city}', 'blisko Ciebie'],
    iconFile: 'creatives/propellerads/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_b1_karolina_balcony_720x480.jpg',
    iconPreview: '/assets/personas/karolina_avatar.webp',
    bannerPreview: '/assets/banners/banner_b1_karolina_balcony.webp',
    queryParams: '?city={city}&name=Karolina&v=a&c=r1',
    variant: 'a',
    whyItConverts:
      'Ротация Дня 4 на вайтлист-зонах: локальная близость без фейковых километров (blisko Ciebie) и вовлекающий вопрос на вечерний прайм-тайм.',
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
    title: 'Karolina (31) jest blisko',
    description: 'Napiszesz, zanim wyjdę z domu?',
    keywordsUsed: ['blisko', 'wieczór'],
    iconFile: 'creatives/propellerads/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/banners/banner_a2_karolina_lounge_720x480.jpg',
    iconPreview: '/assets/personas/karolina_avatar.webp',
    bannerPreview: '/assets/banners/banner_a2_karolina_lounge.webp',
    queryParams: '?city={city}&name=Karolina&v=a&c=r4',
    variant: 'a',
    whyItConverts:
      'Мягкая вечерняя срочность (Napiszesz, zanim wyjdę z domu?), сохраняет высокий CTR после выгорания T3.',
  },

  // Round 3: one creative per pre-lander look. Icon and banner match the landing
  // hero (?look=...) with upgraded high-CTR human Polish copy (Mainstream-safe).
  {
    id: 'N1',
    round: 'Round 3 (New looks)',
    segment: 'ЦА-3: Bold Evening Flirt (25-48)',
    angle: 'Red satin evening, main hero',
    lookId: 'klaudia',
    title: '{city}: wolny wieczór?',
    description: 'Dwa drinki i chemia. Sprawdź, kto czeka',
    keywordsUsed: ['{city}', 'wolny wieczór', 'chemia', 'kto czeka'],
    iconFile: 'creatives/propellerads/looks/icons/klaudia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/klaudia_720x480.jpg',
    iconPreview: '/assets/push/klaudia_icon.webp',
    bannerPreview: '/assets/push/klaudia_banner.webp',
    queryParams: '?city={city}&look=klaudia&v=a&c=n1',
    variant: 'a',
    whyItConverts:
      'Эхо-матч с H1 лендинга («Wolny wieczór w ...?») + атмосфера алого платья и бара («Dwa drinki i chemia») + открытый крючок любопытства («Sprawdź, kto czeka»).',
  },
  {
    id: 'N2',
    round: 'Round 3 (New looks)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Cosy selfie at home, evening chat',
    lookId: 'kasia',
    title: '{city}: nie śpisz?',
    description: 'Kto też siedzi dziś w domu? Sprawdź',
    keywordsUsed: ['{city}', 'nie śpisz', 'w domu'],
    iconFile: 'creatives/propellerads/looks/icons/kasia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/kasia_720x480.jpg',
    iconPreview: '/assets/push/kasia_icon.webp',
    bannerPreview: '/assets/push/kasia_banner.webp',
    queryParams: '?city={city}&look=kasia&v=a&c=n2',
    variant: 'a',
    whyItConverts:
      'Топовый вечерний триггер Польши («nie śpisz?») без фейкового DM + домашнее селфи на диване. Попадает в реальный контекст мужчины вечером дома (3.0-3.8% CTR).',
  },
  {
    id: 'N3',
    round: 'Round 3 (New looks)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Balcony at dusk, spontaneous drink',
    lookId: 'karolina',
    title: '{city}: drink po pracy?',
    description: 'Kto ma dziś ochotę na spontan? Sprawdź',
    keywordsUsed: ['{city}', 'drink po pracy', 'spontan'],
    iconFile: 'creatives/propellerads/looks/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/karolina_720x480.jpg',
    iconPreview: '/assets/push/karolina_icon.webp',
    bannerPreview: '/assets/push/karolina_banner.webp',
    queryParams: '?city={city}&look=karolina&v=a&c=n3',
    variant: 'a',
    whyItConverts:
      'Вечерний балкон + живой вопрос-крючок без повторов слов бьёт точно в будний пик 17:00-20:30 CET.',
  },
  {
    id: 'N4',
    round: 'Round 3 (New looks)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Old Town street, evening walk',
    lookId: 'city',
    title: '{city}: spacer i wino?',
    description: 'Prawdziwa chemia, nic na siłę. Zobacz',
    keywordsUsed: ['{city}', 'spacer i wino', 'prawdziwa chemia'],
    iconFile: 'creatives/propellerads/looks/icons/city_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/city_720x480.jpg',
    iconPreview: '/assets/push/city_icon.webp',
    bannerPreview: '/assets/push/city_banner.webp',
    queryParams: '?city={city}&look=city&v=a&c=n4',
    variant: 'a',
    whyItConverts:
      'Локальный {city} (+25-40% к CTR) + искренний тёплый образ на вечерней улице цепляет аудиторию 28-50, уставшую от фальши.',
  },
  {
    id: 'N5',
    round: 'Round 3 (New looks)',
    segment: 'ЦА-2: Dojrzałe 35+ (35-55+)',
    angle: 'Wine by the window, 35+',
    lookId: 'mature',
    title: '{city}: dojrzałe 35+',
    description: 'Wino, klasa i zero gierek. Dyskretnie',
    keywordsUsed: ['{city}', 'dojrzałe 35+', 'zero gierek', 'dyskretnie'],
    iconFile: 'creatives/propellerads/looks/icons/mature_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/mature_720x480.jpg',
    iconPreview: '/assets/push/mature_icon.webp',
    bannerPreview: '/assets/push/mature_banner.webp',
    queryParams: '?city={city}&look=mature&v=a&c=n5',
    variant: 'a',
    whyItConverts:
      '4 главных триггера сегмента 35-55+ в 37 символах: визуальная связка с вином на фото, статус («klasa»), анти-драма («zero gierek») и приватность («Dyskretnie»).',
  },
  {
    id: 'N6',
    round: 'Round 3 (New looks)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Laughing redhead in a cafe, daytime',
    lookId: 'cafe',
    title: '{city}: szybka kawa?',
    description: 'Zaczyna się w dzień, kończy wieczorem',
    keywordsUsed: ['{city}', 'szybka kawa', 'wieczorem'],
    iconFile: 'creatives/propellerads/looks/icons/cafe_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/cafe_720x480.jpg',
    iconPreview: '/assets/push/cafe_icon.webp',
    bannerPreview: '/assets/push/cafe_banner.webp',
    queryParams: '?city={city}&look=cafe&v=a&c=n6',
    variant: 'a',
    whyItConverts:
      'Убран убивающий CTR канцелярит «3 pytania». Живой дневной смех + игривый, но 100% Mainstream-безопасный намёк на продолжение вечером.',
  },
];

// Czech Launch Pack (CZ Mobile Push, $45 Phase-1 test -> 100% LosPollos $47.32 eCPM).
// Zero-macro bulletproof titles on Phase 1 (avoids PropellerAds printing literal "{city}" or English "Prague"),
// all titles <= 30 chars and all descriptions <= 40 chars, 100% Mainstream-safe.
export const PUSH_CREATIVES_CZ: PushCreativeSpec[] = [
  {
    id: 'CZ1',
    round: 'Round CZ (Phase 1 Launch)',
    segment: 'ЦА-3: Bold Evening Flirt (25-48)',
    angle: 'Red satin evening, main hero (Tereza, 28)',
    lookId: 'klaudia',
    title: 'Tereza (28): volný večer?',
    description: 'Sklenička a flirt? Mrkni, kdo má čas',
    keywordsUsed: ['Tereza', 'volný večer', 'sklenička', 'flirt'],
    iconFile: 'creatives/propellerads/looks/icons/klaudia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/klaudia_720x480.jpg',
    iconPreview: '/assets/push/klaudia_icon.webp',
    bannerPreview: '/assets/push/klaudia_banner.webp',
    queryParams: '?city={city}&look=klaudia&v=a&c=cz1',
    variant: 'a',
    whyItConverts:
      '0-macro защита от сбоя {city} в PropellerAds + прямое чешское намерение («Sklenička a flirt?») + эхо-матч с H1 квиза «Volný večer v ...?».',
  },
  {
    id: 'CZ2',
    round: 'Round CZ (Phase 1 Launch)',
    segment: 'ЦА-1: Raw Phone Selfie (25-42)',
    angle: 'Cosy selfie at home, all-day chat (Katka, 26)',
    lookId: 'kasia',
    title: 'Katka (26) · poblíž tebe',
    description: 'Taky sedíš doma? Mrkni, kdo je online',
    keywordsUsed: ['Katka', 'poblíž tebe', 'doma', 'online'],
    iconFile: 'creatives/propellerads/looks/icons/kasia_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/kasia_720x480.jpg',
    iconPreview: '/assets/push/kasia_icon.webp',
    bannerPreview: '/assets/push/kasia_banner.webp',
    queryParams: '?city={city}&look=kasia&v=a&c=cz2',
    variant: 'a',
    whyItConverts:
      'Работает ровно 12:00-00:00 (убрали дневной рассинхрон «nespíš?»), нативное «poblíž tebe» усиливает бренд pobliz.online, а «kdo je online» матчится с зелёной плашкой на лендинге.',
  },
  {
    id: 'CZ3',
    round: 'Round CZ (Phase 1 Launch)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Balcony at dusk, after-work drink (Klára, 32)',
    lookId: 'karolina',
    title: 'Klára (32): dnes na drink?',
    description: 'Po práci na skleničku? Profily zdarma',
    keywordsUsed: ['Klára', 'na drink', 'po práci', 'zdarma'],
    iconFile: 'creatives/propellerads/looks/icons/karolina_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/karolina_720x480.jpg',
    iconPreview: '/assets/push/karolina_icon.webp',
    bannerPreview: '/assets/push/karolina_banner.webp',
    queryParams: '?city={city}&look=karolina&v=a&c=cz3',
    variant: 'a',
    whyItConverts:
      'Бьёт в главный чешский пик после работы (16:00-21:00 CET) + выносит SOI-квалификатор «Profily zdarma» прямо в День 1 без ложного обещания «бесплатного чата».',
  },
  {
    id: 'CZ5',
    round: 'Round CZ (Phase 1 Launch)',
    segment: 'ЦА-2: Zralé 35+ (35-55+)',
    angle: 'Wine by the window, 35+ discreet (Petra, 39)',
    lookId: 'mature',
    title: 'Zralé ženy 35+ v okolí',
    description: 'Diskrétně, bez her. Kdo je teď online?',
    keywordsUsed: ['zralé ženy 35+', 'diskrétně', 'bez her', 'online'],
    iconFile: 'creatives/propellerads/looks/icons/mature_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/mature_720x480.jpg',
    iconPreview: '/assets/push/mature_icon.webp',
    bannerPreview: '/assets/push/mature_banner.webp',
    queryParams: '?city={city}&look=mature&v=a&c=cz5',
    variant: 'a',
    whyItConverts:
      'Главный генератор профита в CZ Android Push (мужчины 35-55+): статус + приватность («Diskrétně, bez her») + реальный крючок «Kdo je teď online?».',
  },
  {
    id: 'CZ4',
    round: 'Round CZ (Day-3 Refresh)',
    segment: 'ЦА-4: Warm Local Date (28-50)',
    angle: 'Old Town street, walk & wine (Veronika, 33)',
    lookId: 'city',
    title: 'Veronika (33): na víno?',
    description: 'Večerní procházka, nic na sílu. Zdarma',
    keywordsUsed: ['Veronika', 'na víno', 'nic na sílu', 'zdarma'],
    iconFile: 'creatives/propellerads/looks/icons/city_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/city_720x480.jpg',
    iconPreview: '/assets/push/city_icon.webp',
    bannerPreview: '/assets/push/city_banner.webp',
    queryParams: '?city={city}&look=city&v=a&c=cz4',
    variant: 'a',
    whyItConverts:
      'Брусчатка и огни похожи на Малу Страну / Оломоуц; включает ключевой запрос Semrush CZ «Zdarma». Подключать на День 3 при ротации выгоревшего креатива.',
  },
  {
    id: 'CZ6',
    round: 'Round CZ (Day-3 Refresh)',
    segment: 'ЦА-1: Daytime Coffee (24-38)',
    angle: 'Laughing redhead in cafe, daytime (Markéta, 27)',
    lookId: 'cafe',
    title: 'Markéta (27): rychlé kafe?',
    description: 'Začne to přes den, skončí večer. Mrkni',
    keywordsUsed: ['Markéta', 'rychlé kafe', 'večer'],
    iconFile: 'creatives/propellerads/looks/icons/cafe_icon_192x192.jpg',
    bannerFile: 'creatives/propellerads/looks/banners/cafe_720x480.jpg',
    iconPreview: '/assets/push/cafe_icon.webp',
    bannerPreview: '/assets/push/cafe_banner.webp',
    queryParams: '?city={city}&look=cafe&v=a&c=cz6',
    variant: 'a',
    whyItConverts:
      '100% message match с H1 «Rychlé kafe v ...?» + разговорное чешское «kafe» и «Mrkni». Резерв под дневной тест (12:00-16:00 CET) на 2-м этапе.',
  },
];
