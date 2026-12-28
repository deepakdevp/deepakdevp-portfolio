import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { TokyoClock } from "@/components/TokyoClock";
import { about, person, resume, social } from "@/resources";
import { groupByCompany } from "@/utils/experience";
import { buildMetadata, personSchema } from "@/utils/seo";
import styles from "./about.module.scss";

export const metadata = buildMetadata({
  title: about.title,
  description: about.description,
  path: about.path,
});

export default function About() {
  const companies = groupByCompany(about.work.experiences);
  const links = [
    ...(about.calendar.display ? [{ name: "Book a call", link: about.calendar.link }] : []),
    ...social,
  ];

  return (
    <>
      <JsonLd data={personSchema()} />
      <div className={`container ${styles.layout}`}>
        <aside className={`rise ${styles.aside}`}>
          <div className={`bezel ${styles.portrait}`}>
            <Image
              src={person.avatar}
              alt={`Illustrated portrait of ${person.name}`}
              width={480}
              height={480}
              sizes="(max-width: 899px) 160px, 240px"
              priority
            />
          </div>
          <dl className={styles.facts}>
            <div>
              <dt className="mono">Based in</dt>
              <dd>{person.location}</dd>
            </div>
            <div>
              <dt className="mono">Local time</dt>
              <dd>
                <TokyoClock timeZone={person.timeZone} /> JST
              </dd>
            </div>
            <div>
              <dt className="mono">Languages</dt>
              <dd>{person.languages.join(", ")}</dd>
            </div>
          </dl>
          <ul className={styles.links}>
            <li>
              <Link className="text-link" href={resume.path}>
                {resume.label}
                <ArrowRight />
              </Link>
            </li>
            {links.map((item) => (
              <li key={item.name}>
                <a
                  className="text-link"
                  href={item.link}
                  {...(item.link.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.name}
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.main}>
          <header className={styles.head}>
            <p className="mono rise">{about.label}</p>
            <h1 className="title rise" style={{ "--rise-delay": "60ms" } as React.CSSProperties}>
              {person.name}
            </h1>
            <p className="lede rise" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
              {person.role} at {person.employer}, {person.location}.
            </p>
          </header>

          {about.intro.display && (
            <section
              className={`rise ${styles.intro}`}
              style={{ "--rise-delay": "180ms" } as React.CSSProperties}
              aria-label={about.intro.title}
            >
              {about.intro.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </section>
          )}

          {about.work.display && (
            <section className={styles.block} aria-labelledby="experience">
              <h2 className={`heading ${styles.blockTitle}`} id="experience">
                {about.work.title}
              </h2>
              <div className={styles.companies}>
                {companies.map((company) => (
                  <article key={company.company} className={styles.company} data-reveal>
                    <p className={`mono ${styles.when}`}>{company.timeframe}</p>
                    <div className={styles.companyBody}>
                      <h3 className={styles.companyName}>{company.company}</h3>
                      {company.roles.map((role) => (
                        <div key={`${role.role}-${role.timeframe}`} className={styles.role}>
                          <p className={styles.roleTitle}>
                            <span>{role.role}</span>
                            <span className="mono">
                              {[company.roles.length > 1 ? role.timeframe : null, role.location]
                                .filter(Boolean)
                                .join(" / ")}
                            </span>
                          </p>
                          <ul className={styles.achievements}>
                            {role.achievements.map((achievement) => (
                              <li key={achievement.slice(0, 40)}>{achievement}</li>
                            ))}
                          </ul>
                          {role.stack && (
                            <ul className="tags" aria-label="Stack">
                              {role.stack.map((item) => (
                                <li key={item} className="tag">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {about.studies.display && (
            <section className={styles.block} aria-labelledby="education">
              <h2 className={`heading ${styles.blockTitle}`} id="education">
                {about.studies.title}
              </h2>
              {about.studies.institutions.map((institution) => (
                <div key={institution.name} className={styles.entry} data-reveal>
                  <h3 className={styles.companyName}>{institution.name}</h3>
                  <p>{institution.description}</p>
                  <p className="muted">{institution.detail}</p>
                </div>
              ))}
            </section>
          )}

          {about.certifications.display && (
            <section className={styles.block} aria-labelledby="certifications">
              <h2 className={`heading ${styles.blockTitle}`} id="certifications">
                {about.certifications.title}
              </h2>
              <ul className={styles.certs} data-reveal>
                {about.certifications.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <span className="mono">
                      {item.issuer} / {item.date}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {about.technical.display && (
            <section className={styles.block} aria-labelledby="skills">
              <h2 className={`heading ${styles.blockTitle}`} id="skills">
                {about.technical.title}
              </h2>
              <dl className={styles.skills} data-reveal>
                {about.technical.skills.map((group) => (
                  <div key={group.title}>
                    <dt className="mono">{group.title}</dt>
                    <dd>
                      <ul className="tags">
                        {group.items.map((item) => (
                          <li key={item} className="tag">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
      <Contact />
    </>
  );
}
