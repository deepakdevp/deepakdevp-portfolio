import Link from "next/link";
import { navigation, person, resume, social } from "@/resources";
import styles from "./Footer.module.scss";
import { ArrowUpRight } from "./Icons";
import { TokyoClock } from "./TokyoClock";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className="seal" aria-hidden="true">
            DP
          </span>
          <div>
            <p className={styles.name}>{person.name}</p>
            <p className="mono">
              {person.role}, {person.location}
            </p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.list}>
            <li>
              <Link className={styles.link} href="/">
                Home
              </Link>
            </li>
            {[...navigation, { href: resume.path, label: resume.label }].map((item) => (
              <li key={item.href}>
                <Link className={styles.link} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className={styles.list} aria-label="Elsewhere">
          {social.map((item) => {
            const external = item.link.startsWith("http");
            return (
              <li key={item.name}>
                <a
                  className={styles.link}
                  href={item.link}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.name}
                  <ArrowUpRight />
                </a>
              </li>
            );
          })}
        </ul>

        <p className={`mono ${styles.legal}`}>
          <span>
            © {year} {person.name}
          </span>
          <span>
            Tokyo <TokyoClock timeZone={person.timeZone} /> JST
          </span>
        </p>
      </div>
    </footer>
  );
}
