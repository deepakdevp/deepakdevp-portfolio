import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/components/article.module.scss";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { CustomMDX } from "@/components/mdx";
import { TableOfContents } from "@/components/TableOfContents";
import { blog } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { articleSchema, buildMetadata } from "@/utils/seo";
import { extractToc } from "@/utils/toc";
import { getBlogPosts, readingMinutes } from "@/utils/utils";

type PageProps = { params: Promise<{ slug: string }> };

// Every post is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPosts().find((entry) => entry.slug === slug);
  if (!post) return {};

  return buildMetadata({
    title: post.metadata.title,
    description: post.metadata.summary,
    image: post.metadata.image,
    path: `${blog.path}/${post.slug}`,
    type: "article",
    publishedTime: post.metadata.publishedAt,
  });
}

export default async function Post({ params }: PageProps) {
  const { slug } = await params;
  const posts = getBlogPosts();
  const index = posts.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  // The list is newest first, so the newer post is the one before this one.
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const { title, summary, publishedAt, tag, image } = post.metadata;

  return (
    <article className="container">
      <JsonLd
        data={articleSchema({
          title,
          description: summary,
          path: `${blog.path}/${post.slug}`,
          publishedAt,
          image,
        })}
      />

      <header className={styles.head}>
        <Link className={`text-link rise ${styles.back}`} href={blog.path}>
          <ArrowLeft />
          All writing
        </Link>
        <p
          className={`mono rise ${styles.meta}`}
          style={{ "--rise-delay": "40ms" } as React.CSSProperties}
        >
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          {tag && (
            <>
              <span aria-hidden="true">/</span>
              <span>{tag}</span>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span>{readingMinutes(post.content)} min read</span>
        </p>
        <h1
          className={`rise ${styles.title}`}
          style={{ "--rise-delay": "80ms" } as React.CSSProperties}
        >
          {title}
        </h1>
        <p className="lede rise" style={{ "--rise-delay": "140ms" } as React.CSSProperties}>
          {summary}
        </p>
      </header>

      <div className={styles.body}>
        <div className="prose">
          <CustomMDX source={post.content} />
        </div>
        <TableOfContents items={extractToc(post.content)} />
      </div>

      {(older || newer) && (
        <nav className={styles.pager} aria-label="More writing">
          {older && (
            <Link className={styles.pagerLink} href={`${blog.path}/${older.slug}`}>
              <span className={`mono ${styles.pagerLabel}`}>
                <ArrowLeft />
                Older
              </span>
              <span className={styles.pagerTitle}>{older.metadata.title}</span>
            </Link>
          )}
          {newer && (
            <Link
              className={`${styles.pagerLink} ${styles.pagerNext}`}
              href={`${blog.path}/${newer.slug}`}
            >
              <span className={`mono ${styles.pagerLabel}`}>
                Newer
                <ArrowRight />
              </span>
              <span className={styles.pagerTitle}>{newer.metadata.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
