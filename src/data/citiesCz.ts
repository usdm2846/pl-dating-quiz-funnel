import type { CityForms } from './cities';

/** Tier-1 Czech metropolis (>1M pop) for realistic online counts. */
export const TIER1_CZ_CITIES = new Set(['Praha']);

/** Tier-2 major Czech regional cities (100k-400k pop). */
export const TIER2_CZ_CITIES = new Set(['Brno', 'Ostrava', 'Plzeň', 'Liberec', 'Olomouc']);

const CITY_MAP_CZ: Record<string, { display: string; locative: string }> = {
  // Top 10 major cities + EN/DE/short GeoIP aliases
  praha: { display: 'Praha', locative: 'v Praze' },
  prague: { display: 'Praha', locative: 'v Praze' },
  prag: { display: 'Praha', locative: 'v Praze' },
  hlavnimestopraha: { display: 'Praha', locative: 'v Praze' },
  brno: { display: 'Brno', locative: 'v Brně' },
  brunn: { display: 'Brno', locative: 'v Brně' },
  ostrava: { display: 'Ostrava', locative: 'v Ostravě' },
  plzen: { display: 'Plzeň', locative: 'v Plzni' },
  pilsen: { display: 'Plzeň', locative: 'v Plzni' },
  liberec: { display: 'Liberec', locative: 'v Liberci' },
  olomouc: { display: 'Olomouc', locative: 'v Olomouci' },
  olmutz: { display: 'Olomouc', locative: 'v Olomouci' },
  ceskebudejovice: { display: 'České Budějovice', locative: 'v Českých Budějovicích' },
  budejovice: { display: 'České Budějovice', locative: 'v Českých Budějovicích' },
  budweis: { display: 'České Budějovice', locative: 'v Českých Budějovicích' },
  hradeckralove: { display: 'Hradec Králové', locative: 'v Hradci Králové' },
  hradec: { display: 'Hradec Králové', locative: 'v Hradci Králové' },
  pardubice: { display: 'Pardubice', locative: 'v Pardubicích' },
  ustinadlabem: { display: 'Ústí nad Labem', locative: 'v Ústí nad Labem' },
  usti: { display: 'Ústí nad Labem', locative: 'v Ústí nad Labem' },

  // Cities 11-75+ (every v/ve and 6th case verified per UJC Czech grammar)
  zlin: { display: 'Zlín', locative: 've Zlíně' },
  havirov: { display: 'Havířov', locative: 'v Havířově' },
  kladno: { display: 'Kladno', locative: 'v Kladně' },
  most: { display: 'Most', locative: 'v Mostě' },
  opava: { display: 'Opava', locative: 'v Opavě' },
  jihlava: { display: 'Jihlava', locative: 'v Jihlavě' },
  frydekmistek: { display: 'Frýdek-Místek', locative: 've Frýdku-Místku' },
  frydek: { display: 'Frýdek-Místek', locative: 've Frýdku-Místku' },
  teplice: { display: 'Teplice', locative: 'v Teplicích' },
  karvina: { display: 'Karviná', locative: 'v Karviné' },
  karlovyvary: { display: 'Karlovy Vary', locative: 'v Karlových Varech' },
  carlsbad: { display: 'Karlovy Vary', locative: 'v Karlových Varech' },
  karlsbad: { display: 'Karlovy Vary', locative: 'v Karlových Varech' },
  chomutov: { display: 'Chomutov', locative: 'v Chomutově' },
  decin: { display: 'Děčín', locative: 'v Děčíně' },
  mladaboleslav: { display: 'Mladá Boleslav', locative: 'v Mladé Boleslavi' },
  boleslav: { display: 'Mladá Boleslav', locative: 'v Mladé Boleslavi' },
  jablonecnadnisou: { display: 'Jablonec nad Nisou', locative: 'v Jablonci nad Nisou' },
  jablonec: { display: 'Jablonec nad Nisou', locative: 'v Jablonci nad Nisou' },
  prostejov: { display: 'Prostějov', locative: 'v Prostějově' },
  prerov: { display: 'Přerov', locative: 'v Přerově' },
  ceskalipa: { display: 'Česká Lípa', locative: 'v České Lípě' },
  trebic: { display: 'Třebíč', locative: 'v Třebíči' },
  tabor: { display: 'Tábor', locative: 'v Táboře' },
  znojmo: { display: 'Znojmo', locative: 've Znojmě' },
  kolin: { display: 'Kolín', locative: 'v Kolíně' },
  pribram: { display: 'Příbram', locative: 'v Příbrami' },
  cheb: { display: 'Cheb', locative: 'v Chebu' },
  pisek: { display: 'Písek', locative: 'v Písku' },
  trutnov: { display: 'Trutnov', locative: 'v Trutnově' },
  kromeriz: { display: 'Kroměříž', locative: 'v Kroměříži' },
  orlova: { display: 'Orlová', locative: 'v Orlové' },
  vsetin: { display: 'Vsetín', locative: 've Vsetíně' },
  sumperk: { display: 'Šumperk', locative: 'v Šumperku' },
  uherskehradiste: { display: 'Uherské Hradiště', locative: 'v Uherském Hradišti' },
  hradiste: { display: 'Uherské Hradiště', locative: 'v Uherském Hradišti' },
  breclav: { display: 'Břeclav', locative: 'v Břeclavi' },
  hodonin: { display: 'Hodonín', locative: 'v Hodoníně' },
  ceskytesin: { display: 'Český Těšín', locative: 'v Českém Těšíně' },
  litvinov: { display: 'Litvínov', locative: 'v Litvínově' },
  novyjicin: { display: 'Nový Jičín', locative: 'v Novém Jičíně' },
  jicin: { display: 'Jičín', locative: 'v Jičíně' },
  klatovy: { display: 'Klatovy', locative: 'v Klatovech' },
  krnov: { display: 'Krnov', locative: 'v Krnově' },
  sokolov: { display: 'Sokolov', locative: 'v Sokolově' },
  litomerice: { display: 'Litoměřice', locative: 'v Litoměřicích' },
  havlickuvbrod: { display: 'Havlíčkův Brod', locative: 'v Havlíčkově Brodě' },
  chrudim: { display: 'Chrudim', locative: 'v Chrudimi' },
  valasskemezirici: { display: 'Valašské Meziříčí', locative: 've Valašském Meziříčí' },
  strakonice: { display: 'Strakonice', locative: 've Strakonicích' },
  koprivnice: { display: 'Kopřivnice', locative: 'v Kopřivnici' },
  bohumin: { display: 'Bohumín', locative: 'v Bohumíně' },
  zdarnadsazavou: { display: 'Žďár nad Sázavou', locative: 've Žďáře nad Sázavou' },
  zdar: { display: 'Žďár nad Sázavou', locative: 've Žďáře nad Sázavou' },
  vyskov: { display: 'Vyškov', locative: 've Vyškově' },
  blansko: { display: 'Blansko', locative: 'v Blansku' },
  jindrichuvhradec: { display: 'Jindřichův Hradec', locative: 'v Jindřichově Hradci' },
  melnik: { display: 'Mělník', locative: 'v Mělníku' },
  nachod: { display: 'Náchod', locative: 'v Náchodě' },
  kutnahora: { display: 'Kutná Hora', locative: 'v Kutné Hoře' },
  beroun: { display: 'Beroun', locative: 'v Berouně' },
  brandysnadlabem: { display: 'Brandýs nad Labem', locative: 'v Brandýse nad Labem' },
  brandys: { display: 'Brandýs nad Labem', locative: 'v Brandýse nad Labem' },
  benesov: { display: 'Benešov', locative: 'v Benešově' },
  nymburk: { display: 'Nymburk', locative: 'v Nymburce' },
  podebrady: { display: 'Poděbrady', locative: 'v Poděbradech' },
  rakovnik: { display: 'Rakovník', locative: 'v Rakovníku' },
  slany: { display: 'Slaný', locative: 've Slaném' },
  svitavy: { display: 'Svitavy', locative: 've Svitavách' },
  trinec: { display: 'Třinec', locative: 'v Třinci' },
  otrokovice: { display: 'Otrokovice', locative: 'v Otrokovicích' },
  kralupynadvltavou: { display: 'Kralupy nad Vltavou', locative: 'v Kralupech nad Vltavou' },
  kralupy: { display: 'Kralupy nad Vltavou', locative: 'v Kralupech nad Vltavou' },
  pelhrimov: { display: 'Pelhřimov', locative: 'v Pelhřimově' },
  ricany: { display: 'Říčany', locative: 'v Říčanech' },
  ceskykrumlov: { display: 'Český Krumlov', locative: 'v Českém Krumlově' },
  krumlov: { display: 'Český Krumlov', locative: 'v Českém Krumlově' },
  louny: { display: 'Louny', locative: 'v Lounech' },
  zatec: { display: 'Žatec', locative: 'v Žatci' },
  kadan: { display: 'Kadaň', locative: 'v Kadani' },
  ostrov: { display: 'Ostrov', locative: 'v Ostrově' },
  rokycany: { display: 'Rokycany', locative: 'v Rokycanech' },
  tachov: { display: 'Tachov', locative: 'v Tachově' },
  domazlice: { display: 'Domažlice', locative: 'v Domažlicích' },
  sternberk: { display: 'Šternberk', locative: 've Šternberku' },
  roznovpodradhostem: { display: 'Rožnov pod Radhoštěm', locative: 'v Rožnově pod Radhoštěm' },
  roznov: { display: 'Rožnov pod Radhoštěm', locative: 'v Rožnově pod Radhoštěm' },
  uherskybrod: { display: 'Uherský Brod', locative: 'v Uherském Brodě' },
};

const INVALID_CZ_CITIES = new Set([
  'unknown',
  'none',
  'null',
  'undefined',
  'na',
  'city',
  'default',
  'other',
  'czechia',
  'czechrepublic',
  'cesko',
  'ceskarepublika',
  'cz',
  'europe',
  'eu',
]);

function normalizeCzKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

export function resolveCzechCity(rawCity: string | null | undefined): CityForms {
  const fallback: CityForms = { display: 'Tvoje okolí', locative: 'v tvém okolí', isFallback: true };
  if (!rawCity) return fallback;

  const trimmed = rawCity.normalize('NFC').trim();
  if (!trimmed || trimmed.length < 2 || trimmed.includes('{') || trimmed.includes('}') || trimmed.length > 36) {
    return fallback;
  }

  const key = normalizeCzKey(trimmed);
  if (!key || key.length < 2 || INVALID_CZ_CITIES.has(key)) {
    return fallback;
  }

  const exact = CITY_MAP_CZ[key];
  if (exact) {
    return { ...exact, isFallback: false };
  }

  // Strip CZ carrier GeoIP district suffixes like "Praha 4", "Prague 10", "Brno-Královo Pole", "Praha-Smíchov"
  const stripped = trimmed
    .replace(/\s+\d+[a-z]?$/i, '')
    .replace(/[-–]\s*.*$/, '')
    .trim();
  if (stripped && stripped !== trimmed) {
    const baseHit = CITY_MAP_CZ[normalizeCzKey(stripped)];
    if (baseHit) {
      return { ...baseHit, isFallback: false };
    }
  }

  if (/^[A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž\s-]+$/.test(trimmed) && /[A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž]{2}/.test(trimmed)) {
    return { display: trimmed, locative: `v okolí města ${trimmed}`, isFallback: false };
  }

  return fallback;
}
