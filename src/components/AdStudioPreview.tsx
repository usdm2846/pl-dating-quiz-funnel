import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { PUSH_CREATIVES, PUSH_CREATIVES_CZ, PushCreativeSpec } from '../data/creatives';

const SAMPLE_CITIES_CZ = ['Praha', 'Brno', 'Ostrava', 'České Budějovice', 'Hradec Králové', 'Zlín'];
const SAMPLE_CITIES_PL = ['Warszawa', 'Kraków', 'Bielsko-Biała', 'Częstochowa', 'Wrocław'];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // clipboard blocked in non-secure context
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-1.5 rounded-full bg-[#261F1D] px-3 py-1.5 text-xs font-medium text-[#F5EFEA] hover:bg-[#332A27]"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#7BC79A]" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? 'Скопировано' : label}
    </button>
  );
}

function renderExpanded(template: string, city: string): string {
  return template.replace(/\{city\}/g, city);
}

function CreativeCard({
  item,
  sampleCity,
  geo,
}: {
  item: PushCreativeSpec;
  sampleCity: string;
  geo: 'cz' | 'pl';
}) {
  const expandedTitle = renderExpanded(item.title, sampleCity);
  const titleLen = expandedTitle.length;
  const descLen = item.description.length;
  const basePath = geo === 'cz' ? '/cz' : '/';
  const testQuizUrl = `${basePath}${item.queryParams.replace('{city}', encodeURIComponent(sampleCity))}`;

  return (
    <div className="flex flex-col rounded-[22px] bg-[#1C1715] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono-tabular rounded-full bg-[#C7344B] px-2.5 py-0.5 text-xs font-semibold text-white">
            {item.id}
          </span>
          <span className="text-xs font-semibold text-[#E2B57E]">{item.segment}</span>
        </div>
        <span className="text-xs text-[#9E8E85]">{item.round}</span>
      </div>

      {/* Realistic Android Chrome Push Notification Mockup */}
      <div className="mt-4 overflow-hidden rounded-[18px] bg-[#F7F7F5] text-[#171717] shadow-lg">
        <div className="flex items-start gap-3 p-3.5">
          <img
            src={item.iconPreview}
            alt={`${item.id} icon`}
            className="h-12 w-12 shrink-0 rounded-[10px] object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between text-[11px] text-[#666666]">
              <span>{geo === 'cz' ? 'Chrome · teď' : 'Chrome · teraz'}</span>
              <span className="font-mono-tabular">192x192</span>
            </div>
            <p className="mt-0.5 truncate text-[14px] font-bold leading-snug text-[#111111]">
              {expandedTitle}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[#3D3D3D]">
              {item.description}
            </p>
          </div>
        </div>
        <div className="relative aspect-[3/2] w-full bg-[#1F1F1F]">
          <img
            src={item.bannerPreview}
            alt={`${item.id} banner`}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Limits & Keywords */}
      <div className="mt-4 space-y-2 text-xs">
        <div className="flex items-center justify-between text-[#CBBDB4]">
          <span>
            Title ({sampleCity}):{' '}
            <code className="font-mono-tabular text-[#F5EFEA]">{item.title}</code>
          </span>
          <span
            className={`font-mono-tabular font-semibold ${
              titleLen <= 30 ? 'text-[#7BC79A]' : 'text-[#F4A5AE]'
            }`}
          >
            {titleLen}/30
          </span>
        </div>

        <div className="flex items-center justify-between text-[#CBBDB4]">
          <span className="truncate pr-2">
            Desc: <code className="font-mono-tabular text-[#F5EFEA]">{item.description}</code>
          </span>
          <span
            className={`font-mono-tabular shrink-0 font-semibold ${
              descLen <= 40 ? 'text-[#7BC79A]' : 'text-[#F4A5AE]'
            }`}
          >
            {descLen}/40
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {item.keywordsUsed.map((kw) => (
            <span
              key={kw}
              className="rounded-full bg-[#261F1D] px-2.5 py-0.5 text-[11px] text-[#E2B57E]"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-3 flex-1 text-xs leading-relaxed text-[#9E8E85]">{item.whyItConverts}</p>

      {/* File Paths for PropellerAds Upload */}
      <div className="mt-3 rounded-[14px] bg-[#14100F] p-2.5 text-[11px] text-[#9E8E85]">
        <p className="truncate font-mono-tabular">Icon: {item.iconFile}</p>
        <p className="mt-0.5 truncate font-mono-tabular">Banner: {item.bannerFile}</p>
      </div>

      {/* Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CopyButton text={item.title} label="Title" />
        <CopyButton text={item.description} label="Desc" />
        <CopyButton text={item.queryParams} label="Params" />
        <a
          href={testQuizUrl}
          className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#C7344B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#B2293F]"
        >
          Тест квиза
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

export function AdStudioPreview() {
  const [geo, setGeo] = useState<'cz' | 'pl'>('cz');
  const [sampleCity, setSampleCity] = useState('Praha');
  const [filterRound, setFilterRound] = useState<'all' | 'p1' | 'p2' | 'r1' | 'r2' | 'r3'>('all');

  const switchGeo = (nextGeo: 'cz' | 'pl') => {
    setGeo(nextGeo);
    setSampleCity(nextGeo === 'cz' ? 'Praha' : 'Warszawa');
    setFilterRound('all');
  };

  const cities = geo === 'cz' ? SAMPLE_CITIES_CZ : SAMPLE_CITIES_PL;
  const sourceList = geo === 'cz' ? PUSH_CREATIVES_CZ : PUSH_CREATIVES;

  const items = sourceList.filter((c) => {
    if (geo === 'cz') {
      if (filterRound === 'p1') return c.round.includes('Phase 1');
      if (filterRound === 'p2') return c.round.includes('Day-3');
      return true;
    }
    if (filterRound === 'r1') return c.round.startsWith('Round 1');
    if (filterRound === 'r2') return c.round.startsWith('Round 2');
    if (filterRound === 'r3') return c.round.startsWith('Round 3');
    return true;
  });

  return (
    <div className="min-h-dvh bg-[#120F0E] text-[#F5EFEA]">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <header className="flex flex-col gap-4 border-b border-[#2F2724] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#E2B57E]">
              {geo === 'cz'
                ? 'PROPELLERADS PUSH STUDIO · CZECH REPUBLIC (CZ) · MOBILE ANDROID PRIORITY'
                : 'PROPELLERADS PUSH STUDIO · POLAND (PL) · 4 TARGET SEGMENTS'}
            </p>
            <h1 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em]">
              {geo === 'cz'
                ? 'Матрица CZ Push-креативов Blízko (Фаза 1: $45)'
                : 'Матрица PL Push-креативов Blisko под разные ЦА'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#CBBDB4]">
              {geo === 'cz'
                ? 'Фаза 1 ($45, Android Mobile, ставка $0.009-$0.010): запускаем ровно 4 креатива (CZ1, CZ2, CZ3, CZ5), чтобы не размазывать бюджет. CZ4 и CZ6 подключаем на День 3.'
                : 'Раунд 3 (N1-N6): обновлённые креативы под новые вертикальные образы looks/ с живым польским копирайтом.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full bg-[#1C1715] p-1">
              <button
                type="button"
                onClick={() => switchGeo('cz')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  geo === 'cz' ? 'bg-[#C7344B] text-white' : 'text-[#CBBDB4] hover:text-white'
                }`}
              >
                CZ · Чехия (#1)
              </button>
              <button
                type="button"
                onClick={() => switchGeo('pl')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  geo === 'pl' ? 'bg-[#C7344B] text-white' : 'text-[#CBBDB4] hover:text-white'
                }`}
              >
                PL · Польша
              </button>
            </div>

            <a
              href="/cz?city=Praha&look=klaudia&v=a&c=cz1"
              className="rounded-full bg-[#261F1D] px-4 py-2 text-xs font-semibold text-[#F5EFEA] hover:bg-[#332A27]"
            >
              Открыть CZ квиз (/cz)
            </a>
            <a
              href="/?city=Warszawa&look=klaudia&v=a&c=n1"
              className="rounded-full bg-[#261F1D] px-4 py-2 text-xs font-semibold text-[#F5EFEA] hover:bg-[#332A27]"
            >
              Открыть PL квиз (/)
            </a>
          </div>
        </header>

        {/* Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#9E8E85]">Подстановка {'{city}'}:</span>
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSampleCity(c)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  sampleCity === c
                    ? 'bg-[#C7344B] text-white'
                    : 'bg-[#1C1715] text-[#CBBDB4] hover:text-[#F5EFEA]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(geo === 'cz'
              ? ([
                  ['all', 'Все CZ (6)'],
                  ['p1', 'Фаза 1: Старт (4)'],
                  ['p2', 'День 3: Резерв (2)'],
                ] as const)
              : ([
                  ['all', 'Все PL (14)'],
                  ['r3', 'Раунд 3 (новые фото)'],
                  ['r1', 'Раунд 1 (4 ЦА)'],
                  ['r2', 'Раунд 2 (День 4)'],
                ] as const)
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilterRound(key)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  filterRound === key
                    ? 'bg-[#E2B57E] text-[#120F0E]'
                    : 'bg-[#1C1715] text-[#CBBDB4] hover:text-[#F5EFEA]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <CreativeCard key={item.id} item={item} sampleCity={sampleCity} geo={geo} />
          ))}
        </div>
      </div>
    </div>
  );
}
