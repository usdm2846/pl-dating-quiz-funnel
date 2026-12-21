# CZ Mobile Push Launch & Grok Bot Migration Playbook (`Blízko.`)

Полный протокол перехода фазы старта с Польши (`PL`) на **Чехию (`CZ`, Android Mobile Classic Push)** по данным живого аукциона **PropellerAds** и eCPM **LosPollos** — **без поломки уже поданных заявок с польской ссылкой `https://bliskopl.online/`**.

---

## 1. Почему Чехия (`CZ Mobile`) — фаворит №1 на стартовый бюджет `$96`

| Метрика (Android Mobile Classic Push) | Польша (`PL`) | **Чехия (`CZ`)** | Выигрыш `CZ` |
| :--- | :---: | :---: | :--- |
| PropellerAds Optimal / Max CPC | `$0.009` / `$0.043` | **`$0.007` / `$0.016`** | Потолок аукциона в **2.7× ниже** |
| Рекомендуемая тестовая ставка (`High+Med`) | `$0.011` | **`$0.009 – $0.010`** | Надёжно выше Optimal без переплаты |
| LosPollos Mobile Smartlink eCPM | `$16.35` (`$0.0164` EPC) | **`$47.32` (`$0.0473` EPC, #7 в мире)** | Монетизация выше в **2.89×** |
| **Точка безубыточности по LP CTR** | `67.3%` (почти без права на ошибку) | **`19.0% – 21.1%`** | Наш 3-шаговый сторис-квиз бьёт с запасом |
| Расчёт на фазу 1 (`$45` = `~4,500` кликов) | Высокий риск минуса | `1,350–1,575` LP-кликов -> ориентир **`$64–$74`** выручки | Шанс выйти в плюс уже на 1-м тесте |

> **Правило банкролла (`$96` в PropellerAds):** в Фазе 1 тратим ровно **`$45`** (`3 дня × $15/день`), оставляя **`$51`** на масштабирование белых зон Чехии (или резервный запуск Венгрии `HU`, `$0.006` Optimal / `$37.81` eCPM). **Не делить `$45` на 5 партнёрок и 6 креативов!** Запускать **4 креатива (`CZ1, CZ2, CZ3, CZ5`)** и **2–3 сети**.

---

## 2. Домен и мультигео-архитектура на одном Vercel-проекте (`blisko-pl`)

Один репозиторий (`pl-dating-quiz-funnel`) и один Vercel-проект (`blisko-pl`, `$0` за хостинг) одновременно обслуживают обе страны без 404 и без утечки польского `<title>` краулерам (`vercel.json` + отдельный HTML-вход `cz.html`):

| URL | Язык / Бренд | Назначение |
| :--- | :--- | :--- |
| **`https://bliskopl.online/`** | `PL` (`Blisko.`) | **Не трогаем!** Все поданные ранее заявки в партнёрки видят живой польский квиз без несоответствий. |
| **`https://bliskopl.online/cz`** | `CZ` (`Blízko.`) | Мгновенный рабочий URL чешской версии (готов сразу после деплоя; пригоден для смоук-теста и QA). |
| **`https://blizkocz.online/`** *(рекомендовано, `$1.49/год`)* | `CZ` (`Blízko.`) | Боевой домен для масштабирования CZ Push: чехи не видят `pl` в адресной строке Chrome, изолирует репутацию домена от PL и даёт чистый CNAME для BeMob (`go.blizkocz.online`). |

**Доступные варианты доменов в Vercel Registrar (проверено вживую):**
- **`blizkocz.online`** — **`$1.49`** / 1 год (продление `$27`, `autoRenew: false` — точный двойник `bliskopl.online`, **выбор №1**)
- **`pobliz.online`** — **`$1.49`** / 1 год (продление `$27`, нативное чешское слово «поблизости»)
- **`dnesvecer.online`** — **`$1.49`** / 1 год (продление `$27`)
- `blizkocz.cz` — `$16.99` / 1 год (не брать на тест `$45`, чтобы не сжечь 38% тестового бюджета — докупить при скейле от `$50/день`)

*(Любой из доменов `blizkocz.online` / `pobliz.online` / `dnesvecer.online` достаточно привязать к существующему проекту `blisko-pl` в Vercel — корень `/` автоматически отдаст чешскую версию `cz.html` без правок кода.)*

---

## 3. Инструкция для Grok-бота: что поменять, а что НЕ трогать

### Правило №0 — НЕ переподавать и НЕ редактировать анкеты на модерации!
- **Никаких дубликатов аккаунтов** и **никакого редактирования `Website URL` (`https://bliskopl.online/`)** в уже отправленных заявках! Во всех анкетах уже указаны ГЕО `PL, DE, CZ, EU`, а корень `bliskopl.online/` остаётся 100% польским — модерация пройдёт чисто.

### 3.1. Матрица действий по 5 партнёрским сетям (после апрува)

| Партнёрка | Тип ссылки | Нужно менять ссылку / писать AM под `CZ`? | Порог вывода (USDT) | Роль в тесте Фазы 1 (`$45`) |
| :--- | :--- | :--- | :---: | :--- |
| **LosPollos** | Multi-GEO Dating Smartlink | **НЕТ** — та же ссылка (`&cid={clickId}`) сама монетизирует `CZ Mobile` по `$47.32` eCPM | `$100` | **Якорь теста (`50–60%` веса).** Ничего менять не нужно. |
| **Trafee** | Multi-GEO AI Smartlink | **НЕТ** — та же ссылка (`&track={clickId}`) сама подбирает `CZ` SOI-офферы | **`$50` (+10% Starter Pack)** | **Кэшфлоу-партнёр (`30–40%` веса).** Проверить активацию Starter Pack. |
| **Cpamatica** | Direct SOI + `Flow` Smartlink | **ДА для прямых офферов!** Польские прямые офферы имеют жёсткий GEO-лок — **нельзя лить CZ на PL-оффер!** Запросить у AM чешские прямые SOI или настроить `Flow` под `CZ`. | **`$50`** | **Претендент (`30%` веса** после получения CZ прямого SOI). Удобный порог `$50`. |
| **AdsEmpire** | Exclusive Direct SOI + EU Smartlink | **ДА для прямых офферов** (строгий GEO-лок). Smartlink — мультигео. Запросить топ-2 прямых CZ Android SOI. | `$250` | Подключать на Фазе 2 (или `25%` сплит только при готовности докрутить до `$250`). |
| **iMonetizeIt (IMI)** | Multi-GEO Dating Smartlink | **НЕТ** — та же ссылка (`&click_id={clickId}`) работает на `CZ`. | **`$500`** | **Держать на `0%` в тесте `$45`!** Апрувнуть и настроить Postback сейчас, но не морозить `$15` тестовой выручки под порогом `$500`. |

**Готовый скрипт менеджеру AdsEmpire / Cpamatica (EN — отправить после апрува в чат AM):**
> Hi [Name]! Quick update on our launch sequence: based on live PropellerAds Mobile Push CPC vs EU Dating eCPM this week, we are launching our first Android Mobile Push wave on **Czech Republic (CZ)** ahead of PL, using our localized Czech 3-step story quiz pre-lander (`https://blizkocz.online/?city=Praha&look=klaudia&v=a` — or `https://bliskopl.online/cz?city=Praha&look=klaudia&v=a`), tracked via BeMob S2S.
>
> Could you please unlock your **top 2 converting direct CZ SOI Dating offers (Android Mobile, Mainstream / Soft Casual)** and confirm whether your **Dating Smartlink / Flow** is optimized for CZ Push? Ready to send clean test clicks right away.

**Опциональный пинг менеджеру LosPollos / Trafee (только если спросят про ГЕО):**
> Hi [Name]! Quick heads-up: our first PropellerAds Android Mobile Push wave is launching on **Czech Republic (CZ)** through our localized Czech quiz (`https://blizkocz.online/`), BeMob S2S tracked. Confirming our Dating Smartlink is ready for clean CZ Android Push (zero incent/proxy/bot). Thanks!

---

### 3.2. Что поменять в BeMob (5 минут)

| Сущность BeMob | Действие | Точная настройка |
| :--- | :--- | :--- |
| **Traffic Source (`PropellerAds`)** | **Оставить как есть** | Проверить, что заведены параметры: `External ID = ${SUBID}`, `custom1 = {zoneid}`, `custom2 = {campaignid}`, **`custom3 = {bannerid}`**, `cost = {cost}`, и стоит HTTPS S2S Postback PropellerAds. |
| **Affiliate Networks (все 5)** | **Не трогать** | Постбэки глобальные и одинаковые для PL и CZ. |
| **Offers** | **Переиспользовать Smartlink / добавить CZ Direct** | Смартлинки `LosPollos` и `Trafee` переиспользуем как есть (мультигео). Для прямых чешских SOI из `Cpamatica` / `AdsEmpire` создать отдельные офферы (`Cpamatica - CZ SOI #1`). |
| **Landings** | **Создать НОВЫЙ Landing** | Name: **`Blizko CZ Quiz Prelander`** · Offers count: `1` (или `2` при подключении Back-Button позже).<br>URL (с доменом): `https://blizkocz.online/?city={city}&zone={custom1}&bid={custom3}&cid={clickId}`<br>URL (если старт на `/cz`): `https://bliskopl.online/cz?city={city}&zone={custom1}&bid={custom3}&cid={clickId}`<br>*(Опционально включить в BeMob передачу `bemobdata` — наш `tracking.ts` уже умеет перехватывать и пробрасывать `bemobdata` в `/click/1` для браузеров без cookies!)* |
| **Campaigns** | **Создать НОВУЮ Campaign** | Name: **`PropellerAds - CZ Android Push -> Blizko CZ`** · Country: `Czech Republic` · Cost: `Auto`.<br>**Built-in Flow -> Default Path:** Landing `Blizko CZ Quiz Prelander (100%)` -> **2–3 оффера максимум** (`60% LosPollos / 40% Trafee` или `40% LosPollos / 30% Cpamatica CZ SOI / 30% Trafee`). |

> **Важно по `src/config/campaign.json`:**
> 1. **`bemobClickUrl` (`https://<BEMOB_DOMAIN>/click/1`) работает СРАЗУ для обеих кампаний (PL и CZ)**, если они висят на одном трекинг-домене BeMob — BeMob определяет активную кампанию по сессии посетителя (cookie + `bemobdata`). Поле `locales.cs.bemobClickUrl` заполнять нужно **только** если вы вынесете чешский трекер на отдельный CNAME-домен (`go.blizkocz.online/click/1`).
> 2. **`bannerPersonaMap`:** в PropellerAds Classic Push у всех креативов одной кампании **один общий Target URL**. Чтобы фото на шаге 1 квиза на 100% совпадало с иконкой пуша: создайте 4 креатива (`CZ1, CZ2, CZ3, CZ5`) в черновике/паузе -> скопируйте их 4 числовых ID (`bannerid`) -> впишите их в `bannerPersonaMap` в `src/config/campaign.json` (`"ID1": "klaudia"`, `"ID2": "kasia"`, `"ID3": "karolina"`, `"ID4": "mature"`) -> задеплойте -> включайте трафик.

---

### 3.3. Точные настройки кампании в PropellerAds (`CZ Android Mobile`)

- **Campaign Name:** `CZ_Push_Mob_And_HighMed_Quiz_v1`
- **Format:** `Push Notifications` -> **Classic Push ONLY** (без In-Page Push; **отключить Partner / Broker traffic**, лить только Direct Zones!).
- **Pricing Model:** **`CPC`** (переход/дубль на `CPA Goal 2.0` после `20–30+` подтверждённых S2S-конверсий).
- **Target URL (из новой CZ-кампании BeMob):**
  ```text
  https://<YOUR_BEMOB_DOMAIN>/go/<CZ_CAMPAIGN_HASH>?zoneid={zoneid}&subid=${SUBID}&cost={cost}&campaignid={campaignid}&bannerid={bannerid}
  ```
- **GEO:** `Czech Republic (CZ)`
- **Platform / OS:** **`Mobile -> Android 9+`** *(строго БЕЗ Desktop, Tablet, iOS и старого Android `<8`)*.
- **User Activity:** **`High` + `Medium`** *(отключить `Low`)*.
- **Browser Language:** **`Czech` + `Slovak` + `English`** *(удерживает чешских IT-мужчин на английском Android и словаков в ЧР, отсекая случайных туристов)*.
- **Frequency Capping:** `1 impression / 24 hours`.
- **Dayparting (Prague / CET):** **`09:00 – 00:30 CET`** *(пауза `01:00 – 08:30 CET`, чтобы `$15/день` не сливались в 3 ночи)*.
- **Bid Ladder:** старт **`$0.009` CPC** -> если спенд `<$1.50/ч` днём, шаг на **`$0.010`** (потолок discovery `$0.011`; если спенд `>$4.50/ч`, снизить до `$0.008`).
- **Budget Caps:** **`$15 / day`**, **`$45` Total Campaign Cap** (`$51` остаётся в резерве).
- **Правила чистки (проверять каждые `$5–$7` спенда):**
  - Зона без конверсий при спенде **`$0.90–$1.10`** -> мгновенный **Blacklist**.
  - Зона с `>= 80–100` кликами и **`LP CTR < 12%`** -> мгновенный **Blacklist**.
  - Креатив с `0` конверсий после `$4–$5` спенда (при наличии конверсий у других) или `LP CTR < 18%` -> пауза, на День 3 подключаем `CZ4 (city)` / `CZ6 (cafe)`.

---

## 4. Боевой CZ Push Pack (`CZ1–CZ6`) — 100% нативный разговорный чешский

Все заголовки проверены вплоть до длинного города **`České Budějovice`** (`16` символов -> макс. `30/30`!), все описания `<= 40` символов, 100% Mainstream-безопасны (никаких фейковых км, фейковых DM и adult-слов).

| ID | Фаза | Образ (`look`) | Title (`<=30` даже на ČB) | Description (`<=40`) | Файлы (`192x192` / `720x480`) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **CZ1** | **Фаза 1 (Старт)** | `klaudia` (Tereza, 28) | `{city}: volný večer?` | `Dva drinky a jiskra. Mrkni, kdo má čas` | `looks/icons/klaudia_icon_192x192.jpg` / `looks/banners/klaudia_720x480.jpg` |
| **CZ2** | **Фаза 1 (Старт)** | `kasia` (Katka, 26) | `{city}: nespíš?` | `Kdo dnes taky sedí doma? Podívej se` | `looks/icons/kasia_icon_192x192.jpg` / `looks/banners/kasia_720x480.jpg` |
| **CZ3** | **Фаза 1 (Старт)** | `karolina` (Klára, 32) | `{city}: na drink?` | `Po práci bez plánu. Kdo má dnes chuť?` | `looks/icons/karolina_icon_192x192.jpg` / `looks/banners/karolina_720x480.jpg` |
| **CZ5** | **Фаза 1 (Старт)** | `mature` (Petra, 39) | `{city}: zralé 35+` | `Víno, úroveň a žádné hry. Diskrétně` | `looks/icons/mature_icon_192x192.jpg` / `looks/banners/mature_720x480.jpg` |
| **CZ4** | День 3 (Резерв) | `city` (Veronika, 33) | `{city}: na víno?` | `Večerní procházka, nic na sílu. Zdarma` | `looks/icons/city_icon_192x192.jpg` / `looks/banners/city_720x480.jpg` |
| **CZ6** | День 3 (Дневной) | `cafe` (Markéta, 27) | `{city}: rychlé kafe?` | `Začne to přes den, skončí večer. Mrkni` | `looks/icons/cafe_icon_192x192.jpg` / `looks/banners/cafe_720x480.jpg` |

*(Все 6 карточек с живой подстановкой `Praha / Brno / Ostrava / České Budějovice / Hradec Králové / Zlín` и кнопками копирования доступны локально в студии `http://127.0.0.1:5173/?preview=ads`.)*
