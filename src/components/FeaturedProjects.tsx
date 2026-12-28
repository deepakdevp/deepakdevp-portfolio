import Link from "next/link";
import { work } from "@/resources";
import type { ContentEntry } from "@/utils/utils";
import styles from "./FeaturedProjects.module.scss";
import { ArrowRight } from "./Icons";
import { ProjectCover } from "./ProjectCover";

type FeaturedProjectsProps = {
  projects: ContentEntry[];
  // Load the first cover eagerly when the list opens the page.
  priority?: boolean;
};

// The case studies as alternating rows: screenshot on one side, text on the other.
// Each row is one link, through the title.
export function FeaturedProjects({ projects, priority = false }: FeaturedProjectsProps) {
  return (
    <div className={styles.features}>
      {projects.map((project, index) => (
        <article key={project.slug} className={styles.feature} data-reveal>
          <div className={styles.featureMedia}>
            <ProjectCover
              project={project}
              index={String(index + 1).padStart(2, "0")}
              sizes="(max-width: 859px) 100vw, 640px"
              priority={priority && index === 0}
            />
          </div>
          <div className={styles.featureBody}>
            <p className="mono">
              {project.metadata.publishedAt.slice(0, 4)}
              {project.metadata.team[0] ? ` / ${project.metadata.team[0].role}` : ""}
            </p>
            <h3 className={styles.featureTitle}>
              <Link href={`${work.path}/${project.slug}`}>{project.metadata.title}</Link>
            </h3>
            <p className="muted">{project.metadata.summary}</p>
            <ul className="tags">
              {project.metadata.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
            <span className={`text-link ${styles.featureMore}`} aria-hidden="true">
              Read the case study
              <ArrowRight />
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
