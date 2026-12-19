# Техническая спецификация трекинга и воронки (S2S Tracking Spec)

Документ фиксирует точный формат URL, параметров и S2S-постбэков между **PropellerAds**, **BeMob**, **Quiz Pre-lander** и **Trafee Smartlink**.

---

## 1. Полная цепочка передачи параметров

```text
[1] PropellerAds Ad Click
    https://<BEMOB_DOMAIN>/go/<CAMPAIGN_HASH>?zoneid={zoneid}&subid=${SUBID}&cost={cost}&campaignid={campaignid}&bannerid={bannerid}&city={city}
          |
          v
[2] BeMob Tracker (генерирует {clickid}, сохраняет {externalId} = ${SUBID})
    Перенаправляет на Quiz Pre-lander:
    https://<QUIZ_DOMAIN>/?city={city}&zone={zoneid}&cid={clickid}&v=a
          |
          v
[3] Quiz Pre-lander (наш сайт)
    - Отображает город пользователя из ?city= (с нормализацией PL-городов)
    - Запоминает ответы квиза (передаёт в локальный state + опционально в sub-параметры)
    - Финальная CTA-кнопка ведёт на BeMob Click URL:
      https://<BEMOB_DOMAIN>/click/1
    - Back-Button (перехват кнопки «Назад» на мобильном) ведёт на:
      https://<BEMOB_DOMAIN>/click/1?src=back
          |
          v
[4] BeMob Click Redirect -> Trafee Smartlink
    https://<TRAFEE_SMARTLINK_URL>&track={clickid}&sub1={zoneid}
          |
          v
[5] Пользователь проходит бесплатную SOI-регистрацию на подобранном PL-сайте знакомств
          |
          v
[6] Trafee S2S Postback -> BeMob
    https://<BEMOB_DOMAIN>/postback?cid={track}&payout={sum}
          |
          v
[7] BeMob S2S Postback -> PropellerAds (обучает CPA Goal и показывает ROI в кабинете)
    http://ad.propellerads.com/conversion.php?aid=<AID>&pid=&tid=<TID>&visitor_id={externalId}&payout={payout}
```

---

## 2. Таблица соответствия макросов

| Платформа | Уникальный ID клика | Выплата / Цена | Зона / Источник | Город |
| :--- | :--- | :--- | :--- | :--- |
| **PropellerAds (исходящие)** | `${SUBID}` | `{cost}` | `{zoneid}` | `{city}` |
| **BeMob (входящие / внутренние)** | `{externalId}` (вх.) -> `{clickid}` (внутр.) | `{payout}` | `{custom1}` (`zoneid`) | `{city}` |
| **Trafee (входящие в Smartlink)** | `track={clickid}` | — | `sub1={zoneid}` *(опц.)* | авто по IP |
| **Trafee (исходящий Postback)** | `{track}` | `{sum}` | — | — |
| **PropellerAds (входящий Postback)** | `visitor_id={externalId}` | `payout={payout}` | — | — |

> **Проверка перед запуском:** в личном кабинете Trafee на вкладке **Smartlink / Postback** обязательно сверь названия макросов (у Ucliq/Trafee это `{track}` и `{sum}`, но если в твоей версии панели указано `{payout}` вместо `{sum}` — используй то, что показано в подсказке панели Trafee).

---

## 3. Параметры квиз-преленда (Query Params)

Наш квиз поддерживает следующие URL-параметры для A/B-тестов и персонализации:

| Параметр | Пример | Поведение |
| :--- | :--- | :--- |
| `city` | `?city=Warszawa` или `?city=Warsaw` | Подставляет город в польский заголовок и карточки совпадений (встроен словарь нормализации `Warsaw -> Warszawa`, `Krakow -> Kraków`, `Lodz -> Łódź`, `Gdansk -> Gdańsk`, `Wroclaw -> Wrocław`, `Poznan -> Poznań`, `Katowice -> Katowice`, `Szczecin -> Szczecin`, `Lublin -> Lublin`, `Bydgoszcz -> Bydgoszcz` + правильные падежи в местном падеже: `w Warszawie`, `w Krakowie`, `we Wrocławiu`, `w Gdańsku`, `w Poznaniu`, `w Łodzi`!). |
| `v` | `?v=a` / `?v=b` | Переключает A/B-вариант стартового экрана (`a` — вечерний профиль/сообщение, `b` — локальный радар совпадений). |
| `name` | `?name=Maja` | Опционально синхронизирует имя девушки из Push-креатива с приветствием на первом экране квиза (**message match** — сильно поднимает LP CTR!). |
| `click` | `?click=https://...` | Опциональное переопределение Click URL для быстрого тестирования. |
| `preview` | `?preview=ads` | Открывает встроенный **Ad Creative Studio Preview** (для просмотра и экспорта всех Push-креативов 192x192 / 720x480 и копирования польских текстов в PropellerAds — недоступно обычным пользователям без параметра!). |

---

## 4. Файл конфигурации `src/config/campaign.json`

После регистрации и получения ссылок BeMob/Trafee достаточно обновить 2 строки в `src/config/campaign.json` и пересобрать/задеплоить проект:

```json
{
  "bemobClickUrl": "https://REPLACE_WITH_YOUR_BEMOB_DOMAIN/click/1",
  "backButtonClickUrl": "https://REPLACE_WITH_YOUR_BEMOB_DOMAIN/click/1?src=back",
  "fallbackSmartlinkUrl": "https://REPLACE_WITH_TRAFEE_SMARTLINK",
  "enableBackButtonRedirect": true,
  "defaultCity": "Warszawa",
  "defaultVariant": "a"
}
```
