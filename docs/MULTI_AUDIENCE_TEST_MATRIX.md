# Матрица тестирования 4 ЦА v2 (Польша / PL Reference Matrix)

> [!NOTE]
> **Статус:** Референсная матрица для будущего запуска **Польши (`PL`, `https://bliskopl.online/`)**.  
> Актуальный боевой запуск сейчас идёт на **Чехию (`CZ`, `https://pobliz.online/`)** — см. [`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md) и CZ Push Pack (`CZ1–CZ6`) в [`docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md`](./CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md).

Обновлённая боевая матрица под тест в **PropellerAds PL Classic Push -> `Blisko.` (3-шаговый польский квиз) -> BeMob -> Smartlink / PL SOI**. Все фото сняты под **100% проход Mainstream-модерации** (одетые портреты без белья на `192x192`), а все польские тексты переписаны нативным копирайтером (убраны канцеляриты, ложные обещания `darmowy czat`, фейковые расстояния в `km` и спам-слова).

---

## Обязательные настройки PropellerAds (будущий тест PL)

- **Формат:** Classic Push ONLY (без IPP и Brokers), `Mainstream`, `Manual CPC`, `User Activity: High + Medium` с обязательным пробросом **`custom4={user_activity}`** в BeMob *(для разделения когорт без дробления бюджета)*
- **Таргетинг:** `GEO: Poland`, **`Language: Polish (pl)`**, `Android 9+`, `Chrome + Samsung Browser + Opera + Edge`
- **Расписание (Dayparting, CET):** вырезать ночь `01:00 – 08:30 CET` (пик CR: `16:00 – 00:00 CET`)
- **Кап:** `$12 – $15 / день`, `1 click / 24h` на креатив
- **Примечание по `{city}`:** PropellerAds Classic Push не подставляет `{city}` в пуш-заголовки — в продакшене для PL использовать 0-macro заголовки (`N1–N6` из `src/data/creatives.ts`), а `{city}` подставляется на квизе через **BeMob GeoIP**.
- **Стоп-лосс по зонам (`{zone_id}`):** строго по двухуровневому Правилу 3 из [`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md).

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
| **R1** | ЦА-4: Local Choice | **Karolina, 31** (балкон на закате) | `Kawa czy wino wieczorem?` (`24`) | `Karolina (31) blisko Ciebie. Piszesz?` (`37`) | `karolina_icon_192x192.jpg` | `banner_b1_karolina_balcony_720x480.jpg` |
| **R2** | ЦА-1: Late-Night (20:00+) | **Natalia, 27** (вечер у окна) | `Natalia (27): nie śpisz?` (`24`) | `Spokojny wieczór w domu. Popiszemy?` (`35`) | `natalia_icon_192x192.jpg` | `banner_c1_natalia_window_720x480.jpg` |
| **R3** | ЦА-2: Discreet 30–50 | **Wiktoria, 33** (вечернее бистро) | `Nowe profile w okolicy` (`22`) | `Wiktoria (33): dyskretnie, bez ściemy` (`37`) | `wiktoria_icon_192x192.jpg` | `banner_d1_wiktoria_bistro_720x480.jpg` |
| **R4** | ЦА-3: Evening Urgency | **Karolina, 31** (выход из дома) | `Karolina (31) jest blisko` (`25`) | `Napiszesz, zanim wyjdę z domu?` (`30`) | `karolina_icon_192x192.jpg` | `banner_a2_karolina_lounge_720x480.jpg` |

---

## Локальная студия просмотра (`npm run dev` -> `/?preview=ads`)

По требованию аудитора безопасности (`docs/REVIEWER_COUNCIL_PROTOCOL.md`) студия `?preview=ads` и файл `src/data/creatives.ts` **полностью вырезаются из production-сборки (`dist/`)** и доступны **только в локальном `npm run dev`**. Это одновременно защищает от утечки арбитражных заметок при ручной модерации и уменьшает размер продакшн-бандла на 4G.
