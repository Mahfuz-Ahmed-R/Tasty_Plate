import Link from "next/link";

interface BreadcrumbsProps {
  siteUrl: string;
  homeLabel?: string;
  category: string;
  title: string;
  currentUrl: string;
}

export default function Breadcrumbs({
  siteUrl,
  homeLabel = "Home",
  category,
  title,
  currentUrl,
}: BreadcrumbsProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeLabel,
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category,
        item: `${siteUrl}/?category=${encodeURIComponent(category)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: currentUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">{homeLabel}</Link>
        <span aria-hidden="true">›</span>
        <Link href={`/?category=${encodeURIComponent(category)}#recipes`}>{category}</Link>
        <span aria-hidden="true">›</span>
        <span className="crumb-current">{title}</span>
      </nav>
    </>
  );
}
