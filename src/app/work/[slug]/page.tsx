import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/components/article.module.scss";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { CustomMDX } from "@/components/mdx";
import { ProjectCover, shortTitle } from "@/components/ProjectCover";
import { TableOfContents } from "@/components/TableOfContents";
import { work } from "@/resources";
import { articleSchema, buildMetadata } from "@/utils/seo";
import { extractToc } from "@/utils/toc";
import { getProjectsInOrder } from "@/utils/utils";

type PageProps = { params: Promise<{ slug: string }> };

// Every case study is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectsInOrder().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectsInOrder().find((entry) => entry.slug === slug);
  if (!project) return {};

  return buildMetadata({
    title: project.metadata.title,
    description: project.metadata.summary,
    image: project.metadata.image || project.metadata.images[0],
    path: `${work.path}/${project.slug}`,
    type: "article",
    publishedTime: project.metadata.publishedAt,
  });
}

function linkLabel(link: string) {
  try {
    return new URL(link).hostname.endsWith("github.com") ? "Source on GitHub" : "Visit site";
  } catch {
    return "Visit site";
  }
}

export default async function Project({ params }: PageProps) {
  const { slug } = await params;
  const projects = getProjectsInOrder();
  const index = projects.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { title, summary, publishedAt, tags, team, link, image, images } = project.metadata;

  return (
    <article className="container">
      <JsonLd
        data={articleSchema({
          title,
          description: summary,
          path: `${work.path}/${project.slug}`,
          publishedAt,
          image: image || images[0],
        })}
      />

      <header className={styles.head}>
        <Link className={`text-link rise ${styles.back}`} href={work.path}>
          <ArrowLeft />
          All work
        </Link>
        <p
          className={`mono rise ${styles.meta}`}
          style={{ "--rise-delay": "40ms" } as React.CSSProperties}
        >
          <span>{publishedAt.slice(0, 4)}</span>
          {team[0] && (
            <>
              <span aria-hidden="true">/</span>
              <span>{team[0].role}</span>
            </>
          )}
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
        <ul
          className="tags rise"
          style={{ "--rise-delay": "180ms" } as React.CSSProperties}
          aria-label="Stack"
        >
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        {link && (
          <a
            className={`button rise ${styles.actions}`}
            style={{ "--rise-delay": "220ms" } as React.CSSProperties}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {linkLabel(link)}
            <span className="button-icon">
              <ArrowUpRight />
            </span>
          </a>
        )}
      </header>

      {/* Projects without a screenshot skip the cover: a drawn one would only repeat the title. */}
      {images.length > 0 && (
        <div
          className={`rise ${styles.cover}`}
          style={{ "--rise-delay": "240ms" } as React.CSSProperties}
        >
          <ProjectCover
            project={project}
            index={String(index + 1).padStart(2, "0")}
            sizes="(max-width: 1200px) 100vw, 1120px"
            priority
          />
        </div>
      )}

      <div className={styles.body}>
        <div className="prose">
          <CustomMDX source={project.content} />
        </div>
        <TableOfContents items={extractToc(project.content)} />
      </div>

      {next && next.slug !== project.slug && (
        <nav className={styles.pager} aria-label="More work">
          <Link
            className={`${styles.pagerLink} ${styles.pagerNext} ${styles.pagerOnly}`}
            href={`${work.path}/${next.slug}`}
          >
            <span className={`mono ${styles.pagerLabel}`}>
              Next project
              <ArrowRight />
            </span>
            <span className={styles.pagerTitle}>{shortTitle(next.metadata.title)}</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
