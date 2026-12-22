import type { CityForms } from './cities';

export type Locale = 'pl' | 'cs';

/**
 * Deterministic locale precedence (keep in sync with index.html and cz.html):
 * 1. Explicit query override (?lang=cs|cz|pl or ?geo=cz|pl)
 * 2. Pathname prefix (/cz, /cz/, /cz.html)
 * 3. Custom Czech domain host (excluding localhost, 127.0.0.1, *.vercel.app)
 * 4. Default 'pl' (preserves bliskopl.online/ 100% untouched)
 */
export function resolveLocale(
  search: string = window.location.search,
  pathname: string = window.location.pathname,
  hostname: string = window.location.hostname,
): Locale {
  const params = new URLSearchParams(search);
  let langQ = '';
  let geoQ = '';
  for (const [k, v] of params.entries()) {
    const lk = k.toLowerCase();
    const tv = v.trim();
    if (!tv || tv.includes('{') || tv.includes('}')) continue;
    if (lk === 'lang' && !langQ) langQ = tv.toLowerCase();
    if (lk === 'geo' && !geoQ) geoQ = tv.toLowerCase();
  }

  if (langQ === 'pl' || geoQ === 'pl') return 'pl';
  if (langQ === 'cs' || langQ === 'cz' || geoQ === 'cz') return 'cs';
  if (/^\/cz(\/|$|\.html)/i.test(pathname)) return 'cs';

  const host = hostname.toLowerCase();
  const isDevHost = host === 'localhost' || host === '127.0.0.1' || host.endsWith('.vercel.app');
  if (
    !isDevHost &&
    !/\.pl$/i.test(host) &&
    (/\.cz$/i.test(host) || /(^|\.)(pobliz|blizkocz|dnesvecer)[a-z0-9-]*\./i.test(host))
  ) {
    return 'cs';
  }

  return 'pl';
}

export function czPlural(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n >= 2 && n <= 4) return few;
  return many;
}

export interface QuizOption {
  id: string;
  label: string;
  chip: string;
}

export interface AgeOption {
  id: string;
  main: string;
  chip: string;
}

export interface LocaleCopy {
  htmlLang: string;
  pageTitle: string;
  brandWordmark: string;
  brandDisplay: string;
  backAria: string;
  topQuizFallbackCity: string;
  topResultFallbackCity: string;
  step1ChipWithLoc: (loc: string) => string;
  step1ChipFallback: string;
  step1CafeFallbackH1: string;
  step1CafePrefix: string;
  step1MorningFallbackH1: string;
  step1EveningFallbackH1: string;
  step1LateNightFallbackH1: string;
  step1MorningPrefix: string;
  step1EveningPrefix: string;
  step1LateNightPrefix: string;
  step1Subtitle: string;
  q1Options: QuizOption[];
  step1FooterReassurance: string;
  step2Chip: (intentChip?: string) => string;
  step2H1: string;
  step2Subtitle: (city: CityForms) => string;
  q2Options: AgeOption[];
  q2AgeSubText: (count: number) => string;
  q2AnySubText: string;
  step3Chip: (ageChip?: string) => string;
  step3H1: string;
  step3Subtitle: string;
  step3BadgeOnline: string;
  step3BadgeToday: string;
  step3CardCta: string;
  step3DotsAria: string;
  step3FooterReassurance: string;
  matchingTitleBusy: string;
  matchingTitleDone: string;
  matchingTick0: (city: CityForms) => string;
  matchingTick1: string;
  matchingTick2: (vibeTitle: string) => string;
  matchingTick3: (count: number) => string;
  matchingRowArea: string;
  matchingRowAge: string;
  matchingRowActive: string;
  matchingAreaFallback: string;
  matchingAgeFallback: string;
  matchingProfilesCount: (count: number) => string;
  resultOnlineNow: (count: number) => string;
  resultPhotoCue: string;
  resultEyebrowPrefix: string;
  resultHeadline: (count: number, city: CityForms) => string;
  resultPeersCta: string;
  resultPrimaryCta: (count: number) => string;
  resultRedirecting: string;
  resultSoiPrimary: string;
  resultSoiContinuation: string;
  trustNoCard: string;
  trustDiscreet: string;
  trustAdult: string;
  devOfferNotSet: string;
  footerDisclaimer: string;
  legalNav: {
    privacy: string;
    terms: string;
    cookies: string;
    contact: string;
  };
  footerCopyright: string;
}

export const UI_COPY: Record<Locale, LocaleCopy> = {
  pl: {
    htmlLang: 'pl',
    pageTitle: 'Blisko · Wolny wieczór? Zobacz, kto czeka w okolicy',
    brandWordmark: 'blisko',
    brandDisplay: 'Blisko',
    backAria: 'Wróć',
    topQuizFallbackCity: 'Blisko',
    topResultFallbackCity: 'Blisko Ciebie',
    step1ChipWithLoc: (loc) => `Aktywne teraz ${loc}`,
    step1ChipFallback: 'Aktywne teraz · 20 sek.',
    step1CafeFallbackH1: 'Chwila na kawę dziś?',
    step1CafePrefix: 'Szybka kawa',
    step1MorningFallbackH1: 'Plany na dzisiejszy wieczór?',
    step1EveningFallbackH1: 'Masz dziś wolny wieczór?',
    step1LateNightFallbackH1: 'Jeszcze nie śpisz?',
    step1MorningPrefix: 'Plany na dziś',
    step1EveningPrefix: 'Wolny wieczór',
    step1LateNightPrefix: 'Nie śpisz jeszcze',
    step1Subtitle: 'Powiedz, na co masz dziś ochotę. Pokażemy kobiety w Twoim typie.',
    q1Options: [
      { id: 'flirt', label: 'Flirt na czacie, bez spięcia', chip: 'Flirt bez spięcia' },
      { id: 'evening', label: 'Drink albo wino we dwoje', chip: 'Wino we dwoje' },
      { id: 'casual', label: 'Dyskretnie, bez zobowiązań', chip: 'Dyskretnie' },
      { id: 'serious', label: 'Prawdziwa chemia na dłużej', chip: 'Na dłużej' },
    ],
    step1FooterReassurance: 'Za darmo · Bez karty i SMS · 18+',
    step2Chip: (intentChip) => (intentChip ? `Krok 2 z 3 · ${intentChip}` : 'Krok 2 z 3'),
    step2H1: 'Kobiety w jakim wieku wolisz?',
    step2Subtitle: (city) =>
      city.isFallback
        ? 'Dobierzemy aktywne profile z okolicy w wybranym wieku.'
        : `Dobierzemy aktywne profile ${city.locative} w wybranym wieku.`,
    q2Options: [
      { id: '24-29', main: '24–29', chip: '24–29 lat' },
      { id: '30-36', main: '30–36', chip: '30–36 lat' },
      // Canonical BeMob ?age=37-44 tracking token; UI label intentionally displays '37–45+'
      { id: '37-44', main: '37–45+', chip: '37–45+ lat' },
      { id: 'any', main: 'Dowolny', chip: 'Każdy wiek' },
    ],
    q2AgeSubText: (count) => `lat · ${count} online`,
    q2AnySubText: 'liczy się chemia',
    step3Chip: (ageChip) => (ageChip ? `Ostatni krok · ${ageChip}` : 'Ostatni krok · 3 z 3'),
    step3H1: 'Który klimat Cię przyciąga?',
    step3Subtitle: 'Przesuń w bok i wybierz klimat na dziś.',
    step3BadgeOnline: 'Online teraz',
    step3BadgeToday: 'Aktywne dziś',
    step3CardCta: 'To mój klimat',
    step3DotsAria: 'Wybierz klimat',
    step3FooterReassurance: 'Tylko 18+ · Darmowe dopasowanie · Pełna dyskrecja',
    matchingTitleBusy: 'Dopasowujemy profile...',
    matchingTitleDone: 'Mamy dopasowania',
    matchingTick0: (city) =>
      city.isFallback
        ? 'Sprawdzamy aktywne profile w okolicy...'
        : `Sprawdzamy aktywne profile ${city.locative}...`,
    matchingTick1: 'Filtrujemy kobiety w wybranym wieku...',
    matchingTick2: (vibeTitle) => `Dobieramy klimat: ${vibeTitle}...`,
    matchingTick3: (count) => `Gotowe. Znaleziono ${count} aktywnych profili.`,
    matchingRowArea: 'Okolica',
    matchingRowAge: 'Wiek',
    matchingRowActive: 'Aktywne teraz',
    matchingAreaFallback: 'Blisko Ciebie',
    matchingAgeFallback: 'Każdy wiek',
    matchingProfilesCount: (count) => `${count} profili`,
    resultOnlineNow: (count) => `${count} online teraz`,
    resultPhotoCue: 'Dotknij, aby otworzyć profile',
    resultEyebrowPrefix: 'GOTOWE',
    resultHeadline: (count, city) =>
      city.isFallback ? `${count} dopasowań w okolicy` : `${count} dopasowań ${city.locative}`,
    resultPeersCta: 'Zobacz wszystkie',
    resultPrimaryCta: (count) => `Odblokuj ${count} profili za darmo`,
    resultRedirecting: 'Otwieramy profile...',
    resultSoiPrimary: 'Darmowe konto w 30 sek. (tylko e-mail)',
    resultSoiContinuation: ' · odblokowuje zdjęcia i czat',
    trustNoCard: 'Bez karty i SMS',
    trustDiscreet: 'Pełna dyskrecja',
    trustAdult: '18+',
    devOfferNotSet: 'Tryb testowy: link oferty nie jest jeszcze ustawiony (campaign.json).',
    footerDisclaimer:
      'Zdjęcia mają charakter poglądowy. Blisko prezentuje oferty partnerskich portali randkowych dla osób pełnoletnich (18+).',
    legalNav: {
      privacy: 'Prywatność',
      terms: 'Regulamin',
      cookies: 'Cookies',
      contact: 'Kontakt',
    },
    footerCopyright: '© 2026 Blisko · RODO (UE)',
  },

  cs: {
    htmlLang: 'cs',
    pageTitle: 'Poblíž · Volný večer? Zjisti, kdo je teď online',
    brandWordmark: 'poblíž',
    brandDisplay: 'Poblíž',
    backAria: 'Zpět',
    topQuizFallbackCity: 'V okolí',
    topResultFallbackCity: 'Poblíž · V okolí',
    step1ChipWithLoc: (loc) => `Aktivní teď ${loc}`,
    step1ChipFallback: 'Aktivní teď · 20 s',
    step1CafeFallbackH1: 'Dáš si dnes kafe?',
    step1CafePrefix: 'Rychlé kafe',
    step1MorningFallbackH1: 'Plány na dnešní večer?',
    step1EveningFallbackH1: 'Máš dnes volný večer?',
    step1LateNightFallbackH1: 'Ještě nespíš?',
    step1MorningPrefix: 'Plány na dnešek',
    step1EveningPrefix: 'Volný večer',
    step1LateNightPrefix: 'Ještě vzhůru',
    step1Subtitle: 'Vyber, na co máš chuť. Hned uvidíš ženy, co jsou teď online.',
    q1Options: [
      { id: 'flirt', label: 'Psaní a flirt na pohodu', chip: 'Flirt na pohodu' },
      { id: 'evening', label: 'Drink nebo sklenička ve dvou', chip: 'Sklenička ve dvou' },
      { id: 'casual', label: 'Diskrétně, bez závazků', chip: 'Diskrétně' },
      { id: 'serious', label: 'Něco víc, když si sedneme', chip: 'Něco víc' },
    ],
    step1FooterReassurance: 'Zdarma · Bez karty a SMS · 18+',
    step2Chip: (intentChip) => (intentChip ? `Krok 2 ze 3 · ${intentChip}` : 'Krok 2 ze 3'),
    step2H1: 'Jak staré ženy máš nejradši?',
    step2Subtitle: (city) =>
      city.isFallback
        ? 'Vybereme aktivní profily z okolí přesně v tomto věku.'
        : `Vybereme aktivní profily ${city.locative} přesně v tomto věku.`,
    q2Options: [
      { id: '24-29', main: '24–29', chip: '24–29 let' },
      { id: '30-36', main: '30–36', chip: '30–36 let' },
      // Canonical BeMob ?age=37-44 tracking token; UI label intentionally displays '37–45+'
      { id: '37-44', main: '37–45+', chip: '37–45+ let' },
      { id: 'any', main: 'Nezáleží', chip: 'Jakýkoliv věk' },
    ],
    q2AgeSubText: (count) => `let · ${count} online`,
    q2AnySubText: 'rozhoduje jiskra',
    step3Chip: (ageChip) => (ageChip ? `Poslední krok · ${ageChip}` : 'Poslední krok · 3 ze 3'),
    step3H1: 'Jaký typ tě přitahuje?',
    step3Subtitle: 'Posuň do strany a vyber svůj typ.',
    step3BadgeOnline: 'Online teď',
    step3BadgeToday: 'Aktivní dnes',
    step3CardCta: 'To je můj typ',
    step3DotsAria: 'Vyber typ',
    step3FooterReassurance: 'Jen 18+ · Zdarma · Plná diskrétnost',
    matchingTitleBusy: 'Hledáme shody...',
    matchingTitleDone: 'Máme shody!',
    matchingTick0: (city) =>
      city.isFallback
        ? 'Kontrolujeme aktivní profily v okolí...'
        : `Kontrolujeme aktivní profily ${city.locative}...`,
    matchingTick1: 'Filtrujeme ženy v tomto věku...',
    matchingTick2: (vibeTitle) => `Vybíráme typ: ${vibeTitle}...`,
    matchingTick3: (count) =>
      `Hotovo. Našli jsme ${count} ${czPlural(count, 'aktivní profil', 'aktivní profily', 'aktivních profilů')}.`,
    matchingRowArea: 'Okolí',
    matchingRowAge: 'Věk',
    matchingRowActive: 'Aktivní teď',
    matchingAreaFallback: 'V tvém okolí',
    matchingAgeFallback: 'Jakýkoliv věk',
    matchingProfilesCount: (count) => `${count} ${czPlural(count, 'profil', 'profily', 'profilů')}`,
    resultOnlineNow: (count) => `${count} online teď`,
    resultPhotoCue: 'Klepni a otevři profily',
    resultEyebrowPrefix: 'TVŮJ VÝBĚR',
    resultHeadline: (count, city) => {
      const noun = czPlural(count, 'shoda', 'shody', 'shod');
      return city.isFallback ? `${count} ${noun} v okolí` : `${count} ${noun} ${city.locative}`;
    },
    resultPeersCta: 'Otevřít profily',
    resultPrimaryCta: (count) =>
      `Odemkni ${count} ${czPlural(count, 'profil', 'profily', 'profilů')} zdarma`,
    resultRedirecting: 'Otevíráme profily...',
    resultSoiPrimary: 'Stačí zdarma zadat e-mail (30 s)',
    resultSoiContinuation: ' · hned vidíš fotky a chat',
    trustNoCard: 'Bez karty a SMS',
    trustDiscreet: 'Plná diskrétnost',
    trustAdult: '18+',
    devOfferNotSet: 'Testovací režim: odkaz nabídky zatím není nastaven (campaign.json).',
    footerDisclaimer:
      'Fotky jsou ilustrační. Poblíž zobrazuje nabídky partnerských seznamek pro dospělé (18+).',
    legalNav: {
      privacy: 'Soukromí',
      terms: 'Podmínky',
      cookies: 'Cookies',
      contact: 'Kontakt',
    },
    footerCopyright: '© 2026 Poblíž · GDPR (EU)',
  },
};
