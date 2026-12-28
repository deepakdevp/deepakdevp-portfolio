import type { TocItem } from "@/utils/toc";
import styles from "./article.module.scss";

// "On this page", beside a post or case study on wide screens. Short pages get none.
export function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 3) return null;

  return (
    <nav className={styles.toc} aria-labelledby="toc-title">
      <h2 className={`mono ${styles.tocTitle}`} id="toc-title">
        On this page
      </h2>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a className={styles.tocLink} href={`#${item.id}`}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
