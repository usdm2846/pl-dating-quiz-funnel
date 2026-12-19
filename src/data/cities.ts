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
    .trim()
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => POLISH_DIACRITIC_FOLD[ch] ?? ch)
    .replace(/[^a-z]/g, '');
}

export function resolvePolishCity(rawCity: string | null | undefined): CityForms {
  if (!rawCity) {
    return { display: 'Twoja okolica', locative: 'w Twojej okolicy', isFallback: true };
  }

  const trimmed = rawCity.trim();
  if (!trimmed || trimmed.includes('{') || trimmed.includes('}')) {
    return { display: 'Twoja okolica', locative: 'w Twojej okolicy', isFallback: true };
  }

  const hit = CITY_MAP[normalizeKey(trimmed)];
  if (hit) {
    return { ...hit, isFallback: false };
  }

  return { display: 'Twoja okolica', locative: 'w Twojej okolicy', isFallback: true };
}
