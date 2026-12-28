import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { shortTitle } from "@/components/ProjectCover";
import { SectionHead } from "@/components/SectionHead";
import { TokyoClock } from "@/components/TokyoClock";
import { about, blog, currently, home, openSource, person, work } from "@/resources";
import { groupByCompany } from "@/utils/experience";
import { formatDate } from "@/utils/formatDate";
import { buildMetadata, personSchema, websiteSchema } from "@/utils/seo";
import { getBlogPosts, getProjectsInOrder } from "@/utils/utils";
import styles from "./home.module.scss";

export const metadata = buildMetadata({
  title: home.title,
  description: home.description,
  path: home.path,
});

// The headline with one phrase set in italics.
function Headline() {
  const [before, after] = home.headline.split(home.headlineEmphasis);

  if (after === undefined) return <>{home.headline}</>;

  return (
    <>
      {before}
      <em>{home.headlineEmphasis}</em>
      {after}
    </>
  );
}

export default function Home() {
  const projects = getProjectsInOrder();
  const featured = projects.filter((project) => project.metadata.featured);
  const sideProjects = projects.filter((project) => !project.metadata.featured);
  const posts = getBlogPosts().slice(0, 5);
  const companies = groupByCompany(about.work.experiences).slice(0, 3);

  return (
    <>
      <JsonLd data={websiteSchema()} />
      <JsonLd data={personSchema()} />

      <section className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={`mono rise ${styles.eyebrow}`}>
            <span>{person.name}</span>
            <span aria-hidden="true">/</span>
            <span>{person.role}</span>
            <span aria-hidden="true">/</span>
            <span>{person.location}</span>
          </p>
          <h1 className="display rise" style={{ "--rise-delay": "60ms" } as React.CSSProperties}>
            <Headline />
          </h1>
          <p className="lede rise" style={{ "--rise-delay": "140ms" } as React.CSSProperties}>
            {home.subline}
          </p>
          <div
            className={`rise ${styles.actions}`}
            style={{ "--rise-delay": "200ms" } as React.CSSProperties}
          >
            <Link className="button" href={work.path}>
              Selected work
              <span className="button-icon">
                <ArrowRight />
              </span>
            </Link>
            <Link className="text-link" href={about.path}>
              About me
              <ArrowRight />
            </Link>
          </div>
        </div>

        <figure
          className={`rise ${styles.portrait}`}
          style={{ "--rise-delay": "160ms" } as React.CSSProperties}
        >
          <div className="bezel">
            <Image
              src={person.avatar}
              alt={`Illustrated portrait of ${person.name}`}
              width={720}
              height={900}
              sizes="(max-width: 899px) 280px, 360px"
              priority
            />
          </div>
          <span className={`seal ${styles.stamp}`} aria-hidden="true">
            DP
          </span>
          <figcaption className={`mono ${styles.caption}`}>
            <span>{person.location}</span>
            <span>
              <TokyoClock timeZone={person.timeZone} /> JST
            </span>
          </figcaption>
        </figure>
      </section>

      {currently.display && (
        <section className="container" aria-labelledby="now-title">
          <h2 className="visually-hidden" id="now-title">
            Now
          </h2>
          <dl className={styles.now} data-reveal>
            {currently.items.map((item) => (
              <div key={item.label} className={styles.nowItem}>
                <dt className="mono">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="container section" aria-labelledby="work-title">
        <SectionHead
          number="01"
          title="Selected work"
          id="work-title"
          href={work.path}
          linkLabel="All work"
        />
        <FeaturedProjects projects={featured} />

        {sideProjects.length > 0 && (
          <div className={styles.side}>
            <h3 className={`mono ${styles.sideLabel}`}>Side projects</h3>
            <ul className={styles.rows}>
              {sideProjects.map((project) => (
                <li key={project.slug} className={styles.row} data-reveal>
                  <h4 className={styles.rowTitle}>
                    <Link href={`${work.path}/${project.slug}`}>
                      {shortTitle(project.metadata.title)}
                    </Link>
                  </h4>
                  <p className={`muted ${styles.rowText}`}>{project.metadata.summary}</p>
                  <p className={`mono ${styles.rowMeta}`}>
                    {project.metadata.tags.slice(0, 3).join(" · ")}
                  </p>
                  <ArrowRight className={styles.rowArrow} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="container section" aria-labelledby="experience-title">
        <SectionHead
          number="02"
          title="Experience"
          id="experience-title"
          href={about.path}
          linkLabel="Full history"
        />
        <ul className={styles.rows}>
          {companies.map((company) => (
            <li key={company.company} className={`${styles.row} ${styles.jobRow}`} data-reveal>
              <h3 className={styles.rowTitle}>{company.company}</h3>
              <p className={`muted ${styles.rowText}`}>
                {company.roles.map((role) => role.role).join(" · ")}
              </p>
              <p className={`mono ${styles.rowMeta}`}>{company.location}</p>
              <p className={`mono ${styles.rowWhen}`}>{company.timeframe}</p>
            </li>
          ))}
        </ul>
      </section>

      {openSource.display && (
        <section className="container section" aria-labelledby="oss-title">
          <SectionHead number="03" title="Open source" id="oss-title" />
          <div className={styles.oss}>
            <div className={styles.ossIntro} data-reveal>
              <p className={styles.ossCount}>
                <span className={styles.ossNumber}>{openSource.mergedPullRequests}</span>
                <span className="mono">
                  merged pull requests
                  <br />
                  to {openSource.repo}
                </span>
              </p>
              <p className="muted">{openSource.description}</p>
              <ul className="tags">
                {openSource.areas.map((area) => (
                  <li key={area} className="tag">
                    {area}
                  </li>
                ))}
              </ul>
              <a
                className="text-link"
                href={openSource.pullRequestsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                All merged pull requests
                <ArrowUpRight />
              </a>
            </div>
            <ol className={styles.pulls} data-reveal>
              {openSource.highlights.map((pull) => (
                <li key={pull.number}>
                  <a
                    className={styles.pull}
                    href={pull.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="mono">#{pull.number}</span>
                    <span className={styles.pullTitle}>{pull.title}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="container section" aria-labelledby="writing-title">
        <SectionHead
          number="04"
          title="Writing"
          id="writing-title"
          href={blog.path}
          linkLabel="All writing"
        />
        <ul className={styles.rows}>
          {posts.map((post) => (
            <li key={post.slug} className={`${styles.row} ${styles.postRow}`} data-reveal>
              <time className={`mono ${styles.rowWhen}`} dateTime={post.metadata.publishedAt}>
                {formatDate(post.metadata.publishedAt, true)}
              </time>
              <h3 className={styles.postTitle}>
                <Link href={`${blog.path}/${post.slug}`}>{post.metadata.title}</Link>
              </h3>
              <p className={`mono ${styles.rowMeta}`}>{post.metadata.tag}</p>
              <ArrowRight className={styles.rowArrow} />
            </li>
          ))}
        </ul>
      </section>

      <Contact />
    </>
  );
}
