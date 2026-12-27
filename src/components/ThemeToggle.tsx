"use client";

import { ContrastIcon } from "./Icons";
import styles from "./Header.module.scss";

// The theme lives on <html data-theme>, set before paint by the inline script in the root
// layout. This button only flips it and remembers the choice, so it renders the same markup
// on the server and in the browser.
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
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
