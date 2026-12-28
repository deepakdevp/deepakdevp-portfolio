"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, person } from "@/resources";
import styles from "./Header.module.scss";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className={styles.header}>
      <nav className={styles.pill} aria-label="Main">
        <Link
          href="/"
          className={styles.home}
          aria-label={`${person.name}, home`}
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <span className="seal" aria-hidden="true">
            DP
          </span>
        </Link>
        <ul className={styles.links}>
          {navigation.map((item) => {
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
