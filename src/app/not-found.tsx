import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { blog, person, work } from "@/resources";
import styles from "./not-found.module.scss";

export const metadata: Metadata = {
  title: `Page not found – ${person.name}`,
  description: "This page does not exist.",
};

export default function NotFound() {
  return (
    <section className={`container ${styles.page}`} aria-labelledby="not-found-title">
      <p className={`rise ${styles.code}`} aria-hidden="true">
        404
      </p>
      <h1
        className="heading rise"
        id="not-found-title"
        style={{ "--rise-delay": "60ms" } as React.CSSProperties}
      >
        This page does not exist.
      </h1>
      <p className="lede rise" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
        The link may be old, or the page may have moved. These still work:
      </p>
      <ul
        className={`rise ${styles.links}`}
        style={{ "--rise-delay": "180ms" } as React.CSSProperties}
      >
        <li>
          <Link className="button" href="/">
            Home
            <span className="button-icon">
              <ArrowRight />
            </span>
          </Link>
        </li>
        <li>
          <Link className="text-link" href={work.path}>
            {work.label}
            <ArrowRight />
          </Link>
        </li>
        <li>
          <Link className="text-link" href={blog.path}>
            {blog.label}
            <ArrowRight />
          </Link>
        </li>
      </ul>
    </section>
  );
}
