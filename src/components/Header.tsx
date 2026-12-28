"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.scss";
import { ThemeToggle } from "./ThemeToggle";

type HeaderProps = {
  name: string;
  items: { href: string; label: string }[];
};

// A client component, because it marks the current page. Its text comes in as props: importing
// the content file here would send all of the site's copy to the browser.
export function Header({ name, items }: HeaderProps) {
  const pathname = usePathname() ?? "/";

  return (
    <header className={styles.header}>
      <nav className={styles.pill} aria-label="Main">
        {/* The name starts with the letters on the seal, so voice control can "click DP". */}
        <Link
          href="/"
          className={styles.home}
          aria-label={`DP, ${name}, home`}
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <span className="seal" aria-hidden="true">
            DP
          </span>
        </Link>
        <ul className={styles.links}>
          {items.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <span className={styles.divider} aria-hidden="true" />
        <ThemeToggle />
      </nav>
    </header>
  );
}
