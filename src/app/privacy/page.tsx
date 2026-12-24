import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Tasty Plate.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <main className="pageview">
      <div className="wrap">
        <Link className="backlink" href="/">
          ← Back to recipes
        </Link>
        <h1>Privacy Policy</h1>
        <p className="updated">Last updated: December 2026</p>
        <div className="legal">
          <h2>1. Information we collect</h2>
          <p>
            Tasty Plate does not require an account to browse recipes. When you
            visit the site, basic anonymous analytics (such as page views) may
            be collected via Google Analytics to help us improve our recipes.
          </p>
          <h2>2. Cookies &amp; Advertising</h2>
          <p>
            We use Google AdSense to keep Tasty Plate free. Google and its
            partners may use cookies to serve ads based on your visits to this
            and other websites. You can manage your ad preferences in your
            Google Account settings.
          </p>
          <h2>3. Contact</h2>
          <p>
            If you have any questions about this privacy policy, please{" "}
            <Link href="/contact">contact us</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
