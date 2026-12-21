"""Camera finish for AI portraits: soften over-sharp micro-detail, film-like tone,
slight desaturation, lens vignette + tiny lateral CA, clumped luminance grain.

Usage as script: finish.py in.png out.png [width] [strength]
"""
import sys
import numpy as np
from PIL import Image, ImageFilter


def _ca(im, amount):
    """Lateral chromatic aberration: scale R up, B down around the centre."""
    if amount <= 0:
        return im
    r, g, b = im.split()
    w, h = im.size

    def scale(ch, s):
        nw, nh = round(w * s), round(h * s)
        ch2 = ch.resize((nw, nh), Image.BICUBIC)
        if s >= 1:
            x0, y0 = (nw - w) // 2, (nh - h) // 2
            return ch2.crop((x0, y0, x0 + w, y0 + h))
        canvas = ch.copy()
        canvas.paste(ch2, ((w - nw) // 2, (h - nh) // 2))
        return canvas

    return Image.merge("RGB", (scale(r, 1 + amount), g, scale(b, 1 - amount)))


def finish(im, width=1080, strength=1.0, seed=11):
    im = im.convert("RGB")
    h = round(im.height * width / im.width)
    k = strength

    # 1. Kill the "AI crispness": a tiny pre-blur before downscaling softens
    #    hyper-defined pores/hair without making the face look blurry.
    pre = 0.55 * k * (im.width / width)
    if pre > 0.05:
        im = im.filter(ImageFilter.GaussianBlur(pre))
    im = im.resize((width, h), Image.LANCZOS)
    im = _ca(im, 0.0009 * k)

    a = np.asarray(im).astype(np.float32) / 255.0

    # 2. Tone: lifted blacks + soft highlight roll-off (film / phone JPEG look).
    lift, top = 0.035 * k, 1.0 - 0.025 * k
    a = lift + a * (top - lift)
    # gentle S-curve around mid-grey, smaller in the extremes
    a = a + 0.06 * k * (a - 0.5) * (1 - np.abs(2 * a - 1))

    # 3. Desaturate a little: AI output tends to be over-saturated and "graded".
    lum = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])[..., None]
    a = lum + (a - lum) * (1 - 0.09 * k)

    # 4. Lens vignette (subtle, centred a bit above middle where the face is).
    yy, xx = np.mgrid[0:h, 0:width].astype(np.float32)
    r = np.sqrt(((xx - width / 2) / (width / 2)) ** 2 + ((yy - h * 0.42) / (h * 0.62)) ** 2)
    vig = 1 - 0.16 * k * np.clip(r - 0.45, 0, None) ** 2
    a = a * vig[..., None]

    # 5. Grain: clumped luminance grain (generated at lower res and upscaled),
    #    strongest in mid-tones, plus a whisper of chroma noise in shadows.
    rng = np.random.default_rng(seed)
    gw, gh = max(2, int(width / 1.35)), max(2, int(h / 1.35))
    n = rng.normal(0, 1, (gh, gw)).astype(np.float32)
    n_img = Image.fromarray(((n * 40) + 128).clip(0, 255).astype(np.uint8), "L").resize((width, h), Image.BICUBIC)
    n = (np.asarray(n_img).astype(np.float32) - 128) / 40
    n /= n.std() + 1e-6
    lum = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])
    mid = 0.45 + 0.55 * (1 - np.abs(2 * lum - 1))  # more grain in mid-tones
    a = a + (n * 0.022 * k * mid)[..., None]
    c = rng.normal(0, 1, (h, width, 3)).astype(np.float32)
    shadow = np.clip(1 - lum * 2.2, 0, 1)[..., None]
    a = a + c * 0.006 * k * shadow

    return Image.fromarray((a.clip(0, 1) * 255 + 0.5).astype(np.uint8), "RGB")


if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 1080
    strength = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    finish(Image.open(src), width, strength).save(dst)
    print(dst)
