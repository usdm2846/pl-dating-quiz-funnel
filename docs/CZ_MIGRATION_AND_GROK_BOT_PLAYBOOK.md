# CZ Mobile Push Launch & Profit Playbook (`Poblíž.` · `https://pobliz.online/`)

> [!IMPORTANT]
> **Главный боевой документ по оптимизации, правилам чистки и Мастер-Промпту для Grok Bot:** [`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md). Текущий документ фиксирует архитектуру домена `pobliz.online`, стартовые настройки UI и CZ Push Pack (`CZ1–CZ6`).

Боевой протокол запуска **Чехии (`CZ`, Android Mobile Classic Push)** на стартовый банк **`$96`** (`$45` Фаза 1 Discovery → `$51` Фаза 2 Dual-Track: `$35` Whitelist `70%` + `$16` Explorer `Exclude WL+BL` `30%`) с фокусом на выход в **плюс с первого круга** и **без поломки уже поданных анкет с польским линком `https://bliskopl.online/`**.

---

## 1. Математика профита на стартовый бюджет `$96`

| Метрика (Android Mobile Classic Push) | Польша (`PL`) | **Чехия (`CZ`)** | Почему `CZ` даёт профит |
| :--- | :---: | :---: | :--- |
| PropellerAds Optimal / Max CPC | `$0.009` / `$0.043` | **`$0.007` / `$0.016`** | Потолок аукциона в **2.7× ниже** |
| Старт-ставка (`Manual CPC`, `High+Med`) | `$0.011` | **`$0.008`** *(шаг до `$0.009`)* | Ловим конвертящий `Medium` + рентген когорт через `custom4={user_activity}` |
| LosPollos Mobile Smartlink eCPM | `$16.35` *(бленд)* | **`$25–$40`** Push-only *(`$36.7–$47.32` бленд #7)* | Даже при консервативном Push-only eCPM `$32` маржа выше PL в **2×+** |
| **Безубыточный eCPM при `$0.008` CPC и `28–35%` LP CTR** | — | **`$22.86 – $28.57`** | Запас прочности к реалистичному `$32–$36.7` уже до чистки зон |
| Выход на вывод `$100` в LosPollos | Маловероятен | Фаза 1 (`$45`) + Фаза 2 Dual-Track (`$51`) → **`$105–$154`** *(при `$32–$36.7`)* | Достаточно **`+4.2%` ROI** на `$96`, чтобы перекрыть порог `$100` USDT |

> **Критическое правило кэшфлоу (НЕ дробить `$45`!):** на День 1–2 льём **100% на LosPollos** (который уже одобрен). Делить `$45` на 3 сети = заморозить по `$20` под порогами вывода и получить 3× статистический шум по зонам. Подключать сплит `50/50` с Trafee / Cpamatica CZ SOI — только на День 3+ **на чистых вайтлист-зонах**.

---

## 2. Домен и мультигео-архитектура (`blisko-pl` на Vercel)

В production-сборке `dist/index.html` переименовывается в `dist/pl.html`, поэтому `vercel.json` отрабатывает host-рерайты на уровне CDN (`0ms`) даже для non-JS краулеров PropellerAds:

| URL | Статический HTML | Бренд | Назначение |
| :--- | :--- | :--- | :--- |
| **`https://pobliz.online/`** *(куплен и верифицирован)* | `cz.html` (`<html lang="cs">`) | **`Poblíž.`** | **Главный боевой домен CZ Push** (100% совпадение домена, лого, `<title>`, GDPR и `kontakt@pobliz.online`). |
| **`https://bliskopl.online/`** | `pl.html` (`<html lang="pl">`) | **`Blisko.`** | **Не трогаем!** Все поданные ранее анкеты в партнёрки видят живой польский квиз. |
| **`https://bliskopl.online/cz`** | `cz.html` (`<html lang="cs">`) | **`Poblíž.`** | Резервный путь на чешскую версию. |

---

## 3. Инструкция для Grok-бота: партнёрки и BeMob

### 3.1. Партнёрки (НЕ редактировать анкеты на модерации!)
- **LosPollos (УЖЕ ОДОБРЕН — 100% веса на День 1–2):**
  - Смартлинк Dating мультигео — менять у менеджера ничего не нужно.
  - В **Settings -> Postback** прописать (удалив `&txid=OPTIONAL&status=OPTIONAL`):
    ```text
    https://<BEMOB_DOMAIN>/postback?cid={cid}&payout={sum}
    ```
- **Trafee / Cpamatica / AdsEmpire / iMonetizeIt:**
  - Если на проверке — **не трогать анкеты и URL `https://bliskopl.online/`**.
  - После апрува **Cpamatica / AdsEmpire**: **НЕ лить CZ на польские прямые офферы (GEO-лок)!** Написать AM:
    > Hi [Name]! Based on live PropellerAds Mobile Push CPC vs EU Dating eCPM this week, we are launching our first Android Mobile Push wave on **Czech Republic (CZ)** using our localized Czech 3-step quiz pre-lander (`https://pobliz.online/?city=Praha&look=klaudia&v=a`), tracked via BeMob S2S. Could you unlock your **top 2 direct CZ Android Mobile SOI offers (Mainstream / Soft Casual)** and confirm whether your Smartlink/Flow is optimized for CZ Push?
  - **iMonetizeIt (IMI):** прописать Postback после апрува, но держать на `0%` в тесте `$45` (минималка `$500`).

### 3.2. BeMob (обязательные настройки!)
- **Traffic Source (`PropellerAds`):** `External ID = ${SUBID}`, `custom1 = {zoneid}`, `custom2 = {campaignid}`, `custom3 = {bannerid}`, `custom4 = {user_activity}` *(добавить в черновике `12293420` для рентгена `High` vs `Medium`!)*, `cost = {cost}` + HTTPS Postback PropellerAds. *(Токен `{city}` у PropellerAds не используется — город определяет сам BeMob по GeoIP.)*
- **Offer:** `LosPollos - Multi-GEO Dating Smartlink` → `https://p382hrn.charmingswain.org/eczpehh?s1=BeMob&cid={clickId}` (**заглавная `I` в `{clickId}`!**), `Payout: Auto`.
- **Новый Landing (`Blizko / Pobliz CZ Quiz`):**
  - Offers count: `1`
  - URL:
    ```text
    https://pobliz.online/?city={city}&zone={custom1}&bid={custom3}&cid={clickId}
    ```
  - **Передача `bemobdata`:** проверено на живом 302-редиректе — BeMob автоматически добавляет `&bemobdata=...` (защита от резки cookie в Samsung Internet / MIUI / WebView; наш `tracking.ts` автоматически пробрасывает `bemobdata` в `/click/1`).
- **Новая Campaign:** `PropellerAds - CZ Android Push -> Pobliz CZ` | Country: `Czech Republic` | Cost: **`Auto`** | Landing `100%` → Offer `LosPollos 100%`.
- **Уже зашито в `src/config/campaign.json` и задеплоено:**
  1. `bemobClickUrl` / `locales.cs.bemobClickUrl`: **`https://4xth8.bemobtrcks.com/click/1`** *(кастомный CNAME `go.pobliz.online` — опционально на Фазе 2)*
  2. `locales.cs.fallbackSmartlinkUrl`: **`https://p382hrn.charmingswain.org/eczpehh?s1=FallbackCZ`**
  3. `bannerPersonaMap` (кампания **`12293420`**): `27974458=klaudia`, `27974459=kasia`, `27974460=karolina`, `27974461=mature` — Vite при сборке сам вшивает карту в `cz.html` для прелоада фото с `0ms`!

---

## 4. Скрытые ловушки PropellerAds UI (проверить КАЖДУЮ галочку!)

1. **Classic Push ONLY:** **СНЯТЬ галочку In-Page Push (IPP)** и **НЕ включать Multi-Format / Auto-Creatives**.
2. **Partner / Broker Traffic:** **ВЫКЛЮЧИТЬ** (только **PropellerAds Direct Zones**).
3. **Pricing Model:** **Manual CPC** (НЕ CPA Goal и НЕ SmartCPC на тесте `$45`).
4. **Ставка:** старт **`$0.008` CPC** (`High + Medium`, строго **выключить `Low`**).
5. **Перелив очереди пушей (`+15–35%`):** в интерфейсе PropellerAds ставить **Daily Budget = `$12`** и **Total Budget = `$40`** — с учётом долёта очереди фактический спенд выйдет ровно на **`$14–$15/день`** и **`$45` всего**, сохраняя резерв `$51`.
6. **Platform / OS / Browsers:** **`Mobile -> Android 9+`** ONLY (без Desktop, Tablet, iOS, Android <=8). Если доступен фильтр браузеров: `Chrome + Samsung Browser + Opera + Edge`.
7. **Languages:** `Czech + Slovak + English`.
8. **Frequency Capping:** в UI PropellerAds на Manual CPC выставлен **`1 click / 24h`** *(действует на каждый креатив отдельно по [`3801881`](https://help.propellerads.com/en/articles/3801881-frequency-capping-by-clicks))*.
9. **Schedule & Часы отчётов:** расписание в UI выставлено на **`12:00 – 00:00 UTC+1 (Прага / CET)`** (лучший запуск Дня 1 — в **15:30–16:00 CET**!). **Важно:** статистика PropellerAds по умолчанию показывается в `EST`, а BeMob — в `UTC` — перед разбором обязательно синхронизировать все 3 кабинета на `UTC+1 (CET)`.
10. **Badge & CTA buttons (если доступны):** системный значок Heart/Flame (никаких фейковых предупреждений), кнопки на чешском (`Podívat se` / `Otevřít`).

---

## 5. Безопасный 2-минутный тест перед Resume (без VPN-бана!)

> **Золотое правило:** **НИКОГДА** не включай VPN/прокси при переходе на LosPollos и **НИКОГДА** не отправляй фейковую регистрацию!

1. **HTML-проверка (0 кликов):** `curl -s https://pobliz.online/ | head -n 10` → обязано вернуть `<html lang="cs">` и `Poblíž`. `https://bliskopl.online/` → `<html lang="pl">`.
2. **Проверка маппинга и CTA (0 кликов в трекер):** открыть `https://pobliz.online/?city=Praha&zone=9999&bid=<ID_CZ5>&cid=TEST1&bemobdata=TESTDATA` → шаг 1 показывает `mature.webp` (Petra), CTA `href` ведёт строго на **`https://4xth8.bemobtrcks.com/click/1?bemobdata=TESTDATA`** (БЕЗ дубля `cid` и лишних параметров!).
3. **1 чистый тестовый проход через PropellerAds Tracking -> Test Conversion:**
   - Открыть тестовую ссылку 1 раз в свежем Инкогнито со своего обычного домашнего IP (без VPN/AdBlock), Network `Preserve log`.
   - Пройти квиз, кликнуть CTA 1 раз, убедиться что до LosPollos дошёл `&cid=<BEMOB_CLICKID>`, и **закрыть оффер без ввода e-mail**.
   - В BeMob проверить: `1 Visit`, `1 Click`, `Cost > $0`, `custom1`/`custom3` заполнены.
   - Дёрнуть 1 тестовый GET на BeMob Postback (`?cid=<BEMOB_CLICKID>&payout=0.01&txid=PREFLIGHT1`) → BeMob засчитал `$0.01`, PropellerAds Test Conversion стал **зелёным**.

---

## 6. Боевой CZ Push Pack (0-macro защита от сбоя `{city}`)

PropellerAds Classic Push часто не раскрывает `{city}` в заголовке (или подставляет английское `Prague`). Используем **0-macro нативные чешские заголовки** (все `<=30` симв., описания `<=40` симв., 100% Mainstream-safe):

| ID | Фаза | Образ (`look`) | Title (`<=30`) | Description (`<=40`) | Файлы (`creatives/propellerads/looks/`) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **CZ1** | **Фаза 1 (Старт)** | `klaudia` (Tereza, 28) | `Tereza (28): volný večer?` *(25)* | `Sklenička a flirt? Mrkni, kdo má čas` *(36)* | `icons/klaudia_icon_192x192.jpg` / `banners/klaudia_720x480.jpg` |
| **CZ2** | **Фаза 1 (Старт)** | `kasia` (Katka, 26) | `Katka (26) · poblíž tebe` *(24)* | `Taky sedíš doma? Mrkni, kdo je online` *(37)* | `icons/kasia_icon_192x192.jpg` / `banners/kasia_720x480.jpg` |
| **CZ3** | **Фаза 1 (Старт)** | `karolina` (Klára, 32) | `Klára (32): dnes na drink?` *(26)* | `Po práci na skleničku? Profily zdarma` *(37)* | `icons/karolina_icon_192x192.jpg` / `banners/karolina_720x480.jpg` |
| **CZ5** | **Фаза 1 (Старт)** | `mature` (Petra, 39) | `Zralé ženy 35+ v okolí` *(22)* | `Diskrétně, bez her. Kdo je teď online?` *(38)* | `icons/mature_icon_192x192.jpg` / `banners/mature_720x480.jpg` |
| **CZ4** | День 3 (Резерв) | `city` (Veronika, 33) | `Veronika (33): na víno?` *(23)* | `Večerní procházka, nic na sílu. Zdarma` *(38)* | `icons/city_icon_192x192.jpg` / `banners/city_720x480.jpg` |
| **CZ6** | День 3 (Дневной) | `cafe` (Markéta, 27) | `Markéta (27): rychlé kafe?` *(26)* | `Začne to přes den, skončí večer. Mrkni` *(38)* | `icons/cafe_icon_192x192.jpg` / `banners/cafe_720x480.jpg` |

---

## 7. План оптимизации День 1 → День 3 и запуск резерва `$51`

### Двухуровневое правило чистки зон (не рубить живые зоны рано!)
- **Tier A (Бот/мусор — мгновенный килл):** `>= 50` кликов (`~$0.45`) и **`LP CTR < 12%`** → сразу в Blacklist.
- **Tier B (0 конверсий):**
  - `LP CTR 12–22%` и `0` лидов при **`$1.00–$1.20`** → Blacklist.
  - `LP CTR >= 25%` (живые вовлечённые юзеры) и `0` лидов → давать до **`$1.80–$2.20`** перед блэклистом.
- **Tier C (Предохранитель мега-зоны):** любая зона, съевшая `>$1.25` за первые 30 мин с `0` лидов и `LP CTR < 22%` → мгновенный Blacklist.

### Таймлайн
- **День 1 (`$15`, запуск в 15:30–16:00 CET):** через 15/30 мин проверить BeMob (`cost > $0`, `LP CTR >= 20%`). Если скорость `<$1/ч` через 45 мин → поднять CPC до `$0.009`; если `>$5/ч` → снизить до `$0.007`. На `$5` и `$10` спенда прогнать чистку Tier A/B/C.
- **День 2 (`$15`, всего `$30`):** залить блэклист Дня 1 до 12:00 CET; на `$22–$25` поставить на паузу 1 худший креатив (если спенд `>=$5.50` и `0` лидов или `ROI < -40%` при плюсовых лидерах). Проверить срез **Wi-Fi vs Mobile 4G** и **Часы дня**.
- **День 3 (`$15`, всего `$45`):** дожать сбор вайтлиста зон (все зоны с `>=2` конверсий или `1` конверсией при `ROI >= 0%`).

### Триггер включения резерва `$51` (выход на чистый профит и кэшаут `$100+`)
- **ЗЕЛЁНЫЙ СВЕТ (`>= 6–10` конвертящих зон, суммарный ROI этих зон `>= +15%`, реальный Push eCPM `>= $32`):**
  1. Запустить **Dual-Track Фазу 2 (`$51`)**, чтобы не задушить объём в небольшой Чехии:
     - **`$35` (`70%`) — Whitelist Sniper:** строго плюсовые зоны + Топ-2 креатива (+ ротация `CZ4` после деплоя его `bannerid`) + ставка **`$0.010–$0.012`** (или тест **`SmartCPC`** с потолком `$0.011`) + `1 click / 24h`.
     - **`$16` (`30%`) — Blacklist Explorer:** `Exclude BOTH WL + BL` по `$0.008` для подпитки новыми конвертящими зонами.
  2. Пролить резерв `$51` (`$12` UI cap/день) → суммарно в LosPollos **`$105–$154`** → вывод **`$100+` USDT** (по вторникам) + живой скрин статы для снятия Demo mode в **Trafee**!
- **ЖЁЛТЫЙ СВЕТ (`-15%..+14%` ROI, `3–5` зон, Push eCPM `$24–$31`):** выделить **`$20`** на узкий Whitelist на лучших часах/подключении + (после разблокировки Trafee / Cpamatica CZ SOI) сплит `50/50`. Оставшиеся `$31` не тратить.
- **КРАСНЫЙ СВЕТ (`< -35%` ROI даже на лучших зонах, Push eCPM `< $20` при `LP CTR >= 25%`):** полный стоп по CZ, сохраняем весь резерв `$51` на Венгрию (`HU`, `$0.006` Optimal / `$37.81` eCPM).
