"use client";

import { useEffect, useRef, useState } from "react";
import { Recipe, SITE_URL, photoUrl } from "@/lib/supabase";
import { formatIngredientAmount, formatMinutes } from "@/lib/recipe-ld";
import { getRecipeExtra } from "@/data/recipe-extras";
import SocialShare from "@/components/SocialShare";

interface RecipeDetailClientProps {
  recipe: Recipe;
}

export default function RecipeDetailClient({ recipe }: RecipeDetailClientProps) {
  const [servings, setServings] = useState(recipe.servings || 4);
  const [toast, setToast] = useState("");
  const [checkedIngs, setCheckedIngs] = useState<Record<number, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [cookMode, setCookMode] = useState(false);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);

  useEffect(() => {
    return () => {
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
      }
    };
  }, []);

  async function toggleCookMode() {
    if (cookMode) {
      if (wakeLockRef.current) {
        await wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
      setCookMode(false);
      showToast("Cook Mode off");
      return;
    }

    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: "screen") => Promise<{ release: () => Promise<void> }> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request("screen");
        setCookMode(true);
        showToast("Cook Mode on — screen will stay awake");
      } else {
        setCookMode(true);
        showToast("Cook Mode on");
      }
    } catch {
      setCookMode(false);
      showToast("Could not enable screen lock on this browser");
    }
  }

  function toggleIng(idx: number) {
    setCheckedIngs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  function toggleStep(idx: number) {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  const imgUrl = photoUrl(recipe.image_path);
  const extra = getRecipeExtra(recipe.slug);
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

          <div className="cook-bar">
            <a className="btn ghost" href="#recipe-ingredients">
              Jump to Recipe ↓
            </a>
            <button
              type="button"
              className={`btn ghost${cookMode ? " cook-active" : ""}`}
              onClick={toggleCookMode}
              aria-pressed={cookMode}
            >
              {cookMode ? "☀ Cook Mode: ON" : "☀ Cook Mode"}
            </button>
          </div>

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

          <h2 className="sec" id="recipe-ingredients">
            Ingredients
          </h2>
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

          {extra?.ingredientsImage ? (
            <figure className="process-figure">
              <img
                src={extra.ingredientsImage.src}
                alt={extra.ingredientsImage.alt}
                loading="lazy"
              />
              {extra.ingredientsImage.caption ? (
                <figcaption>{extra.ingredientsImage.caption}</figcaption>
              ) : null}
            </figure>
          ) : null}

          <ul className="ing">
            {(recipe.ingredients || []).map((ing, idx) => {
              const scaledAmt = formatIngredientAmount(
                ing.amount,
                recipe.servings || 4,
                servings
              );
              const qty = [scaledAmt, ing.unit].filter(Boolean).join(" ");
              const done = !!checkedIngs[idx];
              return (
                <li key={idx} className={done ? "check-done" : undefined}>
                  <label className="check-label">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleIng(idx)}
                    />
                    <span>
                      {qty ? <b>{qty} </b> : null}
                      {ing.name}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          {extra?.ingredientNotes && extra.ingredientNotes.length > 0 ? (
            <div className="ing-notes" aria-label="Ingredient notes and swaps">
              <h3>Ingredient Notes &amp; Swaps</h3>
              <ul>
                {extra.ingredientNotes.map((note, i) => (
                  <li key={i}>
                    <b>{note.ingredient}:</b> {note.why}
                    {note.swap ? (
                      <span className="ing-swap">
                        {" "}
                        <em>Swap:</em> {note.swap}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <h2 className="sec">Instructions</h2>
          <ol className="steps">
            {(recipe.steps || []).map((step, idx) => {
              const done = !!checkedSteps[idx];
              const stepPhoto = extra?.stepImages?.find((s) => s.stepIndex === idx);
              return (
                <li
                  key={idx}
                  className={done ? "check-done step-clickable" : "step-clickable"}
                  onClick={() => toggleStep(idx)}
                >
                  <div>{step}</div>
                  {stepPhoto ? (
                    <figure
                      className="step-figure"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src={stepPhoto.src}
                        alt={stepPhoto.alt}
                        loading="lazy"
                      />
                      {stepPhoto.caption ? (
                        <figcaption>{stepPhoto.caption}</figcaption>
                      ) : null}
                    </figure>
                  ) : null}
                </li>
              );
            })}
          </ol>

          {recipe.tip ? (
            <div className="tipbox">
              <b>Cook&apos;s tip:</b> {recipe.tip}
            </div>
          ) : null}

          {extra?.faq && extra.faq.length > 0 ? (
            <section className="faq-section" aria-label="Recipe FAQ">
              <h2 className="sec">Recipe FAQ</h2>
              <div className="faq-list">
                {extra.faq.map((item, i) => (
                  <details key={i} className="faq-item" open={i === 0}>
                    <summary>
                      <span>{item.q}</span>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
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
            <SocialShare
              title={recipe.name}
              url={pageUrl}
              description={recipe.description}
              onToast={showToast}
            />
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
