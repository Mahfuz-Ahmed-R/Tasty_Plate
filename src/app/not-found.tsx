import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pageview">
      <div className="wrap">
        <Link className="backlink" href="/">
          ← Back to recipes
        </Link>
        <h1>This page is not on the menu</h1>
        <div className="legal">
          <p>
            The page you are looking for does not exist, or the link has a small
            mistake in it. No problem — all the recipes are still here.
          </p>
          <p>
            <Link href="/#recipes">
              <strong>See all recipes</strong>
            </Link>
            , or press <kbd>Ctrl K</kbd> anywhere on the site to search for a
            dish by name.
          </p>
        </div>
      </div>
    </main>
  );
}
