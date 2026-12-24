import Link from "next/link";
import { Suspense } from "react";
import { CountUp, HeroSlideshow, type SlideItem } from "@/components/MotionPrimitives";
import { SITE_URL, fetchAllRecipes, photoUrl } from "@/lib/supabase";
import RecipeExplorer from "@/components/RecipeExplorer";

export const revalidate = 60;

export default async function HomePage() {
  const recipes = await fetchAllRecipes();
  const heroRecipe = recipes[0];
  const marqueeText = recipes.map((r) => r.name.toUpperCase()).join("  ·  ") + "  ·  ";

  const slides: SlideItem[] = recipes.slice(0, 4).map((r) => ({
    src: photoUrl(r.image_path || "chicken-alfredo.jpeg"),
    alt: r.alt_text || r.name,
    caption: `${r.name} — ${r.time_minutes} min`,
    href: `/recipe/${r.slug}`,
  }));

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tasty Plate",
    url: SITE_URL,
    description:
      "Easy, delicious recipes for every day. Mostly Western favourites: pasta, burgers, pizza, cakes and more, with simple step-by-step photos.",
    publisher: {
      "@type": "Organization",
      name: "Tasty Plate",
      url: SITE_URL,
    },
  };

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker fade-up" style={{ animationDelay: "0.05s" }}>
              FROM MY KITCHEN · <CountUp target={recipes.length} /> EVERYDAY RECIPES
            </p>
            <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>
              Easy recipes, <em>big flavour.</em>
            </h1>
            <p className="lead fade-up" style={{ animationDelay: "0.2s" }}>
              Simple, honest food you can cook on a weeknight — creamy pasta,
              juicy burgers, crisp pizza and soft cakes. Clear steps, normal
              supermarket ingredients, zero fuss.
            </p>
            <div className="hero-actions fade-up" style={{ animationDelay: "0.28s" }}>
              <a className="btn" href="#recipes">
                Browse the index ↓
              </a>
              {heroRecipe && (
                <Link className="btn ghost" href={`/recipe/${heroRecipe.slug}`}>
                  Featured: {heroRecipe.name}
                </Link>
              )}
            </div>
            <dl className="hero-ledger fade-up" style={{ animationDelay: "0.36s" }}>
              <div>
                <dt>COLLECTION</dt>
                <dd><CountUp target={recipes.length} suffix=" dishes" /></dd>
              </div>
              <div>
                <dt>FORMAT</dt>
                <dd>Step-by-step</dd>
              </div>
              <div>
                <dt>SCALING</dt>
                <dd><CountUp target={1} suffix="-tap servings" /></dd>
              </div>
            </dl>
          </div>

          <HeroSlideshow slides={slides} />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="wrap" style={{ padding: "28px 18px" }}>
            Loading recipes…
          </div>
        }
      >
        <RecipeExplorer recipes={recipes} />
      </Suspense>

      <section className="wrap">
        <div className="band">
          <div className="band-head">
            <p className="hero-kicker">KITCHEN METHOD</p>
            <h2>Cooking made simple</h2>
            <p>
              Every recipe on Tasty Plate is written in plain English with
              everyday supermarket ingredients and exact cooking times.
            </p>
          </div>
          <div className="steps3">
            <div className="step3">
              <span className="n">01</span>
              <b>Pick a dish</b>
              <p>
                Filter by time, category or ingredients you already have in your
                fridge.
              </p>
            </div>
            <div className="step3">
              <span className="n">02</span>
              <b>Adjust servings</b>
              <p>
                Cooking for two or a family of six? Scale every ingredient with
                one tap.
              </p>
            </div>
            <div className="step3">
              <span className="n">03</span>
              <b>Cook &amp; enjoy</b>
              <p>
                Follow the numbered steps, print a clean recipe sheet, or save it
                to Pinterest.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
