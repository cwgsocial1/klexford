"""Notify IndexNow only about changed canonical pages on the live public site."""
import hashlib
import json
import os
import re
import time
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

SITE = "https://klexford.com"
KEY = "fed9e9eed953cc8f57ecfb1da8511ceb"
STATE = Path(".indexnow.json")
PUBLIC = re.compile(r"https://klexford\.com/(?:book-campaign-report\.html|about|ayodele-ezekiel|services|book-author-services(?:/book-marketing|/ai-book-trailers)?|website-development|crm-automation|growth-studio|branding-creative|experts|become-an-expert|start-a-project|privacy|terms|(?:who-we-help|work|tools|resources)(?:/[a-z0-9-]+)?)?")


def get(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url, headers={"User-Agent": "Klexford-Public-Index/1.0"}), timeout=15) as response:
                if response.url != url or response.status != 200:
                    raise ValueError("Unexpected redirect or status on " + url)
                return response.read().decode()
        except OSError:
            if attempt == 2:
                raise
            time.sleep(3)


def fingerprint(url):
    html = get(url)
    if f'<link rel="canonical" href="{url}">' not in html or "noindex" in html.lower():
        raise ValueError("Expected a public self-canonical page at " + url)
    # Ignore Vite's build-specific asset names.
    stable = re.sub(r'/assets/[^"]+\.(js|css)"', r'/assets/bundle.\1"', html)
    return hashlib.sha256(stable.encode()).hexdigest()


def main():
    if get(f"{SITE}/{KEY}.txt").strip() != KEY:
        raise ValueError("Production verification key is not live")
    xml = ET.fromstring(get(SITE + "/sitemap.xml"))
    urls = sorted({el.text for el in xml.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")
                   if el.text and PUBLIC.fullmatch(el.text)})
    if SITE + "/" not in urls or SITE + "/ayodele-ezekiel" not in urls:
        raise ValueError("Incomplete public sitemap")
    previous = json.loads(STATE.read_text()) if STATE.exists() else {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        current = dict(zip(urls, pool.map(fingerprint, urls)))
    changed = [url for url in urls if previous.get(url) != current[url]]
    print(f"Checked {len(urls)} canonical public pages, {len(changed)} new or changed", flush=True)
    if changed:
        data = {"host": "klexford.com", "key": KEY, "urlList": changed}
        req = Request("https://api.indexnow.org/indexnow", data=json.dumps(data).encode(),
                      headers={"Content-Type": "application/json; charset=utf-8"})
        with urlopen(req, timeout=30) as res:
            print("IndexNow HTTP", res.status, flush=True)
            if res.status not in (200, 202):
                raise ValueError("Unexpected IndexNow response")
    if current != previous:
        STATE.write_text(json.dumps(current, sort_keys=True))
        with open(os.environ["GITHUB_OUTPUT"], "a") as out:
            print("changed=yes", file=out)


if __name__ == "__main__":
    main()
