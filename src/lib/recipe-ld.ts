import { Recipe, RatingSummary, SITE_URL, photoUrl } from "./supabase";

export function formatMinutes(mins: number): string {
  if (!mins || mins <= 0) return "";
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const hLabel = `${h} hr${h > 1 ? "s" : ""}`;
  return m ? `${hLabel} ${m} min` : hLabel;
}

export function formatIngredientAmount(
  amount: number | string,
  baseServings: number,
  currentServings: number
): string {
  if (amount === "" || amount === null || amount === undefined) return "";
  const num = typeof amount === "number" ? amount : Number(amount);
  if (Number.isNaN(num)) return String(amount);
  const scaled = (num * currentServings) / (baseServings || 1);
  if (Number.isInteger(scaled)) return String(scaled);
  const rounded = Math.round(scaled * 100) / 100;
  return String(rounded);
}

export function buildRecipeJsonLd(recipe: Recipe, ratingSummary?: RatingSummary | null) {
  const pageUrl = `${SITE_URL}/recipe/${recipe.slug}`;
  const img = photoUrl(recipe.image_path);
  const prepTime = `PT${Math.max(5, Math.round(recipe.time_minutes * 0.3))}M`;
  const cookTime = `PT${Math.max(5, Math.round(recipe.time_minutes * 0.7))}M`;
  const totalTime = `PT${recipe.time_minutes}M`;

  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    "@id": pageUrl,
    url: pageUrl,
    name: recipe.name,
    description: recipe.description,
    image: [img],
    author: {
      "@type": "Person",
      name: "Mahfuz Ahmed",
    },
    prepTime,
    cookTime,
    totalTime,
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: recipe.categories?.[0] || "Mains",
    recipeCuisine: "Western",
    keywords: (recipe.categories || []).join(", "),
    ...(ratingSummary && ratingSummary.count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: ratingSummary.average,
            ratingCount: ratingSummary.count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    ...(recipe.kcal
      ? {
          nutrition: {
            "@type": "NutritionInformation",
            calories: `${recipe.kcal} calories`,
          },
        }
      : {}),
    recipeIngredient: (recipe.ingredients || []).map((ing) =>
      [ing.amount, ing.unit, ing.name].filter((x) => x !== "" && x !== null && x !== undefined).join(" ")
    ),
    recipeInstructions: (recipe.steps || []).map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step,
    })),
  };
}
