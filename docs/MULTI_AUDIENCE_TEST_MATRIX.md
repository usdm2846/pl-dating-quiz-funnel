# Матрица тестирования 4 ЦА v2 (после прожарки Советом ревьюеров)

Обновлённая боевая матрица под **`$100`** тест в **PropellerAds PL Classic Push -> `Blisko` (3-шаговый польский квиз) -> BeMob -> Trafee Smartlink**. Все фото пересняты под **100% проход Mainstream-модерации**, а все польские тексты переписаны нативным копирайтером (убраны канцеляриты, ложные обещания `darmowy czat`, абсолютные `100%` и спам-слова).

---

## Обязательные настройки PropellerAds (Раунд 1, `$50`)

- **Формат:** Classic Push, `Mainstream`, `CPC`, **строго `User Activity: High`** *(не смешивать `High + Medium` в одной кампании!)*
- **Таргетинг:** `GEO: Poland`, **`Language: Polish (pl)`**, `Android 10+`, `Chrome + Samsung Internet`
- **Расписание (Dayparting, CET):** вырезать `02:00 – 07:00 CET` (пик CR: `18:00 – 00:30` и `12:00 – 14:30`)
- **Кап:** `$15 – $18 / день`, общий лимит Раунда 1 = `$50` (`$50` резерв на Раунд 2)
- **Стоп-лосс по зонам (`Zone ID`):** расход `>= $1.75` с `0` лидов **ИЛИ** `>= 25` кликов с `LP CTR < 18%` -> мгновенный **Blacklist**

---

## Раунд 1 (`$50`, День 1–3): 4 разные ЦА лицом к лицу

| ID | Сегмент ЦА | Образ (100% Mainstream + единое лицо) | Title (`<= 30` даже на `Bielsko-Biała`) | Description (`<= 40`) | Иконка (`192x192`) | Баннер (`720x480` / `360x240`) | Query / `bannerPersonaMap` |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **T1** | **ЦА-1: Mass-Market (25–42)** | **Kasia, 26** — сырое iPhone-селфи на диване в плотной серой хлопковой футболке (0% риска реджекта!) | `Kasia (26) · profil blisko` (`26`) | `Hej, nudzę się dziś w domu. Popiszemy?` (`38`) | `kasia_icon_192x192.jpg` | `banner_t1_kasia_selfie_720x480.jpg` | `kasia` (`?v=a&c=t1`) |
| **T2** | **ЦА-2: Зрелые мужчины (35–55+)** | **Agnieszka, 39** — крупный вечерний портрет в чёрном шёлке на диване с вином (высший SOI CR и eCPL `$1.50–$2.20`) | `{city}: dojrzałe 35+` (`25` Cze / `27` Bielsko-Biała) | `Agnieszka (39): dyskretnie, bez gierek` (`38`) | `agnieszka_icon_192x192.jpg` | `banner_t2_agnieszka_evening_720x480.jpg` | `agnieszka` (`?v=a&c=t2`) |
| **T3** | **ЦА-3: Вечерний флирт (25–48)** | **Klaudia, 29** — алое атласное платье + чёрный пиджак, прихожая с домофоном (0 кроватей, 100% Mainstream!) | `Klaudia (29): wolny wieczór?` (`28`) | `Pełna dyskrecja, zero spięcia. Piszesz?` (`39`) | `klaudia_icon_192x192.jpg` | `banner_t3_klaudia_evening_720x480.jpg` | `klaudia` (`?v=a&c=t3`) |
| **T4** | **ЦА-4: Локальный дейт (28–50)** | **Maja, 30** — вечерний винный бар + локальный `{city}` и честный триггер `za darmo` | `{city}: 3 nowe profile` (`27` Cze / `29` Bielsko-Biała) | `Maja (30): kawa czy wino? Za darmo` (`34`) | `maja_icon_192x192.jpg` | `banner_a1_maja_winebar_720x480.jpg` | `maja` (`?v=b&c=t4`) |

---

## Раунд 2 (`$50`, День 4–7): Свежая ротация для вайтлист-зон

| ID | Сегмент ЦА | Персонаж | Title (`<= 30`) | Description (`<= 40`) | Иконка (`192x192`) | Баннер (`720x480`) |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **R1** | ЦА-4: Local Choice | **Karolina, 31** (балкон на закате) | `{city}: kawa czy wino?` (`27–29`) | `Karolina (31) jest 2 km stąd. Piszesz?` (`38`) | `karolina_icon_192x192.jpg` | `banner_b1_karolina_balcony_720x480.jpg` |
| **R2** | ЦА-1: Late-Night (20:00+) | **Natalia, 27** (вечер у окна) | `Natalia (27): nie śpisz?` (`24`) | `Spokojny wieczór w domu. Popiszemy?` (`35`) | `natalia_icon_192x192.jpg` | `banner_c1_natalia_window_720x480.jpg` |
| **R3** | ЦА-2: Discreet 30–50 | **Wiktoria, 33** (вечернее бистро) | `Nowe profile w okolicy` (`22`) | `Wiktoria (33): dyskretnie, bez ściemy` (`37`) | `wiktoria_icon_192x192.jpg` | `banner_d1_wiktoria_bistro_720x480.jpg` |
| **R4** | ЦА-3: Evening Urgency | **Karolina, 31** (выход из дома) | `Karolina (31) jest 2 km stąd` (`28`) | `Napiszesz, zanim wyjdę z domu?` (`30`) | `karolina_icon_192x192.jpg` | `banner_a2_karolina_lounge_720x480.jpg` |

---

## Локальная студия просмотра (`npm run dev` -> `/?preview=ads`)

По требованию аудитора безопасности (`docs/REVIEWER_COUNCIL_PROTOCOL.md`) студия `?preview=ads` и файл `src/data/creatives.ts` **полностью вырезаются из production-сборки (`dist/`)** и доступны **только в локальном `npm run dev`**. Это одновременно защищает от утечки арбитражных заметок при ручной модерации и уменьшает размер продакшн-бандла на 4G.
