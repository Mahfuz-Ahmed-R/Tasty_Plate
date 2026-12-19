import { fetchAllRecipes, photoUrl, SITE_URL } from "@/lib/supabase";

export const revalidate = 300;

function escXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const recipes = await fetchAllRecipes();
  const itemsXml = recipes
    .map((r) => {
      const link = `${SITE_URL}/recipe/${r.slug}`;
      const img = photoUrl(r.image_path);
      const pubDate = r.created_at ? new Date(r.created_at).toUTCString() : new Date().toUTCString();
      const cat = r.categories?.[0] || "Recipes";
      return `    <item>
      <title>${escXml(r.name)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="true">${escXml(link)}</guid>
      <description>${escXml(r.description)}</description>
      <category>${escXml(cat)}</category>
      <pubDate>${escXml(pubDate)}</pubDate>
      <enclosure url="${escXml(img)}" type="image/jpeg" />
      <media:content url="${escXml(img)}" medium="image" />
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Tasty Plate — Easy Recipes</title>
    <link>${escXml(SITE_URL)}</link>
    <description>Easy, delicious recipes for every day with clear step-by-step instructions.</description>
    <language>en-us</language>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
