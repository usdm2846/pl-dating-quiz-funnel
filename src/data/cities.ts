export interface CityForms {
  display: string;
  locative: string;
  isFallback: boolean;
}

const CITY_MAP: Record<string, { display: string; locative: string }> = {
  warsaw: { display: 'Warszawa', locative: 'w Warszawie' },
  warszawa: { display: 'Warszawa', locative: 'w Warszawie' },
  krakow: { display: 'Kraków', locative: 'w Krakowie' },
  cracow: { display: 'Kraków', locative: 'w Krakowie' },
  wroclaw: { display: 'Wrocław', locative: 'we Wrocławiu' },
  gdansk: { display: 'Gdańsk', locative: 'w Gdańsku' },
  poznan: { display: 'Poznań', locative: 'w Poznaniu' },
  lodz: { display: 'Łódź', locative: 'w Łodzi' },
  katowice: { display: 'Katowice', locative: 'w Katowicach' },
  szczecin: { display: 'Szczecin', locative: 'w Szczecinie' },
  lublin: { display: 'Lublin', locative: 'w Lublinie' },
  bydgoszcz: { display: 'Bydgoszcz', locative: 'w Bydgoszczy' },
  bialystok: { display: 'Białystok', locative: 'w Białymstoku' },
  gdynia: { display: 'Gdynia', locative: 'w Gdyni' },
  czestochowa: { display: 'Częstochowa', locative: 'w Częstochowie' },
  rzeszow: { display: 'Rzeszów', locative: 'w Rzeszowie' },
  torun: { display: 'Toruń', locative: 'w Toruniu' },
  kielce: { display: 'Kielce', locative: 'w Kielcach' },
  radom: { display: 'Radom', locative: 'w Radomiu' },
  sosnowiec: { display: 'Sosnowiec', locative: 'w Sosnowcu' },
  gliwice: { display: 'Gliwice', locative: 'w Gliwicach' },
  olsztyn: { display: 'Olsztyn', locative: 'w Olsztynie' },
  opole: { display: 'Opole', locative: 'w Opolu' },
  zielonagora: { display: 'Zielona Góra', locative: 'w Zielonej Górze' },
  gorzowwielkopolski: { display: 'Gorzów Wielkopolski', locative: 'w Gorzowie Wielkopolskim' },
  gorzow: { display: 'Gorzów Wielkopolski', locative: 'w Gorzowie Wielkopolskim' },
  zabrze: { display: 'Zabrze', locative: 'w Zabrzu' },
  bytom: { display: 'Bytom', locative: 'w Bytomiu' },
  bielskobiala: { display: 'Bielsko-Biała', locative: 'w Bielsku-Białej' },
  rybnik: { display: 'Rybnik', locative: 'w Rybniku' },
  rudaslaska: { display: 'Ruda Śląska', locative: 'w Rudzie Śląskiej' },
  tychy: { display: 'Tychy', locative: 'w Tychach' },
  dabrowagornicza: { display: 'Dąbrowa Górnicza', locative: 'w Dąbrowie Górniczej' },
  chorzow: { display: 'Chorzów', locative: 'w Chorzowie' },
  jaworzno: { display: 'Jaworzno', locative: 'w Jaworznie' },
  jastrzebiezdroj: { display: 'Jastrzębie-Zdrój', locative: 'w Jastrzębiu-Zdroju' },
  myslowice: { display: 'Mysłowice', locative: 'w Mysłowicach' },
  siemianowiceslaskie: { display: 'Siemianowice Śląskie', locative: 'w Siemianowicach Śląskich' },
  zory: { display: 'Żory', locative: 'w Żorach' },
  piekaryslaskie: { display: 'Piekary Śląskie', locative: 'w Piekarach Śląskich' },
  bedzin: { display: 'Będzin', locative: 'w Będzinie' },
  tarnowskiegory: { display: 'Tarnowskie Góry', locative: 'w Tarnowskich Górach' },
  raciborz: { display: 'Racibórz', locative: 'w Raciborzu' },
  plock: { display: 'Płock', locative: 'w Płocku' },
  elblag: { display: 'Elbląg', locative: 'w Elblągu' },
  walbrzych: { display: 'Wałbrzych', locative: 'w Wałbrzychu' },
  wloclawek: { display: 'Włocławek', locative: 'we Włocławku' },
  tarnow: { display: 'Tarnów', locative: 'w Tarnowie' },
  koszalin: { display: 'Koszalin', locative: 'w Koszalinie' },
  kalisz: { display: 'Kalisz', locative: 'w Kaliszu' },
  legnica: { display: 'Legnica', locative: 'w Legnicy' },
  grudziadz: { display: 'Grudziądz', locative: 'w Grudziądzu' },
  slupsk: { display: 'Słupsk', locative: 'w Słupsku' },
  nowysacz: { display: 'Nowy Sącz', locative: 'w Nowym Sączu' },
  jeleniagora: { display: 'Jelenia Góra', locative: 'w Jeleniej Górze' },
  siedlce: { display: 'Siedlce', locative: 'w Siedlcach' },
  konin: { display: 'Konin', locative: 'w Koninie' },
  piotrkowtrybunalski: { display: 'Piotrków Trybunalski', locative: 'w Piotrkowie Trybunalskim' },
  piotrkow: { display: 'Piotrków Trybunalski', locative: 'w Piotrkowie Trybunalskim' },
  pila: { display: 'Piła', locative: 'w Pile' },
  inowroclaw: { display: 'Inowrocław', locative: 'w Inowrocławiu' },
  lubin: { display: 'Lubin', locative: 'w Lubinie' },
  ostrowwielkopolski: { display: 'Ostrów Wielkopolski', locative: 'w Ostrowie Wielkopolskim' },
  suwalki: { display: 'Suwałki', locative: 'w Suwałkach' },
  stargard: { display: 'Stargard', locative: 'w Stargardzie' },
  gniezno: { display: 'Gniezno', locative: 'w Gnieźnie' },
  ostrowiecswietokrzyski: { display: 'Ostrowiec Świętokrzyski', locative: 'w Ostrowcu Świętokrzyskim' },
  glogow: { display: 'Głogów', locative: 'w Głogowie' },
  pabianice: { display: 'Pabianice', locative: 'w Pabianicach' },
  leszno: { display: 'Leszno', locative: 'w Lesznie' },
  zamosc: { display: 'Zamość', locative: 'w Zamościu' },
  pruszkow: { display: 'Pruszków', locative: 'w Pruszkowie' },
  lomza: { display: 'Łomża', locative: 'w Łomży' },
  elk: { display: 'Ełk', locative: 'w Ełku' },
  tomaszowmazowiecki: { display: 'Tomaszów Mazowiecki', locative: 'w Tomaszowie Mazowieckim' },
  chelm: { display: 'Chełm', locative: 'w Chełmie' },
  mielec: { display: 'Mielec', locative: 'w Mielcu' },
  kedzierzynkozle: { display: 'Kędzierzyn-Koźle', locative: 'w Kędzierzynie-Koźlu' },
  przemysl: { display: 'Przemyśl', locative: 'w Przemyślu' },
  stalowawola: { display: 'Stalowa Wola', locative: 'w Stalowej Woli' },
  tczew: { display: 'Tczew', locative: 'w Tczewie' },
  bialapodlaska: { display: 'Biała Podlaska', locative: 'w Białej Podlasce' },
  belchatow: { display: 'Bełchatów', locative: 'w Bełchatowie' },
  swidnica: { display: 'Świdnica', locative: 'w Świdnicy' },
  zgierz: { display: 'Zgierz', locative: 'w Zgierzu' },
  legionowo: { display: 'Legionowo', locative: 'w Legionowie' },
  ostroleka: { display: 'Ostrołęka', locative: 'w Ostrołęce' },
  sopot: { display: 'Sopot', locative: 'w Sopocie' },
  wejherowo: { display: 'Wejherowo', locative: 'w Wejherowie' },
  piaseczno: { display: 'Piaseczno', locative: 'w Piasecznie' },
  zakopane: { display: 'Zakopane', locative: 'w Zakopanem' },
  krosno: { display: 'Krosno', locative: 'w Krośnie' },
  skierniewice: { display: 'Skierniewice', locative: 'w Skierniewicach' },
  starachowice: { display: 'Starachowice', locative: 'w Starachowicach' },
  kutno: { display: 'Kutno', locative: 'w Kutnie' },
  nysa: { display: 'Nysa', locative: 'w Nysie' },
  pulawy: { display: 'Puławy', locative: 'w Puławach' },
  swinoujscie: { display: 'Świnoujście', locative: 'w Świnoujściu' },
  kolobrzeg: { display: 'Kołobrzeg', locative: 'w Kołobrzegu' },
  rumia: { display: 'Rumia', locative: 'w Rumi' },
};

const POLISH_DIACRITIC_FOLD: Record<string, string> = {
  ą: 'a',
  ć: 'c',
  ę: 'e',
  ł: 'l',
  ń: 'n',
  ó: 'o',
  ś: 's',
  ź: 'z',
  ż: 'z',
};

function normalizeKey(raw: string): string {
  return raw
    .normalize('NFC')
    .trim()
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => POLISH_DIACRITIC_FOLD[ch] ?? ch)
    .replace(/[^a-z]/g, '');
}

const INVALID_PL_CITIES = new Set([
  'unknown',
  'none',
  'null',
  'undefined',
  'na',
  'city',
  'default',
  'other',
  'poland',
  'polska',
  'pl',
  'europe',
  'eu',
]);

export function resolvePolishCity(rawCity: string | null | undefined): CityForms {
  const fallback: CityForms = { display: 'Twoja okolica', locative: 'w Twojej okolicy', isFallback: true };
  if (!rawCity) return fallback;

  const rawTrimmed = rawCity.normalize('NFC').trim();
  if (!rawTrimmed || rawTrimmed.includes('{') || rawTrimmed.includes('}')) {
    return fallback;
  }

  // Strip comma-delimited region/country suffixes before length check (e.g. "Gorzów Wielkopolski, Lubusz Voivodeship, Poland")
  const base = rawTrimmed.replace(/,.*$/, '').trim();
  if (!base || base.length < 2 || base.length > 36) {
    return fallback;
  }

  const baseKey = normalizeKey(base);
  if (!baseKey || baseKey.length < 2 || INVALID_PL_CITIES.has(baseKey)) {
    return fallback;
  }

  // Strip trailing district numbers & hyphenated districts strictly for dictionary lookup;
  // exact base is checked first to preserve hyphenated cities ("Bielsko-Biała", "Jastrzębie-Zdrój", "Kędzierzyn-Koźle")
  // and unmapped hyphenated cities ("Skarżysko-Kamienna", "Czechowice-Dziedzice") fall back with intact base.
  const noNum = base.replace(/\s+\d+[a-z]?$/i, '').trim();
  const noLastHyphen = noNum
    .replace(/\s*[-–]\s*[^-–]+$/, '')
    .replace(/\s+\d+[a-z]?$/i, '')
    .trim();
  const noFirstHyphen = noNum
    .replace(/\s*[-–]\s*.*$/, '')
    .replace(/\s+\d+[a-z]?$/i, '')
    .trim();

  for (const candidate of [base, noNum, noLastHyphen, noFirstHyphen]) {
    if (!candidate || candidate.length < 2) continue;
    const key = normalizeKey(candidate);
    if (!key || key.length < 2 || INVALID_PL_CITIES.has(key)) continue;
    const hit = CITY_MAP[key];
    if (hit) {
      return { ...hit, isFallback: false };
    }
  }

  if (
    /^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż\s-]+$/.test(base) &&
    /[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]{2}/.test(base)
  ) {
    return { display: base, locative: `w okolicy ${base}`, isFallback: false };
  }

  return fallback;
}
