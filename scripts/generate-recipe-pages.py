#!/usr/bin/env python3
"""Generate one static page per Tasty Plate recipe at recipe/<slug>/index.html.

Why: the homepage (index.html) lists all 24 recipes in a single JSON-LD
@graph. Pinterest fetches a pin URL like /#recipe-caesar-salad, the #hash
never reaches the server, so it sees all 24 recipes and picks the FIRST one
(Dumpling Lasagna) for every pin. Each per-recipe page carries ONLY that one
recipe's JSON-LD, so Pinterest (and Google) read the right recipe.

Source of truth: the Recipe objects in the JSON-LD of index.html in this repo.
Run from the repo root:  python3 scripts/generate-recipe-pages.py
Re-run after adding a recipe to regenerate all pages.
"""
import json
import re
import html as html_lib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "https://tasty-plate-bice.vercel.app"
SITE_NAME = "Tasty Plate"


def parse_duration(iso: str) -> str:
    """PT20M -> '20 min', PT60M -> '1 hr', PT90M -> '1 hr 30 min'."""
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?", iso or "")
    if not m:
        return iso or ""
    hours = int(m.group(1) or 0)
    mins = int(m.group(2) or 0)
    parts = []
    if hours:
        parts.append(f"{hours} hr" + ("s" if hours > 1 else ""))
    if mins:
        parts.append(f"{mins} min")
    return " ".join(parts) or iso


def slug_from(recipe: dict) -> str:
    url = recipe.get("url") or recipe.get("@id") or ""
    m = re.search(r"#recipe-([a-z0-9-]+)", url)
    if m:
        return m.group(1)
    name = recipe.get("name", "recipe")
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def extract_recipes(index_html: str) -> list:
    blocks = re.findall(
        r'<script type="application/ld\+json">(.*?)</script>', index_html, re.S
    )
    recipes = []
    for block in blocks:
        try:
            data = json.loads(block)
        except json.JSONDecodeError:
            continue
        for item in data.get("@graph", []):
            if item.get("@type") == "Recipe":
                recipes.append(item)
    return recipes


def recipe_page(recipe: dict, slug: str) -> str:
    page_url = f"{BASE_URL}/recipe/{slug}/"
    name = recipe["name"]
    esc = html_lib.escape
    ld = dict(recipe)
    ld["@context"] = "https://schema.org"
    ld["@id"] = page_url
    ld["url"] = page_url
    ld["author"] = {"@type": "Person", "name": "Mahfuz Ahmed"}
    ld_json = json.dumps(ld, indent=2, ensure_ascii=False)

    image = (recipe.get("image") or [""])[0]
    total = parse_duration(recipe.get("totalTime", ""))
    servings = recipe.get("recipeYield", "")
    category = recipe.get("recipeCategory", "")
    cuisine = recipe.get("recipeCuisine", "")
    calories = (recipe.get("nutrition") or {}).get("calories", "")
    ingredients = recipe.get("recipeIngredient", [])
    steps = [
        s.get("text", "") if isinstance(s, dict) else str(s)
        for s in recipe.get("recipeInstructions", [])
    ]

    ing_html = "\n".join(f"        <li>{esc(i)}</li>" for i in ingredients)
    steps_html = "\n".join(
        f"        <li>{esc(s)}</li>" for i, s in enumerate(steps, 1)
    )
    meta_items = [x for x in [
        f"Time: {total}" if total else "",
        f"Serves: {servings}" if servings else "",
        f"Category: {category}" if category else "",
        f"Cuisine: {cuisine}" if cuisine else "",
        f"Calories: {calories}" if calories else "",
    ] if x]
    meta_html = " &middot; ".join(esc(m) for m in meta_items)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(name)} Recipe | {SITE_NAME}</title>
<meta name="description" content="{esc(recipe.get('description', ''))}">
<link rel="canonical" href="{page_url}">
<meta property="og:type" content="article">
<meta property="og:title" content="{esc(name)} Recipe | {SITE_NAME}">
<meta property="og:description" content="{esc(recipe.get('description', ''))}">
<meta property="og:url" content="{page_url}">
<meta property="og:image" content="{esc(image)}">
<script type="application/ld+json">
{ld_json}
</script>
<style>
  body {{ margin: 0; background: #FFF8F0; color: #2C2018;
         font-family: Georgia, 'Times New Roman', serif; line-height: 1.6; }}
  header {{ background: #C05020; color: #FFF8F0; padding: 14px 20px; }}
  header a {{ color: #FFF8F0; text-decoration: none; font-weight: bold;
             font-size: 1.25rem; }}
  main {{ max-width: 720px; margin: 0 auto; padding: 24px 20px 48px; }}
  h1 {{ font-size: 2rem; margin: 0.4em 0 0.2em; }}
  h2 {{ color: #C05020; margin-top: 1.6em; }}
  .meta {{ color: #6b5a4a; margin-bottom: 1em; }}
  img.hero {{ width: 100%; border-radius: 12px; display: block; }}
  ul, ol {{ padding-left: 1.4em; }}
  li {{ margin-bottom: 0.4em; }}
  a.back {{ color: #C05020; }}
  footer {{ text-align: center; color: #6b5a4a; padding: 24px;
           border-top: 1px solid #ead9c8; }}
</style>
</head>
<body>
<header><a href="/">&#9670; {SITE_NAME}</a></header>
<main>
  <p><a class="back" href="/">&larr; Back to all recipes</a></p>
  <h1>{esc(name)}</h1>
  <p>{esc(recipe.get('description', ''))}</p>
  <p class="meta">By Mahfuz Ahmed &middot; {meta_html}</p>
  <img class="hero" src="{esc(image)}" alt="{esc(name)}">
  <h2>Ingredients</h2>
  <ul>
{ing_html}
  </ul>
  <h2>Steps</h2>
  <ol>
{steps_html}
  </ol>
  <p><a class="back" href="/">&larr; Back to all recipes on {SITE_NAME}</a></p>
</main>
<footer>{SITE_NAME} &middot; Easy, delicious recipes for every day</footer>
</body>
</html>
"""


def main() -> None:
    index_path = ROOT / "index.html"
    recipes = extract_recipes(index_path.read_text(encoding="utf-8"))
    print(f"Found {len(recipes)} recipes in index.html")
    seen = set()
    for recipe in recipes:
        slug = slug_from(recipe)
        if slug in seen:
            raise SystemExit(f"Duplicate slug: {slug}")
        seen.add(slug)
        out = ROOT / "recipe" / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(recipe_page(recipe, slug), encoding="utf-8")
        print(f"  wrote recipe/{slug}/")
    sitemap_urls = [
        f'  <url><loc>{BASE_URL}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>'
    ] + [
        f'  <url><loc>{BASE_URL}/recipe/{s}/</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>'
        for s in seen
    ]
    sitemap_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(sitemap_urls)
        + '\n</urlset>\n'
    )
    (ROOT / "sitemap.xml").write_text(sitemap_xml, encoding="utf-8")
    print(f"Wrote sitemap.xml with {len(sitemap_urls)} URLs.")
    print("Done.")


if __name__ == "__main__":
    main()
