> [!NOTE]
> **Исторический дизайн-документ v1 (PL, `2026-12-19`):** UI был переработан в 3-шаговый Story-Flow (`public/assets/looks/`), а приоритетный запуск перенесён на Чехию (`https://pobliz.online/`). Актуальная боевая документация — [`docs/GROK_BOT_OPTIMIZATION_PLAYBOOK.md`](./GROK_BOT_OPTIMIZATION_PLAYBOOK.md) и [`docs/CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md`](./CZ_MIGRATION_AND_GROK_BOT_PLAYBOOK.md).

# Creative Direction & High-CTR Push Ad Pack Blueprint (Poland / PL)

**Funnel:** PropellerAds Mainstream Classic Push (`PL`, Android Mobile) -> Polish Mobile-First Quiz Pre-lander (`Blisko`) -> BeMob -> Trafee Dating Smartlink (SOI)  
**Performance Targets:** Push CTR `>= 2.0%` (eCPC `$0.018-$0.022`) | Quiz LP CTR `>= 52%` | Offer SOI CR `>= 4.5%` | Mainstream Moderation Approval on First Pass  
**Compliance Baseline:** Strictly SFW, ages `27-33` visually (`24+` quiz lower bound), zero explicit terms, zero impersonated messenger/dating logos, transparent EU 18+ / GDPR footer.

---

## 1. Visual World & Anti-AI UI Design System (`Blisko` - Warsaw After-Hours Editorial)

### 1.1 Aesthetic Direction
Instead of generic dark-navy purple-neon SaaS templates or overused light-cream editorial clones, the mobile quiz inhabits a **Warm Obsidian-Espresso & Candlelit Crimson** visual world inspired by contemporary Warsaw evening wine bars (Powiśle / Mokotów twilight lighting) and editorial print photography. Deep roasted espresso surfaces make warm 35mm amber-lit portraits pop with rich skin fidelity, while a single **Velvet Crimson** pill CTA commands unambiguous thumb focus on Android 4G screens (`360px-412px` viewports).

### 1.2 Exact Chromatic Tokens (WCAG 2.1 AA/AAA Verified)

| Token Name | Hex | Role & Usage | Verified Contrast |
| :--- | :---: | :--- | :---: |
| `--bg-canvas` | `#120F0E` | Primary full-bleed Obsidian-Espresso viewport background | Canvas |
| `--bg-surface` | `#1C1715` | Elevated Warm Cocoa-Slate sheet / quiz option row / profile card | Surface |
| `--bg-surface-active` | `#261F1D` | Selected option / pressed tactile state (`:active`) | Surface |
| `--border-hairline` | `#2F2724` | Subtle structural card edge (`1px solid`, never nested) | Non-text UI |
| `--border-selected` | `#C7344B` | Selected option outline ring (`1.5px solid`) | `>= 3.0:1` |
| `--ink-primary` | `#F5EFEA` | Warm Porcelain display headlines, option labels, profile names | `16.74:1` on canvas / `15.57:1` on surface |
| `--ink-secondary` | `#CBBDB4` | Subheads, quiz helper lines, natural Polish status bios | `10.43:1` on canvas / `9.70:1` on surface |
| `--ink-muted` | `#9E8E85` | Step counters, distances, quiet 18+ / GDPR footer links | `6.05:1` on canvas / `5.63:1` on surface |
| `--cta-primary` | `#C7344B` | Single Velvet Crimson primary pill CTA background | `5.22:1` with `#FFFFFF` ink |
| `--cta-primary-hover` | `#B2293F` | Primary pill CTA hover / active press state | `6.40:1` with `#FFFFFF` ink |
| `--accent-rose` | `#F4A5AE` | Soft Rose highlight text (selected indicator, match label) | `9.16:1` on surface |
| `--accent-champagne` | `#E2B57E` | Warm Champagne tabular match percentage (`94%`) | `9.42:1` on surface |
| `--status-active` | `#7BC79A` | Static Soft Sage active-now label text (zero pulsing animation) | `8.86:1` on surface |

### 1.3 Typography System (`latin-ext` Polish Diacritics Verified)
Every family below natively covers the complete Polish `latin-ext` glyph set (`ą ć ę ł ń ó ś ź ż` and `Ą Ć Ę Ł Ń Ó Ś Ź Ż`).

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

| Role | Font Family | Weights | Size / Line-Height / Tracking (Mobile `390px`) | Polish Usage Rule |
| :--- | :--- | :---: | :--- | :--- |
| **Display Headline (`H1`, `H2`)** | `Fraunces` (optical `opsz`) | `500`, `600` | `28px-32px` / `1.12` / `-0.02em` | Hero hook, quiz question stems, final result headline |
| **UI & Body (`body`, buttons)** | `Manrope` | `400`, `500`, `600`, `700` | `15px-16px` / `1.45` / `0` | Answer rows, profile bios, primary pill CTA (`600`), footer (`12px`) |
| **Tabular Data (`mono`)** | `IBM Plex Mono` | `400`, `500` | `12px-13px` / `1.2` / `0.02em` | Strictly `font-variant-numeric: tabular-nums` for `02/04`, `2.4 km`, `94%`, `18+` |

### 1.4 Geometry, Spacing Scale & Mobile Ergonomics
- **Discrete Spacing Scale:** `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px` (mobile screen horizontal gutter: `20px`; card internal padding: `16px` compact / `20px` main card).
- **Surface Radius Tokens:**
  - `12px` - compact compatibility chips & subtle tag badges
  - `18px` - 1-tap quiz answer rows & vibe portrait frames
  - `22px` - profile match cards & message-match hero preview
  - `28px` - top-level bottom-sheet / result container
  - `9999px` - single magnetic primary pill CTA & avatar rings
- **Touch Target Discipline:**
  - Quiz answer rows: minimum `54px` height, full width, `10px` vertical stack gap, instant single-tap advance (`140ms` tactile press detent `scale(0.985)` -> immediate transition to next question, zero extra "Dalej" button friction on steps 1-4).
  - Primary Pill CTA (`Odbierz darmowy dostęp`): `56px` height, full width inside container, single filled crimson element per viewport.
- **First-Paint Speed Budget:** Inline critical CSS, preload hero portrait `<link rel="preload" as="image">`, serve compressed WebP (`<= 35 KB` per avatar, `<= 65 KB` per card), `opacity: 1` at `0ms` (never hide Hero behind delayed fade-in).

### 1.5 Anti-AI Guardrails Audit (Non-Negotiable)
- **Zero `border-left` accent stripes** on cards, alerts, or match rows (`VC-01`).
- **Zero nested `1px` boxes inside `1px` boxes** (`VC-02`): keep option buttons flat-filled on canvas or separated cleanly by surface elevation (`#1C1715` on `#120F0E`) without double-framing.
- **Zero pulsing status dots** (`animate-pulse` / `animate-ping`), zero blinking typing cursors, zero `● TAG // TAG · TAG` mono eyebrows (`VC-04`, `LG-01`). Indicate availability cleanly via calm static typography (`Aktywna teraz` in `#7BC79A`).
- **Zero Unicode em-dashes** (`\u2014`) and **zero exclamation hype** (`!`) across the entire UI copy deck (`CW-01`).
- **Zero emoji spam** in buttons, headlines, or option labels (`IB-03`) and **zero trailing unicode arrows** (`→`, `↓`) inside CTA text (`IB-01`). Use crisp inline vector checkmarks (`stroke-width: 1.75`) only where functional.
- **Max 1 filled primary CTA per viewport** (`LG-02`).

---

## 2. Four Cohesive Polish Persona Profiles (Message Match Architecture)

All 4 personas are visually distinct (hair tone, framing, lighting temperature, evening setting) so that any 3 shown together on the Quiz Results Screen or Step 4 Visual Vibe Selector feel authentic and non-repetitive. All ages sit squarely in the `27-33` Mainstream-safe sweet spot.

| Persona | Age | Visual Signature & Wardrobe (SFW Alluring) | Lighting & Warsaw/PL Setting | Flirt Vibe & Personality Hook | Message Match Mapping |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Maja** | `28` | Warm chestnut wavy shoulder-length hair, hazel-green eyes, soft natural skin with faint laugh lines. Cream off-shoulder ribbed cashmere knit top, delicate gold pendant. | Candlelit neighborhood wine bar (Powiśle feel), warm tungsten amber bokeh, half-full red wine glass slightly out of focus in foreground. | Playful, warm, effortless conversationalist. Direct soft eye contact with a subtle knowing smile. | **Push A1** (`?name=Maja&v=a&c=a1`), **Push C2** (`?name=Maja&v=a&c=c2`), **Vibe Card 1** (`Wieczór przy winie`) |
| **Karolina** | `31` | Dark espresso sleek shoulder-length hair, expressive dark brown eyes, natural minimal makeup. Black silk-satin wrap top with a tailored taupe blazer casually draped over shoulders. | Blue-hour / golden twilight apartment terrace or balcony with warm glowing city bokeh in the background. | Confident, grounded, magnetic city-night energy. Slight chin tilt, poised inviting gaze. | **Push B1** (`?name=Karolina&v=b&c=b1`), **Push A2** (`?name=Karolina&v=a&c=a2`), **Vibe Card 2** (`Spotkanie na mieście`) |
| **Natalia** | `27` | Tousled honey-blonde hair loosely swept to one side, light natural freckles, warm grey-blue eyes. Relaxed heather-taupe off-shoulder knit sweater. | Cozy apartment window seat at dusk, warm amber table lamp lighting one cheek, evening street glow outside the window, ceramic mug in hand. | Intimate, unhurried "girl next door" warmth. Candid smartphone-portrait feel, gentle curious smile. | **Push C1** (`?name=Natalia&v=a&c=c1`), **Vibe Card 3** (`Spokojna rozmowa`) |
| **Wiktoria** | `33` | Deep auburn-brunette hair tucked behind one ear, warm brown eyes, subtle rose lip tint. Burgundy silk camisole worn under a draped charcoal wool cardigan (tasteful neckline, fully SFW). | Intimate candlelit corner bistro booth at evening, warm chiaroscuro table lamp glow, soft dark wood interior depth. | Mature, intriguing, self-assured charm. Slight over-the-shoulder glance toward camera, composed warm half-smile. | **Push D1** (`?name=Wiktoria&v=b&c=d1`), **Results Screen Anchor Match** |

**Dynamic Distance Rule:** Distances render in `IBM Plex Mono` (`tabular-nums`) within believable urban proximity (`1.8 km`, `2.4 km`, `3.7 km`, `4.2 km`) paired with the user's normalized Polish city locative (`w Warszawie`, `w Krakowie`, `we Wrocławiu`, etc.).

---

## 3. Six Ready-to-Upload PropellerAds Push Creatives

### Critical Polish Grammar Note on `{city}` Macro
PropellerAds expands `{city}` in the **nominative** case (for example, `Warszawa`, `Warsaw`, `Kraków`, `Wrocław`, `Bydgoszcz`, `Częstochowa`). Writing `w {city}` produces broken Polish (`w Warszawa` / `w Warsaw`), which triggers immediate skepticism and lowers CTR. Every geo creative below uses the **nominative-safe colon pattern** (`{city}: ...`), which reads 100% natively in Polish regardless of the city name length or English/Polish spelling, while our Quiz Pre-lander immediately converts `?city=` into true Polish locative (`w Warszawie`, `we Wrocławiu`, `w Krakowie`).

### Launch Pack (Round 1: Creatives A1, B1, C1, D1) + Day-4 Refresh Pack (Creatives A2, C2)

| ID & Role | Angle | Push Title (`<= 30 chars`) | Title Count | Push Description (`<= 40 chars`) | Desc Count | Icon (`192x192`) & Banner (`720x480`) | Exact Quiz URL Query Params |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **A1** *(Round 1)* | Personal Flirt / Messenger | `Maja (28) napisała do Ciebie` | `28 / 30` | `Masz chwilę na rozmowę dziś wieczorem?` | `38 / 40` | Icon: `maja_icon_1x1` / Banner: `banner_a1_maja_winebar` | `?city={city}&name=Maja&v=a&c=a1` |
| **B1** *(Round 1)* | Local Geo-Proximity | `{city}: 3 nowe profile` | `22` raw / `24` Waw / `27` Cze (`<=30`) | `Karolina (31) jest teraz blisko Ciebie` | `38 / 40` | Icon: `karolina_icon_1x1` / Banner: `banner_b1_karolina_balcony` | `?city={city}&name=Karolina&v=b&c=b1` |
| **C1** *(Round 1)* | Spontaneous Evening Plan | `Natalia (27): wino dziś?` | `24 / 30` | `Nie chcę spędzać tego wieczoru sama` | `35 / 40` | Icon: `natalia_icon_1x1` / Banner: `banner_c1_natalia_window` | `?city={city}&name=Natalia&v=a&c=c1` |
| **D1** *(Round 1)* | Match / Quiz Curiosity | `Masz 3 nowe dopasowania` | `23 / 30` | `Wiktoria (33) czeka na Twoją odpowiedź` | `38 / 40` | Icon: `wiktoria_icon_1x1` / Banner: `banner_d1_wiktoria_bistro` | `?city={city}&name=Wiktoria&v=b&c=d1` |
| **A2** *(Day-4 Refresh)* | Personal Proximity Flirt | `Karolina (31) jest blisko` | `25 / 30` | `Napiszesz, zanim wyjdę z domu?` | `30 / 40` | Icon: `karolina_icon_1x1` / Banner: `banner_a2_karolina_lounge` | `?city={city}&name=Karolina&v=a&c=a2` |
| **C2** *(Day-4 Refresh)* | Local Evening Spontaneous | `{city}: wolny wieczór?` | `22` raw / `24` Waw / `27` Cze (`<=30`) | `Maja (28) szuka towarzystwa na dziś` | `35 / 40` | Icon: `maja_icon_1x1` / Banner: `banner_c2_maja_terrace` | `?city={city}&name=Maja&v=a&c=c2` |

### Why Each Creative Converts in Poland (PL)
1. **A1 (`Maja (28) napisała do Ciebie`):** Triggers the highest-CTR notification check reflex (`2.2%-3.0%` benchmark) using a top-performing natural Polish name without copying WhatsApp/Tinder branding. Asking a low-pressure evening question ("Masz chwilę na rozmowę dziś wieczorem?") feels natural and matches Screen 1 (`?name=Maja&v=a`) directly.
2. **B1 (`{city}: 3 nowe profile`):** Delivers the cleanest traffic quality and strongest SOI CR. Seeing their real city name right inside the push title cuts skepticism immediately, while mentioning `Karolina (31)` bridges straight into the local radar screen (`?v=b`) with zero grammar glitches.
3. **C1 (`Natalia (27): wino dziś?`):** Tastefully suggestive evening romance without a single Adult-Shock keyword. Self-selects motivated Polish men aged `28-50` looking for real evening connection rather than idle clickers, protecting eCPL on Trafee Smartlink.
4. **D1 (`Masz 3 nowe dopasowania`):** Direct curiosity bridge to the 4-step quiz mechanics. Users who click expect to review and filter their matches, driving the highest Quiz completion rate (`LP CTR 55%+`) and aligning directly with the final 3-profile results screen.
5. **A2 (`Karolina (31) jest blisko` - Day-4 Refresh):** Introduces gentle evening urgency ("Napiszesz, zanim wyjdę z domu?") once A1/B1 begin to fatigue around Day 4, preserving high Android CTR on proven Whitelist zones.
6. **C2 (`{city}: wolny wieczór?` - Day-4 Refresh):** Combines dynamic local city targeting with Maja's warm wine-bar persona to capture evening traffic spikes (`19:00-23:30 CET`, Poland's highest-CR dating window).

> **BeMob Integration Note:** Append `&name=Maja&v=a&c=a1` (per creative) via BeMob Lander routing or pass creative token `{bannerid}` / custom URL parameters from PropellerAds to BeMob so the Quiz Pre-lander automatically receives `?city={city}&zone={zoneid}&cid={clickid}&name=...&v=...&c=...`.

---

## 4. Runway `nano-banana-3` Photography Prompts (10 Standalone Assets)

### Production & Export Rules (Apply to Every Generation)
- **Model:** Runway `nano-banana-3`
- **Strict Moderation Safety:** Every prompt specifies ages `27-33`, tasteful stylish evening wear (off-shoulder knit, silk wrap top, draped cardigan/blazer), strictly SFW framing, natural candid skin texture, zero studio plastic gloss, zero text/watermarks/logos, and zero named living photographers or artists.
- **Export Compression for Fast 4G Delivery:**
  - **6 Landscape Push Banners (`3:2`):** Export/resize to **`720 x 480 px`** Retina JPG (`quality 82`, `<= 180 KB`, well under PropellerAds' `720 KB` cap) + WebP copies for the Quiz preview studio.
  - **4 Square Icons & Avatars (`1:1`):** Export/resize to **`192 x 192 px`** JPG (`quality 85`, `<= 35 KB`, under PropellerAds' `200 KB` cap) for Push Icons, AND keep **`600 x 600 px`** WebP (`<= 45 KB`) for sharp Retina display on Quiz Step 4 Vibe Cards and Final Results Cards.

---

### 4.1 Six Standalone `3:2` Landscape Prompts (`720x480` Push Banners)

#### 1. `banner_a1_maja_winebar` (Angle A1 - Maja, 28 - Candlelit Wine Bar)
- **Aspect Ratio:** `3:2`
- **Prompt:**
```text
Candid 35mm film lifestyle photograph of a warm, natural 28-year-old Polish woman sitting at a cozy candlelit corner table in an intimate Warsaw wine bar at dusk. She has tousled warm chestnut wavy shoulder-length hair, hazel-green eyes, natural skin texture with subtle pores and faint smile lines, minimal evening makeup. Wearing a tasteful soft cream off-shoulder ribbed cashmere knit sweater and a thin delicate gold necklace. She leans slightly forward on one elbow toward the camera with relaxed, playful eye contact and a warm inviting half-smile, a half-full glass of red wine resting softly out of focus in the foreground. Warm tungsten candlelight illuminating her face against rich espresso-brown shadows and soft golden bokeh lights in the background. Shot on 35mm lens at f/2.0, authentic candid smartphone-at-dinner perspective, subtle natural film grain, warm color tones, strictly SFW, zero AI plastic gloss, zero text, zero watermarks, zero logos.
```

#### 2. `banner_b1_karolina_balcony` (Angle B1 - Karolina, 31 - Twilight City Balcony)
- **Aspect Ratio:** `3:2`
- **Prompt:**
```text
Candid twilight lifestyle photograph of a confident, alluring 31-year-old Polish woman standing on a quiet European apartment balcony overlooking warm glowing evening city lights during blue hour. She has sleek dark espresso shoulder-length hair lightly moved by evening breeze, expressive dark brown eyes, natural realistic skin texture with subtle natural highlights and light makeup. Wearing a chic black satin wrap top with a structured warm taupe blazer casually draped over her shoulders, strictly tasteful neckline. She looks back warmly over her shoulder toward the camera with poised, flirtatious eye contact and a subtle confident smile, resting one hand on the wrought-iron railing. Soft warm indoor apartment light illuminating one side of her face balanced against cool twilight blue dusk and glowing amber city bokeh behind her. Authentic 35mm candid portrait depth, shallow depth of field f/2.0, subtle natural grain, zero airbrushing, strictly SFW, zero text, zero watermarks, zero logos.
```

#### 3. `banner_c1_natalia_window` (Angle C1 - Natalia, 27 - Cozy Twilight Window Glow)
- **Aspect Ratio:** `3:2`
- **Prompt:**
```text
Intimate candid evening photograph of a natural 27-year-old Polish woman relaxing beside a tall European apartment window at dusk. She has soft honey-blonde hair loosely swept to one side, warm grey-blue eyes, natural skin with light freckles and authentic unretouched texture. Wearing a cozy heather-taupe off-shoulder ribbed knit sweater, holding a warm ceramic cup lightly near her chest while seated comfortably near the windowsill. Warm golden light from a nearby vintage table lamp glows across her cheek and shoulder while soft blue-amber twilight street lights shimmer softly outside the window glass. She looks directly into the camera with a candid, unhurried, gently flirtatious smile and relaxed warmth. Authentic natural smartphone evening portrait feel, 35mm focal length, soft organic shadow rolloff, fine film grain, strictly SFW, zero plastic AI sheen, zero text, zero watermarks, zero logos.
```

#### 4. `banner_d1_wiktoria_bistro` (Angle D1 - Wiktoria, 33 - Intimate Candlelit Bistro)
- **Aspect Ratio:** `3:2`
- **Prompt:**
```text
Editorial candid evening photograph of an elegant, magnetic 33-year-old Polish woman seated in a dark wood booth at an upscale neighborhood bistro in Warsaw at night. She has rich deep auburn-brunette hair tucked casually behind one ear, expressive warm brown eyes, natural adult skin texture with subtle expression lines and soft rose lip tint. Wearing a tasteful deep burgundy silk camisole beneath an open draped dark charcoal wool cardigan and small gold hoop earrings. She tilts her head slightly with composed, intriguing eye contact and a knowing warm smile, warm brass table lamp casting soft chiaroscuro amber glow across her face and glassware softly blurred in the foreground. Natural 35mm documentary-style framing, f/1.8 shallow depth of field, subtle film grain, rich warm dark shadows, strictly SFW, zero over-processed AI glow, zero text, zero watermarks, zero logos.
```

#### 5. `banner_a2_karolina_lounge` (Day-4 Refresh A2 - Karolina, 31 - Getting Ready / Hallway Mirror Glow)
- **Aspect Ratio:** `3:2`
- **Prompt:**
```text
Candid evening lifestyle photograph of a stylish 31-year-old Polish woman pausing in a warmly lit modern Warsaw apartment entryway just before heading out for the evening. She has dark espresso shoulder-length hair, expressive dark eyes, authentic natural skin texture and understated evening makeup. Wearing a chic fitted black knit mock-neck evening dress with a tailored camel wool coat loosely held over one arm and subtle gold drop earrings. Caught mid-moment turning toward the camera with an inviting, slightly mischievous warm smile and direct eye contact, warm amber sconce lighting creating rich shadows and a softly blurred wooden doorway and warm lamp glow behind her. Natural candid 35mm film aesthetic, slight authentic handheld motion intimacy, fine grain, strictly SFW, zero plastic retouching, zero text, zero watermarks, zero logos.
```

#### 6. `banner_c2_maja_terrace` (Day-4 Refresh C2 - Maja, 28 - Warm Evening Bistro Terrace)
- **Aspect Ratio:** `3:2`
- **Prompt:**
```text
Candid golden-twilight photograph of a warm 28-year-old Polish woman seated at a small outdoor bistro table under soft warm string lights on a quiet cobblestone European side street at dusk. She has wavy chestnut shoulder-length hair catching warm amber rim light, hazel-green eyes, realistic unretouched skin texture with natural warmth. Wearing a flattering olive-espresso off-shoulder knit top with a light scarf resting on the chair beside her. She rests her chin lightly near her hand looking warmly across the table into the camera with effortless flirtatious charm and a genuine relaxed smile, an evening cocktail glass and soft warm street bokeh out of focus in the background. Shot on 35mm film look, f/2.0 natural bokeh, organic film grain, authentic candid date-night perspective, strictly SFW, zero AI gloss, zero text, zero watermarks, zero logos.
```

---

### 4.2 Four Standalone `1:1` Close-Up Portrait Prompts (`192x192` Push Icons & Quiz Avatars)

Designed specifically so faces read clearly at `192x192` (and `48x48` Android notification shade thumbnails) with tight head-and-shoulders framing, strong eye-catchlight contrast, and warm dark backgrounds that blend directly into the Obsidian-Espresso Quiz UI.

#### 7. `maja_icon_1x1` (Maja, 28 - Avatar & Push Icon)
- **Aspect Ratio:** `1:1`
- **Prompt:**
```text
Tight head-and-shoulders candid 35mm portrait of a warm, attractive 28-year-old Polish woman in a candlelit evening wine bar. Wavy chestnut shoulder-length hair framing her face, bright hazel-green eyes with warm candlelight catchlights, natural skin texture with subtle pores and faint authentic smile lines. Wearing a soft cream off-shoulder knit sweater visible at the neckline, delicate thin gold chain. Direct playful eye contact with a warm inviting half-smile, face centered cleanly for square avatar framing against rich dark espresso-amber bokeh background. Natural candid photography, authentic 35mm grain, zero AI plastic smoothness, strictly SFW, zero text, zero watermarks, zero logos.
```

#### 8. `karolina_icon_1x1` (Karolina, 31 - Avatar & Push Icon)
- **Aspect Ratio:** `1:1`
- **Prompt:**
```text
Tight head-and-shoulders candid 35mm portrait of a confident, alluring 31-year-old Polish woman on a twilight city balcony during blue hour. Sleek dark espresso shoulder-length hair, expressive dark brown eyes with crisp warm catchlights, realistic natural skin texture and minimal evening makeup. Wearing a tasteful black satin wrap top with a tailored taupe blazer edge over her shoulders. Centered square composition, slight confident head tilt, warm flirtatious eye contact and subtle smile, warm interior tungsten light on her cheek against dark blue-amber evening city bokeh. Authentic candid smartphone/35mm portrait realism, subtle film grain, strictly SFW, zero plastic AI gloss, zero text, zero watermarks, zero logos.
```

#### 9. `natalia_icon_1x1` (Natalia, 27 - Avatar & Push Icon)
- **Aspect Ratio:** `1:1`
- **Prompt:**
```text
Tight head-and-shoulders candid 35mm portrait of a natural 27-year-old Polish woman beside a dusk apartment window lit by a warm amber bedside lamp. Tousled honey-blonde hair loosely swept to one side, warm grey-blue eyes looking directly into camera, authentic skin with delicate natural freckles and soft unretouched texture. Wearing a cozy heather-taupe off-shoulder ribbed sweater visible at the collar. Centered square avatar framing, intimate gentle smile, relaxed warm expression against deep twilight window shadows and subtle amber glow. Authentic candid film photography, natural fine grain, strictly SFW, zero studio airbrushing, zero text, zero watermarks, zero logos.
```

#### 10. `wiktoria_icon_1x1` (Wiktoria, 33 - Avatar & Push Icon)
- **Aspect Ratio:** `1:1`
- **Prompt:**
```text
Tight head-and-shoulders candid 35mm portrait of a magnetic, poised 33-year-old Polish woman in a softly lit candlelit evening bistro. Deep auburn-brunette hair tucked behind one ear, warm dark brown eyes with soft amber catchlights, realistic adult skin texture and subtle rose lip tint. Wearing a tasteful burgundy silk neckline beneath an open dark charcoal wool cardigan and small gold hoop earrings. Centered square portrait framing, subtle knowing smile, confident warm gaze, soft chiaroscuro tungsten lighting against dark espresso wood interior shadows. Authentic 35mm documentary realism, subtle film grain, strictly SFW, zero AI gloss, zero text, zero watermarks, zero logos.
```

---

## 5. Complete Polish Quiz Copy Deck (Idiomatic PL, Zero Em-Dashes, Zero Exclamation Marks)

### 5.1 Polish Locative Case (`Miejscownik`) Normalization Map
Used whenever `?city=` is passed by PropellerAds / BeMob so headings always read naturally in Polish. If `?city=` is missing, empty, or unrecognized, gracefully fall back to `w Twojej okolicy` (and city chip `Twoja okolica`).

| Raw Input (`?city=` case-insensitive / ASCII or PL) | Normalized Display (`Mianownik`) | Polish Locative Phrase (`Miejscownik`) |
| :--- | :--- | :--- |
| `warsaw`, `warszawa` | `Warszawa` | `w Warszawie` |
| `krakow`, `cracow`, `kraków` | `Kraków` | `w Krakowie` |
| `wroclaw`, `wrocław` | `Wrocław` | `we Wrocławiu` |
| `gdansk`, `gdańsk` | `Gdańsk` | `w Gdańsku` |
| `poznan`, `poznań` | `Poznań` | `w Poznaniu` |
| `lodz`, `łódź` | `Łódź` | `w Łodzi` |
| `katowice` | `Katowice` | `w Katowicach` |
| `szczecin` | `Szczecin` | `w Szczecinie` |
| `lublin` | `Lublin` | `w Lublinie` |
| `bydgoszcz` | `Bydgoszcz` | `w Bydgoszczy` |
| `bialystok`, `białystok` | `Białystok` | `w Białymstoku` |
| `gdynia` | `Gdynia` | `w Gdyni` |
| `czestochowa`, `częstochowa` | `Częstochowa` | `w Częstochowie` |
| `rzeszow`, `rzeszów` | `Rzeszów` | `w Rzeszowie` |
| `torun`, `toruń` | `Toruń` | `w Toruniu` |
| `kielce` | `Kielce` | `w Kielcach` |
| `radom` | `Radom` | `w Radomiu` |
| `sosnowiec` | `Sosnowiec` | `w Sosnowcu` |
| `gliwice` | `Gliwice` | `w Gliwicach` |
| `olsztyn` | `Olsztyn` | `w Olsztynie` |
| *(Any other / empty value)* | `Twoja okolica` | `w Twojej okolicy` |

---

### 5.2 Brand Header & Step Progress Chrome
- `QUIZ.CHROME.BRAND`: `Blisko` *(clean Fraunces wordmark, left-aligned)*
- `QUIZ.CHROME.LOCATION_CHIP`: `{city_display}` *(e.g. `Warszawa` or `Twoja okolica`, muted `Manrope` `12px`)*
- `QUIZ.CHROME.STEP_COUNTER`: `01 / 04` -> `04 / 04` *(strictly `IBM Plex Mono`, `tabular-nums`, right-aligned)*

---

### 5.3 Screen 1: Dual A/B Entry Hooks + Question 1 (Zero-Friction Instant Start)
To maximize `LP CTR >= 52%`, **Screen 1 combines the personalized Hook directly with Question 1** (no dead splash screen that wastes a tap before commitment begins).

#### Variant A (`?v=a` - Personal Message Match Hook)
Dynamically matches `?name=Maja` (defaults to `Maja`, `28` if omitted; maps `Karolina` -> `31`, `Natalia` -> `27`, `Wiktoria` -> `33`, displaying her matching `1:1` avatar).
- `QUIZ.V_A.STATUS_LABEL`: `Aktywna teraz` *(static `#7BC79A`, zero pulsing dot)*
- `QUIZ.V_A.META_LINE`: `{name}, {age} · {distance} km · {city_display}` *(tabular mono numbers)*
- `QUIZ.V_A.HERO_H1`: `{name} i 2 inne kobiety {city_locative} czekają na dopasowanie`
- `QUIZ.V_A.SUBHEAD`: `Odpowiedz na 4 krótkie pytania, aby zobaczyć pasujące profile.`

#### Variant B (`?v=b` - Local City Radar Hook)
- `QUIZ.V_B.STATUS_LABEL`: `Dziś wieczorem {city_locative}` *(static `#E2B57E`)*
- `QUIZ.V_B.AVATAR_STACK_CAPTION`: `3 aktywne profile w promieniu 5 km` *(compact overlapping trio of Maja, Karolina, Wiktoria avatars)*
- `QUIZ.V_B.HERO_H1`: `Kogo chcesz poznać dziś {city_locative}`
- `QUIZ.V_B.SUBHEAD`: `Krótki dobór w 20 sekund bez podawania numeru telefonu.`

#### Question 1 (Rendered immediately below Variant A or B Hook)
- `QUIZ.Q1.STEM`: `Jaki klimat znajomości jest Ci teraz najbliższy?`
- `QUIZ.Q1.OPT_1`: `Swobodna rozmowa i lekki flirt`
- `QUIZ.Q1.OPT_2`: `Spontaniczne spotkanie na wieczór`
- `QUIZ.Q1.OPT_3`: `Znajomość bez zbędnych zobowiązań`
- `QUIZ.Q1.OPT_4`: `Ktoś na stałe, jeśli kliknie`

---

### 5.4 Screen 2: Question 2 (Age Preference - `24+` Compliance Anchor)
- `QUIZ.Q2.STEM`: `Jaki przedział wieku interesuje Cię najbardziej?`
- `QUIZ.Q2.HELPER`: `Dopasujemy aktywne profile {city_locative} do Twojego wyboru.`
- `QUIZ.Q2.OPT_1`: `24 - 29 lat`
- `QUIZ.Q2.OPT_2`: `30 - 36 lat`
- `QUIZ.Q2.OPT_3`: `37 - 44 lat`
- `QUIZ.Q2.OPT_4`: `Nie ma dla mnie znaczenia`

---

### 5.5 Screen 3: Question 3 (Evening Availability - Intent Qualifier)
- `QUIZ.Q3.STEM`: `Kiedy najczęściej masz czas na spotkanie lub rozmowę?`
- `QUIZ.Q3.HELPER`: `Większość rozmów zaczyna się między 19:00 a 23:00.`
- `QUIZ.Q3.OPT_1`: `Jeszcze dziś wieczorem`
- `QUIZ.Q3.OPT_2`: `W najbliższy weekend`
- `QUIZ.Q3.OPT_3`: `Spontanicznie w tygodniu`

---

### 5.6 Screen 4: Question 4 (Visual Vibe Portrait Selector)
Renders **3 tactile full-width or 3-row visual portrait cards** (`18px` radius, `72x72px` square portrait thumbnail on left + concise 2-3 word title + 1-line subtitle on right, 1-tap progression directly into the matching interstitial).

- `QUIZ.Q4.STEM`: `Który wieczorny klimat przyciąga Cię najbardziej?`
- `QUIZ.Q4.HELPER`: `Wybierz styl, który najlepiej pasuje do Twojego wieczoru.`

| Card | Portrait Asset | Card Title (`2-3` words) | Card Subtitle (`1` concise line) |
| :---: | :--- | :--- | :--- |
| **1** | `maja_icon_1x1` | `Wieczór przy winie` | `Kameralny bar, swobodna rozmowa i lekki flirt` |
| **2** | `karolina_icon_1x1` | `Wyjście na miasto` | `Spontaniczny plan i energia po zmroku` |
| **3** | `natalia_icon_1x1` | `Spokojna rozmowa` | `Ciepły wieczór bez pośpiechu i sztywnych ram` |

---

### 5.7 Screen 5: Rapid Personalized Matching Interstitial (`1.6s` Total Duration)
Fast, smooth linear progress bar (`height: 3px`, `#C7344B` fill on `#2F2724` track) with tabular mono percentage counter (`IBM Plex Mono`). Zero gimmicky radar pulses or artificial stalls.

- **Beat 1 (`0.00s - 0.55s`, `0% -> 38%`):** `Sprawdzamy aktywne profile {city_locative}...`
- **Beat 2 (`0.55s - 1.10s`, `38% -> 76%`):** `Dopasowujemy wybrany przedział wieku i klimat...`
- **Beat 3 (`1.10s - 1.60s`, `76% -> 100%`):** `Gotowe. Znaleźliśmy 3 pasujące profile.`

---

### 5.8 Screen 6: Final 3-Match Results Screen & Single Magnetic Pill CTA
Dynamic ordering rule: **Always place the persona matching `?name=` (from the Push Ad) in Position #1** so Message Match closes cleanly right before the Trafee Smartlink click. Fill Positions #2 and #3 with two other distinct personas (e.g., if `?name=Maja`, show `Maja, 28` -> `Karolina, 31` -> `Wiktoria, 33`).

- `QUIZ.RESULT.EYEBROW`: `Dopasowanie zakończone · {city_display}`
- `QUIZ.RESULT.HERO_H1`: `3 kobiety {city_locative} pasują do Twoich odpowiedzi`
- `QUIZ.RESULT.SUBHEAD`: `Załóż bezpłatny profil, aby otworzyć pełne zdjęcia i rozpocząć rozmowę.`

#### Match Card Copy Pool (Select 3, Lead with `?name=`)

| Persona | Header Row (`Name, Age`) | Tabular Distance & Match (`IBM Plex Mono`) | Natural Polish One-Line Status Bio |
| :--- | :--- | :--- | :--- |
| **Maja** | `Maja, 28` | `2.1 km` · `96%` | `Mam wolny wieczór i ochotę na dobrą rozmowę przy winie.` |
| **Karolina** | `Karolina, 31` | `2.8 km` · `93%` | `Lubię konkretne propozycje zamiast tygodni pisania bez celu.` |
| **Natalia** | `Natalia, 27` | `3.4 km` · `91%` | `Dziś spokojniej w domu, chętnie z kimś popiszę.` |
| **Wiktoria** | `Wiktoria, 33` | `1.9 km` · `94%` | `Cenię poczucie humoru i swobodną atmosferę na spotkaniu.` |

#### Single Primary Pill CTA & Micro-Trust Reassurance
- `QUIZ.RESULT.CTA_PRIMARY`: `Odbierz darmowy dostęp` *(Single filled `#C7344B` `9999px` pill button, `56px` height, `#FFFFFF` `Manrope 600`, zero trailing arrows, zero emojis -> points to BeMob Click URL `https://<BEMOB_DOMAIN>/click/1`)*
- `QUIZ.RESULT.CTA_MICRO`: `Bezpłatna rejestracja zajmuje około 30 sekund. Tylko dla osób 18+.`

---

### 5.9 Quiet 18+ & GDPR Institutional Footer (All Screens)
Tucked quietly below the card container in `11px-12px` `#9E8E85` text (`5.63:1+` readable contrast without competing with the CTA).

- `QUIZ.FOOTER.DISCLAIMER`: `Serwis wyłącznie dla osób pełnoletnich (18+). Blisko prezentuje przykładowe profile i kieruje do zweryfikowanych partnerskich platform randkowych dopasowanych do Twoich preferencji.`
- `QUIZ.FOOTER.LINKS`: `Polityka prywatności` · `Regulamin` · `Polityka cookies` · `Kontakt`
- `QUIZ.FOOTER.COPYRIGHT`: `© 2026 Blisko · Zgodność z RODO (UE)`

---

## 6. Quick Pre-Launch QA Sign-Off Checklist
1. **PropellerAds Character Check:** All 6 Push Titles verified `<= 30` chars even when `{city}` expands to `Częstochowa` (`27` chars max); all 6 Descriptions verified `<= 40` chars (`38` chars max).
2. **Polish Diacritics Check:** Confirm `Fraunces`, `Manrope`, and `IBM Plex Mono` load `latin-ext` subsets with zero fallback tofu on `ą ć ę ł ń ó ś ź ż`.
3. **Message Match Check:** Verify `?city=Krakow&name=Karolina&v=b&c=b1` renders `w Krakowie` in the H1 and places `Karolina, 31` in Match Card #1 on Screen 6.
4. **Copy Hygiene Check:** Confirm `0` Unicode em-dashes (`\u2014`), `0` exclamation marks (`!`), `0` pulsing animations, `0` nested `1px` borders, and `0` forbidden adult trigger terms anywhere in the deployed HTML/JS bundle.
