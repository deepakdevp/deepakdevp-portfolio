import Link from "next/link";
import { Contact } from "@/components/Contact";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ProjectCover, shortTitle } from "@/components/ProjectCover";
import { work } from "@/resources";
import { buildMetadata } from "@/utils/seo";
import { getProjectsInOrder } from "@/utils/utils";
import styles from "./work.module.scss";

export const metadata = buildMetadata({
  title: work.title,
  description: work.description,
  path: work.path,
});

export default function Work() {
  const projects = getProjectsInOrder();
  const featured = projects.filter((project) => project.metadata.featured);
  const sideProjects = projects.filter((project) => !project.metadata.featured);

  return (
    <>
      <div className="container">
        <header className="page-head">
          <p className="mono rise">{projects.length} projects</p>
          <h1 className="title rise" style={{ "--rise-delay": "60ms" } as React.CSSProperties}>
            {work.heading}
          </h1>
          <p className="lede rise" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
            {work.description}
          </p>
        </header>

        {featured.length > 0 && (
          <section aria-labelledby="case-studies-title">
            <h2 className={`mono ${styles.label}`} id="case-studies-title">
              Case studies
            </h2>
            <FeaturedProjects projects={featured} priority />
          </section>
        )}

        {sideProjects.length > 0 && (
          <section className={styles.side} aria-labelledby="side-projects-title">
            <h2 className={`mono ${styles.label}`} id="side-projects-title">
              Side projects
            </h2>
            <div className={styles.grid}>
              {sideProjects.map((project, index) => (
                <article key={project.slug} className={styles.card} data-reveal>
                  <div className={styles.cardCover}>
                    <ProjectCover
                      project={project}
                      index={String(featured.length + index + 1).padStart(2, "0")}
                      sizes="(max-width: 859px) 100vw, 640px"
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <p className="mono">
                      {project.metadata.publishedAt.slice(0, 4)}
                      {project.metadata.team[0] ? ` / ${project.metadata.team[0].role}` : ""}
                    </p>
                    <h3 className={styles.cardTitle}>
                      <Link href={`${work.path}/${project.slug}`}>
                        {shortTitle(project.metadata.title)}
                      </Link>
                    </h3>
                    <p className={`muted ${styles.cardText}`}>{project.metadata.summary}</p>
                    <ul className="tags">
                      {project.metadata.tags.slice(0, 5).map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      <Contact />
    </>
  );
}
