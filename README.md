# Multi-GEO Dating Quiz Funnel (`Poblíž.` CZ + `Blisko.` PL) — PropellerAds Push + BeMob + LosPollos

Боевая мультигео-воронка для запуска Push-арбитража на дейтинг (SOI Smartlink) с приоритетным стартом на **Чехию (`CZ`, Android Mobile Classic Push, банк `$96` = `$45` Фаза 1 + `$51` Фаза 2)** и сохранённой **польской версией (`PL`)** на отдельном домене:

- **Приоритетный боевой запуск (Чехия, `CZ`):** **`https://pobliz.online/`** (бренд **`Poblíž.`**, `<html lang="cs">`, 3-шаговый сторис-квиз, словарь **111 городов ЧР** в 6-м падеже) -> **BeMob (`4xth8.bemobtrcks.com`)** -> **LosPollos Dating Smartlink** (уже одобрен, вывод USDT от `$100` по вторникам).
- **Польская версия (интактна для заявок в партнёрки, `PL`):** **`https://bliskopl.online/`** (бренд **`Blisko.`**, `<html lang="pl">`, словарь **104 городов Польши** в падеже `Miejscownik`). Резервный чешский путь: `https://bliskopl.online/cz`.

> **Для Grok-бота (актуальное боевое ведение CZ):** начинай сразу с **[`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md)** — там все 7 жёстких правил оптимизации, комплаенс-файрвол PropellerAds Mainstream, проверенная математика `$45 + $51`, формат отчётности и готовый Мастер-Промпт.

---

## Навигация по документации

| Приоритет | Документ | Назначение | Кому читать |
| :---: | :--- | :--- | :--- |
| **#1 (LIVE)** | **[`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md)** | **Главная операционная система Grok Bot:** Совет 5 специалистов (41 первоисточник + 9 YouTube-интервью), 6 high-ROI приёмов, 7 правил оптимизации `$45 + $51`, комплаенс-файрвол и Мастер-Промпт | **Grok Bot** / Владелец *(главный документ)* |
| **#2 (LIVE)** | **[`docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md`](./docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md)** | Запуск **CZ Mobile Push (`https://pobliz.online/`)**: чеклист UI PropellerAds (`12293420`), безопасный Pre-Flight без VPN, CZ Push Pack (`CZ1–CZ6`) и Dual-Track Фаза 2 | **Grok Bot** / Владелец |
| **#3 (TECH)** | **[`docs/TRACKING_AND_FUNNEL_SPEC.md`](./docs/TRACKING_AND_FUNNEL_SPEC.md)** | Точная спецификация S2S-трекинга (`PropellerAds -> BeMob -> Quiz -> LosPollos/Trafee -> HTTPS Postback`), кейс-инсенситивные параметры URL, `bemobdata` и `bannerPersonaMap` | Разработчик / **Grok Bot** |
| **#4 (OPS)** | **[`docs/GROK_BOT_REGISTRATION_PLAYBOOK.md`](./docs/GROK_BOT_REGISTRATION_PLAYBOOK.md)** | Онбординг и статусы Top-5 CPA (**LosPollos** одобрен, **Trafee** Demo, **Cpamatica / IMI / AdsEmpire**), настройка BeMob и PropellerAds | **Grok Bot** / Оператор |
| **#5 (PL REF)** | **[`docs/MULTI_AUDIENCE_TEST_MATRIX.md`](./docs/MULTI_AUDIENCE_TEST_MATRIX.md)** | Референсная польская матрица **4 ЦА × 8 Push-креативов** (`PL`, `bliskopl.online`) для будущего масштабирования после Чехии | Медиабайер (будущий тест PL) |
| **#6 (CONFIG)** | **[`config/campaign.example.json`](./config/campaign.example.json)** | Схема конфига (`src/config/campaign.json` уже заполнен живыми значениями BeMob/LosPollos/`bannerPersonaMap`) | Разработчик |
| **Архив v1/v2** | [`CONVERSION_COUNCIL_V2_PROTOCOL.md`](./docs/CONVERSION_COUNCIL_V2_PROTOCOL.md), [`REVIEWER_COUNCIL_PROTOCOL.md`](./docs/REVIEWER_COUNCIL_PROTOCOL.md), [`CREATIVE_DIRECTION_AND_AD_PACK.md`](./docs/CREATIVE_DIRECTION_AND_AD_PACK.md), [`MARKET_RESEARCH_PL_DATING.md`](./docs/MARKET_RESEARCH_PL_DATING.md) | Исторические протоколы редизайна Story-Flow, арт-дирекции и первоначального PL-исследования | Справочник / Аудит |

---

## Живая архитектура связки (`CZ` #1)

```mermaid
flowchart LR
    PA["PropellerAds Classic Push<br/>(CZ Android 9+, ID 12293420)<br/>$45 Фаза 1 + $51 Фаза 2"] -->|"zoneid, ${SUBID}, cost,<br/>campaignid, bannerid, user_activity"| BM1["BeMob Campaign URL<br/>(4xth8.bemobtrcks.com)"]
    BM1 -->|"GeoIP city, zone, bid,<br/>cid, bemobdata"| QZ["Poblíž. CZ Story-Quiz<br/>(pobliz.online, 3 шага, <300ms)<br/>enableBackButtonRedirect: false"]
    QZ -->|"CTA / Card / Peers -> /click/1<br/>+ bemobdata"| BM2["BeMob Click Redirect<br/>(/click/1)"]
    BM2 -->|"cid={clickId}"| LP["LosPollos Multi-GEO<br/>Dating Smartlink (CZ SOI)"]
    LP -->|"S2S Postback:<br/>cid={cid}&payout={sum}"| BM1
    BM1 -->|"HTTPS S2S Postback:<br/>visitor_id={externalId}&payout={payout}"| PA
```

---

## Проверенная юнит-экономика запуска (`CZ Mobile Push`, банк `$96`)

| Параметр | Значение (CZ Mobile) | Комментарий |
| :--- | :--- | :--- |
| Общий банк в PropellerAds | **`$96.00`** | **Фаза 1 Discovery:** `$45` (`$12/д`, `$40` UI cap на перелив очереди) + **Фаза 2 Dual-Track:** `$51` (`$35` Whitelist `70%` + `$16` Explorer `Exclude WL+BL` `30%`) |
| Ставка старта (`Manual CPC`) | **`$0.008`** *(коридор `$0.007–$0.010`)* | Потолок аукциона CZ всего `$0.016` (в **2.7×** дешевле PL `$0.043`) |
| Точка безубыточности (`BE eCPM`) | **`$22.86 – $28.57`** | При `CPC $0.008` и целевом `LP CTR 28–35%` |
| Ориентир CZ eCPM (LosPollos) | **`$25–$40`** Push-only *(бенчмарк `$36.7–$47.32`)* | Реалистичный коридор с учётом поправки на Push-трафик (живые TOP-20 LosPollos 2026: `$36.7–$78.1`) |
| Порог вывода LosPollos | **`$100.00` USDT** *(по вторникам)* | Выход на первый вывод `$100+` требует всего **`+4.2%`** суммарного ROI на `$96` (и открывает скрин статистики для активации **Trafee**) |

---

## Статус проекта и автоматическая верификация

- [x] **Multi-GEO Vercel Production (`blisko-pl`):** `https://pobliz.online/` (`dist/cz.html`, `<html lang="cs">`, бренд `Poblíž.`) и `https://bliskopl.online/` (`dist/pl.html`, `<html lang="pl">`, бренд `Blisko.`) разведены через `vercel.json` на уровне Edge CDN без 404 на `/` и `/index.html`, с заголовками `X-Content-Type-Options: nosniff` и `Referrer-Policy: no-referrer-when-downgrade`.
- [x] **3-шаговый Story-Flow квиз + 6 образов (`public/assets/looks/`):** полноэкранные портреты с `0ms` inline-прелоадом, age-smart карусель, кликабельные hero-карточка, полоска совпадений и sticky CTA (чистый BeMob `/click/1?bemobdata=...` без дублирования `cid`), честный GDPR-футер и `enableBackButtonRedirect: false`.
- [x] **Харденинг GeoIP и трекинга:** словари **111 чешских** и **104 польских** городов с очисткой `, Czechia` / районов (`Brno - Královo-Pole`, `Warszawa - Praga-Północ`), кейс-инсенситивный парсер параметров (`cid`/`clickId`, `bid`/`bannerId`, `zone`/`zoneId`, `bemobdata`) и защита от нераскрытых `{macro}`.
- [x] **Живой конфиг `src/config/campaign.json`:** вшиты `https://4xth8.bemobtrcks.com/click/1`, LosPollos fallback и 4 боевых `bannerPersonaMap` ID кампании PropellerAds **`12293420`** (`27974458–27974461`).
- [x] **Автоматизированный QA (`scripts/verify-funnel.mjs`):** проверка конфига, ассетов, `vercel.json`, inline-bootstrap (`node:vm`), модулей трекинга/GeoIP, `dist/` SHA-256 и живого продакшена (`--live`).
- [x] **Grok Bot Genius Playbook:** полная операционная система на базе 41 первоисточника и 9 расшифровок YouTube-интервью ([`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md)).

## Команды разработки и проверки

```bash
npm install
npm run dev          # Локально: / (квиз), /cz.html (CZ), /?preview=ads (студия креативов)
npm run typecheck    # Строгая проверка TypeScript (tsc --noEmit)
npm run build        # Продакшн-сборка в dist/ (pl.html + cz.html для Vercel Edge)
npm run verify       # Локальный полный QA-прогон (6/6 проверок: конфиг, vm, unit, dist, preview)
npm run verify:live  # Боевой прогон (7/7): проверка https://pobliz.online/, https://bliskopl.online/ и SHA-256 паритета
```
