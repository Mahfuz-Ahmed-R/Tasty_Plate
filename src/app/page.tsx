import { Suspense } from "react";
import { fetchAllRecipes, photoUrl } from "@/lib/supabase";
import RecipeExplorer from "@/components/RecipeExplorer";

export const revalidate = 60;

export default async function HomePage() {
  const recipes = await fetchAllRecipes();
  const heroRecipe = recipes[0];
  const heroPhoto = photoUrl(heroRecipe?.image_path || "chicken-alfredo.jpeg");
  const marqueeText = recipes.map((r) => r.name).join("  ·  ") + "  ·  ";

  return (
    <main id="top">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Easy recipes, <em>big flavour.</em>
            </h1>
            <p className="lead">
              Simple, tasty food you can cook at home — mostly Western
              favourites like creamy pasta, juicy burgers, pizza and soft cakes.
              Clear steps, normal ingredients, no stress.
            </p>
            <a className="btn" href="#recipes">
              See the recipes ↓
            </a>
            <p style={{ margin: "18px 0 0", color: "var(--ink-soft)" }}>
              {recipes.length} tested recipes ready to cook, from 10-minute
              avocado toast to slow Sunday bolognese — plus viral favourites
              like dumpling lasagna and marry me chicken pasta.
            </p>
          </div>

          <div className="hero-photo">
            <img
              src={heroPhoto}
              alt={
                heroRecipe?.alt_text ||
                "Creamy pasta topped with sliced seasoned chicken and parsley"
              }
            />
            <span className="hero-badge hb1">
              <span className="pulse-dot" aria-hidden="true" />
              {recipes.length} Recipes Live
            </span>
            <span className="hero-badge hb2">Step-by-step guides</span>
          </div>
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
          <h2>Cooking made simple</h2>
          <p>
            Every recipe on Tasty Plate is written in plain English with
            everyday supermarket ingredients and exact cooking times.
          </p>
          <div className="steps3">
            <div className="step3">
              <b>
                <span className="n">1</span> Pick a dish
              </b>
              <p>
                Filter by time, category or ingredients you already have in your
                fridge.
              </p>
            </div>
            <div className="step3">
              <b>
                <span className="n">2</span> Adjust servings
              </b>
              <p>
                Cooking for two or a family of six? Scale every ingredient with
                one tap.
              </p>
            </div>
            <div className="step3">
              <b>
                <span className="n">3</span> Cook &amp; enjoy
              </b>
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
