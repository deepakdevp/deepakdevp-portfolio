import type { Metadata } from "next";
import { about, baseURL, home, person, sameAs } from "@/resources";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

// The share image of a page. They are drawn at build time by the route in `app/og`, one
// per page, under the page's own path; the home page is stored as "home".
export function ogImage(path: string) {
  return `/og${path === "/" ? "/home" : path}`;
}

export function absoluteUrl(path: string) {
  return `${baseURL}${path === "/" ? "" : path}`;
}

// Page metadata with a canonical link and share tags. Relative URLs resolve against
// `metadataBase`, which the root layout sets to the production origin.
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
}: PageMeta): Metadata {
  const shareImage = image || ogImage(path);
  // The drawn cards have a known size; a page's own picture does not.
  const drawn = image ? {} : { width: 1200, height: 630, type: "image/png" };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: person.name,
      locale: "en_US",
      images: [{ url: shareImage, alt: title, ...drawn }],
      ...(type === "article"
        ? { type: "article", publishedTime, authors: [absoluteUrl(about.path)] }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseURL}/#person`,
    name: person.name,
    url: baseURL,
    image: absoluteUrl(person.avatar),
    email: `mailto:${person.email}`,
    jobTitle: person.role,
    worksFor: { "@type": "Organization", name: person.employer },
    address: { "@type": "PostalAddress", addressLocality: "Tokyo", addressCountry: "JP" },
    sameAs,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseURL}/#website`,
    name: person.name,
    url: baseURL,
    description: home.description,
    author: { "@id": `${baseURL}/#person` },
  };
}

export function articleSchema({
  title,
  description,
  path,
  publishedAt,
  image,
}: {
  title: string;
  description: string;
  path: string;
  publishedAt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(image || ogImage(path)),
    ...(publishedAt ? { datePublished: publishedAt, dateModified: publishedAt } : {}),
    author: { "@type": "Person", "@id": `${baseURL}/#person`, name: person.name, url: baseURL },
  };
}
