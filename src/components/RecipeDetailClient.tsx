"use client";

import { useState } from "react";
import { Recipe, SITE_URL, photoUrl } from "@/lib/supabase";
import { formatIngredientAmount, formatMinutes } from "@/lib/recipe-ld";

interface RecipeDetailClientProps {
  recipe: Recipe;
}

export default function RecipeDetailClient({ recipe }: RecipeDetailClientProps) {
  const [servings, setServings] = useState(recipe.servings || 4);
  const [toast, setToast] = useState("");

  const imgUrl = photoUrl(recipe.image_path);
  const pageUrl = `${SITE_URL}/recipe/${recipe.slug}`;
  const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(
    pageUrl
  )}&media=${encodeURIComponent(imgUrl)}&description=${encodeURIComponent(
    `${recipe.name} — ${recipe.description}`
  )}`;

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      showToast("Recipe link copied ✓");
    } catch {
      showToast(pageUrl);
    }
  }

  return (
    <>
      <article className="sheet">
        <div className="heroimg">
          <img src={imgUrl} alt={recipe.alt_text || recipe.name} />
        </div>
        <div className="inner">
          <div className="catline" style={{ marginBottom: 8 }}>
            {(recipe.categories || []).join(" · ")}
          </div>
          <h1>{recipe.name}</h1>
          <p className="intro">{recipe.intro || recipe.description}</p>

          <div className="facts">
            <div className="fact">
              <span>Time</span>
              <b>{formatMinutes(recipe.time_minutes)}</b>
            </div>
            <div className="fact">
              <span>Servings</span>
              <b>{servings}</b>
            </div>
            <div className="fact">
              <span>Level</span>
              <b>{recipe.level}</b>
            </div>
            {recipe.kcal ? (
              <div className="fact">
                <span>Calories</span>
                <b>{recipe.kcal} kcal</b>
              </div>
            ) : null}
          </div>

          <h2 className="sec">Ingredients</h2>
          <div className="serve-row">
            <span>Servings:</span>
            <div className="adj">
              <button
                type="button"
                aria-label="Decrease servings"
                onClick={() => setServings((s) => Math.max(1, s - 1))}
              >
                −
              </button>
              <output aria-live="polite">{servings}</output>
              <button
                type="button"
                aria-label="Increase servings"
                onClick={() => setServings((s) => Math.min(24, s + 1))}
              >
                +
              </button>
            </div>
          </div>

          <ul className="ing">
            {(recipe.ingredients || []).map((ing, idx) => {
              const scaledAmt = formatIngredientAmount(
                ing.amount,
                recipe.servings || 4,
                servings
              );
              const qty = [scaledAmt, ing.unit].filter(Boolean).join(" ");
              return (
                <li key={idx}>
                  <span>
                    {qty ? <b>{qty} </b> : null}
                    {ing.name}
                  </span>
                </li>
              );
            })}
          </ul>

          <h2 className="sec">Instructions</h2>
          <ol className="steps">
            {(recipe.steps || []).map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>

          {recipe.tip ? (
            <div className="tipbox">
              <b>Cook&apos;s tip:</b> {recipe.tip}
            </div>
          ) : null}

          <div className="actions">
            <a
              className="btn pinbtn"
              href={pinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Save to Pinterest
            </a>
            <button
              type="button"
              className="btn ghost"
              onClick={() => window.print()}
            >
              Print recipe
            </button>
            <button type="button" className="btn ghost" onClick={copyLink}>
              Copy link
            </button>
          </div>
        </div>
      </article>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
