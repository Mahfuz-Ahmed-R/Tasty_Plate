import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollHelpers from "@/components/ScrollHelpers";
import { SITE_URL, fetchAllRecipes, photoUrl } from "@/lib/supabase";
import { LEGACY_HASH_BOOTSTRAP_SCRIPT } from "@/lib/legacy-hash";

const fraunces = Fraunces({
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "Tasty Plate — Easy Recipes You'll Love",
    template: "%s | Tasty Plate",
  },
  description:
    "Tasty Plate — easy, delicious recipes for every day. Mostly Western favourites: pasta, burgers, pizza, cakes and more, with simple step-by-step photos.",
  keywords: [
    "easy recipes",
    "western recipes",
    "pasta recipes",
    "burger recipe",
    "pizza recipe",
    "pancake recipe",
    "desserts",
    "healthy recipes",
    "quick dinner ideas",
  ],
  authors: [{ name: "Tasty Plate" }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  openGraph: {
    type: "website",
    siteName: "Tasty Plate",
    locale: "en_US",
    title: "Tasty Plate — Easy Recipes You'll Love",
    description:
      "Easy, delicious recipes for every day — creamy pasta, juicy burgers, pizza, pancakes, cakes and more, with clear step-by-step instructions.",
    url: SITE_URL,
    images: [
      {
        url: photoUrl("chicken-alfredo.jpeg"),
        alt: "Creamy pasta topped with sliced seasoned chicken and parsley",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tasty Plate — Easy Recipes You'll Love",
    description:
      "Easy, delicious recipes for every day — pasta, burgers, pizza, pancakes, cakes and more, with clear step-by-step instructions.",
    images: [photoUrl("chicken-alfredo.jpeg")],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48' fill='%23BC4A24'/%3E%3Ctext x='50' y='68' font-size='52' text-anchor='middle' fill='%23FFF8F0' font-family='Georgia,serif'%3ET%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8F0" },
    { media: "(prefers-color-scheme: dark)", color: "#1C150F" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const recipes = await fetchAllRecipes();
  const quickFindRecipes = recipes.map((r) => ({
    slug: r.slug,
    name: r.name,
    time_minutes: r.time_minutes,
    categories: r.categories || [],
  }));

  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${ibmPlexMono.variable}`}>
      <head>
        <script
          id="legacy-hash-bootstrap"
          dangerouslySetInnerHTML={{ __html: LEGACY_HASH_BOOTSTRAP_SCRIPT }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-744XEVGEZL"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-744XEVGEZL');
          `}
        </Script>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3076310103347341"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </head>
      <body>
        <ScrollHelpers />
        <Header recipes={quickFindRecipes} />
        {children}
        <Footer />
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
