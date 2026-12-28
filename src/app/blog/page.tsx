import Link from "next/link";
import { Contact } from "@/components/Contact";
import { blog } from "@/resources";
import { formatDayMonth, formatMonth } from "@/utils/formatDate";
import { buildMetadata } from "@/utils/seo";
import { type ContentEntry, getBlogPosts } from "@/utils/utils";
import styles from "./writing.module.scss";

export const metadata = buildMetadata({
  title: blog.title,
  description: blog.description,
  path: blog.path,
});

// Posts by month, newest month first. The key is the "YYYY-MM" at the start of the date
// string, so a post never moves to another month in another time zone.
function groupByMonth(posts: ContentEntry[]) {
  const months = new Map<string, ContentEntry[]>();

  for (const post of posts) {
    const key = post.metadata.publishedAt.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), post]);
  }

  return [...months.entries()];
}

export default function Blog() {
  const posts = getBlogPosts();
  const months = groupByMonth(posts);

  return (
    <>
      <div className="container">
        <header className="page-head">
          <p className="mono rise">{posts.length} posts</p>
          <h1 className="title rise" style={{ "--rise-delay": "60ms" } as React.CSSProperties}>
            {blog.heading}
          </h1>
          <p className="lede rise" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
            {blog.description}
          </p>
        </header>

        <div className={styles.months}>
          {months.map(([key, monthPosts]) => (
            <section key={key} className={styles.month} aria-labelledby={`month-${key}`}>
              <h2 className={`mono ${styles.monthLabel}`} id={`month-${key}`}>
                {formatMonth(key)}
              </h2>
              <ul className={styles.posts}>
                {monthPosts.map((post) => (
                  <li key={post.slug} className={styles.post} data-reveal>
                    <time className={`mono ${styles.day}`} dateTime={post.metadata.publishedAt}>
                      {formatDayMonth(post.metadata.publishedAt)}
                    </time>
                    <div className={styles.postBody}>
                      <h3 className={styles.postTitle}>
                        <Link href={`${blog.path}/${post.slug}`}>{post.metadata.title}</Link>
                      </h3>
                      <p className={`muted ${styles.summary}`}>{post.metadata.summary}</p>
                      {post.metadata.tag && <p className="mono">{post.metadata.tag}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <Contact />
    </>
  );
}
