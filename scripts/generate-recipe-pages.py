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
    meta_html = "".join(f'<span class="pill">{esc(m)}</span>' for m in meta_items)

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
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet" />
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3076310103347341" crossorigin="anonymous"></script>
<script type="application/ld+json">
{ld_json}
</script>
<style>
  :root{{
    --bg:#FFF8F0; --surface:#FFFFFF; --surface2:#FDF1E3;
    --ink:#2C2018; --ink-soft:#6B5B4D; --line:#EBDCC9;
    --accent:#BC4A24; --accent-ink:#FFFFFF; --accent-soft:#FBE3D3;
    --shadow:0 8px 24px rgba(90,50,20,.10); --radius:12px;
  }}
  @media (prefers-color-scheme: dark){{
    :root{{
      --bg:#1C150F; --surface:#2A2019; --surface2:#33271D;
      --ink:#F3E9DC; --ink-soft:#C4B09A; --line:#4A3828;
      --accent:#E07A52; --accent-ink:#241207; --accent-soft:#4A2C1D;
      --shadow:0 8px 24px rgba(0,0,0,.45);
    }}
  }}
  *{{ box-sizing:border-box }}
  body{{ margin:0; background:var(--bg); color:var(--ink);
        font-family:"DM Sans",system-ui,-apple-system,sans-serif; font-size:16px; line-height:1.65; }}
  header.site{{ position:sticky; top:0; z-index:40; background:color-mix(in srgb, var(--bg) 90%, transparent);
               backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }}
  .head-in{{ max-width:1100px; margin:0 auto; padding:12px 20px; display:flex; align-items:center; gap:16px; flex-wrap:wrap; }}
  .brand{{ display:flex; align-items:center; gap:10px; text-decoration:none; color:var(--ink);
           font-family:"DM Serif Display",Georgia,serif; font-size:1.45rem; }}
  .brand-dot{{ width:34px; height:34px; border-radius:50%; background:var(--accent); color:var(--accent-ink);
               display:grid; place-items:center; font-size:1.1rem; }}
  nav.top{{ margin-left:auto; display:flex; gap:6px; flex-wrap:wrap; }}
  nav.top a{{ color:var(--ink); text-decoration:none; font-weight:600; font-size:.92rem; padding:8px 12px; border-radius:9px; }}
  nav.top a:hover{{ background:var(--surface2); }}
  main{{ max-width:780px; margin:0 auto; padding:28px 20px 56px; }}
  .back{{ display:inline-block; color:var(--accent); text-decoration:none; font-weight:700; margin-bottom:14px; }}
  h1{{ font-family:"DM Serif Display",Georgia,serif; font-size:clamp(1.9rem,4vw,2.6rem); line-height:1.15; margin:0 0 10px; }}
  .byline{{ color:var(--ink-soft); font-size:.94rem; margin:0 0 14px; }}
  .pills{{ display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px; }}
  .pill{{ background:var(--surface2); border:1px solid var(--line); color:var(--ink); padding:4px 11px; border-radius:999px; font-size:.86rem; font-weight:600; }}
  img.hero{{ width:100%; max-height:460px; object-fit:cover; border-radius:var(--radius); box-shadow:var(--shadow); display:block; margin:0 0 22px; }}
  .card{{ background:var(--surface); border:1px solid var(--line); border-radius:var(--radius); padding:22px 24px; box-shadow:var(--shadow); margin-bottom:20px; }}
  h2{{ font-family:"DM Serif Display",Georgia,serif; color:var(--accent); font-size:1.5rem; margin:0 0 12px; }}
  ul, ol{{ padding-left:1.35em; margin:0; }}
  li{{ margin-bottom:0.55em; }}
  footer{{ text-align:center; color:var(--ink-soft); padding:26px 20px; border-top:1px solid var(--line); font-size:.9rem; }}
  footer a{{ color:var(--accent); text-decoration:none; font-weight:600; }}
</style>
</head>
<body>
<header class="site">
  <div class="head-in">
    <a class="brand" href="/"><span class="brand-dot">&#9670;</span>{SITE_NAME}</a>
    <nav class="top" aria-label="Main">
      <a href="/">All Recipes</a>
      <a href="/#about">About</a>
      <a href="/#privacy">Privacy</a>
      <a href="/#contact">Contact</a>
    </nav>
  </div>
</header>
<main>
  <a class="back" href="/">&larr; Back to all recipes</a>
  <h1>{esc(name)}</h1>
  <p class="byline">By Mahfuz Ahmed &middot; Kitchen-tested recipe</p>
  <p style="font-size:1.08rem;color:var(--ink-soft);margin:0 0 16px">{esc(recipe.get('description', ''))}</p>
  <div class="pills">{meta_html}</div>
  <img class="hero" src="{esc(image)}" alt="{esc(name)}">
  <section class="card">
    <h2>Ingredients</h2>
    <ul>
{ing_html}
    </ul>
  </section>
  <section class="card">
    <h2>Steps</h2>
    <ol>
{steps_html}
    </ol>
  </section>
  <p><a class="back" href="/">&larr; Back to all recipes on {SITE_NAME}</a></p>
</main>
<footer>
  {SITE_NAME} &middot; Easy, delicious recipes for every day<br>
  <a href="/#about">About</a> &middot; <a href="/#privacy">Privacy Policy</a> &middot; <a href="/#contact">Contact (jhonskaul527@gmail.com)</a>
</footer>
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
