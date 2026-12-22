# Техническая спецификация трекинга и воронки (S2S Tracking Spec)

Документ фиксирует точный формат URL, параметров и HTTPS S2S-постбэков между **PropellerAds**, **BeMob (`4xth8.bemobtrcks.com`)**, **Quiz Pre-lander (`pobliz.online` CZ / `bliskopl.online` PL)** и **LosPollos / Top-5 Dating CPA**.

> [!NOTE]
> Операционные правила оптимизации и работы со срезами BeMob зафиксированы в [`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md).

---

## 1. Полная цепочка передачи параметров (актуальная боевая связка `CZ`)

```text
[1] PropellerAds Ad Click (Classic Push, Campaign 12293420)
    https://4xth8.bemobtrcks.com/go/4cefd770-58c1-4500-aa69-cb5f76126f32?cost={cost}&visitor_id=${SUBID}&zoneid={zoneid}&campaignid={campaignid}&bannerid={bannerid}&user_activity={user_activity}
    *(Примечание: макрос {city} НЕ поддерживается PropellerAds; город вычисляет сам BeMob по GeoIP!)*
          |
          v
[2] BeMob Tracker (генерирует {clickId}, сохраняет {externalId} = ${SUBID}, вычисляет GeoIP {city} и добавляет bemobdata)
    Перенаправляет (302) на Quiz Pre-lander:
    https://pobliz.online/?city={city}&zone={custom1}&bid={custom3}&cid={clickId}&bemobdata=<AUTO_TOKEN>
          |
          v
[3] Quiz Pre-lander (Poblíž. CZ / Blisko. PL, 3 шага, <300ms)
    - Отображает город пользователя из ?city= (словарь 111 городов ЧР в 6-м падеже / 104 городов Польши в Miejscownik, с очисткой ", Czechia" и районов)
    - Кейс-инсенситивно читает bid/bannerid, zone/zoneid, cid/clickid, bemobdata (пропуская нераскрытые {macro})
    - По ?bid= (bannerPersonaMap в src/config/campaign.json + inline-bootstrap) синхронизирует фото героя с 0ms (Message Match)
    - Hero-карточка результата, кликабельная полоска совпадений и главная кнопка ведут на чистый BeMob Click URL (строго ТОЛЬКО `bemobdata` — без дублирования `cid` и лишних параметров, которые BeMob иначе перекидывает в Offer URL):
      https://4xth8.bemobtrcks.com/click/1?bemobdata=<AUTO_TOKEN>
    - Back-Button redirect по умолчанию ОТКЛЮЧЁН (enableBackButtonRedirect: false) ради 100% Mainstream compliance
          |
          v
[4] BeMob Click Redirect -> LosPollos Multi-GEO Dating Smartlink (Фаза 1: 100%)
    https://p382hrn.charmingswain.org/eczpehh?s1=BeMob&cid={clickId}
          |
          v
[5] Пользователь проходит бесплатную SOI-регистрацию на подобранном локальном сайте знакомств
          |
          v
[6] LosPollos S2S Postback -> BeMob
    https://4xth8.bemobtrcks.com/postback?cid={cid}&payout={sum}
          |
          v
[7] BeMob S2S Postback -> PropellerAds (строго HTTPS!)
    https://ad.propellerads.com/conversion.php?aid=3940579&pid=&tid=162528&visitor_id={externalId}&payout={payout}
```

---

## 2. Таблица соответствия макросов (BeMob <-> Top-5 Dating CPA & PropellerAds)

| Платформа | Параметр Click ID / Токены | Исходящий HTTPS Postback URL | Примечание |
| :--- | :--- | :--- | :--- |
| **PropellerAds (вх. в BeMob)** | `visitor_id=${SUBID}&zoneid={zoneid}&cost={cost}&campaignid={campaignid}&bannerid={bannerid}&user_activity={user_activity}` | `https://ad.propellerads.com/conversion.php?aid=<AID>&pid=&tid=<TID>&visitor_id={externalId}&payout={payout}` | Строго `https://`; `{city}` в PropellerAds нет (GeoIP берётся в BeMob); `{subzone_id}` на Classic Push не поддерживается (`8921867`). |
| **LosPollos** *(LIVE, одобрен)* | `&cid={clickId}` *(заглавная `I`!)* | `https://<BEMOB_DOMAIN>/postback?cid={cid}&payout={sum}` | Обязательно удалить `&txid=OPTIONAL&status=OPTIONAL`. |
| **Trafee** *(Demo mode)* | `&track={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={track}&payout={sum}` | Активация после скрина статы LosPollos. |
| **Cpamatica** *(pending)* | `&subid={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={click_id}&payout={payout}&txid={transaction_id}&status={status}` | Сверить токен (`subid=` vs `click_id=`) в Get Link. |
| **AdsEmpire** *(BeMob template)* | `&clickid={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid={clickid}&payout={payout}` | Удалить `&txid=OPTIONAL&status=OPTIONAL`. |
| **iMonetizeIt** *(pending)* | `&click_id={clickId}` | `https://<BEMOB_DOMAIN>/postback?cid=<click_id>&payout=<payout>` | Угловые скобки `<click_id>` / `<payout>`, порог `$500`. |

> **Правило проверки:** для всех партнёрок в BeMob всегда выбирать **Affiliate Networks -> New from template** и проверять живые токены в подсказке самой партнёрки.

### 2.1. Схема сплит-теста в BeMob (Фаза 1 vs Фаза 2)

- **Фаза 1 (`$45`, День 1–3):** `100%` веса на одобренный **LosPollos**, чтобы не дробить микро-бюджет и собрать чистую статистику по зонам.
- **Фаза 2 (после апрува Trafee / Cpamatica CZ SOI):** в `Built-in Flow -> Default Path` остаётся одна ссылка `https://4xth8.bemobtrcks.com/click/1`, а BeMob делит клики `50/50` на вайтлист-зонах без передеплоя сайта.

---

## 3. Параметры квиз-преленда (Query Params, регистронезависимые)

`src/lib/tracking.ts` и inline-bootstrap в `index.html`/`cz.html` поддерживают регистронезависимый разбор параметров и автоматически игнорируют нераскрытые `{macro}`:

| Параметр | Синонимы | Пример | Поведение |
| :--- | :--- | :--- | :--- |
| `city` | — | `?city=Praha` / `?city=Brno, Czechia` / `?city=Warszawa` | Нормализует город и подставляет правильный падеж (111 городов ЧР: `v Praze`, `v Brně`, `ve Zlíně`; 104 города Польши: `w Warszawie`, `we Wrocławiu`). Чистит хвосты `, Czechia`, `, Poland` и районы (`Brno - Královo-Pole`, `Warszawa - Praga-Północ`), сохраняя составные города (`Frýdek-Místek`, `Bielsko-Biała`). |
| `bid` | `bannerid`, `bannerId` | `?bid=27974461` | Мапится через `bannerPersonaMap` на образ героя (`klaudia`, `kasia`, `karolina`, `city`, `mature`, `cafe`) и прелоадит его WebP до рендера React (`0ms`). |
| `look` / `name` | — | `?look=mature` / `?name=Petra` | Прямой выбор образа или маппинг по имени из пуша (приоритет: `look` -> `bid` -> `name` -> `klaudia`). |
| `bemobdata` | `bemobData` | `?bemobdata=...` | Единственный параметр, который пробрасывается в BeMob `/click/1` (cookieless-защита на Samsung Internet / MIUI / WebView без дублирования `cid` в Offer URL). |
| `zone` / `cid` | `zoneid`, `clickid`, `clickId` | `?zone=12345&cid=abc` | Читаются лендингом, но **НЕ** дописываются в BeMob `/click/1` (BeMob хранит `zone`/`cid` на своей стороне по `bemobdata` и cookie; добавление `cid` вызывало дубль `&cid=A&cid=B` в LosPollos). |
| `v` | — | `?v=a` / `?v=b` | Пробрасывается как аналитический тег варианта в BeMob (визуально оба значения открывают единый 3-шаговый Story-Flow UI). |
| `preview` | — | `?preview=ads` *(только `npm run dev`)* | Открывает локальный **Ad Creative Studio Preview** (полностью вырезается из prod-бандла `dist/`). |

---

## 4. Живой файл конфигурации `src/config/campaign.json`

```json
{
  "bemobClickUrl": "https://4xth8.bemobtrcks.com/click/1",
  "backButtonClickUrl": "https://4xth8.bemobtrcks.com/click/1?src=back",
  "fallbackSmartlinkUrl": "https://p382hrn.charmingswain.org/eczpehh?s1=Fallback",
  "enableBackButtonRedirect": false,
  "defaultCity": "Warszawa",
  "defaultVariant": "a",
  "supportEmail": "kontakt@bliskopl.online",
  "bannerPersonaMap": {
    "27974458": "klaudia",
    "27974459": "kasia",
    "27974460": "karolina",
    "27974461": "mature"
  },
  "locales": {
    "cs": {
      "defaultCity": "Praha",
      "supportEmail": "kontakt@pobliz.online",
      "bemobClickUrl": "https://4xth8.bemobtrcks.com/click/1",
      "fallbackSmartlinkUrl": "https://p382hrn.charmingswain.org/eczpehh?s1=FallbackCZ"
    }
  }
}
```
