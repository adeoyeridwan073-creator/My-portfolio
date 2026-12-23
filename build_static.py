"""Build the portfolio as a plain static site in dist/ (no database, no server).

Run: python build_static.py
"""
import os
import shutil
from pathlib import Path

# The page needs no secrets or database, so ignore whatever the host has set.
os.environ["DJANGO_DEBUG"] = "1"
os.environ["DATABASE_URL"] = ""
os.environ["DJANGO_ALLOWED_HOSTS"] = "localhost"
os.environ["DJANGO_SETTINGS_MODULE"] = "kwickbox.settings"

import django
from django.template.loader import render_to_string

django.setup()

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"

shutil.rmtree(DIST, ignore_errors=True)
DIST.mkdir()
shutil.copytree(ROOT / "static", DIST / "static")
html = render_to_string("portfolio.html", {"static_site": True})
# Relative links, so the site also works in a subfolder such as GitHub Pages.
(DIST / "index.html").write_text(html.replace('"/static/', '"static/'), encoding="utf-8")
(DIST / ".nojekyll").touch()  # GitHub Pages: serve the files as they are
print(f"Built {DIST}")
