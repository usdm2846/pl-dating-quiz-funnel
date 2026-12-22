# Grok Bot Playbook: Регистрация и онбординг (Top-5 Dating CPA + PropellerAds + BeMob)

> [!IMPORTANT]
> **Актуальный боевой запуск переключён на Чехию (`CZ`, `https://pobliz.online/`), аккаунт LosPollos уже одобрен!**  
> - Для ежедневной оптимизации, аналитики и Мастер-Промпта Grok Bot используй **[`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md)** и **[`docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md`](./CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md)**.  
> - Текущий файл сохраняет онбординг-скрипты и S2S-шаблоны Top-5 CPA. Польский домен **`https://bliskopl.online/`** сохранён нетронутым ради уже поданных анкет (**Cpamatica**, **iMonetizeIt**, **Trafee**).

Этот документ предназначен для автономного агента (**Grok Bot**) или оператора, чтобы параллельно пройти регистрацию в **топ-5 партнёрских сетях** (**AdsEmpire**, **Cpamatica**, **LosPollos**, **iMonetizeIt**, **Trafee**), рекламной сети **PropellerAds** и облачном трекере **BeMob** — для боевого **сплит-теста по реальному `EPC`** без зависимости от одной сетки.

> **Важно по безопасности и комплаенсу:**  
> - Регистрируй аккаунты **только с чистого реального IP** (никаких бесплатных VPN/прокси или мультиаккаунтов — все 5 сетей банят аккаунты за прокси/фрод на старте).  
> - Если на шаге регистрации появится CAPTCHA, email-код, 2FA, Telegram-подтверждение или KYC — **остановись и запроси подтверждение у владельца**.  
> - Никогда не коммить реальные пароли, API-ключи и приватные кошельки в публичный GitHub.

---

## Общий профиль медиабайера (использовать во всех анкетах — «взрослое» позиционирование)

> **Почему это критично:** **AdsEmpire, Cpamatica, LosPollos и iMonetizeIt** жёстче отсеивают новичков, чем Trafee. Не пиши в анкетах «я новичок, тестирую `$100`». Подавайся как **performance media buyer с готовой воронкой, собственным локализованным квиз-прелендом и S2S-трекингом**, который запускает новый ГЕО-тест на Польшу с планом масштабирования.

- **Роль:** Performance Media Buyer / Independent Affiliate
- **Целевая вертикаль:** Mainstream & Soft Casual Dating (`SOI` — Direct Offers + Smartlink)
- **Целевое ГЕО:** Poland (`PL`), далее масштабирование на Tier-2 / Tier-1 EU (`CZ`, `SK`, `DE`, `AT`, `CH`, `ES`)
- **Источник трафика:** Paid Push Notifications & In-Page Push (`PropellerAds`, далее `RollerAds` / `RichAds`), Android Mobile & Desktop отдельно
- **Воронка:** Custom localized 3-step Story-Flow quiz pre-lander (`Blisko.` PL `https://bliskopl.online/` + `Poblíž.` CZ `https://pobliz.online/`, Vercel Edge `<300ms`) -> BeMob S2S tracker -> Offer / Smartlink
- **План оборота:** `$150 – $300` initial split-test & zone whitelist -> масштабирование до `$1,000 – $3,000+/mo` на плюсовых связках
- **Метод выплат:** `USDT (TRC-20)`
- **Мессенджер для связи с менеджером:** Telegram владельца *(запросить `@username` у владельца перед отправкой форм)*
- **Живой преленд для поля `Website / Landing Page URL` в анкетах и чате с менеджером:**
  - Основная ссылка: `https://bliskopl.online/`
  - Демо с Message Match под Варшаву: `https://bliskopl.online/?city=Warszawa&name=Maja&v=a`

---

## Матрица приоритетов: в какие партнёрки подаваться (Top-5 под PL Dating SOI)

| Приоритет | Партнёрка | Главная сила в Польше (`PL`) | Ожидаемый апрув | Что запрашивать у менеджера |
| :---: | :--- | :--- | :---: | :--- |
| **#1** | **AdsEmpire** | Прямые эксклюзивные EU/PL SOI офферы (`$1.00–$2.50+`) + EU Smartlink | `24–72 ч` (пн–пт) | Топ-2 прямых PL SOI оффера (Mainstream/Casual Mobile) + доступ к Dating Smartlink |
| **#2** | **Cpamatica** | Свои **in-house** Mainstream-бренды (макс. CR на нашем квизе) + `Flow` Smartlink | `24–48 ч` (пн–пт) | In-house PL Mainstream SOI офферы + настройка `Flow` под PL Push |
| **#3** | **LosPollos** | Эталонный EU Smartlink под Push/Pop (контрольный бенчмарк `EPC`) | `24–72 ч` (пн–пт) | Доступ к Dating Smartlink (PL / EU Push-friendly) |
| **#4** | **iMonetizeIt (IMI)** | Сильнейший Smartlink именно под Push (`PropellerAds`), `0%` потерь трафика | `24–48 ч` (пн–пт) | Dating Smartlink (Mainstream/Casual) + опционально прямые PL SOI |
| **#5** | **Trafee** | Быстрый AI-смартлинк под Android Push + бонус **`+10%`** на 1-ю выплату | `24–48 ч` (пн–пт) | **Starter Pack** (`$50` USDT + `+10%`) + PL Mainstream/Casual Smartlink |

> **Правило выходных:** если заявки поданы в пятницу вечером / субботу / воскресенье — менеджеры и комплаенс обычно выходят на связь в **понедельник утром**. Не ждать молча: сразу писать в Live Chat кабинета или назначенному AM в Telegram.

---

## Этап 1. Регистрация в 5 партнёрских сетях (подаваться параллельно)

### 1.1. AdsEmpire (Приоритет #1 — прямые PL SOI офферы до `$2.50+`)

- **URL регистрации:** `https://adsempire.com/` -> **Sign Up** (`https://adsempire.com/signup` или `https://partners.adsempire.com/`)
- **Поля анкеты:**
  - Vertical: `Dating (Mainstream & Casual)`
  - Traffic Sources: `Push Notifications`, `In-Page Push` (`PropellerAds`)
  - Top GEOs: `PL` (Poland), `DE`, `CZ`, `EU`
  - Payment Method: `USDT (TRC-20)`
- **Готовый скрипт для анкеты / менеджера (EN — рекомендуется):**
  > Hi! I'm a performance media buyer launching a dedicated Poland (PL) Mainstream & Soft Casual Dating SOI campaign via PropellerAds Push & In-Page Push (separate Android Mobile and Desktop streams).
  > Funnel: custom Polish-localized 3-step quiz pre-lander (`https://bliskopl.online/?city=Warszawa&name=Maja&v=a`, mobile-first, strict Mainstream compliance) tracked via BeMob S2S (`clickid` / `payout`).
  > I'm running an initial `$200–$300` zone-whitelisting split test with a clear plan to scale profitable PL zones and expand into DACH/CEE (`$1k–$3k+/mo`). Strictly compliant traffic — zero incent, zero VPN/proxy/bot traffic.
  > Could you approve my account and recommend your top-converting direct PL SOI Dating offers (Android Mobile) plus your Dating Smartlink for a head-to-head EPC test?
- **Если менеджер просит скрины прошлой статы:**
  > I'm transitioning from general digital/performance marketing into dedicated EU Dating Push with my own custom quiz infrastructure (`https://bliskopl.online/`). I don't recycle fake screenshots — you can inspect our live Polish quiz pre-lander right now, and I will share live BeMob & PropellerAds campaign stats as soon as the first test clicks start running.
- **S2S-трекинг в BeMob:**
  - В BeMob: `Affiliate Networks -> New from template -> AdsEmpire`.
  - Offer URL (добавить clickid): `https://<ADSEMPIRE_LINK>&clickid={clickId}`
  - Global Postback в AdsEmpire (**Postback URLs**):
    ```text
    https://<YOUR_BEMOB_DOMAIN>/postback?cid={clickid}&payout={payout}
    ```
    *(Удалить лишние `&txid=OPTIONAL&status=OPTIONAL`, если не используешь их.)*

---

### 1.2. Cpamatica (Приоритет #2 — инхаус Mainstream PL SOI + `Flow` Smartlink)

- **URL регистрации:** `https://cpamatica.io/` -> **Sign Up / Publishers** (`https://partners.cpamatica.io/`)
- **Поля анкеты:**
  - Vertical: `Mainstream Dating / Casual Dating`
  - Traffic Sources: `Push / In-Page Push` (`PropellerAds`), `Native`
  - Main GEOs: `PL`, Tier-2 & Tier-1 EU
  - Payment Method: `USDT (TRC-20)`
- **Готовый скрипт для анкеты / менеджера (EN):**
  > Hi! I run compliant Mainstream & Soft Casual Dating Push campaigns (PropellerAds) targeting Poland (PL) through a custom Polish 3-step interactive quiz pre-lander (`https://bliskopl.online/?city=Warszawa&name=Maja&v=a`) with BeMob S2S tracking.
  > Our creative angles and quiz are 100% SFW Mainstream (ages 24+, localized Polish copy, zero explicit adult angles), which aligns closely with Cpamatica's in-house dating brands.
  > Looking to split-test your top in-house PL SOI offers alongside your Flow Smartlink against competing networks, then scale the highest-EPC winner. Could you please activate my account and suggest the best PL Mainstream SOI offers for Android Push?
- **S2S-трекинг в BeMob:**
  - В BeMob: `Affiliate Networks -> New from template -> Cpamatica`.
  - Offer URL: `https://<CPAMATICA_LINK>&subid={clickId}` *(проверить в интерфейсе Get Link, использует ли оффер `subid=` или `click_id=`)*.
  - Global Postback в Cpamatica (**Conversion Tracking / Postback**):
    ```text
    https://<YOUR_BEMOB_DOMAIN>/postback?cid={click_id}&payout={payout}&txid={transaction_id}&status={status}
    ```
    *(Сверить точные названия токенов в подсказке панели Cpamatica при вставке.)*

---

### 1.3. LosPollos (Приоритет #3 — эталонный EU Smartlink-бенчмарк)

- **URL регистрации:** `https://lospollos.com/` -> **Sign Up**
- **Поля анкеты:**
  - Vertical: `Dating Smartlink`
  - Traffic Sources: `Push Notifications`, `In-Page Push` (`PropellerAds`)
  - Main GEOs: `PL` (Poland), `EU`
  - Payment Method: `USDT (TRC-20)`
- **Готовый скрипт для анкеты / менеджера (EN):**
  > Hi! I'm launching a paid Push & In-Page Push campaign on Poland (PL) via PropellerAds (Android Mobile & Desktop separated) using a custom Polish 3-step quiz pre-lander (`https://bliskopl.online/?city=Warszawa&name=Maja&v=a`) and BeMob S2S tracking (`cid` / `sum`).
  > I want to include LosPollos Dating Smartlink as our primary EU benchmark in a controlled BeMob split test and route full scaling volume to the top EPC performer.
  > Clean paid ad-network traffic only — no incent, no bots/proxies, no restricted messenger traffic. Ready to share live tracker setup upon request.
- **S2S-трекинг в BeMob:**
  - В BeMob: `Affiliate Networks -> New from template -> LosPollos`.
  - Smartlink URL: `https://<LOSPOLLOS_SMARTLINK>&cid={clickId}`
  - Global Postback в LosPollos (**Settings -> Postback**):
    ```text
    https://<YOUR_BEMOB_DOMAIN>/postback?cid={cid}&payout={sum}
    ```
    *(Критично: обязательно удалить хвост `&txid=OPTIONAL&status=OPTIONAL` — LosPollos их не использует.)*

---

### 1.4. iMonetizeIt / IMI (Приоритет #4 — мощный Push-смартлинк с 0% потерь)

- **URL регистрации:** `https://imonetizeit.com/` -> **Sign Up**
- **Поля анкеты:**
  - Vertical: `Dating (Mainstream & Casual Smartlink)`
  - Traffic Sources: `Push` / `In-Page Push` (`PropellerAds`)
  - Main GEOs: `PL`, `CEE / EU`
  - Payment Method: `USDT` *(порог `$500` — копим в долгую, если победит по EPC)*
- **Готовый скрипт для анкеты / менеджера (EN):**
  > Hi! I'm running paid Push & In-Page Push traffic on Poland (PL) from PropellerAds into a custom localized Polish quiz pre-lander (`https://bliskopl.online/?city=Warszawa&name=Maja&v=a`) with BeMob S2S postback tracking.
  > Looking to split-test iMonetizeIt's Dating Smartlink (Mainstream/Casual) against other Tier-1 dating networks and scale the winning funnel on whitelisted PL zones. Clean paid media traffic only (zero incent/proxy/bot). Please approve my account and advise whether Mainstream or Dating Smartlink performs better on PL Android Push right now.
- **S2S-трекинг в BeMob:**
  - В BeMob: `Affiliate Networks -> New from template -> IMonetizeit`.
  - Smartlink URL: `https://<IMI_SMARTLINK>&click_id={clickId}` *(или авто-подстановка из шаблона BeMob)*.
  - Global Postback в iMonetizeIt (**Profile Settings -> Global Postback**, включить toggle):
    ```text
    https://<YOUR_BEMOB_DOMAIN>/postback?cid=<click_id>&payout=<payout>
    ```
    *(Обрати внимание на угловые скобки `<click_id>` и `<payout>` — сверить с живой подсказкой в панели IMI.)*

---

### 1.5. Trafee (Приоритет #5 — быстрый AI Smartlink под Android Push + бонус `+10%`)

- **URL регистрации:** `https://www.trafee.com/` -> **Sign Up** (`https://my.trafee.com/registration`)
- **О программе Starter Pack:** `https://www.trafee.com/blog/news/best-dating-affiliate-programs-2026-trafee/`
- **Поля анкеты:**
  - Email: рабочий email владельца (Gmail / Proton)
  - Messenger: Telegram владельца (менеджеры Trafee активно пишут в TG)
  - Vertical: `Dating (Mainstream / Casual Smartlink)`
  - Traffic Sources: `Push Notifications`, `In-Page Push` (`PropellerAds`)
  - Main GEOs: `PL` (Poland), Tier-2 EU
- **Готовый скрипт для анкеты / менеджера (EN):**
  > Hi! I'm launching a focused campaign on Poland (PL) Mainstream/Casual Dating SOI Smartlink.  
  > Traffic source: paid Push & In-Page Push from PropellerAds (separate Android Mobile and Desktop campaigns).  
  > Funnel: custom localized Polish 3-step quiz pre-lander (`https://bliskopl.online/?city=Warszawa&name=Maja&v=a`), tracked via BeMob S2S postback (`{track}` / `{sum}`).  
  > Running an initial zone-whitelisting split test with plans to scale profitable PL zones. Strictly compliant traffic only — no incentivized traffic, no bots/VPN/proxies, and no restricted messenger traffic.  
  > Could you please approve my account, activate the **Starter Pack** (`$50` min payout in USDT TRC-20 + `+10%` first payout bonus), and confirm the best PL Dating Smartlink vertical (Mainstream vs Casual)?
- **Русский вариант (если менеджер RU-говорящий — в Trafee их много):**
  > Привет! Запускаю связку по Польше (PL) на Dating Smartlink (SOI).  
  > Источник трафика: платные Push и In-Page Push в PropellerAds (отдельные кампании под Android Mobile и Desktop).  
  > Воронка: свой локализованный польский квиз-преленд на 3 вопроса + S2S-трекер BeMob (`{track}` / `{sum}`).  
  > Делаю стартовый сплит-тест и отсев зон по блэклисту, дальше масштабирование на вайтлист. Трафик строго чистый — без мотивированного, без VPN/прокси/эмуляторов и без запрещённых мессенджеров.  
  > Прошу апрувнуть аккаунт, подключить **Starter Pack** (минималка `$50` на USDT TRC-20 + бонус `+10%` на первую выплату) и подсказать оптимальный Smartlink под PL Push (Mainstream или Casual Dating).
- **КРАСНЫЕ ЛИНИИ TRAFEE (бан без выплаты):**
  - Запрещённые источники: `Discord`, `WhatsApp`, `Snapchat`, `Kik`, `MeetMe`, `Badoo`, `POF`, `Skout`, `Manhunt.net`.
  - `Proxy / VPN / Tor / Emulators / Headless bots` — **никогда не тестировать оффер самому под VPN!**
  - Фейковые / мотивированные регистрации (`Incent`), обещания денег/подарков.
- **S2S-трекинг в BeMob:**
  - В BeMob: `Affiliate Networks -> New from template -> Trafee`.
  - Smartlink URL: `https://<TRAFEE_SMARTLINK_URL>&track={clickId}`
  - Global Postback в Trafee (**Postback / Global Postback**):
    ```text
    https://<YOUR_BEMOB_DOMAIN>/postback?cid={track}&payout={sum}
    ```

---

### 1.6. Скрипт запроса бампа ставки (+15–25%) и приватных PL-офферов (после первых 50–100 лидов)

Как только одна из сетей выиграет сплит-тест в BeMob и наберётся `50–100` чистых SOI-лидов, отправь менеджеру победителя (особенно в **AdsEmpire** и **Cpamatica**):

> Hi! We just wrapped up our initial Poland (PL) Android Push quiz split test and your funnel came out on top by EPC (`<X>` leads over the last `<N>` days, clean whitelisted PropellerAds zones, zero fraud/incent).
> Before we shift 100% of our PL scaling budget (`$50–$100/day` next phase) into your account, could you check our lead quality with the advertiser and unlock:
> 1) a payout bump (`+15–25%`) on our top PL SOI offer / Smartlink, and
> 2) any private high-converting Polish Mainstream/Casual SOI offers we should test next?

---

## Этап 2. Регистрация в BeMob и настройка 4-стороннего сплит-теста (EPC Battle)

BeMob даёт **100,000 бесплатных событий/мес** — этого с запасом хватает на тест и первые круги масштабирования.

### 2.1. Регистрация
- URL: `https://bemob.com/` -> **Sign Up Free** -> подтвердить email.

### 2.2. Настройка 5 сущностей в BeMob
1. **Traffic Source -> New from template -> `PropellerAds`**:
   - Проверить, что `External ID` = `${SUBID}`, а кастомные параметры содержат `custom1={zoneid}`, `custom2={campaignid}`, `custom3={bannerid}`, `custom4={user_activity}`, `cost={cost}`. *(Токен `{city}` у PropellerAds не поддерживается — город вычисляется в BeMob по GeoIP.)*
   - Вставить **HTTPS** S2S Postback URL из PropellerAds (см. Этап 3).
2. **Affiliate Networks -> New from template** — добавить все апрувнутые сетки (`AdsEmpire`, `Cpamatica`, `LosPollos`, `IMonetizeit`, `Trafee`) и вставить их Postback URL в соответствующие кабинеты ПП (см. Этап 1).
3. **Offers -> New** — создать по 1 офферу на каждую апрувнутую сеть (с `Payout: Auto`, чтобы цена лида приходила динамически из постбэка):
   - `AdsEmpire - PL SOI Direct / Smartlink` (`&clickid={clickId}`)
   - `Cpamatica - PL In-house SOI / Flow` (`&subid={clickId}`)
   - `LosPollos - PL Dating Smartlink` (`&cid={clickId}`)
   - `IMI - PL Dating Smartlink` (`&click_id={clickId}`)
   - `Trafee - PL Dating Smartlink` (`&track={clickId}`)
4. **Landing -> New** *(квизы уже задеплоены на Vercel)*:
   - CZ (приоритет): `Pobliz CZ Quiz Prelander` -> `https://pobliz.online/?city={city}&zone={custom1}&bid={custom3}&cid={clickId}` *(BeMob автоматически пробрасывает `bemobdata`)*
   - PL (резерв): `Blisko PL Quiz Prelander` -> `https://bliskopl.online/?city={city}&zone={custom1}&bid={custom3}&cid={clickId}`
   - Offers count: `1`
   - **Click URL** (зашит в `src/config/campaign.json`):
     ```text
     https://<YOUR_BEMOB_DOMAIN>/click/1
     ```
5. **Campaign -> New (Схема сплит-теста по реальному `EPC`):**
   - **Destination -> Built-in Flow -> Default Path**:
     - Landing: `Blisko PL Quiz Prelander` (`100%`)
     - Offers: добавить **все апрувнутые сети (3–4 шт.) с равным весом** (например, `25 / 25 / 25 / 25` или `33 / 33 / 34`).
   - **Правило выбора победителя после `$150–$250` спенда (минимум 1,000+ LP-кликов на каждую сеть):**
     - В BeMob открыть **Reports -> Offers** и сортировать по **`EPC`** (Revenue / Clicks), а не по голому Payout!
     - Сети с `EPC` ниже среднего на `25%+` -> вес `0%` (отключить).
     - Переключить **`80–100%`** трафика на Топ-1 / Топ-2 по `EPC` и запросить бамп ставки скриптом из раздела `1.6`.
   - **Back-Button монетизация:** после выбора победителя можно создать в BeMob отдельный лёгкий оффер/путь на `?src=back` (например, направить отказной Back-Button трафик на **LosPollos** или **IMI**, которые лучше всех монетизируют остаточный трафик).

---

## Этап 3. Регистрация в PropellerAds (Источник Push-трафика)

### 3.1. Регистрация
- URL: `https://propellerads.com/` -> **Sign Up -> Advertiser**
- Выбрать аккаунт `Individual` (физлицо), подтвердить email.
- Пополнение: от **`$100`** (рекомендуемо `$150–$250` для статистически чистого 4-стороннего сплита партнёрок; **пополнение выполняет только владелец!**).

### 3.2. Получение S2S Postback URL (передача конверсий из BeMob в PropellerAds)
1. В PropellerAds перейти в **Tracking**.
2. Выбрать **BeMob** (или Other Tracker) -> скопировать сгенерированный **S2S Postback URL**:
   ```text
   https://ad.propellerads.com/conversion.php?aid=XXXXXX&pid=&tid=YYYYYY&visitor_id=${SUBID}&payout=${PAYOUT}
   ```
3. Вставить этот URL в **BeMob -> Traffic Sources -> PropellerAds -> Postback URL**, заменив `${SUBID}` на `{externalId}` и `${PAYOUT}` на `{payout}`:
   ```text
   https://ad.propellerads.com/conversion.php?aid=XXXXXX&pid=&tid=YYYYYY&visitor_id={externalId}&payout={payout}
   ```

### 3.3. Настройки тестовой кампании (НЕ запускать до загрузки креативов и деплоя квиза!)
- **Ad Format:** `Push Notifications` -> **Classic Push (Android Mobile)** как главная кампания, опционально отдельный сплит **In-Page Push**.
- **Pricing Model:** `Manual CPC` на Фазе 1 (чистка зон); на Фазе 2 можно тестировать `SmartCPC` (`-20–30%` цены клика). `CPA Goal 2.0` **НЕ включать** на микро-бюджете `$12–$30/день` (по докам PropellerAds `2804719` требуется `10–20` конверсий/день и `$50–$100/день`).
- **Category / Traffic Type:** `Mainstream` (креативы `Poblíž.` / `Blisko.` на 100% соответствуют Mainstream Dating).
- **GEO:** `Czech Republic (CZ)` *(актуальный приоритет, см. `docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`)* или `Poland (PL)`
- **Platform / OS:** `Mobile -> Android 9+` (отдельно от Desktop и iOS).
- **User Activity:** `High` и `Medium` с обязательным пробросом `custom4={user_activity}` (не включать `Low` на старте).
- **Frequency Capping:** `1 click / 24h` на креатив (на Manual CPC в UI PropellerAds доступен лимит по кликам).
- **Daily Budget:** `$12 / day` UI cap (`~$14–$15` факт с переливом очереди) для Фазы 1 `$45`.
- **Target URL:** BeMob Campaign URL (с макросами `{zoneid}`, `${SUBID}`, `{cost}`, `{campaignid}`, `{bannerid}`, `{user_activity}` — без несуществующего `{city}`).

---

## Этап 4. Чеклист передачи данных обратно в разработку (Handoff)

Когда Grok-бот / владелец завершат регистрацию и получат апрувы, нужно вернуть значения (записать в `src/config/campaign.json`, **не пушить пароли/API-ключи/кошельки в публичный репо**):

- [ ] `bemobDomain`: трекинговый домен BeMob (живой: `4xth8.bemobtrcks.com`)
- [ ] `bemobClickUrl`: ссылка клика на кампанию (`https://4xth8.bemobtrcks.com/click/1`)
- [ ] `backButtonClickUrl`: ссылка для Back-Button редиректа (`https://4xth8.bemobtrcks.com/click/1?src=back`; при `enableBackButtonRedirect: false` не активна)
- [ ] `fallbackSmartlinkUrl`: резервная прямая ссылка победившего Smartlink (только на случай фолбэка без трекера)
- [ ] `bannerPersonaMap`: ID 4 боевых креативов PropellerAds (`27974458–27974461`)
- [ ] Статусы апрува по Top-5:
  - [ ] **AdsEmpire** (прямые PL SOI офферы + Smartlink + Global Postback)
  - [ ] **Cpamatica** (in-house PL SOI + `Flow` Smartlink + Global Postback)
  - [ ] **LosPollos** (Dating Smartlink + Global Postback)
  - [ ] **iMonetizeIt** (Dating Smartlink + Global Postback)
  - [ ] **Trafee** (Dating Smartlink + активация Starter Pack `$50` / `+10%` + Global Postback)
- [ ] Статус аккаунта **PropellerAds** + S2S Postback ID (`aid`, `tid`)
