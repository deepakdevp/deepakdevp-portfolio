import Link from "next/link";
import { ArrowLeft } from "@/components/Icons";
import { PrintButton } from "@/components/PrintButton";
import { about, baseURL, openSource, person, resume, social } from "@/resources";
import { groupByCompany } from "@/utils/experience";
import { buildMetadata } from "@/utils/seo";
import styles from "./resume.module.scss";

export const metadata = buildMetadata({
  title: resume.title,
  description: resume.description,
  path: resume.path,
});

// An address as it reads on paper: no scheme, no "www.", no closing slash.
function printable(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

// The résumé, built from the same content as the About page. On screen it follows the
// site; printed (or saved as PDF from the print dialog) it is a plain two-page document.
export default function Resume() {
  const companies = groupByCompany(about.work.experiences);
  const profiles = social.filter((item) => item.name === "LinkedIn" || item.name === "GitHub");
  const contacts = [
    { name: "Email", text: person.email, link: `mailto:${person.email}` },
    { name: "Website", text: printable(baseURL), link: baseURL },
    ...profiles.map((item) => ({ name: item.name, text: printable(item.link), link: item.link })),
  ];

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.head}>
        <p className="mono rise">{resume.label}</p>
        <h1
          className={`title rise ${styles.name}`}
          style={{ "--rise-delay": "60ms" } as React.CSSProperties}
        >
          {person.name}
        </h1>
        <p
          className={`lede rise ${styles.role}`}
          style={{ "--rise-delay": "120ms" } as React.CSSProperties}
        >
          {person.role} at {person.employer}, {person.location}
        </p>
        <ul
          className={`rise ${styles.contacts}`}
          style={{ "--rise-delay": "180ms" } as React.CSSProperties}
          aria-label="Contact"
        >
          {contacts.map((item) => (
            <li key={item.name}>
              <span className="mono">{item.name}</span>
              <a className={styles.contact} href={item.link}>
                {item.text}
              </a>
            </li>
          ))}
        </ul>
        <div
          className={`rise ${styles.actions}`}
          style={{ "--rise-delay": "240ms" } as React.CSSProperties}
        >
          <PrintButton />
          <Link className="text-link" href={about.path}>
            <ArrowLeft />
            {about.label}
          </Link>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="resume-summary">
        <h2 className={styles.label} id="resume-summary">
          Summary
        </h2>
        <p className={styles.summary}>{resume.summary}</p>
      </section>

      <section
        className={`${styles.section} ${styles.experience}`}
        aria-labelledby="resume-experience"
      >
        <h2 className={styles.label} id="resume-experience">
          {about.work.title}
        </h2>
        <div className={styles.companies}>
          {companies.map((company) => (
            <article key={company.company} className={styles.company}>
              <div className={styles.line}>
                <h3 className={styles.companyName}>{company.company}</h3>
                <span className="mono">{company.timeframe}</span>
              </div>
              {company.roles.map((role) => (
                <div key={`${role.role}-${role.timeframe}`} className={styles.position}>
                  <div className={styles.line}>
                    <p className={styles.positionTitle}>{role.role}</p>
                    <span className="mono">
                      {[company.roles.length > 1 ? role.timeframe : null, role.location]
                        .filter(Boolean)
                        .join(" / ")}
                    </span>
                  </div>
                  <ul className={styles.bullets}>
                    {role.achievements.map((achievement) => (
                      <li key={achievement.slice(0, 40)}>{achievement}</li>
                    ))}
                  </ul>
                  {role.stack && (
                    <p className={styles.stack}>
                      <span className="mono">Stack</span> {role.stack.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>

      {openSource.display && (
        <section className={styles.section} aria-labelledby="resume-open-source">
          <h2 className={styles.label} id="resume-open-source">
            Open source
          </h2>
          <div className={styles.company}>
            <div className={styles.line}>
              <h3 className={styles.companyName}>{openSource.project}</h3>
              <a className={`mono ${styles.contact} ${styles.repo}`} href={openSource.url}>
                {printable(openSource.url)}
              </a>
            </div>
            <p className={styles.text}>{openSource.description}</p>
            <ul className={styles.bullets}>
              <li>
                {openSource.mergedPullRequests} merged pull requests, across{" "}
                {openSource.areas.join(", ").toLowerCase()}.
              </li>
              {openSource.highlights.map((item) => (
                <li key={item.number}>
                  {item.title} (#{item.number}).
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={styles.section} aria-labelledby="resume-education">
        <h2 className={styles.label} id="resume-education">
          {about.studies.title}
        </h2>
        <div className={styles.companies}>
          {about.studies.institutions.map((institution) => (
            <div key={institution.name} className={styles.company}>
              <h3 className={styles.companyName}>{institution.name}</h3>
              <p className={styles.text}>{institution.description}</p>
              <p className={styles.text}>{institution.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="resume-certifications">
        <h2 className={styles.label} id="resume-certifications">
          {about.certifications.title}
        </h2>
        <ul className={styles.rows}>
          {about.certifications.items.map((item) => (
            <li key={item.name} className={styles.line}>
              <span>{item.name}</span>
              <span className="mono">
                {item.issuer} / {item.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="resume-skills">
        <h2 className={styles.label} id="resume-skills">
          {about.technical.title}
        </h2>
        <dl className={styles.skills}>
          {about.technical.skills.map((group) => (
            <div key={group.title}>
              <dt className="mono">{group.title}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
          <div>
            <dt className="mono">Languages</dt>
            <dd>{person.languages.join(", ")}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
