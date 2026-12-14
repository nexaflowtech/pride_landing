"""Generate illustrated blog covers with the Gemini image API.

For every post in data/blogs.json whose slug is not yet in data/illustrated-covers.json,
ask Gemini for an illustration in the style of the existing covers, then write
public/blog/<slug>.webp (quality 80) and .jpg (quality 82, progressive), both 1200x675,
and add the slug to data/illustrated-covers.json.

Env:
  GEMINI_API_KEY       required
  GEMINI_IMAGE_MODEL   optional, default gemini-2.5-flash-image
  MAX_COVERS           optional, default 20 (per run)

Usage: python scripts/ai-covers.py [slug ...]   (no slugs = all pending)
Needs Pillow. Never prints the API key.
"""
import base64
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BLOGS = ROOT / 'data' / 'blogs.json'
DONE = ROOT / 'data' / 'illustrated-covers.json'
OUT = ROOT / 'public' / 'blog'
STYLE_REFS = ['gay-dating-red-flags', 'gay-dating-apps-for-relationships', 'first-time-on-a-gay-dating-app']
W, H = 1200, 675

KEY = os.environ.get('GEMINI_API_KEY', '').strip()
MODEL = os.environ.get('GEMINI_IMAGE_MODEL', '').strip() or 'gemini-2.5-flash-image'
MAX = int(os.environ.get('MAX_COVERS', '20'))

PROMPT = """Create a cover illustration for a blog post on an LGBTQ+ dating app's website.

Post title: {h1}
Scene to show: {scene}

Match the reference images exactly: the same flat editorial illustration style, thin charcoal outlines,
soft flat colours, off-white #FAFAFC background, warm pink and coral palette with cream and grey accents,
simple composition with plenty of empty space. Landscape 16:9.

Rules:
- Adults only, clearly over 18. Vary skin tones, body types and ages naturally.
- No text, letters, numbers, words, logos, watermarks, signatures or app names anywhere.
- Phone and laptop screens show abstract shapes only, never readable text.
- No nudity, underwear, sexual poses or anything suggestive.
- No rainbow gradients across the image, no heavy glow effects.
"""


def load_ref(slug):
    p = OUT / f'{slug}.jpg'
    if not p.exists():
        return None
    img = Image.open(p).convert('RGB')
    img.thumbnail((768, 768))
    buf = io.BytesIO()
    img.save(buf, 'JPEG', quality=85)
    return {'inline_data': {'mime_type': 'image/jpeg', 'data': base64.b64encode(buf.getvalue()).decode()}}


def generate(post, refs):
    parts = refs + [{'text': PROMPT.format(h1=post['h1'], scene=post.get('imageAlt') or post['h1'])}]
    body = {
        'contents': [{'role': 'user', 'parts': parts}],
        'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '16:9'}},
    }
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method='POST',
                                 headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                data = json.load(r)
            for cand in data.get('candidates', []):
                for part in cand.get('content', {}).get('parts', []):
                    inline = part.get('inline_data') or part.get('inlineData')
                    if inline and inline.get('data'):
                        return Image.open(io.BytesIO(base64.b64decode(inline['data']))).convert('RGB')
            reason = data.get('promptFeedback') or [c.get('finishReason') for c in data.get('candidates', [])]
            raise RuntimeError(f'no image in response: {reason}')
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors='replace')[:300]
            if e.code in (429, 500, 503) and attempt < 2:
                time.sleep(20 * (attempt + 1))
                continue
            raise RuntimeError(f'HTTP {e.code}: {msg}')
    raise RuntimeError('gave up after retries')


def fit(img):
    # cover-crop to 16:9 then resize to 1200x675
    target = W / H
    w, h = img.size
    if w / h > target:
        nw = round(h * target)
        img = img.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = round(w / target)
        img = img.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return img.resize((W, H), Image.LANCZOS)


def main():
    if not KEY:
        print('GEMINI_API_KEY not set; skipping covers.')
        return 0
    posts = json.loads(BLOGS.read_text(encoding='utf-8'))
    done = json.loads(DONE.read_text(encoding='utf-8')) if DONE.exists() else []
    wanted = [a for a in sys.argv[1:] if re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', a)] or [p['slug'] for p in posts if p['slug'] not in done]
    wanted = wanted[:MAX]
    if not wanted:
        print('No pending covers.')
        return 0
    refs = [r for r in (load_ref(s) for s in STYLE_REFS) if r]
    made, failed = [], []
    for slug in wanted:
        post = next((p for p in posts if p['slug'] == slug), None)
        if not post:
            failed.append((slug, 'not in blogs.json'))
            continue
        try:
            img = fit(generate(post, refs))
            img.save(OUT / f'{slug}.webp', 'WEBP', quality=80, method=6)
            img.save(OUT / f'{slug}.jpg', 'JPEG', quality=82, optimize=True, progressive=True)
            if slug not in done:
                done.append(slug)
            made.append(slug)
            print(f'OK   {slug}', flush=True)
        except Exception as e:  # keep going; the screenshot cover stays in place
            failed.append((slug, str(e)))
            print(f'FAIL {slug}: {e}', flush=True)
            if len(failed) >= 2 and not made:
                print('Two failures and no successes; stopping early (check key, billing or network).', flush=True)
                break
    DONE.write_text(json.dumps(done, indent=2) + '\n', encoding='utf-8')
    print(f'{len(made)} covers made, {len(failed)} failed.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
