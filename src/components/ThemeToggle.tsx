"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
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

// The theme lives on <html data-theme>, set before paint by the inline script in the root
// layout. This button only flips it and remembers the choice, so it renders the same markup
// on the server and in the browser.
export function ThemeToggle() {
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new page can bring the tags back with their first values
  useEffect(() => {
    syncThemeColor(currentTheme());
  }, [pathname]);

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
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
