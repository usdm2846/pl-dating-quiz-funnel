# Photo Realism Recipe (pre-lander "looks")

How the six hero photos in `public/assets/looks/` were made, so new ones match.
Model: Nano Banana 3 on Runway, 9:16, 2K. All photos are illustrative ("Zdjęcie poglądowe"), tasteful, fully clothed.

## What made the difference

| Looked fake | Looks real |
|---|---|
| Stock trope: smiling into the lens holding a wine glass | A moment: mid-laugh, chin on hand, glancing just past the camera |
| "Golden hour, 50mm, shallow DOF, cinematic" | One named light source (a window, a flash, a candle) with matching shadows and catchlights |
| Whole bar evenly lit, everything crisp (phone HDR look) | Background falls off naturally; a capture medium with its flaws (400-speed film grain, compact-camera flash) |
| A pile of skin words ("pores, fine lines, wrinkles…") → crackled, over-wrinkled skin | "Natural, unretouched skin with its real texture" plus one or two specifics (shine on the nose, flushed cheeks) |
| One full-scene reference image → copies the old scene and pose | A face-only crop as the reference, with its job stated: "use @face only for identity; ignore its lighting, background and framing" |
| "8K, hyper-realistic, masterpiece, flawless" | A short avoid list: airbrushed skin, beauty filter, HDR, CGI sheen, cinematic grading, stock posing |

## Prompt skeleton

1. **Who:** "A photograph of the woman in @face, taken by her date across the table." Give the age and the identity-only instruction for the reference.
2. **Moment:** what just happened and where she looks (not into the lens).
3. **Outfit:** concrete garments and jewellery.
4. **Light:** one main source, its direction, and where the catchlights fall.
5. **Capture:** the camera and its flaws, e.g.:
   - "35mm film camera, 40mm at f/2.8, focus on her eyes, warm 400-speed colour negative, fine grain, slightly lifted blacks, not graded"
   - or "compact point-and-shoot with built-in flash, slightly tilted frame, noisy dim background"
6. **Materials:** skin (kept short), fabric creases, small real objects (napkin, phone, breadbasket).
7. **Composition:** vertical, face in the upper third (the UI puts the text in the bottom 45%).
8. **Avoid list:** keep it short, and finish with "tasteful and fully clothed".

Identical prompts return identical images: change the wording between takes.

## Post-filter

`tools/photo_finish.py` adds one shared "camera finish" to every look, so the set reads as shot on the same camera:

- a slight pre-blur before downscaling, which removes the AI over-sharpness of pores and hair;
- lifted blacks and a soft highlight roll-off;
- about 9% less saturation;
- a lens vignette and tiny lateral chromatic aberration;
- clumped luminance grain, strongest in the mid-tones.

Export used strength 0.8 for the heroes (1080×1920) and 0.68 for the cards (640×1138). The filter runs at the output size, so the WebP keeps the grain.

```bash
python3 tools/photo_finish.py source.png out.png 1080 0.8   # hero
python3 tools/photo_finish.py source.png out.png 640 0.68   # card
```

Then save as WebP: quality 72 for the hero, 74 for the card.

## Push pack (PropellerAds)

`creatives/propellerads/looks/` holds one push creative per look, made from the same photo as the landing hero:

- `icons/{look}_icon_192x192.jpg`: a head-and-shoulders crop that still reads in Android's round mask (finish 0.3).
- `banners/{look}_720x480.jpg` and `{look}_360x240.jpg`: 3:2 banners (finish 0.6 / 0.4).
  - Klaudia and Kasia are close-ups, so a plain crop left only the face. Their banners were widened sideways with Nano Banana 3, with the original kept unchanged in the centre.

The copy and URL params are Round 3 (`N1`–`N6`) in `src/data/creatives.ts`. Each one links with `?look=…`, so the person lands on the same photo they clicked.
