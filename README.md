# PL Dating Quiz Funnel — Trafee Smartlink + PropellerAds Push ($100 Starter Test)

Полный боевой комплект для запуска тестовой арбитражной связки **3А**:  
**PropellerAds Push (Польша, PL)** -> **Польский интерактивный квиз-преленд** -> **BeMob S2S Tracker** -> **Trafee Dating Smartlink (SOI, вывод USDT TRC-20 от $50 + бонус +10% по Starter Pack)**.

> **Для Grok-бота (регистрация и онбординг):** начинай сразу с [`docs/GROK_BOT_REGISTRATION_PLAYBOOK.md`](./docs/GROK_BOT_REGISTRATION_PLAYBOOK.md) — там все URL, точные ответы менеджеру для быстрого апрува аккаунта Trafee, настройки BeMob и PropellerAds, а также список полей, которые нужно вернуть в конфиг.

---

## Навигация по документации

| Документ | Назначение | Кому читать |
| :--- | :--- | :--- |
| **[`docs/GROK_BOT_REGISTRATION_PLAYBOOK.md`](./docs/GROK_BOT_REGISTRATION_PLAYBOOK.md)** | Пошаговая инструкция для бота/оператора: регистрация в **Trafee**, **PropellerAds**, **BeMob**, скрипты ответов менеджеру, активация Starter Pack (`$50` USDT + `+10%`), красные флаги банов | **Grok Bot** / Оператор (первый шаг) |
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
- [ ] Креативная дирекция и пакет Push-креативов (192x192 иконки + 360x240/720x480 баннеры + тексты PL) *(в работе)*
- [ ] Высококонверсионный польский квиз-преленд + A/B варианты + Back-button монетизация *(в работе)*
- [ ] Деплой на статический хостинг (Cloudflare Pages / Vercel) *(ожидает готовности билда и Smartlink URL)*
