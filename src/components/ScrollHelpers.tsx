"use client";

import { useEffect, useRef } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function ScrollHelpers() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        if (barRef.current) {
          barRef.current.style.width = `${pct}%`;
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        id="scroll-progress"
        aria-hidden="true"
        style={{ width: "0%" }}
      />
      <ThemeToggle />
      <button
        id="toTop"
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
