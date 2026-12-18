"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, Recipe, photoUrl } from "@/lib/supabase";
import { formatMinutes } from "@/lib/recipe-ld";

const PER_PAGE = 12;

function catDotClass(cat: string): string {
  const k = cat.toLowerCase();
  if (k === "breakfast") return "dot-breakfast";
  if (k === "mains") return "dot-mains";
  if (k === "desserts") return "dot-desserts";
  if (k === "healthy") return "dot-healthy";
  if (k === "quick") return "dot-quick";
  return "dot-mains";
}

interface RecipeExplorerProps {
  recipes: Recipe[];
}

export default function RecipeExplorer({ recipes }: RecipeExplorerProps) {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "All Recipes";

  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCat as (typeof CATEGORIES)[number])
      ? initialCat
      : "All Recipes"
  );
  const [query, setQuery] = useState("");
  const [maxTime, setMaxTime] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (
      paramCat &&
      CATEGORIES.includes(paramCat as (typeof CATEGORIES)[number])
    ) {
      setCategory(paramCat);
      setPage(1);
    } else if (!paramCat) {
      setCategory("All Recipes");
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = recipes.filter((r) => {
      if (category !== "All Recipes" && !(r.categories || []).includes(category)) {
        return false;
      }
      if (maxTime !== "all" && r.time_minutes > Number(maxTime)) {
        return false;
      }
      if (level !== "all" && r.level !== level) {
        return false;
      }
      if (q) {
        const hay = [
          r.name,
          r.description,
          ...(r.categories || []),
          ...(r.ingredients || []).map((i) => i.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "quickest") {
      sorted.sort((a, b) => a.time_minutes - b.time_minutes);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) =>
        (b.created_at || "").localeCompare(a.created_at || "")
      );
    } else if (sortBy === "az") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => (a.featured_order ?? 999) - (b.featured_order ?? 999));
    }
    return sorted;
  }, [recipes, category, query, maxTime, level, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PER_PAGE,
    safePage * PER_PAGE
  );

  const hasFilters =
    category !== "All Recipes" ||
    query.trim() !== "" ||
    maxTime !== "all" ||
    level !== "all";

  function clearAll() {
    setCategory("All Recipes");
    setQuery("");
    setMaxTime("all");
    setLevel("all");
    setSortBy("featured");
    setPage(1);
  }

  function goToPage(p: number) {
    setPage(p);
    document.getElementById("recipes")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="finder" id="recipes" aria-label="Find a recipe">
      <div className="wrap">
        <div className="searchbox">
          <svg
            width="20"
            height="20"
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
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search recipes or ingredients (e.g. pasta, chicken, chocolate)…"
            aria-label="Search recipes or ingredients"
          />
        </div>

        <div className="chips" role="group" aria-label="Categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="chip"
              aria-pressed={category === cat}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="filters-row">
          <label className="f-field">
            Time
            <select
              value={maxTime}
              onChange={(e) => {
                setMaxTime(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Any time</option>
              <option value="15">15 min or less</option>
              <option value="25">25 min or less</option>
              <option value="35">35 min or less</option>
              <option value="60">60 min or less</option>
            </select>
          </label>

          <label className="f-field">
            Level
            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Any level</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </label>

          <label className="f-field">
            Sort
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
            >
              <option value="featured">Featured</option>
              <option value="quickest">Quickest first</option>
              <option value="newest">Newest first</option>
              <option value="az">A – Z</option>
            </select>
          </label>
        </div>

        {hasFilters && (
          <div className="active-filters" aria-label="Active filters">
            {category !== "All Recipes" && (
              <span className="afchip">
                {category}
                <button
                  type="button"
                  className="af-x"
                  aria-label="Remove category filter"
                  onClick={() => setCategory("All Recipes")}
                >
                  ✕
                </button>
              </span>
            )}
            {maxTime !== "all" && (
              <span className="afchip">
                ≤ {maxTime} min
                <button
                  type="button"
                  className="af-x"
                  aria-label="Remove time filter"
                  onClick={() => setMaxTime("all")}
                >
                  ✕
                </button>
              </span>
            )}
            {level !== "all" && (
              <span className="afchip">
                {level}
                <button
                  type="button"
                  className="af-x"
                  aria-label="Remove level filter"
                  onClick={() => setLevel("all")}
                >
                  ✕
                </button>
              </span>
            )}
            {query.trim() && (
              <span className="afchip">
                “{query.trim()}”
                <button
                  type="button"
                  className="af-x"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  ✕
                </button>
              </span>
            )}
            <button type="button" className="af-clear" onClick={clearAll}>
              Clear all
            </button>
          </div>
        )}

        <p className="count-line">
          Showing {pageItems.length} of {filtered.length} recipe
          {filtered.length === 1 ? "" : "s"}
          {totalPages > 1 ? ` · Page ${safePage} of ${totalPages}` : ""}
        </p>

        {pageItems.length === 0 ? (
          <div className="empty">
            <svg
              className="empty-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
            <h3>No recipes match those filters</h3>
            <p>Try clearing a filter or searching for another ingredient.</p>
            <button type="button" className="btn" onClick={clearAll}>
              Show all recipes
            </button>
          </div>
        ) : (
          <div className="grid">
            {pageItems.map((r) => (
              <Link key={r.slug} href={`/recipe/${r.slug}`} className="card">
                <div className="ph">
                  <Image
                    src={photoUrl(r.image_path)}
                    alt={r.alt_text || r.name}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 380px"
                  />
                </div>
                <div className="body">
                  <div className="catline">
                    {(r.categories || []).slice(0, 2).map((c, idx) => (
                      <span key={c}>
                        {idx > 0 ? " · " : ""}
                        <span
                          className={`catdot ${catDotClass(c)}`}
                          aria-hidden="true"
                        />
                        {c}
                      </span>
                    ))}
                  </div>
                  <h3>{r.name}</h3>
                  <p>{r.description}</p>
                  <div className="meta">
                    <span>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {formatMinutes(r.time_minutes)}
                    </span>
                    <span>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                      </svg>
                      Serves {r.servings}
                    </span>
                    <span>{r.level}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="pager" aria-label="Recipe pagination">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                aria-current={p === safePage ? "page" : undefined}
                onClick={() => goToPage(p)}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
            >
              Next →
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
