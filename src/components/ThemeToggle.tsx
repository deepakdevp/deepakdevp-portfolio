"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { type Theme, themeColors } from "@/resources/theme";
import styles from "./Header.module.scss";
import { ContrastIcon } from "./Icons";

function currentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

// The browser bar colour is declared once per system theme (see `viewport` in the root
// layout). A visitor's own choice can differ from the system's, so every tag is given the
// colour of the theme on screen.
function syncThemeColor(theme: Theme) {
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute("content", themeColors[theme]);
  }
}

function storedTheme(): Theme | null {
  try {
    const stored = localStorage.getItem("data-theme");
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

// The theme lives on <html data-theme>, set before paint by the inline script in the root
// layout. This button only flips it and remembers the choice, so it renders the same markup
// on the server and in the browser.
export function ThemeToggle() {
  const pathname = usePathname();
  // Set when the button is used on this page, for a browser that refuses storage.
  const chosen = useRef(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page can bring the tags back with their first values
  useEffect(() => {
    syncThemeColor(currentTheme());
  }, [pathname]);

  // Until the visitor chooses a theme the page follows the system's, also when that
  // changes while the page is open (a laptop that turns dark at sunset).
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (event: MediaQueryListEvent) => {
      if (chosen.current || storedTheme()) return;
      const next: Theme = event.matches ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      syncThemeColor(next);
    };
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    chosen.current = true;
    document.documentElement.setAttribute("data-theme", next);
    syncThemeColor(next);
    try {
      localStorage.setItem("data-theme", next);
    } catch {
      // Private browsing can refuse storage; the choice then lasts for this page only.
    }
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
    >
      <ContrastIcon />
    </button>
  );
}
