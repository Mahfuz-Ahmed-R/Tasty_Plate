import type { Metadata } from "next";
import Link from "next/link";
import { photoUrl } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "About Tasty Plate",
  description:
    "Learn about Tasty Plate — simple, research-based Western recipes with everyday ingredients and clear step-by-step instructions.",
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
          <h2>Why we started Tasty Plate</h2>
          <p>
            Tasty Plate was built for anyone who wants good food without long
            stories, hard-to-find ingredients, or confusing steps. Every recipe
            starts with normal supermarket ingredients and clear instructions
            you can follow on your phone while cooking.
          </p>
          <h2>What you will find here</h2>
          <ul>
            <li>Mostly Western favourites — pasta, burgers, pizza, pancakes, and cakes</li>
            <li>Viral-style recipes researched for everyday home kitchens</li>
            <li>One-tap serving adjustments so you can cook for 1 or 10</li>
            <li>Clean printable recipe sheets with zero clutter</li>
          </ul>
          <p>
            Have a question or a recipe request?{" "}
            <Link href="/contact">Send us a message</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
