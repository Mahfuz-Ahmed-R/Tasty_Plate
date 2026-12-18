import type { MetadataRoute } from "next";
import { SITE_URL, fetchAllRecipes } from "@/lib/supabase";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipes = await fetchAllRecipes();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const recipePages: MetadataRoute.Sitemap = recipes.map((r) => ({
    url: `${SITE_URL}/recipe/${r.slug}`,
    lastModified: r.updated_at ? new Date(r.updated_at) : undefined,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...recipePages];
}
