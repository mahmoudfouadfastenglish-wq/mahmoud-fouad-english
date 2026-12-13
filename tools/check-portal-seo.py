#!/usr/bin/env python3
"""Portal SEO regression guard (free, stdlib only).

Fails loudly (exit 1) if any public page regresses:
  - contains a robots meta with noindex
  - is missing meta description / og:title / og:image / twitter:card
  - links to the private Manhaj or Classy platforms
Also checks sitemap.xml exists and lists at least --min-sitemap URLs.

Usage:
  Live site : python3 tools/check-portal-seo.py
  Local dir : python3 tools/check-portal-seo.py --local _site
"""
import argparse, re, sys, urllib.request
from pathlib import Path

BASE = "https://mahmoudfouadfastenglish-wq.github.io/mahmoud-fouad-english/"
PRIVATE = ("minhaj", "classy")  # private platforms must never be linked publicly
REQUIRED = [
    (r'<meta[^>]+name=["\']description["\'][^>]+content=["\'][^"\']+', "meta description"),
    (r'<meta[^>]+property=["\']og:title["\']', "og:title"),
    (r'<meta[^>]+property=["\']og:image["\']', "og:image"),
    (r'<meta[^>]+name=["\']twitter:card["\']', "twitter:card"),
]
NOINDEX = re.compile(r'<meta[^>]+name=["\']robots["\'][^>]+content=["\'][^"\']*noindex', re.I)
HREF = re.compile(r'href=["\']([^"\']+)["\']', re.I)


def check_page(name, html, problems):
    if NOINDEX.search(html):
        problems.append(f"{name}: NOINDEX regression")
    for pattern, label in REQUIRED:
        if not re.search(pattern, html, re.I):
            problems.append(f"{name}: missing {label}")
    for href in HREF.findall(html):
        low = href.lower()
        if any(p in low for p in PRIVATE) and "mahmoud-fouad-english" not in low:
            problems.append(f"{name}: links to private platform: {href}")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "portal-seo-guard"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--local", help="check an assembled site directory instead of the live site")
    ap.add_argument("--base", default=BASE)
    ap.add_argument("--min-sitemap", type=int, default=144)
    args = ap.parse_args()
    problems, checked = [], 0

    if args.local:
        root = Path(args.local)
        sitemap = root / "sitemap.xml"
        if not sitemap.exists():
            problems.append("sitemap.xml missing")
        else:
            n = sitemap.read_text("utf-8", "replace").count("<loc>")
            if n < args.min_sitemap:
                problems.append(f"sitemap.xml has {n} URLs (< {args.min_sitemap})")
        for page in sorted(root.rglob("*.html")):
            check_page(str(page.relative_to(root)), page.read_text("utf-8", "replace"), problems)
            checked += 1
    else:
        sitemap = fetch(args.base + "sitemap.xml")
        urls = re.findall(r"<loc>([^<]+)</loc>", sitemap)
        if len(urls) < args.min_sitemap:
            problems.append(f"sitemap.xml has {len(urls)} URLs (< {args.min_sitemap})")
        for url in urls:
            try:
                check_page(url, fetch(url), problems)
                checked += 1
            except Exception as e:  # unreachable page is also a failure
                problems.append(f"{url}: fetch failed: {e}")

    print(f"checked {checked} pages")
    if problems:
        print("SEO GUARD FAILED:", file=sys.stderr)
        for p in problems:
            print(" -", p, file=sys.stderr)
        return 1
    print("SEO GUARD OK: no noindex, meta complete, no private links")
    return 0


if __name__ == "__main__":
    sys.exit(main())
