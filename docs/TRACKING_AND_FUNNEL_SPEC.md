# Техническая спецификация трекинга и воронки (S2S Tracking Spec)

Документ фиксирует точный формат URL, параметров и S2S-постбэков между **PropellerAds**, **BeMob**, **Quiz Pre-lander** и **Trafee Smartlink**.

---

## 1. Полная цепочка передачи параметров

```text
[1] PropellerAds Ad Click
    https://<CUSTOM_BEMOB_DOMAIN>/go/<CAMPAIGN_HASH>?zoneid={zoneid}&subid=${SUBID}&cost={cost}&campaignid={campaignid}&bannerid={bannerid}
          |
          v
[2] BeMob Tracker (генерирует {clickid}, сохраняет {externalId} = ${SUBID}, подставляет GeoIP {city})
    Перенаправляет на Quiz Pre-lander:
    https://<QUIZ_DOMAIN>/?city={city}&zone={custom1}&bid={custom4}&cid={clickid}
          |
          v
[3] Quiz Pre-lander (Blisko, 3 шага, <300ms)
    - Отображает город пользователя из ?city= (словарь 75+ городов Польши в падеже Miejscownik)
    - По ?bid= (bannerPersonaMap) синхронизирует персонажа из пуша (Message Match)
    - Все 3 финальные карточки профилей и главная кнопка ведут на BeMob Click URL:
      https://<CUSTOM_BEMOB_DOMAIN>/click/1
          |
          v
[4] BeMob Click Redirect -> Trafee Smartlink
    https://<TRAFEE_SMARTLINK_URL>&track={clickid}&sub_source={zoneid}
          |
          v
[5] Пользователь проходит бесплатную SOI-регистрацию на подобранном PL-сайте знакомств
          |
          v
[6] Trafee S2S Postback -> BeMob
    https://<CUSTOM_BEMOB_DOMAIN>/postback?cid={track}&payout={sum}
          |
          v
[7] BeMob S2S Postback -> PropellerAds (строго HTTPS, обучает CPA Goal)
    https://ad.propellerads.com/conversion.php?aid=<AID>&pid=&tid=<TID>&visitor_id={externalId}&payout={payout}
```

---

## 2. Таблица соответствия макросов (BeMob <-> Top-5 Dating CPA & PropellerAds)

| Платформа | Параметр Click ID в Offer URL (из BeMob) | Исходящий Postback URL (вставляется в ПП / трекер) | Примечание |
| :--- | :--- | :--- | :--- |
| **PropellerAds (вх. в BeMob)** | `subid=${SUBID}&zoneid={zoneid}&cost={cost}&city={city}` | `http://ad.propellerads.com/conversion.php?aid=<AID>&pid=&tid=<TID>&visitor_id={externalId}&payout={payout}` | Вставляется в BeMob -> Traffic Sources -> PropellerAds |
| **AdsEmpire** *(BeMob template)* | `&clickid={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={clickid}&payout={payout}` | Удалить `&txid=OPTIONAL&status=OPTIONAL` |
| **Cpamatica** *(BeMob template)* | `&subid={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={click_id}&payout={payout}&txid={transaction_id}&status={status}` | Сверить токен (`subid=` vs `click_id=`) в Get Link |
| **LosPollos** *(BeMob template)* | `&cid={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={cid}&payout={sum}` | Обязательно удалить `&txid=OPTIONAL&status=OPTIONAL` |
| **iMonetizeIt** *(BeMob template)* | `&click_id={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid=<click_id>&payout=<payout>` | Угловые скобки `<click_id>` / `<payout>` (сверить в IMI) |
| **Trafee** *(BeMob template)* | `&track={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={track}&payout={sum}` | Сверить `{sum}` vs `{payout}` в панели Trafee |

> **Правило проверки:** для всех 5 партнёрок в BeMob всегда сначала выбирать **Affiliate Networks -> New from template** (BeMob подставляет актуальные системные параметры автоматически), а перед вставкой постбэка сверять названия макросов в подсказке самой партнёрки.

### 2.1. Схема 4-стороннего сплит-теста в BeMob (выбор победителя по `EPC`)

В одной кампании BeMob (`Built-in Flow -> Default Path`) квиз `Blisko` стоит на `100%`, а все апрувнутые сети делят клики с CTA-кнопки поровну (`25% / 25% / 25% / 25%`). В `src/config/campaign.json` ничего менять не нужно — ссылка `https://<BEMOB_DOMAIN>/click/1` остаётся одна, а распределением трафика между партнёрками и отключением аутсайдеров управляет BeMob в реальном времени без передеплоя сайта.

---

## 3. Параметры квиз-преленда (Query Params)

Наш квиз поддерживает следующие URL-параметры для A/B-тестов и персонализации:

| Параметр | Пример | Поведение |
| :--- | :--- | :--- |
| `city` | `?city=Warszawa` или `?city=Warsaw` | Подставляет город в польский заголовок и карточки совпадений (встроен словарь нормализации `Warsaw -> Warszawa`, `Krakow -> Kraków`, `Lodz -> Łódź`, `Gdansk -> Gdańsk`, `Wroclaw -> Wrocław`, `Poznan -> Poznań`, `Katowice -> Katowice`, `Szczecin -> Szczecin`, `Lublin -> Lublin`, `Bydgoszcz -> Bydgoszcz` + правильные падежи в местном падеже: `w Warszawie`, `w Krakowie`, `we Wrocławiu`, `w Gdańsku`, `w Poznaniu`, `w Łodzi`!). |
| `v` | `?v=a` / `?v=b` | Переключает A/B-вариант стартового экрана (`a` — вечерний профиль/сообщение, `b` — локальный радар совпадений). |
| `name` | `?name=Maja` | Опционально синхронизирует имя девушки из Push-креатива с приветствием на первом экране квиза (**message match** — сильно поднимает LP CTR!). |
| `bid` | `?bid=111111` | ID баннера из PropellerAds (`{bannerid}`), автоматически мапится через `bannerPersonaMap` в `campaign.json` на персонажа (`kasia`/`agnieszka`/`klaudia`/`maja`). |
| `preview` | `?preview=ads` *(только `npm run dev`)* | Открывает локальный **Ad Creative Studio Preview** (полностью вырезается из prod-бандла `dist/`!). |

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
