import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { PUSH_CREATIVES, PushCreativeSpec } from '../data/creatives';

const SAMPLE_CITIES = ['Warszawa', 'Kraków', 'Bielsko-Biała', 'Częstochowa', 'Wrocław'];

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
      {copied ? 'Skopiowano' : label}
    </button>
  );
}

function renderExpanded(template: string, city: string): string {
  return template.replace(/\{city\}/g, city);
}

function CreativeCard({ item, sampleCity }: { item: PushCreativeSpec; sampleCity: string }) {
  const expandedTitle = renderExpanded(item.title, sampleCity);
  const titleLen = expandedTitle.length;
  const descLen = item.description.length;
  const testQuizUrl = item.queryParams.replace('{city}', encodeURIComponent(sampleCity));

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
              <span>Chrome · teraz</span>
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
  const [sampleCity, setSampleCity] = useState('Warszawa');
  const [filterRound, setFilterRound] = useState<'all' | 'r1' | 'r2' | 'r3'>('all');

  const items = PUSH_CREATIVES.filter((c) => {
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
              PROPELLERADS PUSH STUDIO · POLAND (PL) · 4 TARGET SEGMENTS
            </p>
            <h1 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em]">
              Матрица Push-креативов Blisko под разные ЦА
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#CBBDB4]">
              Раунд 1 ($50): тестируем 4 разных визуальных гипотезы (сырое селфи, зрелая 39+,
              смелый вечерний флирт, тёплая локальная дата). Раунд 2 ($50): 4 свежих креатива на
              День 4 для масштабирования по вайтлисту зон.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/?city=Warszawa&name=Kasia&v=a&c=t1"
              className="rounded-full bg-[#261F1D] px-4 py-2 text-xs font-semibold text-[#F5EFEA] hover:bg-[#332A27]"
            >
              Открыть квиз (Вариант A)
            </a>
            <a
              href="/?city=Krakow&name=Agnieszka&v=b&c=t2"
              className="rounded-full bg-[#261F1D] px-4 py-2 text-xs font-semibold text-[#F5EFEA] hover:bg-[#332A27]"
            >
              Открыть квиз (Вариант B)
            </a>
          </div>
        </header>

        {/* Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#9E8E85]">Подстановка {'{city}'}:</span>
            {SAMPLE_CITIES.map((c) => (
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

          <div className="flex items-center gap-2">
            {(
              [
                ['all', 'Все креативы'],
                ['r1', 'Раунд 1 (4 ЦА)'],
                ['r2', 'Раунд 2 (День 4)'],
                ['r3', 'Раунд 3 (новые фото)'],
              ] as const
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
            <CreativeCard key={item.id} item={item} sampleCity={sampleCity} />
          ))}
        </div>
      </div>
    </div>
  );
}
