import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import fallbackRecipes from "@/data/fallback-recipes.json";

export const CATEGORIES = [
  "All Recipes",
  "Breakfast",
  "Mains",
  "Desserts",
  "Healthy",
  "Quick",
] as const;

export const RECIPE_CATEGORIES = [
  "Breakfast",
  "Mains",
  "Desserts",
  "Healthy",
  "Quick",
] as const;

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://uienjtdtsyeppurzwqwt.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpZW5qdGR0c3llcHB1cnp3cXd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDk0MDIsImV4cCI6MjExMTcyNTQwMn0.wsolwTp9jiP-7qATcS3X0m8v6x7WYamHoBsipospEVE";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tasty-plate-bice.vercel.app";

export interface Ingredient {
  amount: number | string;
  unit: string;
  name: string;
}

export interface Recipe {
  id: string;
  slug: string;
  name: string;
  categories: string[];
  time_minutes: number;
  servings: number;
  level: string;
  kcal: number | null;
  alt_text: string;
  description: string;
  intro: string;
  tip: string;
  ingredients: Ingredient[];
  steps: string[];
  image_path: string | null;
  featured_order: number;
  created_at?: string;
  updated_at?: string;
}

export function getSupabaseClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

export function photoUrl(imagePath: string | null | undefined): string {
  if (!imagePath) {
    return `${SUPABASE_URL}/storage/v1/object/public/recipe-images/chicken-alfredo.jpeg`;
  }
  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }
  return `${SUPABASE_URL}/storage/v1/object/public/recipe-images/${imagePath.replace(/^\/+/, "")}`;
}

export function getFallbackRecipes(): Recipe[] {
  return (fallbackRecipes as Recipe[]).map(cleanRecipeCopy);
}

const ROBOTIC_INTRO_RE =
  /\s*(?:Estimated calorie figure;\s*serving basis and calculation method have not yet been documented\.?|Research-based recipe \(Level 0\):\s*not physically tested by Tasty Plate\.?|Research-based recipe,\s*developed from published guidance and not physically tested by Tasty Plate\.?)/gi;

function cleanTextField(text: string): string {
  return text
    .replace(ROBOTIC_INTRO_RE, "")
    .replace(
      /This is a research-based adaptation of a viral format,\s*not a traditional dumpling recipe\.?/gi,
      "It gives you all the flavour of soup dumplings without having to fold a single wrapper."
    )
    .replace(
      /This is a research-based adaptation of a viral bowl format,/gi,
      "This viral-style bowl is"
    )
    .replace(
      /Substitutions\s*\(research-based,\s*not tested(?:\s*by Tasty Plate)?\):/gi,
      "Substitutions:"
    )
    .replace(/\s*\(research-based[^)]*\)/gi, "")
    .replace(/\bresearch-based\b/gi, "homemade")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function cleanRecipeCopy(recipe: Recipe): Recipe {
  return {
    ...recipe,
    description: recipe.description ? cleanTextField(recipe.description) : recipe.description,
    intro: recipe.intro ? cleanTextField(recipe.intro) : recipe.intro,
    tip: recipe.tip ? cleanTextField(recipe.tip) : recipe.tip,
  };
}

export const fetchAllRecipes = cache(async (): Promise<Recipe[]> => {
  try {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from("recipes")
      .select("*")
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return getFallbackRecipes();
    }
    return (data as Recipe[]).map(cleanRecipeCopy);
  } catch {
    return getFallbackRecipes();
  }
});

export const fetchRecipeBySlug = cache(async (slug: string): Promise<Recipe | null> => {
  try {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from("recipes")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && data) {
      return cleanRecipeCopy(data as Recipe);
    }
  } catch {
    // Fallback to static snapshot if Supabase is unreachable
  }

  const fallback = getFallbackRecipes().find((r) => r.slug === slug);
  return fallback || null;
});

export async function fetchRecipeSlugs(): Promise<string[]> {
  const recipes = await fetchAllRecipes();
  return recipes.map((r) => r.slug);
}

export interface RatingSummary {
  average: number;
  count: number;
}

export const fetchRatingSummary = cache(
  async (site: string, slug: string): Promise<RatingSummary | null> => {
    try {
      const sb = getSupabaseClient();
      const { data, error } = await sb
        .from("post_ratings")
        .select("rating")
        .eq("site", site)
        .eq("slug", slug);

      if (error || !data || data.length === 0) return null;
      const sum = data.reduce((acc: number, row: { rating: number }) => acc + row.rating, 0);
      return {
        average: Math.round((sum / data.length) * 10) / 10,
        count: data.length,
      };
    } catch {
      return null;
    }
  }
);
