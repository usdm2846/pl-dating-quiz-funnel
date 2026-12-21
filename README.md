# PL Dating Quiz Funnel — Trafee Smartlink + PropellerAds Push ($100 Starter Test)

Полный боевой комплект для запуска тестовой арбитражной связки **3А**:  
**PropellerAds Push (Польша, PL)** -> **Польский интерактивный квиз-преленд** -> **BeMob S2S Tracker** -> **Trafee Dating Smartlink (SOI, вывод USDT TRC-20 от $50 + бонус +10% по Starter Pack)**.

> **Для Grok-бота (регистрация и онбординг):** начинай сразу с [`docs/GROK_BOT_REGISTRATION_PLAYBOOK.md`](./docs/GROK_BOT_REGISTRATION_PLAYBOOK.md) — там все URL, точные ответы менеджеру для быстрого апрува аккаунта Trafee, настройки BeMob и PropellerAds, а также список полей, которые нужно вернуть в конфиг.

---

## Навигация по документации

| Документ | Назначение | Кому читать |
| :--- | :--- | :--- |
| **[`docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md`](./docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md)** | **Приоритет #1 (CZ Mobile Push):** запуск Чехии (`$45` тест, LosPollos eCPM `$47.32` vs Optimal `$0.007`), боевой чешский домен `https://pobliz.online/` + `/cz`, точная карта изменений для Grok-бота (партнёрки, BeMob, PropellerAds) и CZ Push Pack (`CZ1–CZ6`) | **Grok Bot** / Владелец (актуальный запуск) |
| **[`docs/GROK_BOT_REGISTRATION_PLAYBOOK.md`](./docs/GROK_BOT_REGISTRATION_PLAYBOOK.md)** | Базовая инструкция онбординга и регистрации в Top-5 CPA (**AdsEmpire**, **Cpamatica**, **LosPollos**, **iMonetizeIt**, **Trafee**), **PropellerAds**, **BeMob** | **Grok Bot** / Оператор |
| **[`docs/CONVERSION_COUNCIL_V2_PROTOCOL.md`](./docs/CONVERSION_COUNCIL_V2_PROTOCOL.md)** | Протокол Совета по конверсии v2 (CRO-архитектор, PL Direct-Response копирайтер, Аудитор модерации Mainstream): разбор антиконверсионных «тормозов», живые плашки, age-smart карусель, SOI пресейл и Round 3 пуши | Владелец / CRO / Аудит |
| **[`docs/REVIEWER_COUNCIL_PROTOCOL.md`](./docs/REVIEWER_COUNCIL_PROTOCOL.md)** | Протокол жёсткой «прожарки» 3-сторонним Советом ревьюеров v1 (Арбитражник CRO, Польский копирайтер, Аудитор модерации/антифрода) + все внедрённые P0/P1 фиксы | Владелец / Аудит |
| **[`docs/MULTI_AUDIENCE_TEST_MATRIX.md`](./docs/MULTI_AUDIENCE_TEST_MATRIX.md)** | Боевая матрица **4 ЦА × 8 Push-креативов v2** (сырое селфи, зрелая 39+, вечерний флирт, локальный дейт) с готовыми файлами `192x192` / `720x480` и польскими текстами | Медиабайер (загрузка в PropellerAds) |
| **[`docs/CREATIVE_DIRECTION_AND_AD_PACK.md`](./docs/CREATIVE_DIRECTION_AND_AD_PACK.md)** | Полная арт-дирекция `Blisko`, токены дизайна, польская сетка копирайта и 20-городской словарь падежей (`Miejscownik`) | Дизайнер / Разработчик |
| **[`docs/MARKET_RESEARCH_PL_DATING.md`](./docs/MARKET_RESEARCH_PL_DATING.md)** | Разбор рынка дейтинг-пушей в Польше (PL): бенчмарки CTR/CPC/SOI, юнит-экономика `$100` теста, правила модерации PropellerAds Mainstream vs Adult, формулы оптимизации зон | Владелец / Медиабайер |
| **[`docs/TRACKING_AND_FUNNEL_SPEC.md`](./docs/TRACKING_AND_FUNNEL_SPEC.md)** | Техническая схема S2S-трекинга (`PropellerAds -> BeMob -> Quiz -> Trafee -> Postback`) с точными макросами (`${SUBID}`, `{zoneid}`, `{clickid}`, `{track}`, `{sum}`) | Разработчик / Grok Bot |
| **[`config/campaign.example.json`](./config/campaign.example.json)** | Шаблон конфигурации ссылок трекера и смартлинка (после регистрации заполнить в `src/config/campaign.json`) | Оператор / Разработчик |

---

## Архитектура связки

```mermaid
flowchart LR
    PA["PropellerAds Push (PL, $100)"] -->|"zoneid, SUBID, cost, city"| BM1["BeMob Campaign URL"]
    BM1 -->|"clickid, city, variant"| QZ["Polish Quiz Pre-lander (4 шага, <300ms)"]
    QZ -->|"CTA / Back-Button -> BeMob /click"| BM2["BeMob Click Redirect"]
    BM2 -->|"track={clickid}"| TR["Trafee Dating Smartlink (PL SOI)"]
    TR -->|"S2S Postback: cid={track}&payout={sum}"| BM1
    BM1 -->|"S2S Postback: aid / tid / visitor_id=${SUBID}"| PA
```

---

## Юнит-экономика стартового теста ($100)

| Параметр | Ориентир (PL Push) | Комментарий |
| :--- | :--- | :--- |
| Стартовый депозит в PropellerAds | `$100.00` | Минимальный депозит, разбиваем на 2 круга: `$50–$60` сбор данных и чистка зон + `$40–$50` пролив по лучшим зонам/креативам |
| Средний CPC (Польша, Push) | `$0.018 – $0.029` | В среднем `3,450 – 5,500` кликов на `$100` |
| Ожидаемый CTR Push-креативов | `1.5% – 2.8%` | Мессенджер- и локал-углы на натуральных портретах с `{city}` |
| CTR пробоя квиза (LP CTR) | `45% – 62%` | 3–4 микро-вопроса на живом польском + мгновенный матч |
| Средний eCPL (PL SOI Smartlink) | `$0.80 – $2.00` (бленд `~$1.30`) | Оплата за бесплатную регистрацию (Single Opt-In) |
| Порог вывода Trafee Starter Pack | `$50.00` в **USDT (TRC-20)** | Первые 3 месяца, до 2 выводов с бонусом **+10%** на 1-ю выплату (холд 1-й выплаты 7 дней, далее еженедельно) |
| Базовый сценарий первого теста | Вложено `$100` -> возврат `~$95` USDT | Учебный минус `~-$17` с учётом домена/мелочей; при выходе на `CR >= 2.3%` на 2-м круге — выход в плюс |

---

## Статус разработки репозитория

- [x] Документация для Grok-бота (регистрация Trafee / PropellerAds / BeMob)
- [x] Рыночный анализ PL Dating Push + спецификация S2S-трекинга
- [x] Креативная дирекция и боевая матрица **4 ЦА × 8 Push-креативов** (`creatives/propellerads/icons/` `192x192` + `creatives/propellerads/banners/` `720x480` и `360x240`)
- [x] Высококонверсионный польский квиз-преленд `Blisko` + A/B варианты (`?v=a` / `?v=b`) + 20 городов в польском падеже + Back-button монетизация + студия превью (`?preview=ads`)
- [x] Продакшен-деплой на чистом домене (Vercel): **`https://bliskopl.online/`** (демо с Message Match: `https://bliskopl.online/?city=Warszawa&name=Maja&v=a`)
- [x] Редизайн преленда в формате «сторис» (вариант B): фото на весь экран, 3 вопроса, age-smart карусель «Który wieczór wybierasz?», экран результата с живыми плашками, полоской аватаров совпадений и SOI-пресейлом (`Odblokuj N profili za darmo` + `Darmowe konto w 30 sek. (tylko e-mail)`). 6 образов в `public/assets/looks/` (`src/data/looks.ts`); главная по умолчанию — Klaudia. Фото героя меняется под креатив: `?look=klaudia|kasia|karolina|city|mature|cafe` или `?name=<имя из пуша>` (Wiktoria → karolina, Agnieszka → mature, Maja/Natalia → cafe)
- [x] Conversion Council v2: удалены «убийцы» CTR (`Zdjęcie poglądowe` с фото, `Dobieramy serwis`, `Partnerski serwis randkowy` под CTA, escape-кнопка `Wybierz inny wieczór`), добавлена GPU-анимация sheen на CTA и обновлён Round 3 Push Pack (`N1–N6`) под Mainstream-модерацию (`<=30`/`<=40` симв. даже на `Bielsko-Biała`)
- [x] **Чешская версия (`Blízko.`, Вариант А — приоритетный запуск CZ Mobile Push):** полноценная нативная чешская локализация на боевом домене **`https://pobliz.online/`** (+ резервный путь `https://bliskopl.online/cz`, `cz.html` + `vercel.json` без 404), словарь 75+ городов ЧР в 6-м падеже (`v Praze`, `v Brně`, `ve Zlíně`, `v Českých Budějovicích`) с очисткой районов, 3-уровневый онлайн, чешский `LegalModal` (`GDPR` + `zákon č. 110/2019 Sb.`), проброс `bemobdata`, CZ Push Pack (`CZ1–CZ6`) и [гайд миграции для Grok-бота](./docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md)
- [ ] Подстановка живых ссылок BeMob / Top-5 CPA (LosPollos, Trafee, Cpamatica, AdsEmpire, iMonetizeIt) в `src/config/campaign.json` *(после апрува)*

## Быстрый старт и деплой

```bash
npm install
npm run dev        # Локально: / (квиз) и /?preview=ads (студия Push-креативов)
npm run build      # Сборка production-бандла в dist/ (готово к деплою на Cloudflare Pages / Vercel)
```
