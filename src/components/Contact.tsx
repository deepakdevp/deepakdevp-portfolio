import { contact, person } from "@/resources";
import styles from "./Contact.module.scss";
import { ArrowUpRight } from "./Icons";

// The closing block of a page: one clear way to reach him, two quieter ones.
export function Contact() {
  if (!contact.display) return null;

  return (
    <section className={`container section ${styles.contact}`} aria-labelledby="contact-title">
      <div className={styles.inner} data-reveal>
        <h2 className="heading" id="contact-title">
          {contact.title}
        </h2>
        <p className="lede">{contact.description}</p>
        <a className={styles.email} href={`mailto:${person.email}`}>
          <span>{person.email}</span>
          <ArrowUpRight />
        </a>
        <ul className={styles.options}>
          {contact.options.map((option) => (
            <li key={option.name}>
              <a className="text-link" href={option.link} target="_blank" rel="noopener noreferrer">
                {option.name}
                <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
