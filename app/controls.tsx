"use client";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useState, useRef } from "react";
import { animate } from "motion/mini";
export function Controls({
  fr,
  route,
  nav,
}: {
  fr: boolean;
  route: string;
  nav: React.ReactNode;
}) {
  const [open, set] = useState(false),
    btn = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="controls flex items-center gap-5"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          btn.current?.focus();
        }
      }}
    >
      <div className="languages flex gap-2">
        <a href={"/en" + route} lang="en" aria-current={!fr}>
          EN
        </a>
        <span>/</span>
        <a href={"/fr" + route} lang="fr" aria-current={fr}>
          FR
        </a>
      </div>
      <button
        className="theme"
        aria-label={fr ? "Changer de thème" : "Switch theme"}
        onClick={() => {
          const d = document.documentElement.dataset;
          d.theme = d.theme === "light" ? "dark" : "light";
          try {
            localStorage.theme = d.theme;
          } catch {}
        }}
      >
        <Sun size={18} />
        <Moon size={18} />
      </button>
      <button
        ref={btn}
        className="menu"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <div className="popup" onClick={() => set(false)}>
          {nav}
        </div>
      )}
    </div>
  );
}
export function Field() {
  function shift(node: HTMLElement, over: boolean) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      animate(
        node,
        { transform: over ? "scale(1.025) translateY(-4px)" : "scale(1)" },
        { duration: 1.2, ease: "easeOut" },
      );
  }
  return (
    <div
      aria-hidden
      className="terrain"
      onPointerEnter={(e) => shift(e.currentTarget, true)}
      onPointerLeave={(e) => shift(e.currentTarget, false)}
    >
      <picture>
        <source media="(max-width: 820px)" srcSet="/terrain-sm.webp" />
        {/* The art-directed picture is precompressed in two sizes. */}
        <img
          src="/terrain.webp"
          fetchPriority="high"
          alt=""
          width="1900"
          height="1200"
        />
      </picture>
    </div>
  );
}
