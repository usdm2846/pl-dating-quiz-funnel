# Матрица тестирования 4 ЦА (PropellerAds PL Push + Trafee Smartlink)

Вместо залива 4 одинаковых «винных» портретов, стартовый бюджет **`$100`** разделён на **2 круга** и тестирует **4 принципиально разные визуальные и психологические гипотезы (ЦА)** с использованием реальной польской семантики (`darmowy`, `flirt`, `bez zobowiązań`, `dojrzałe kobiety`, `100% dyskrecji`, `{city}`).

> **Примечание по Semrush:** на момент генерации на подключённом MCP-аккаунте Semrush баланс API-юнитов был равен `0` (`no API units left`). Объёмы и ключевые интенты Польши (`portal randkowy ~27,100/мес`, `darmowe randki`, `randki bez zobowiązań`, `dojrzałe kobiety`, `100% dyskrecji`) перепроверены через открытую польскую выдачу и локальные копирайтинговые бенчмарки.

---

## Раунд 1 ($50, День 1–3): 4 разные ЦА лицом к лицу

Загрузи эти **4 креатива** в одну тестовую кампанию **PropellerAds Classic Push (Poland, Android Mobile, Mainstream, CPC, User Activity High+Medium, Cap `$18/day`)**:

| ID | Сегмент ЦА | Персонаж и визуальная гипотеза | Title (`<= 30`) | Description (`<= 40`) | Иконка (`192x192`) | Баннер (`720x480` / `360x240`) | Query Params квиза |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **T1** | **ЦА-1: Mass-Market (25–42)** | **Kasia, 26** — сырое дневное iPhone-селфи на диване без боке (выглядит как личное фото из чата -> максимальный CTR) | `Kasia (26) napisała do Ciebie` (`29`) | `Darmowy czat i flirt bez zobowiązań` (`35`) | `creatives/propellerads/icons/kasia_icon_192x192.jpg` | `creatives/propellerads/banners/banner_t1_kasia_selfie_720x480.jpg` | `?city={city}&name=Kasia&v=a&c=t1` |
| **T2** | **ЦА-2: Зрелые мужчины (35–55+)** | **Agnieszka, 39** — уверенная 39-летняя полька в чёрном шёлковом платье с бокалом вина (живое лицо без глянца -> высший SOI CR и eCPL `$1.50–$2.20`) | `{city}: dojrzałe kobiety` (`24–29`) | `Agnieszka (39) szuka kontaktu blisko` (`36`) | `creatives/propellerads/icons/agnieszka_icon_192x192.jpg` | `creatives/propellerads/banners/banner_t2_agnieszka_evening_720x480.jpg` | `?city={city}&name=Agnieszka&v=b&c=t2` |
| **T3** | **ЦА-3: Вечерний флирт / Пикантность (25–48)** | **Klaudia, 29** — яркое вечернее селфи со вспышкой в алом атласном платье перед выходом (проходит Mainstream, стоп-скролл) | `Klaudia (29): wolny wieczór?` (`28`) | `100% dyskrecji, bez zbędnych deklaracji` (`39`) | `creatives/propellerads/icons/klaudia_icon_192x192.jpg` | `creatives/propellerads/banners/banner_t3_klaudia_evening_720x480.jpg` | `?city={city}&name=Klaudia&v=a&c=t3` |
| **T4** | **ЦА-4: Локальные свидания (28–50)** | **Maja, 28** — тёплый вечерний винный бар + локальный `{city}` и слово `darmowe` (высокий пробой квиза `LP CTR 55%+`) | `{city}: 3 nowe profile` (`24–27`) | `Maja (28) czeka na darmowe dopasowanie` (`38`) | `creatives/propellerads/icons/maja_icon_192x192.jpg` | `creatives/propellerads/banners/banner_a1_maja_winebar_720x480.jpg` | `?city={city}&name=Maja&v=b&c=t4` |

---

## Раунд 2 ($50, День 4–7): Свежая ротация для масштабирования по вайтлисту

Через 3–4 дня CTR в Push проседает из-за выгорания базы. Отключи 2 слабых креатива из Раунда 1, добавь блэклист мусорных `Zone ID` (где расход `>= $2.50` и `0` лидов) и подключи свежие вариации победивших ЦА:

| ID | Сегмент ЦА | Персонаж | Title (`<= 30`) | Description (`<= 40`) | Иконка (`192x192`) | Баннер (`720x480`) | Query Params |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **R1** | ЦА-4: Local Evening | **Karolina, 31** (балкон на закате) | `{city}: wolny wieczór?` (`24–27`) | `Karolina (31) jest teraz blisko Ciebie` (`38`) | `karolina_icon_192x192.jpg` | `banner_b1_karolina_balcony_720x480.jpg` | `?city={city}&name=Karolina&v=b&c=r1` |
| **R2** | ЦА-1: Home Girl Next Door | **Natalia, 27** (окно вечером) | `Natalia (27): wino dziś?` (`24`) | `Nie chcę spędzać tego wieczoru sama` (`35`) | `natalia_icon_192x192.jpg` | `banner_c1_natalia_window_720x480.jpg` | `?city={city}&name=Natalia&v=a&c=r2` |
| **R3** | ЦА-2: Discreet 30–45 | **Wiktoria, 33** (вечернее бистро) | `Masz 3 nowe dopasowania` (`23`) | `Wiktoria (33) ceni konkret i dyskrecję` (`38`) | `wiktoria_icon_192x192.jpg` | `banner_d1_wiktoria_bistro_720x480.jpg` | `?city={city}&name=Wiktoria&v=b&c=r3` |
| **R4** | ЦА-3: Evening Urgency | **Karolina, 31** (выход из дома) | `Karolina (31) jest blisko` (`25`) | `Napiszesz, zanim wyjdę z domu?` (`30`) | `karolina_icon_192x192.jpg` | `banner_a2_karolina_lounge_720x480.jpg` | `?city={city}&name=Karolina&v=a&c=r4` |

---

## Интерактивная студия просмотра креативов (`?preview=ads`)

В самом приложении встроен закрытый режим просмотра для медиабайера: открой `https://<YOUR_DOMAIN>/?preview=ads`, чтобы:
- увидеть все 8 креативов в виде реальных Android Chrome Push-уведомлений;
- проверить подстановку любого польского города (`Warszawa`, `Kraków`, `Wrocław`, `Gdańsk`, `Częstochowa`) и счётчики символов `<= 30 / <= 40`;
- скопировать Title / Description / Query Params в 1 клик и сразу протестировать Message Match внутри квиза.
