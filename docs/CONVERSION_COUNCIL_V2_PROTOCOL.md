> [!NOTE]
> **Протокол Совета по конверсии v2 (Story-Flow UI, `2026-12-21`):** все изменения из таблицы ниже внедрены в `src/`. Актуальные правила запуска и оптимизации CZ-кампании (`12293420`) — [`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md).

# Протокол Совета по конверсии v2 (Story-Flow CRO + Polish Copy + Mainstream Balance)

**Дата аудита:** `2026-12-21`  
**Объект:** Новый полноэкранный вертикальный Story-Flow преленд (`blisko.`) + 6 вертикальных образов `public/assets/looks/` + пуш-пак Раунда 3 (`N1–N6`).  
**Состав Совета:**
1. **CRO-архитектор воронок** — аудит LP CTR (клик по офферу) и downstream SOI Registration CR на Trafee/Smartlink.
2. **Польский direct-response копирайтер** — переписка «юридически-стерильного» польского на живую продающую речь и мост к бесплатной регистрации.
3. **Аудитор баланса PropellerAds Mainstream + CPA QA** — проверка потолка агрессии без реджектов и холдов выплат + GPU/тех-аудит Android.

---

## 1. Главные исправления (консенсус 3 экспертов)

| Блок | Что резало конверсию до правок | Внедрённое решение | Ожидаемый эффект |
| :--- | :--- | :--- | :--- |
| **Фото и Шаги 1 / 3 / Result** | Плашка **`Zdjęcie poglądowe`** прямо на лице на Result + ещё 2 раза под шагами | Снесена со всех 3 конверсионных зон; оставлена **1 раз** в тихом нижнем `<footer>` и `Regulamin` | **+12–18% LP CTR** |
| **Позиционирование квиза** | `Dobieramy serwis…`, `przy wyborze serwisu`, `Partnerski serwis randkowy` под CTA | Переписано на живые знакомства: `Dopasowujemy profile…`, `Mamy dopasowania`, `Odblokuj {N} profili za darmo` | **+15–25% LP CTR + рост SOI CR** |
| **Живые сигналы (Mainstream GREEN)** | Стерильные экраны без `online` / локальности / объёма базы | Добавлены детерминированные реалистичные счётчики (`{N} online · {city}`, `{M} dopasowań`, `{K} online teraz`), статичная зелёная точка `#22C55E` (без мигания), атмосферный бейдж на фото (`Półmrok i chemia`, `Dojrzałe 35+ · z klasą`) | **+10–15% к завершению квиза** |
| **Matched Peer Avatar Strip** | Одна «карточка настроения» без доказательства пула девушек | Добавлена **кликабельная полоска (`src=peers`)** из 4 уже закэшированных аватаров (4-й слегка размыт) + `+{N}` + `Zobacz wszystkie` | **+12–18% LP CTR + лучшее качество для CPA** |
| **Люк назад над CTA** | Ссылка `Wybierz inny wieczór` прямо над sticky CTA (-42px высоты) | Удалена с Result-экрана | **+5–8% LP CTR + CTA 100% Above the Fold на `360×640`** |
| **Карусель Шага 3** | Игнорировала выбранный на Шаге 2 возраст (`37–45+` всё равно открывался с `klaudia`) | Внедрена **`orderedLooksForQuiz(lead, age, intent)`** (`37–45+` всегда ставит `mature` #1) + клик по боковой карте мягко центрирует её вместо случайного сабмита | **Рост доверия и Offer CR на 35–55+** |
| **SOI Pre-Sell под CTA** | Кнопка `Pokaż profile` не предупреждала про бесплатную форму e-mail → отскок на форме Trafee | Кнопка `Odblokuj {N} profili za darmo` + строка `Darmowe konto w 30 sek. (tylko e-mail)` + `Bez karty i SMS · Pełna dyskrecja · 18+` | **Выход SOI CR с ~3% к 5.5–7.5%+** |
| **Пуши Раунда 3 (`N1–N6`)** | Стерильные «описательные» пуши (`3 pytania`, `Zobacz profile`) + `2 km stąd` в `R1/R4` | Переписаны на живые польские хуки (`nie śpisz?`, `Dwa drinki i chemia. Sprawdź, kto czeka`, `Wino, klasa i zero gierek`, `Zaczyna się w dzień, kończy wieczorem`), убраны фейковые `2 km stąd` | **Рост Push CTR до 2.5–3.8% при 0% риска реджекта** |
| **Техника и 60fps Android** | `blur-[24px/26px]` + 60fps `box-shadow` repaint на `.cta-glow` + баг `bannerPersonaMap` для `city`/`mature`/`cafe` + потеря `bid` | Заменены на лёгкий CSS `.result-ambient`, GPU-only `.cta-primary::after` sheen, `.glass-fast` без `backdrop-filter` на Шаге 1, починен `resolveLeadLook` / `index.html` preload и проброс `bid` | **Мгновенный отклик на бюджетных Android + чистая атрибуция** |
