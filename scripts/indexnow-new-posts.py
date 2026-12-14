"""Send blog posts added since a commit to IndexNow, once they are live.

Usage: python scripts/indexnow-new-posts.py <before-commit-sha>
Compares data/blogs.json at <before> with the working tree, waits up to 10 minutes
for the new /blog/<slug> URLs to return 200, then posts them (plus /blog) to IndexNow.
"""
import json
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://mypride.app'
KEY = '1d396c9195c18945a1dacf1363a2877a'  # public IndexNow key, also served at /<key>.txt


def slugs_at(ref):
    try:
        raw = subprocess.run(['git', 'show', f'{ref}:data/blogs.json'], cwd=ROOT, capture_output=True, check=True).stdout
        return {p['slug'] for p in json.loads(raw)}
    except Exception:
        return set()


def status(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=20) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception:
        return 0


def main():
    before = sys.argv[1] if len(sys.argv) > 1 else ''
    now = [p['slug'] for p in json.loads((ROOT / 'data' / 'blogs.json').read_text(encoding='utf-8'))]
    old = slugs_at(before) if before and set(before) != {'0'} else set()
    new = [s for s in now if s not in old] if old else []
    if not new:
        print('No new posts to submit.')
        return 0
    urls = [f'{SITE}/blog/{s}' for s in new]
    deadline = time.time() + 600
    pending = list(urls)
    while pending and time.time() < deadline:
        pending = [u for u in pending if status(u) != 200]
        if pending:
            time.sleep(20)
    live = [u for u in urls if u not in pending]
    if pending:
        print('Not live after 10 minutes, skipped:', *pending, sep='\n  ')
    if not live:
        return 0
    body = json.dumps({'host': 'mypride.app', 'key': KEY, 'keyLocation': f'{SITE}/{KEY}.txt', 'urlList': live + [f'{SITE}/blog']}).encode()
    req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, method='POST',
                                 headers={'Content-Type': 'application/json; charset=utf-8'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print(f'IndexNow {r.status}: {len(live)} posts submitted')
    except urllib.error.HTTPError as e:
        print(f'IndexNow failed: HTTP {e.code}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
