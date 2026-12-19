"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SocialShare from "@/components/SocialShare";

export default function Footer() {
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "?") {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setShortcutsOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <footer>
        <div className="wrap cols">
          <div>
            <b>Tasty Plate</b>
            <p style={{ margin: "6px 0 0", maxWidth: "20rem" }}>
              Easy home recipes — mostly Western food, plus favourites from
              around the world.
            </p>
            <SocialShare compact label="Share with friends" />
          </div>
          <div>
            <b
              style={{
                fontSize: "1rem",
                fontFamily: "var(--font-sans), sans-serif",
                fontWeight: 700,
              }}
            >
              Categories
            </b>
            <ul>
              <li>
                <Link href="/?category=Breakfast#recipes">Breakfast</Link>
              </li>
              <li>
                <Link href="/?category=Mains#recipes">Main Dishes</Link>
              </li>
              <li>
                <Link href="/?category=Desserts#recipes">Desserts</Link>
              </li>
              <li>
                <Link href="/?category=Healthy#recipes">Healthy</Link>
              </li>
              <li>
                <Link href="/?category=Quick#recipes">Quick &amp; Easy</Link>
              </li>
            </ul>
          </div>
          <div>
            <b
              style={{
                fontSize: "1rem",
                fontFamily: "var(--font-sans), sans-serif",
                fontWeight: 700,
              }}
            >
              Tasty Plate
            </b>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <b
              style={{
                fontSize: "1rem",
                fontFamily: "var(--font-sans), sans-serif",
                fontWeight: 700,
              }}
            >
              Good to know
            </b>
            <ul>
              <li>New recipes added regularly</li>
              <li>
                <button
                  className="footlink"
                  type="button"
                  onClick={() => setShortcutsOpen(true)}
                >
                  Keyboard shortcuts
                </button>
              </li>
              <li>Simple words, clear steps</li>
              <li>Normal shop ingredients</li>
            </ul>
          </div>
        </div>
        <div
          className="wrap"
          style={{
            marginTop: 20,
            paddingTop: 16,
            borderTop: "1px solid var(--line)",
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <span>© 2026 Tasty Plate. All rights reserved.</span>
          <span>
            <Link href="/privacy">Privacy Policy</Link> ·{" "}
            <Link href="/contact">Contact</Link>
          </span>
        </div>
      </footer>

      {shortcutsOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShortcutsOpen(false);
          }}
        >
          <div className="modal">
            <h2>Keyboard shortcuts</h2>
            <p>Quick ways to get around Tasty Plate.</p>
            <ul className="sc-list">
              <li>
                <kbd>Ctrl K</kbd>
                <span>Quick find (search recipes &amp; pages)</span>
              </li>
              <li>
                <kbd>?</kbd>
                <span>Show or hide these shortcuts</span>
              </li>
              <li>
                <kbd>Esc</kbd>
                <span>Close open dialogs</span>
              </li>
            </ul>
            <div className="modal-actions">
              <button
                className="btn"
                type="button"
                onClick={() => setShortcutsOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
