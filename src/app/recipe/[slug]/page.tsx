import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SITE_URL,
  fetchAllRecipes,
  fetchRatingSummary,
  fetchRecipeBySlug,
  fetchRecipeSlugs,
  photoUrl,
} from "@/lib/supabase";
import { buildRecipeJsonLd, formatMinutes } from "@/lib/recipe-ld";
import RecipeDetailClient from "@/components/RecipeDetailClient";
import CommentsAndRatings from "@/components/CommentsAndRatings";
import ReadingTools from "@/components/ReadingTools";
import AuthorBox from "@/components/AuthorBox";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await fetchRecipeSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await fetchRecipeBySlug(slug);
  if (!recipe) {
    return { title: "Recipe Not Found" };
  }

  const pageUrl = `${SITE_URL}/recipe/${recipe.slug}`;
  const img = photoUrl(recipe.image_path);

  return {
    title: `${recipe.name} Recipe`,
    description: recipe.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      siteName: "Tasty Plate",
      title: `${recipe.name} Recipe | Tasty Plate`,
      description: recipe.description,
      url: pageUrl,
      images: [
        {
          url: img,
          alt: recipe.alt_text || recipe.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${recipe.name} Recipe | Tasty Plate`,
      description: recipe.description,
      images: [img],
    },
  };
}

export default async function RecipePage({ params }: PageProps) {
  const { slug } = await params;
  const recipe = await fetchRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  const [allRecipes, ratingSummary] = await Promise.all([
    fetchAllRecipes(),
    fetchRatingSummary("tasty-plate", recipe.slug),
  ]);
  const related = allRecipes
    .filter(
      (r) =>
        r.slug !== recipe.slug &&
        (r.categories || []).some((c) => (recipe.categories || []).includes(c))
    )
    .slice(0, 4);

  const jsonLd = buildRecipeJsonLd(recipe, ratingSummary);

  return (
    <main className="recipe-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="wrap">
        <Breadcrumbs
          siteUrl={SITE_URL}
          homeLabel="Recipes"
          category={recipe.categories?.[0] || "Recipes"}
          title={recipe.name}
          currentUrl={`${SITE_URL}/recipe/${recipe.slug}`}
        />
        <ReadingTools
          site="tasty-plate"
          slug={recipe.slug}
          title={recipe.name}
          containerSelector="article.sheet"
        />

        <RecipeDetailClient recipe={recipe} />

        <AuthorBox
          siteName="Tasty Plate"
          nicheLine="Sharing tested, everyday recipes with clear step-by-step instructions and supermarket ingredients."
        />

        <AdSlot />

        <CommentsAndRatings site="tasty-plate" slug={recipe.slug} itemLabel="recipe" />

        {related.length > 0 && (
          <section style={{ marginTop: 40 }} aria-label="More recipes like this">
            <h2 style={{ fontSize: "1.65rem", marginBottom: 14 }}>
              More recipes you&apos;ll love
            </h2>
            <div className="grid">
              {related.map((r) => (
                <Link key={r.slug} href={`/recipe/${r.slug}`} className="card">
                  <div className="ph">
                    <img
                      src={photoUrl(r.image_path)}
                      alt={r.alt_text || r.name}
                      loading="lazy"
                    />
                  </div>
                  <div className="body">
                    <h3>{r.name}</h3>
                    <p>{r.description}</p>
                    <div className="meta">
                      <span>{formatMinutes(r.time_minutes)}</span>
                      <span>Serves {r.servings}</span>
                      <span>{r.level}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
