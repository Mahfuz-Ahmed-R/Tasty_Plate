import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, photoUrl } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "About Tasty Plate",
  description:
    "Learn about Tasty Plate — everyday recipes I actually cook at home, with normal supermarket ingredients and clear step-by-step instructions.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="pageview">
      <div className="wrap">
        <Link className="backlink" href="/">
          ← Back to recipes
        </Link>
        <h1>About Tasty Plate</h1>
        <p className="updated">Simple food, clear steps, home kitchens.</p>
        <div className="about-photo">
          <img
            src={photoUrl("chicken-alfredo.jpeg")}
            alt="Creamy chicken alfredo pasta on a plate"
          />
        </div>
        <div className="legal">
          <h2>Why I started Tasty Plate</h2>
          <p>
            I started Tasty Plate to share the dishes I actually cook on busy
            weeknights — no endless scrolling, no hard-to-find ingredients, and
            no confusing steps. Every recipe uses normal supermarket staples
            and clear instructions you can follow right on your phone while
            you cook.
          </p>
          <h2>What you will find here</h2>
          <ul>
            <li>Mostly Western favourites — pasta, burgers, pizza, pancakes, and cakes</li>
            <li>Viral favourites I&apos;ve cooked and tweaked for everyday home kitchens</li>
            <li>One-tap serving adjustments so you can cook for 1 or 10</li>
            <li>Clean printable recipe sheets with zero clutter</li>
          </ul>
          <p>
            Have a question or a recipe request?{" "}
            <Link href="/contact">Send me a message</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
