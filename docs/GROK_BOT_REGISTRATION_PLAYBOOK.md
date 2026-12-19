# Grok Bot Playbook: Регистрация и онбординг (Trafee + PropellerAds + BeMob)

Этот документ предназначен для автономного агента (**Grok Bot**) или оператора, чтобы пройти регистрацию в партнёрской сети **Trafee**, рекламной сети **PropellerAds** и бесплатном трекере **BeMob** параллельно с разработкой квиза и креативов.

> **P0 АНТИФРОД-ПРЕДУПРЕЖДЕНИЕ (Итог Совета ревьюеров):**  
> - **НЕ отправляй форму Sign Up в Trafee и PropellerAds с облачного датацентр-IP бота (AWS/GCP/xAI) или headless-браузера!** Если бот создаст аккаунт с датацентр-IP, а потом владелец зайдёт со своего домашнего IP, антифрод Trafee может **заблокировать аккаунт при первом выводе**, а PropellerAds — заморозить депозит `$100` до расширенного KYC.  
> - **Правильный режим работы:** используй Grok-бота как **копилота в локальном обычном Chrome владельца** (с чистого домашнего/мобильного IP без VPN/прокси) либо бери готовые ответы из этого документа и проходи Sign Up вручную за 3 минуты.  
> - Если на шаге регистрации появится CAPTCHA, email-код, 2FA, Telegram-подтверждение или KYC — **остановись и подтверди руками владельца**.  
> - Никогда не коммить реальные пароли, API-ключи и приватные кошельки в публичный GitHub.

---

## Общий профиль медиабайера (использовать при заполнении анкет)

- **Роль:** Solo Media Buyer / Performance Affiliate
- **Целевая вертикаль:** Mainstream & Casual Dating (SOI Smartlink)
- **Целевое ГЕО:** Poland (`PL`), далее расширение на Tier-2 EU (`CZ`, `SK`, `ES`)
- **Источник трафика:** Paid Push Notifications & In-Page Push (`PropellerAds`)
- **Воронка:** Custom Polish interactive quiz pre-lander -> BeMob S2S tracker -> Trafee Dating Smartlink
- **Стартовый тестовый бюджет:** `$100 – $300` (планируется масштабирование по вайтлисту зон)
- **Метод выплат:** `USDT (TRC-20)`
- **Мессенджер для связи с менеджером:** Telegram владельца *(запросить `@username` у владельца перед отправкой формы)*

---

## Этап 1. Регистрация в Trafee (Приоритет #1 — апрув занимает 24–48 часов)

### 1.1. Ссылки
- Главная / Регистрация паблишера: `https://www.trafee.com/` -> кнопка **Sign Up** / **Registration** (обычно `https://www.trafee.com/signup` или `https://my.trafee.com/registration`)
- О программе Starter Pack: `https://www.trafee.com/blog/news/best-dating-affiliate-programs-2026-trafee/`

### 1.2. Как заполнить форму регистрации
| Поле формы | Что указывать |
| :--- | :--- |
| **Email** | Рабочий email владельца (Gmail / Proton, без временных почт) |
| **Login / Nickname** | Латиницей, деловой стиль (например, `pl_push_media` или ник владельца) |
| **Messenger (Telegram / Skype)** | Реальный Telegram владельца (менеджер Trafee почти всегда пишет туда для активации) |
| **Vertical / Niche** | `Dating` (Mainstream Dating / Casual Dating Smartlink) |
| **Traffic Sources** | `Push Notifications`, `In-Page Push`, `Native / Display` (PropellerAds) |
| **Main GEOs** | `PL` (Poland), Tier-2 EU |
| **Traffic Description / Comment** | См. готовый скрипт ниже |

### 1.3. Готовые ответы менеджеру Trafee (Copy-Paste)

**Английский вариант (рекомендуется для анкеты и чата с менеджером):**
> Hi! I'm launching a focused test campaign on Poland (PL) Mainstream/Casual Dating SOI Smartlink.  
> Traffic source: paid Push & In-Page Push from PropellerAds (separate Android Mobile and Desktop campaigns).  
> Funnel: custom localized Polish 4-step quiz pre-lander hosted on Cloudflare Pages, tracked via BeMob S2S postback (`{track}` / `{sum}`).  
> Starting with a `$100` initial zone-testing budget to build a clean whitelist, then scaling profitable zones.  
> Strictly compliant traffic only — no incentivized traffic, no bots/VPN/proxies, and no restricted messenger traffic.  
> Could you please approve my account, activate the **Starter Pack** (`$50` min payout in USDT TRC-20 + `+10%` first payout bonus), and confirm the best PL Dating Smartlink vertical (Mainstream vs Casual)?

**Русский вариант (если менеджер русскоязычный — в Trafee много RU-менеджеров):**
> Привет! Запускаю тестовую связку по Польше (PL) на Dating Smartlink (SOI).  
> Источник трафика: платные Push и In-Page Push в PropellerAds (отдельные кампании под Android Mobile и Desktop).  
> Воронка: свой локализованный польский квиз-преленд на 4 вопроса + S2S-трекер BeMob (`{track}` / `{sum}`).  
> Старт со `$100` на тест и отсев зон по блэклисту, дальше масштабирование на вайтлист.  
> Трафик строго чистый — без мотивированного, без VPN/прокси/эмуляторов и без запрещённых мессенджеров.  
> Прошу апрувнуть аккаунт, подключить **Starter Pack** (минималка `$50` на USDT TRC-20 + бонус `+10%` на первую выплату) и подсказать оптимальный Smartlink под PL Push (Mainstream или Casual Dating).

**Если менеджер спросит скриншоты прошлой статистики (частый вопрос):**
> This is my first paid Push Dating campaign specifically on Trafee (previously worked with web/digital marketing and built my own quiz funnel + BeMob S2S tracking). I am starting with a clean `$100` PropellerAds Push test on Poland (`PL`) and can share live PropellerAds campaign & BeMob tracker screenshots as soon as the first clicks start flowing.

### 1.4. КРАСНЫЕ ЛИНИИ TRAFEE (НИКОГДА НЕ НАРУШАТЬ — БАН БЕЗ ВЫПЛАТЫ)
За следующие источники и действия Trafee блокирует аккаунт с конфискацией баланса:
- Запрещённые источники: `Discord`, `WhatsApp`, `Snapchat`, `Kik`, `MeetMe`, `Badoo`, `POF`, `Skout`, `Manhunt.net`.
- `Proxy / VPN / Tor / Emulators / Headless bots` — **даже самому не тестировать оффер под VPN** (для теста просить у менеджера тестовую ссылку или проверять клик 1 раз без фейковых регистраций).
- Фейковые / мотивированные регистрации (`Incent`), обещания денег/подарков за регистрацию.
- Спам-рассылки без opt-in.

### 1.5. Что получить и сохранить после апрува Trafee
1. **Smartlink URL** (выбрать категорию `Dating` / `Mainstream Dating` — уточнить у менеджера под PL Push).
2. **Точное имя параметра для Click ID** в Smartlink (обычно `track=` или `sub_source=`, проверить в интерфейсе создания линка Trafee).
3. **Настройка Global Postback в Trafee**: вставить S2S Postback URL из BeMob (см. Этап 3):
   ```text
   https://<YOUR_BEMOB_DOMAIN>/postback?cid={track}&payout={sum}
   ```
4. **Платёжные реквизиты**: указать `USDT (TRC-20)` кошелёк владельца и убедиться, что активирован **Starter Pack** (`$50` min payout, 1-я выплата холд 7 дней + `+10%` бонус).

---

## Этап 2. Регистрация в BeMob (Бесплатный облачный S2S-трекер)

BeMob даёт **100,000 бесплатных событий/мес** — этого с запасом хватает на весь `$100–$500` тест.

### 2.1. Регистрация
- URL: `https://bemob.com/` -> **Sign Up Free**
- Подтвердить email.

### 2.2. Настройка 4 сущностей в BeMob (с правками Совета ревьюеров)
0. **Custom Tracking Domain (Обязательно!):** В BeMob -> `Settings -> Domains` привяжи свой поддомен (например, `trk.your-domain.pl` через CNAME) — голые `*.bemobtrk.com` часто режутся AdGuard и теряют 3rd-party cookies!
1. **Traffic Source -> New from template -> `PropellerAds`**:
   - Проверить, что `External ID` = `${SUBID}`, а кастомные параметры содержат `zoneid={zoneid}`, `cost={cost}`, `campaignid={campaignid}`, `bannerid={bannerid}`.
   - **НЕ передавать `city={city}` в URL от PropellerAds** — город берём напрямую из встроенного **BeMob GeoIP `{city}`** в Landing URL (исключает прилёт сырого `{city}`).
   - Включить S2S Postback URL назад в PropellerAds строго по **`https://`** (см. Этап 3).
2. **Affiliate Network -> New from template -> `Trafee`**:
   - Скопировать **Postback URL** BeMob и заменить токены на токены Trafee:
     ```text
     https://<YOUR_CUSTOM_BEMOB_DOMAIN>/postback?cid={track}&payout={sum}
     ```
   - Вставить этот URL в Trafee -> **Postback / Global Postback**.
   - **ВНИМАНИЕ (без дублирования!):** Оставь галочку `Append BeMob click ID value` **ВЫКЛЮЧЕННОЙ**, если добавляешь `&track={clickid}` руками в Offer URL (иначе BeMob отправит двойной `&track=...&track=...` и сломает постбэк!).
3. **Offer -> New**:
   - Name: `Trafee PL Dating Smartlink`
   - Affiliate Network: `Trafee`
   - Country: `Poland`
   - URL: `<TRAFEE_SMARTLINK_URL>&track={clickid}&sub_source={zoneid}` *(проверить в панели Trafee, какой именно параметр саб-источника активен: `sub_source` или `source`)*
   - Payout: `Auto` (приходит динамически через `{sum}`)
4. **Landing -> New** *(заполняется после деплоя нашего квиз-сайта)*:
   - Name: `PL Quiz Prelander v2`
   - URL: `https://<DEPLOYED_QUIZ_DOMAIN>/?city={city}&zone={custom1}&bid={custom4}&cid={clickid}` *(где `{city}` — GeoIP BeMob, `{custom1}` — `{zoneid}`, `{custom4}` — `{bannerid}`)*
   - Offers count: `1` (или `2`, если позже включишь отдельный `/click/2`)
   - **Click URL** (вставить в `src/config/campaign.json`):
     ```text
     https://<YOUR_CUSTOM_BEMOB_DOMAIN>/click/1
     ```

---

## Этап 3. Регистрация в PropellerAds (Источник Push-трафика)

### 3.1. Регистрация
- URL: `https://propellerads.com/` -> **Sign Up -> Advertiser**
- Выбрать аккаунт `Individual` (физлицо), подтвердить email.
- Минимальное пополнение: **`$100`** (картой не-РФ / крипто-способами через платёжные шлюзы / Capitalist / Payoneer — проверить доступные методы в разделе **Finance -> Add Funds**; **пополнение выполняет только владелец!**).

### 3.2. Получение S2S Postback URL (строго `https://`)
1. В PropellerAds перейти в **Tracking**.
2. Выбрать **BeMob** -> скопировать **S2S Postback URL** и обязательно убедиться, что протокол **`https://`**:
   ```text
   https://ad.propellerads.com/conversion.php?aid=XXXXXX&pid=&tid=YYYYYY&visitor_id=${SUBID}&payout=${PAYOUT}
   ```
3. Вставить в **BeMob -> Traffic Sources -> PropellerAds -> Postback URL**, заменив `${SUBID}` на `{externalId}` и `${PAYOUT}` на `{payout}`:
   ```text
   https://ad.propellerads.com/conversion.php?aid=XXXXXX&pid=&tid=YYYYYY&visitor_id={externalId}&payout={payout}
   ```

### 3.3. Настройки тестовой кампании (выверены Советом ревьюеров!)
- **Ad Format:** `Push Notifications` -> **Classic Push (Android Mobile)** (для первого теста на `$100` НЕ распыляться на Desktop/iOS).
- **Pricing Model:** `CPC` (чистый контроль цены клика на Раунде 1; после 20+ конверсий тест `CPA Goal 2.0`).
- **Category / Traffic Type:** `Mainstream`.
- **GEO:** `Poland (PL)`.
- **Browser Language:** **ОБЯЗАТЕЛЬНО `Polish (pl)`** (отсекает 15–20% нецелевых мигрантов/туристов/VPN с нулевым CR на польском квизе!).
- **Platform / OS / Browser:** `Mobile -> Android 10+`, `Chrome + Samsung Internet`.
- **User Activity:** **НИКОГДА не смешивать `High + Medium` в одной кампании!** На старте `$50` бери строго **`High`** (максимальный SOI CR; `Medium` запускать только отдельной кампанией с бидом в 2 раза ниже).
- **Schedule (Dayparting, CET):** **Вырезать `02:00 – 07:00 CET`** (ночные мисклики и боты). Пик конверсии PL: `18:00 – 00:30 CET` и `12:00 – 14:30 CET`.
- **Frequency Capping:** `1 impression per 24 hours`.
- **Daily Budget:** `$15 – $18 / day` | **Round 1 Total Cap:** `$50` (`$50` резерв на Round 2).
- **Жёсткий стоп-лосс по зонам (`Zone ID`):**
  - Расход `>= $1.75` и `0` конверсий -> **Blacklist**.
  - `>= 25` кликов и `LP CTR < 18%` -> мгновенный **Blacklist** (кликджек/бот-зона).
- **Target URL:** BeMob Campaign URL (с макросами `{zoneid}`, `${SUBID}`, `{cost}`, `{bannerid}`; после сохранения креативов в PropellerAds прописать их `bannerid` в `bannerPersonaMap` в `src/config/campaign.json`, чтобы сохранить 100% Message Match в одной кампании!).

---

## Этап 4. Чеклист передачи данных обратно в разработку (Handoff)

Когда Grok-бот / владелец завершат регистрацию и апрув, нужно вернуть **4 значения** (записать локально в `src/config/campaign.json`, **не пушить секреты**):

- [ ] `bemobDomain`: трекинговый домен BeMob (например, `xxxxx.bemobtrk.com`)
- [ ] `bemobClickUrl`: ссылка клика на оффер (например, `https://xxxxx.bemobtrk.com/click/1`)
- [ ] `bemobBackClickUrl`: отдельная ссылка для Back-Button редиректа (например, `https://xxxxx.bemobtrk.com/click/1?back=1` или второй оффер/смартлинк)
- [ ] `trafeeSmartlinkDirect`: прямая резервная ссылка Trafee Smartlink (только на случай фолбэка без трекера)
- [ ] Статус апрува Trafee + подтверждение активации **Starter Pack** (`$50` USDT TRC-20 + `+10%`)
- [ ] Статус аккаунта PropellerAds + S2S Postback ID (`aid`, `tid`)
