import Link from "next/link";
import { ArrowRight } from "./Icons";

type SectionHeadProps = {
  number: string;
  title: string;
  id?: string;
  href?: string;
  linkLabel?: string;
};

// "01" in mono, the section name in serif, and an optional link to the full page.
export function SectionHead({ number, title, id, href, linkLabel }: SectionHeadProps) {
  return (
    <header className="section-head">
      <span className="mono" aria-hidden="true">
        {number}
      </span>
      <h2 className="heading" id={id}>
        {title}
      </h2>
      {href && linkLabel && (
        <Link className="text-link" href={href}>
          {linkLabel}
          <ArrowRight />
        </Link>
      )}
    </header>
  );
}
