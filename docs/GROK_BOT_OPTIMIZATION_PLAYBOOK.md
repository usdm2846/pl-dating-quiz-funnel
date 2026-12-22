# Grok Bot Genius Playbook: Непрерывная оптимизация и аналитика (`Poblíž.` · CZ Mobile Push)

Единая боевая база знаний и компактная операционная система для автономного медиабайера (**Grok Bot**) по связке **PropellerAds Classic Push (CZ Android, кампания `12293420`) -> `https://pobliz.online/` -> BeMob (`4xth8.bemobtrcks.com`) -> LosPollos Dating Smartlink (`p382hrn.charmingswain.org`)**.

> **Принцип архитектуры:** *«Решения по стратегии и деньгам принимает владелец, а рутину, расчёты и точечную чистку выполняет софт»* (PropellerAds AI Agent MCP Case Study, `2026-12-10`; Luke Kling / affLIFT, `2026-04-30`). Всего **7 жёстких правил** вместо 50 противоречивых инструкций, все числа перепроверены математически, каждый приём привязан к проверенным первоисточникам.

---

## 1. Совет 5 специалистов: прожарка наших гипотез и «новые правила игры»

Ниже — концентрат разбора **41 первоисточника** (официальная документация PropellerAds, BeMob, LosPollos, RichAds, Servando Silva, кейсы affLIFT) и **9 полных расшифровок YouTube-интервью практиков**.

| Роль в Совете | Опорные первоисточники | Главный вердикт для нашего запуска `$45 + $51` |
| :--- | :--- | :--- |
| **1. Архитектор PropellerAds** | Renz Gonzales ([`pOlJiD9_b_M`](https://www.youtube.com/watch?v=pOlJiD9_b_M), [`YD9GsLR5QNU`](https://www.youtube.com/watch?v=YD9GsLR5QNU)); Help Center [`1955656`](https://help.propellerads.com/en/articles/1955656-rules-for-push-notifications-campaigns), [`2888582`](https://help.propellerads.com/en/articles/2888582-smart-rotator-for-push-notification-campaigns), [`3461931`](https://help.propellerads.com/en/articles/3461931-user-activity-targeting), [`3801881`](https://help.propellerads.com/en/articles/3801881-frequency-capping-by-clicks), [`8921867`](https://help.propellerads.com/en/articles/8921867-subzone-targeting), [`1954809`](https://help.propellerads.com/en/articles/1954809-how-to-integrate-propellerads-s2s-conversion-tracking), [`1997077`](https://help.propellerads.com/en/articles/1997077-what-is-the-time-zone-of-your-statistics) | `User Activity` фиксируется при запуске; `Smart Rotator` перекашивает CPC-показы после `1,000` просмотров в пользу максимального CTR; частотный кап работает **на каждый креатив отдельно**; сабзоны (`{subzone_id}`) на Classic Push **не поддерживаются** (`8921867`, апд. `2026-04-01`); `{city}` — макрос **BeMob**, не PropellerAds. |
| **2. AI Media Buyer & Системный архитектор** | Luke Kling / affLIFT ([`y6o1Ynbev2E`](https://www.youtube.com/watch?v=y6o1Ynbev2E), [`J8vtjlBCgng`](https://www.youtube.com/watch?v=J8vtjlBCgng), [Thread 673](https://afflift.com/f/threads/propellerads-optimization-based-on-1-conversion.673/), [Thread 3004](https://afflift.com/f/threads/quick-100-roi-this-weekend-monetizer-propellerads.3004/)); [PropellerAds AI Agent MCP Case](https://propellerads.com/blog/adv-search-arbitrage-ai-agent-mcp-case-study/) (`2026-12-10`) | Жёсткий порог `ROI`: `<0%` стоп/чистка, `0–30%` оптимизация, `>30%` масштаб. Не размывать микро-бюджет на 6+ креативов (`3–4` максимум). Дневной батч-цикл (`Update once a day` после Дня 1) + обязательный Human-in-the-Loop перед поднятием бюджета. |
| **3. Снайпер ставок и зон** | Servando Silva ([RBO Guide](https://servandosilva.com/propellerads-rule-based-optimization-and-multiformat-cpa-campaigns/)); Colin Dijs ([`EPDU8_vmcqY`](https://www.youtube.com/watch?v=EPDU8_vmcqY)); PropellerAds [White/Blacklists](https://propellerads.com/blog/adv-nerd-it-out-white-and-blacklists-for-affiliates/), [Optimizing Zones](https://propellerads.com/blog/adv-optimizing-zones-follow-along-contest-case-study/), [SmartCPC `6940816`](https://help.propellerads.com/en/articles/6940816-smartcpc-pricing-model), [DE ROI 71%](https://propellerads.com/blog/adv-case-study-dating-offer-and-german-traffic-roi-71/), [RO ROI 89%](https://propellerads.com/blog/adv-case-study-dating-be2-romania-roi-89/), Deberoo ([`deAA4OuZDz0`](https://www.youtube.com/watch?v=deAA4OuZDz0)) | **Не уходить в чистый Whitelist-only в Фазе 2** — в малой Чехии он задушит объём; использовать **Dual-Track (`70%` Whitelist + `30%` Blacklist-Explorer `Exclude WL+BL`)**. Не включать `CPA Goal` на `$12/день` ([`2804719`](https://help.propellerads.com/en/articles/2804719): нужно `10–20` лидов/день и `3–5` дней без пауз). На Фазе 2 протестировать `SmartCPC` (`-20–30%` цены клика). |
| **4. Креативный CTR-стратег** | KJ Rocker ([`tP327-Arm7w`](https://www.youtube.com/watch?v=tP327-Arm7w)); Ian Fernando ([`kPo7_D-w2UA`](https://www.youtube.com/watch?v=kPo7_D-w2UA), [RichAds $100 119% ROI](https://richads.com/cases/dating-international/)); Daria Maichuk ([`-S8uUEi3KPo`](https://www.youtube.com/watch?v=-S8uUEi3KPo)); [RichAds Browser Rendering](https://richads.com/blog/push-notification-ads-in-different-browsers/); [PropellerAds Creative Testing](https://propellerads.com/blog/adv-how-to-test-ad-creatives-for-push-notifications/) | Эффект «смерти пуша за 2–3 дня»: аукцион CPC ранжирует по `Bid × CTR`. Только Chrome показывает баннер `720x480` (остальные браузеры видят лишь иконку `192x192` и обрезают текст около `27` симв.). Главный рычаг CTR — иконка + первые `25–27` символов заголовка + нативные бейджи (Heart/Like). |
| **5. Юнит-экономист Smartlink & Комплаенс** | LosPollos [FAQ](https://www.lospollos.com/faq/), [eCPM Guide](https://www.lospollos.com/blog/ecpm-reports-affiliate-guide/), [Push Traffic Guide](https://www.lospollos.com/blog/push-ads-buy-push-notification-traffic/), 2026 TOP-20 ([Sep CZ `$78.1`](https://www.lospollos.com/blog/top-20-by-ecpm-in-facebook-dating-denmark-1/), [Oct CZ `$60.4`](https://www.lospollos.com/blog/ecpm-adult-dating-slovenia/), [Dec CZ `$36.7`](https://www.lospollos.com/blog/ecpm-adult-dating-austria/), [Nov PL `$23.6`](https://www.lospollos.com/blog/ecpm-casual-dating-greece-november/)); [BeMob Docs](https://docs.bemob.com/en/propellerads); Policies [`1955655`](https://help.propellerads.com/en/articles/1955655-prohibited-content-products-and-services), [`1955654`](https://help.propellerads.com/en/articles/1955654-advertising-policies-overview), [Dating Webinar](https://propellerads.com/blog/adv-dating-webinar-get-your-answers/) | Живые отчёты LosPollos 2026 подтверждают силу CZ (`$36.7–$78.1` против PL `$23.6`), но это смешанный eCPM (включая FB/Social). Реалистичный коридор Push-only CZ на старте — **`$25–$40` eCPM** (`$47.32` — верхний ориентир). Региональные города Чехии (`Brno`, `Ostrava`, `Plzeň`) + `3G/LTE` часто обгоняют перенасыщенную Прагу на Wi-Fi. |

### 6 проверенных «хитрых» приёмов с высоким ROI (New Rules of the Game)

1. **Рентген когорт без дробления бюджета (`{user_activity}` + BeMob `Connection Type`):** `High` и `Medium` ведут себя по-разному (в кейсе Германии [`DE ROI 71%`](https://propellerads.com/blog/adv-case-study-dating-offer-and-german-traffic-roi-71/) `High` дал `-$18`, а `Medium` — `+$384`). Поскольку черновик кампании `12293420` стартует с `High + Medium` и ещё **не отправлен на модерацию**, добавление `user_activity={user_activity}` в `custom4` источника `PropellerAds` в BeMob (плюс нативный срез `Connection Type` в BeMob) позволяет внутри одного `$45` теста сразу увидеть, какая когорта печатает плюс, и вынести её в отдельную кампанию в Фазе 2!
2. **Ловушка Smart Rotator `1,000` показов (Защита от кликбейт-каннибала):** По [`2888582`](https://help.propellerads.com/en/articles/2888582-smart-rotator-for-push-notification-campaigns) после `1,000` показов PropellerAds начинает отдавать CPC-трафик креативу с самым высоким **Push CTR**, даже если его **LP CTR / CR** ниже. Если один из 4 креативов (`27974458–27974461`) забирает `>55%` кликов при `LP CTR < 18%` и `0` лидов на `$4.50` — немедленно ставь его на паузу, чтобы разблокировать реальных лидеров по лидам!
3. **Правило «Одного Часового Пояса» (3 разных часов у платформ!):** Статистика PropellerAds по умолчанию идёт в **`EST`** ([`1997077`](https://help.propellerads.com/en/articles/1997077-what-is-the-time-zone-of-your-statistics)), расписание открута — в **локальном времени юзера (`CET`)**, а лимиты BeMob — в **`UTC`**. Перед любой аналитикой Grok Bot обязан перевести отчёты во всех 3 кабинетах в **`UTC+1` (Прага / CET)**. Исправление сдвига часового пояса в кейсе Colin Dijs ([`EPDU8_vmcqY`](https://www.youtube.com/watch?v=EPDU8_vmcqY)) перевело кампанию с `-56%` ROI в плюс.
4. **Dual-Track Фаза 2 (`70%` Whitelist Sniper + `30%` Blacklist Explorer):** Вместо полной остановки разведки на `$51` выделяем **`$35`** на **Whitelist-кампанию** (`+$0.002–$0.003` к ставке, до `$0.010–$0.012`) и **`$16`** на параллельную кампанию **`Exclude BOTH WL + BL`** ([Roman S.](https://propellerads.com/blog/adv-nerd-it-out-white-and-blacklists-for-affiliates/)), чтобы ловить свежие чешские зоны.
5. **Охота на `SmartCPC` (`-20–30%` цены клика) в Фазе 2:** На Фазе 1 держим `Manual CPC $0.008` (даёт доступ к RBO [`6095180`](https://help.propellerads.com/en/articles/6095180-rule-based-optimization) и предсказуемый спенд). На Фазе 2 — тест `SmartCPC` с потолком `$0.009–$0.010` ([`6940816`](https://help.propellerads.com/en/articles/6940816-smartcpc-pricing-model): аукцион второй цены выкупает дешёвые зоны на 20–30% ниже Manual CPC с полным авто-трекингом `cost` в BeMob).
6. **Арбитраж регионов ЧР и `3G/LTE` vs `Wi-Fi`:** Согласно [LosPollos eCPM Guide](https://www.lospollos.com/blog/ecpm-reports-affiliate-guide/) и [PropellerAds Carrier Guide](https://propellerads.com/blog/adv-connection-type-and-mobile-carrier-targeting/), мобильный `3G/LTE` (`O2`, `T-Mobile CZ`, `Vodafone CZ`) и региональные города (`Brno`, `Ostrava`, `Plzeň`) в дейтинге часто обгоняют офисный `Wi-Fi` в столице. На `$20–$30` спенда всегда проверять срез `Connection Type` и `Cities` до вынесения приговора по стране.

---

## 2. Проверенная математика юнит-экономики (`$45` Фаза 1 + `$51` Фаза 2 = `$96`)

**Базовая формула безубыточности Smartlink:**
```text
Break-Even Smartlink eCPM = (CPC * 1,000) / LP_CTR
```
*(Все значения в таблице ниже проверены программно в Python.)*

| Ставка `CPC` | При `LP CTR = 20%` | При `LP CTR = 25%` | При `LP CTR = 28%` | При `LP CTR = 35%` |
| :---: | :---: | :---: | :---: | :---: |
| **`$0.0070`** *(Optimal)* | `$35.00` | `$28.00` | `$25.00` | **`$20.00`** |
| **`$0.0080`** *(Старт Фазы 1)* | `$40.00` | `$32.00` | **`$28.57`** | **`$22.86`** |
| **`$0.0085`** *(Ср. Фазы 1)* | `$42.50` | `$34.00` | **`$30.36`** | **`$24.29`** |
| **`$0.0090`** *(Шаг +$0.001)* | `$45.00` | `$36.00` | `$32.14` | **`$25.71`** |
| **`$0.0100`** *(Whitelist)* | `$50.00` | `$40.00` | `$35.71` | **`$28.57`** |
| **`$0.0120`** *(Whitelist Max)* | `$60.00` | `$48.00` | `$42.86` | `$34.29` |

**Прогноз объёмов и кэшфлоу к порогу вывода LosPollos (`$100` USDT по вторникам):**

| Этап | Спенд | Клики с пуша (`$0.008–$0.009`) | Клики на Smartlink (`LP CTR 25–35%`) | Выручка @ `$25` eCPM *(консерв.)* | Выручка @ `$32` eCPM *(реал. Push)* | Выручка @ `$36.7` eCPM *(CZ Dec'26)* | Выручка @ `$47.32` eCPM *(бенчмарк)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Фаза 1 (Discovery)** | **`$45`** (`$12/д`, `$40` UI cap) | `5,000 – 5,625` | `1,250 – 1,969` | `$31.25 – $49.22` (`-31%..+9%`) | `$40.00 – $63.00` (`-11%..+40%`) | `$45.88 – $72.25` (`+2%..+61%`) | `$59.15 – $93.16` (`+31%..+107%`) |
| **Фаза 1 + Фаза 2** | **`$96`** (`$45 + $51`) | `10,667 – 12,000` | `2,667 – 4,200` | `$66.67 – $105.00` (`-31%..+9%`) | **`$85.33 – $134.40`** (`-11%..+40%`) | **`$97.87 – $154.14`** (`+2%..+61%`) | **`$126.19 – $198.74`** (`+31%..+107%`) |

> **Ключевой вывод по деньгам:** При нашем 3-шаговом сторис-квизе `pobliz.online` (целевой `LP CTR 28–35%`) и старте по `$0.008` безубыточность наступает уже при **`$22.86–$28.57` eCPM** — это существенно ниже даже декабрьского чешского ориентира LosPollos (`$36.7–$47.32`). Выход на чистый вывод **`$100+` USDT** в LosPollos требует всего **`+4.2%` суммарного ROI** на связке `$45 + $51` (и открывает скрин статистики для снятия Demo mode в Trafee!).

---

## 3. Комплаенс-файрвол PropellerAds Mainstream (Разрешено vs Запрещено)

Строго по официальным правилам PropellerAds [`1955656`](https://help.propellerads.com/en/articles/1955656-rules-for-push-notifications-campaigns) (ред. `2026-05-13`), [`1955655`](https://help.propellerads.com/en/articles/1955655-prohibited-content-products-and-services) (`2025-09-04`), [`1955654`](https://help.propellerads.com/en/articles/1955654-advertising-policies-overview) (`2025-12-19`) и [`Dating Webinar`](https://propellerads.com/blog/adv-dating-webinar-get-your-answers/):

| Уровень | Что относится к этой зоне | Статус для Grok Bot |
| :--- | :--- | :--- |
| **ЗЕЛЁНАЯ ЗОНА (100% Mainstream)** | Живые одетые портреты/селфи `192x192` и `720x480`; нативные бейджи PropellerAds (`Heart/Like`, `Verified`); локальный разговорный чешский без пошлости (`volný večer`, `na drink`, `diskrétně`, `bez her`, `profily zdarma`); 3-шаговый квиз `pobliz.online` с честным GDPR-футером (`18+`, `Fotky jsou ilustrační`); `Manual CPC` / `SmartCPC` / `RBO`; `bemobdata` + HTTPS S2S. | **Применять свободно** в рамках правил ниже. |
| **ЖЁЛТАЯ ЗОНА (Условно — только с явного ОК владельца)** | Купальники/бельё на **больших баннерах `720x480`** без сексуального подтекста (строго **ЗАПРЕЩЕНО на иконках `192x192`** по правилу `#4/#34`!); `enableBackButtonRedirect: true` (сейчас выключен — включать только после 1-го чистого вывода из LosPollos); запуск `In-Page Push` (строго отдельной кампанией, никогда вперемешку с Classic Push); `Brokers Traffic` (только после отбора супер-CTR креативов). | **Не включать автоматически** — предлагать владельцу с аргументацией. |
| **КРАСНАЯ ЗОНА (Бан аккаунта / Реджект)** | Любое бельё/купальники/интим на иконках `192x192` (`#4`, `#34`); логотипы WhatsApp/FB/Messenger/Google/OS (`#2`, `#3`); слово **`sex`** или explicit-лексика в пуше/квизе (перевод в дорогой/узкий Explicit-инвентарь или бан); намёки на несовершеннолетних (`_2004`, teen); фейковые вирусы/системные алерты/точные километры (`1.5 km`) и фейк-DM; правки одобренного лендинга/креатива в обход правил (`1955655` -> терминация аккаунта); самоклики через VPN/прокси и фейковые тестовые регистрации в LosPollos. | **АБСОЛЮТНЫЙ ЗАПРЕТ.** |

---

## 4. Операционная система Grok Bot: ровно 7 правил оптимизации (без перегруза)

Никаких десятков противоречивых условий — Grok Bot работает строго по этим **7 правилам**:

### Правило 1. Единые часы и гигиена трекинга (проверять ДО каждого разбора)
- Выставить **`UTC+1` (Прага / CET)** в статистике PropellerAds, BeMob и LosPollos.
- Проверить: `Cost > $0` в BeMob, заполняются `Custom 1 (zoneid)` и `Custom 3 (bannerid)`, а расхождение `Clicks BeMob` vs `Clicks LosPollos` составляет **`< 20%`** (если `> 25%` — стоп и диагностика `bemobdata` / редиректа).
- На Classic Push оптимизируем строго по **`{zone_id}`** (сабзоны `{subzone_id}` не поддерживаются на Classic Push по [`8921867`](https://help.propellerads.com/en/articles/8921867-subzone-targeting)).

### Правило 2. Стоп-краны первых 45 минут (День 1, старт `15:30–16:00 CET`)
- **`T + 15 мин` и `T + 30 мин`:** если прошло `>= 150` кликов с пуша и общий `LP CTR < 12%`, ИЛИ `0` кликов долетело до LosPollos → **немедленная ПАУЗА** и алерт владельцу.
- **`T + 45 мин` (калибровка ставки):**
  - скорость спенда `< $1.00/ч` в пик (`16:00–22:00 CET`) → шаг ставки `$0.008 -> $0.009` (потолок discovery `$0.010`);
  - скорость `$1.50–$3.50/ч` → держать `$0.008`;
  - скорость `> $5.00/ч` → снизить до `$0.007` или мгновенно отрубить мега-зону (Правило 3, Tier C).

### Правило 3. Двухуровневая чистка зон (каждые `$5` в День 1, далее 1× в сутки)
- **Tier A (Бот/мусор — быстрый килл):** `>= 50` кликов (`~$0.40–$0.45`) И `LP CTR < 12%` → **Blacklist**.
- **Tier B (0 конверсий):**
  - `LP CTR 12%–22%` и `0` лидов при спенде **`$1.00–$1.20`** → **Blacklist**.
  - `LP CTR >= 25%` (живые вовлечённые люди) и `0` лидов → держать до **`$1.80–$2.20`** перед **Blacklist**.
- **Tier C (Предохранитель мега-зоны):** любая 1 зона, съевшая **`> $1.25`** за первые 30 мин с `0` лидов и `LP CTR < 22%` → **мгновенный Blacklist**.
- **Минусовая конвертящая зона (День 2–3):** спенд `>= $3.50` и `ROI < -30%` → **Blacklist** (если `ROI` в диапазоне `-20%..0%` — сначала срезать ставку на зоне на `-20%` через RBO [`6095180`](https://help.propellerads.com/en/articles/6095180-rule-based-optimization)).

### Правило 4. Управление креативами и защита от Smart Rotator (`Custom 3 / bannerid`)
- Не трогать креатив до **`1,000` показов** (порог перераспределения Smart Rotator [`2888582`](https://help.propellerads.com/en/articles/2888582-smart-rotator-for-push-notification-campaigns)) и **`$4.50–$5.50`** спенда.
- **Килл кликбейт-каннибала:** если 1 креатив забрал `> 55%` кликов при `LP CTR < 18%` и `0` лидов на `$4.50` — **Пауза**, иначе он задушит остальные 3 креатива.
- **Чистка на `$22–$25` общего спенда:** поставить на паузу худший 4-й креатив (`0` лидов при лидах у остальных ИЛИ `ROI < -40%`).
- **Ротация выгорания (День 3–5):** если `Push CTR` лидера упал на **`>= 25%`** от Дня 1 → подключить свежий креатив (`CZ4` или `CZ6`), **ОБЯЗАТЕЛЬНО** сначала передать его новый `bannerid` владельцу для вшития в `src/config/campaign.json` + деплоя на `pobliz.online` (чтобы сохранился 100% Message Match фото!).

### Правило 5. Срезы оптимизации на `$20–$30` спенда (BeMob Reports)
Проверить 5 срезов строго в таком порядке (и вырезать только срезы с `>= $6.00` спенда, `0` лидов и `LP CTR < 15%`):
1. **`Time -> Hour of Day` (`CET`)** — если `12:00–15:00` минусит `<-40%`, пока `16:00–23:30` в плюсе → сузить расписание до `15:00–00:00 CET`.
2. **`Connection Type` & `ISP`** (`3G/LTE` vs `Wi-Fi` в ЧР).
3. **`OS Version` & `Browser`** (проверить, нет ли провала `LP CTR` на конкретном браузере — признак UI-бага).
4. **`Geo -> Cities`** (Прага vs региональные города ЧР).
5. **`User Activity` (`custom4`, если добавлен)** — определить победителя (`High` vs `Medium`) для Фазы 2.

### Правило 6. Светофор перехода на резерв `$51` (после открута Фазы 1 `$45`)
- **ЗЕЛЁНЫЙ (`>= 6–10` конвертящих зон, суммарный ROI этих зон `>= +15%`, реальный Push eCPM `>= $32`):**
  - Запустить **Dual-Track Фазу 2 (`$51`)**:
    - **`$35` (`70%`) — Whitelist Sniper:** только плюсовые зоны + Топ-2 креатива (+ 1 свежий) + ставка **`$0.010–$0.012`** (или тест `SmartCPC` с потолком `$0.011`) + `1 click / 24h`.
    - **`$16` (`30%`) — Blacklist Explorer:** `Exclude BOTH WL + BL` по `$0.008` для подпитки свежими зонами.
  - **Цель:** перевалить баланс LosPollos за **`$100+` USDT** (вывод во вторник) + забрать скрин статистики для активации **Trafee**!
- **ЖЁЛТЫЙ (`ROI -15%..+14%`, `3–5` конвертящих зон, Push eCPM `$24–$31`):** пустить только **`$20`** в узкий Whitelist на лучших часах/подключении + (после разблокировки Trafee / Cpamatica CZ SOI) протестировать `50/50` сплит оффера. Оставшиеся `$31` не тратить.
- **КРАСНЫЙ (`ROI < -35%` даже на лучших зонах, Push eCPM `< $20` при живом `LP CTR >= 25%`):** полный **СТОП по Чехии**. Сохраняем весь резерв `$51` на **Венгрию (`HU`: `$0.006` Optimal CPC / `$37.81` LosPollos eCPM)**.

### Правило 7. Границы автономии (Human-in-the-Loop Guardrails)
- **Grok Bot может делать сам (в рамках согласованного пролива):** снимать статистику, считать метрики, чистить зоны по Правилу 3 (Tier A/B/C), делать разовый шаг ставки `±$0.001` в коридоре `$0.007–$0.010` по Правилу 2, ставить на паузу явный кликбейт-каннибал или аварийно останавливать РК по Правилу 2.
- **Строго ТОЛЬКО после «ОК» от владельца:** увеличение общего/дневного лимита (`>$12/день`, `>$40` UI cap), запуск Фазы 2 (`$51`), смена модели ставок (`Manual CPC -> SmartCPC`), добавление новых креативов, правка одобренного лендинга, включение `Back-Button` / `IPP` / `Brokers`, любые действия с балансом и выводом денег.

---

## 5. Стандарт отчётности Grok Bot (короткий чекпоинт / ежедневный дайджест)

На каждом чекпоинте (`T+30m`, `$5`, `$10`, конец дня) Grok Bot присылает владельцу **ровно один структурированный блок**:

```markdown
### [Poblíž CZ | Кампания 12293420] Отчёт #<N> (<Дата, время CET>)
**1. Сводка (UTC+1 / CET):**
- Spend: `$X.XX` (из `$45` Фазы 1) | Visits: `N` | LP Clicks: `N` | **LP CTR: `XX.X%`**
- LosPollos Clicks: `N` (расхождение: `X%`) | Conv: `N` | **Push eCPM: `$XX.XX`** (BE eCPM: `$XX.XX`)
- Revenue: `$X.XX` | Profit: `±$X.XX` | **ROI: `±XX.X%`** | Avg CPC: `$0.00XX`

**2. Битва креативов (`Custom 3 / bannerid`):**
- `27974458` (CZ1 Tereza): Imp `N` | Push CTR `X.X%` | LP CTR `XX%` | Spend `$X.XX` | Conv `N` | ROI `±XX%`
- `27974459` (CZ2 Katka): ...
- `27974460` (CZ3 Klára): ...
- `27974461` (CZ5 Zralé 35+): ...

**3. Зоны (`Custom 1 / zoneid`):**
- **В Blacklist (причина Tier A/B/C):** `zone1, zone2, ...` (экономия: `~$X.XX/день`)
- **Кандидаты в Whitelist (`>=1-2` лида, `ROI >= 0%`):** `zoneA (N conv, +XX%), ...`

**4. Срезы (на `$20+`):** Часы / Wi-Fi vs 4G / Браузер / Города / User Activity — только значимые перекосы (`>=$6` спенда).

**5. Сделано автоматически vs Ждёт твоего «ОК»:**
- Выполнено: [...]
- Нужен твой апрув: [...] (или «Ничего не требуется, идём по плану»).
```

---

## 6. Готовый Мастер-Промпт для Grok Bot (копировать целиком)

Отправь это сообщение Grok-боту **прямо сейчас** — оно сразу закроет финальный 2-минутный Pre-Flight для черновика `12293420` и переведёт бота в режим боевого senior-арбитражника после модерации:

```text
ТВОЯ РОЛЬ: Автономный senior media buyer и аналитик нашей чешской push-воронки Poblíž.

ПЕРЕД НАЧАЛОМ РАБОТЫ ОБЯЗАТЕЛЬНО ПРОЧИТАЙ СВЕЖУЮ ВЕРСИЮ РЕПОЗИТОРИЯ:
https://github.com/usdm2846/pl-dating-quiz-funnel
Главный документ твоих правил: docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md

ЧТО УЖЕ ОБНОВЛЕНО И ЗАДЕПЛОЕНО НА ПРОДЕ:
- ИСПРАВЛЕН баг с дублем `cid` на `pobliz.online`! Теперь все CTA-ссылки на BeMob `/click/1` передают СТРОГО ТОЛЬКО `?bemobdata=<TOKEN>` (без `cid`, `zone`, `bid`, `p`, `src` и т.д.), чтобы в LosPollos всегда уходил ровно один чистый `cid={clickId}` от BeMob.
- В `src/config/campaign.json` вшиты все живые ссылки (`4xth8.bemobtrcks.com/click/1`, LosPollos fallback, `bannerPersonaMap` `27974458-27974461`), исправлены кейс-инсенситивные параметры URL, нормализация GeoIP-городов и заголовки безопасности на `https://pobliz.online/` и `https://bliskopl.online/`.

ЖИВЫЕ КОНСТАНТЫ СВЯЗКИ (не менять без команды):
- PropellerAds Campaign ID: 12293420 (Classic Push ONLY, CZ, Android 9-17, Manual CPC $0.008, UI caps $12/день и $40 всего -> фактический бюджет Фазы 1 ~$45; резерв Фазы 2 = $51).
- Pre-lander (CZ): https://pobliz.online/ (бренд Poblíž., 3 шага; PL-корень https://bliskopl.online/ НЕ трогать).
- BeMob: https://4xth8.bemobtrcks.com/click/1 (на CTA передаётся строго только bemobdata; Custom 1 = zoneid, Custom 3 = bannerid, Cost = Auto).
- Offer (Фаза 1, 100% веса): LosPollos Multi-GEO Dating Smartlink (порог вывода $100 USDT по вторникам).
- Banner IDs (bannerPersonaMap): 27974458=klaudia (CZ1), 27974459=kasia (CZ2), 27974460=karolina (CZ3), 27974461=mature (CZ5).

ШАГ 0 (СЕЙЧАС — ДО ОТПРАВКИ ЧЕРНОВИКА 12293420 НА МОДЕРАЦИЮ):
1. В BeMob -> Traffic Sources -> PropellerAds добавь в Custom 4 параметр user_activity = {user_activity} (чтобы видеть High vs Medium внутри одного $45 теста; в Target URL черновика 12293420 замени лишний &city={city} на &user_activity={user_activity}).
2. Выстави единый часовой пояс UTC+1 (Прага / CET) в отчётах PropellerAds (по умолчанию там EST!), BeMob и LosPollos.
3. Проверь фикс дубля cid: открой https://pobliz.online/?city=Praha&zone=9999&bid=27974461&cid=TEST1&bemobdata=TESTDATA (фото mature/Petra + CTA href СТРОГО https://4xth8.bemobtrcks.com/click/1?bemobdata=TESTDATA без второго cid), затем сделай 1 быстрый контрольный проход (БЕЗ VPN и БЕЗ регистрации!), убедись что до charmingswain.org/eczpehh дошёл ровно ОДИН параметр cid.
4. Как только подтвердишь чистый одиночный cid — отправляй кампанию 12293420 на модерацию с ВЫКЛЮЧЕННЫМ автостартом (запуск планируем в 15:30–16:00 CET после твоего отчёта и моего "ОК").

БОЕВЫЕ ОПЕРАЦИОННЫЕ ПРАВИЛА ПОСЛЕ ЗАПУСКА (строго по docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md):
1. ЕДИНЫЕ ЧАСЫ И ГИГИЕНА: Перед любым отчётом сверяй UTC+1 (Прага / CET) во всех 3 кабинетах, наличие Cost > $0 в BeMob и расхождение кликов BeMob vs LosPollos (<20%; если >25% -> стоп и диагностика).
2. ЧЕКПОИНТЫ:
   - День 1 (старт 15:30–16:00 CET): T+15м, T+30м (стоп-кран при >=150 кликов и LP CTR <12% или 0 кликов в LosPollos), T+45м (калибровка ставки ±$0.001 в коридоре $0.007–$0.010), далее на $5, $10 и в конце дня (~$15).
   - День 2–3: 1 раз в сутки до 12:00 CET + контроль в 21:00 CET.
3. ЧИСТКА ЗОН (Classic Push -> только по {zone_id}, сабзоны на Classic Push не работают):
   - Tier A: >=50 кликов и LP CTR <12% -> Blacklist сразу.
   - Tier B: LP CTR 12–22% и 0 лидов на $1.00–$1.20 -> Blacklist; LP CTR >=25% и 0 лидов -> держать до $1.80–$2.20 перед Blacklist.
   - Tier C: 1 зона >$1.25 за 30 мин с 0 лидов и LP CTR <22% -> Blacklist сразу.
   - Минусовая конвертящая зона: спенд >=$3.50 и ROI <-30% -> Blacklist.
4. КРЕАТИВЫ (Smart Rotator): не трогать до 1,000 показов и $4.50 спенда, КРОМЕ кликбейт-каннибала (>55% кликов, LP CTR <18%, 0 лидов на $4.50 -> пауза). На $22–$25 отключить 1 худший креатив. При ротации нового креатива (CZ4/CZ6) сначала пришли его bannerid мне для деплоя в campaign.json!
5. СРЕЗЫ НА $20–$30: разбери Часы (CET), Connection (3G/LTE vs Wi-Fi), OS/Browser, Города (Прага vs регионы ЧР) и User Activity (custom4); отключай срез только при >=$6 спенда, 0 лидов и LP CTR <15%.
6. КОМПЛАЕНС (PropellerAds Mainstream): НИКОГДА не ставь бельё/купальники на иконки 192x192, брендовые логотипы, слово "sex", фейк-алерты/км/DM, не редактируй одобренные креативы в обход правил, НЕ кликай офферы через VPN и НЕ отправляй тестовые e-mail регистрации.
7. ГРАНИЦЫ АВТОНОМИИ: чистка зон по Правилу 3, шаг ставки ±$0.001 в рамках $0.007–$0.010 и аварийный стоп — выполняй сам и отчитывайся. Любое повышение лимитов (>$12/д, >$40 total), запуск Фазы 2 ($51 Dual-Track: 70% WL + 30% Exclude WL+BL), смена модели на SmartCPC, добавление креативов или правки по деньгам — ТОЛЬКО после моего явного "ОК".

ФОРМАТ КАЖДОГО ОТЧЁТА: строго по шаблону из Раздела 5 файла docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md (Сводка с Break-Even eCPM -> Битва 4 креативов -> Зоны в BL и кандидаты в WL -> Срезы -> Сделано / Ждёт ОК).

Подтверди, что прочитал docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md, и выполни Шаг 0!
```
