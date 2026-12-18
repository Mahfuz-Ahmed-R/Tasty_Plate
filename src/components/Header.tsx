"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Recipe } from "@/lib/supabase";

interface HeaderProps {
  recipes?: { slug: string; name: string; time_minutes: number; categories: string[] }[];
}

export default function Header({ recipes = [] }: HeaderProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#recipe-")) {
      const slug = hash.slice("#recipe-".length);
      if (slug) router.replace(`/recipe/${slug}`);
    } else if (hash === "#about") {
      router.replace("/about");
    } else if (hash === "#privacy") {
      router.replace("/privacy");
    } else if (hash === "#contact") {
      router.replace("/contact");
    } else if (hash === "#admin") {
      router.replace("/admin");
    }
  }, [router]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = [
      { label: "All Recipes", hint: "Homepage", href: "/#recipes" },
      { label: "Breakfast Recipes", hint: "Category", href: "/?category=Breakfast#recipes" },
      { label: "Main Dishes", hint: "Category", href: "/?category=Mains#recipes" },
      { label: "Desserts", hint: "Category", href: "/?category=Desserts#recipes" },
      { label: "Healthy Recipes", hint: "Category", href: "/?category=Healthy#recipes" },
      { label: "Quick & Easy", hint: "Category", href: "/?category=Quick#recipes" },
      { label: "About Tasty Plate", hint: "Page", href: "/about" },
      { label: "Contact Us", hint: "Page", href: "/contact" },
      { label: "Privacy Policy", hint: "Page", href: "/privacy" },
    ];

    const recipeItems = recipes.map((r) => ({
      label: r.name,
      hint: `${r.time_minutes} min`,
      href: `/recipe/${r.slug}`,
    }));

    const combined = [...recipeItems, ...pages];
    if (!q) return combined.slice(0, 12);
    return combined
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, recipes]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, paletteOpen]);

  function navigateTo(href: string) {
    setPaletteOpen(false);
    setMenuOpen(false);
    setQuery("");
    router.push(href);
  }

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-in">
          <Link className="brand" href="/">
            <span className="dot" aria-hidden="true">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 2v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V2" />
                <path d="M6 2v20" />
                <path d="M20 15V2a5 5 0 0 0-4 5v6a2 2 0 0 0 2 2h2Zm0 0v7" />
              </svg>
            </span>{" "}
            Tasty Plate
          </Link>

          <nav className="topnav" aria-label="Main">
            <Link href="/#recipes">Recipes</Link>
            <Link href="/?category=Breakfast#recipes">Breakfast</Link>
            <Link href="/?category=Mains#recipes">Main Dishes</Link>
            <Link href="/?category=Desserts#recipes">Desserts</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <button
            className="palette-btn"
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Quick find — search recipes, pages and actions"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <span className="pb-label">Quick find</span>
            <kbd>Ctrl K</kbd>
          </button>

          <button
            className={`menu-btn${menuOpen ? " open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="bar" aria-hidden="true" />
            <span className="bar" aria-hidden="true" />
            <span className="bar" aria-hidden="true" />
          </button>

          <nav
            className="mobile-menu"
            id="mobile-menu"
            aria-label="Mobile menu"
            hidden={!menuOpen}
          >
            <div className="mm-label">Recipes</div>
            <Link href="/#recipes" onClick={() => setMenuOpen(false)}>
              All recipes
            </Link>
            <Link href="/?category=Breakfast#recipes" onClick={() => setMenuOpen(false)}>
              <span className="catdot dot-breakfast" aria-hidden="true" />
              Breakfast
            </Link>
            <Link href="/?category=Mains#recipes" onClick={() => setMenuOpen(false)}>
              <span className="catdot dot-mains" aria-hidden="true" />
              Main dishes
            </Link>
            <Link href="/?category=Desserts#recipes" onClick={() => setMenuOpen(false)}>
              <span className="catdot dot-desserts" aria-hidden="true" />
              Desserts
            </Link>
            <Link href="/?category=Healthy#recipes" onClick={() => setMenuOpen(false)}>
              <span className="catdot dot-healthy" aria-hidden="true" />
              Healthy
            </Link>
            <Link href="/?category=Quick#recipes" onClick={() => setMenuOpen(false)}>
              <span className="catdot dot-quick" aria-hidden="true" />
              Quick &amp; easy
            </Link>
            <hr />
            <div className="mm-label">Tasty Plate</div>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              About us
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              Contact us
            </Link>
            <hr />
            <button
              type="button"
              className="mm-item"
              onClick={() => {
                setMenuOpen(false);
                setPaletteOpen(true);
              }}
            >
              Quick find <span className="mm-hint">Search recipes · Ctrl K</span>
            </button>
          </nav>
        </div>
      </header>

      {paletteOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Quick find"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPaletteOpen(false);
          }}
        >
          <div className="palette">
            <div className="palette-search">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(i + 1, items.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter" && items[activeIndex]) {
                    e.preventDefault();
                    navigateTo(items[activeIndex].href);
                  }
                }}
                placeholder="Type a recipe name or page…"
                aria-label="Search recipes or pages"
              />
            </div>
            <ul className="palette-list">
              {items.length === 0 ? (
                <li className="palette-empty">No matching recipes or pages.</li>
              ) : (
                items.map((item, idx) => (
                  <li key={item.href + item.label}>
                    <button
                      type="button"
                      className={idx === activeIndex ? "active" : ""}
                      onClick={() => navigateTo(item.href)}
                    >
                      <span>{item.label}</span>
                      <span className="hint">{item.hint}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
            <p className="palette-foot">
              <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open ·{" "}
              <kbd>Esc</kbd> to close
            </p>
          </div>
        </div>
      )}
    </>
  );
}
