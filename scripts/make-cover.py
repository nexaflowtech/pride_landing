"""Make a 1200x675 cover (webp + jpg) for blog posts from the app screenshots in public/screens.

Usage: python scripts/make-cover.py <slug> [<slug> ...]
Needs Pillow (pip install pillow). Writes public/blog/<slug>.webp and .jpg.
"""
import sys
import zlib
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
screens = str(ROOT / 'public' / 'screens')
out = str(ROOT / 'public' / 'blog')
W, H = 1200, 675
BG = (250, 250, 252)
PINK = (255, 46, 147)
SETS = [['chat'], ['profile', 'chat'], ['home', 'explore'], ['townsquare', 'home'], ['explore'], ['home', 'explore', 'chat'], ['profile'], ['chat', 'explore']]
TINTS = [(255, 228, 240), (237, 233, 254), (224, 242, 254), (220, 252, 231), (254, 226, 226), (254, 243, 199)]
COVERS = {}
for slug in sys.argv[1:]:
    h = zlib.crc32(slug.encode())
    COVERS[slug] = (SETS[h % len(SETS)], TINTS[(h // 7) % len(TINTS)])


def phone(name, height):
    shot = Image.open(f'{screens}/{name}.webp').convert('RGB')
    w = round(shot.width * height / shot.height)
    shot = shot.resize((w, height), Image.LANCZOS)
    pad = 10
    frame = Image.new('RGBA', (w + pad * 2, height + pad * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(frame)
    d.rounded_rectangle([0, 0, frame.width - 1, frame.height - 1], radius=40, fill=(18, 20, 26, 255))
    mask = Image.new('L', (w, height), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, height - 1], radius=30, fill=255)
    frame.paste(shot, (pad, pad), mask)
    return frame


def shadow(img, offset=(0, 18), blur=24, alpha=60):
    s = Image.new('RGBA', (img.width + blur * 4, img.height + blur * 4), (0, 0, 0, 0))
    a = img.split()[3].point(lambda v: alpha if v else 0)
    s.paste((20, 20, 40, 255), (blur * 2 + offset[0], blur * 2 + offset[1]), a)
    return s.filter(ImageFilter.GaussianBlur(blur)), blur * 2


for slug, (names, tint) in COVERS.items():
    canvas = Image.new('RGBA', (W, H), BG + (255,))
    d = ImageDraw.Draw(canvas)
    d.ellipse([W / 2 - 360, H / 2 - 300, W / 2 + 360, H / 2 + 300], fill=tint + (255,))
    canvas = canvas.filter(ImageFilter.GaussianBlur(40))
    d = ImageDraw.Draw(canvas)
    # small accent dots on the 4px grid
    for x, y, r in [(160, 140, 8), (1040, 520, 12), (1080, 160, 6), (120, 540, 6)]:
        d.ellipse([x - r, y - r, x + r, y + r], fill=PINK + (90,))
    n = len(names)
    heights = {1: [560], 2: [540, 480], 3: [480, 540, 480]}[n]
    phones = [phone(nm, h) for nm, h in zip(names, heights)]
    gap = 48
    total = sum(p.width for p in phones) + gap * (n - 1)
    x = (W - total) // 2
    order = list(range(n))
    if n == 3:
        order = [0, 2, 1]  # centre phone on top
    xs = []
    for p in phones:
        xs.append(x)
        x += p.width + gap
    for i in order:
        p = phones[i]
        y = (H - p.height) // 2
        sh, off = shadow(p)
        canvas.alpha_composite(sh, (xs[i] - off, y - off))
        canvas.alpha_composite(p, (xs[i], y))
    rgb = canvas.convert('RGB')
    rgb.save(f'{out}/{slug}.webp', 'WEBP', quality=80, method=6)
    rgb.save(f'{out}/{slug}.jpg', 'JPEG', quality=82, optimize=True, progressive=True)
    print(slug)
