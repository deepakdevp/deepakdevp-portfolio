import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn: string;
};

export type ContentMetadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  images: string[];
  tag?: string;
  tags: string[];
  team: Team[];
  link?: string;
  featured: boolean;
};

export type ContentEntry = {
  slug: string;
  metadata: ContentMetadata;
  content: string;
};

// Some posts open with "# Title", repeating the frontmatter title that the page already
// prints as its h1. That line is dropped; any other opening heading stays.
function withoutTitleHeading(content: string, title: string) {
  const match = content.match(/^\s*#[ \t]+(.+?)[ \t]*\r?\n/);
  if (!match || match[1].trim().toLowerCase() !== title.trim().toLowerCase()) return content;
  return content.slice(match[0].length);
}

// Dates are kept as "YYYY-MM-DD" strings. YAML turns an unquoted date into a `Date`, so
// that is put back into a string. Anything else stops the build and names the file.
function isoDate(value: unknown, filePath: string) {
  const text =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "").trim();
  const [, year, month, day] = text.match(/^(\d{4})-(\d{2})-(\d{2})$/) ?? [];

  // The calendar is asked only whether the day exists (no month 13, no 30 February). The
  // string itself is what the site keeps and prints.
  const exists =
    year !== undefined &&
    new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).toISOString().slice(0, 10) ===
      text;

  if (!exists) {
    throw new Error(
      `${path.basename(filePath)}: publishedAt must be a date such as 2026-03-08, found "${text}"`,
    );
  }
  return text;
}

function readEntry(filePath: string): ContentEntry {
  const { data, content } = matter(fs.readFileSync(filePath, "utf-8"));
  const title: string = data.title || "";

  return {
    slug: path.basename(filePath, path.extname(filePath)),
    content: withoutTitleHeading(content, title),
    metadata: {
      title,
      publishedAt: isoDate(data.publishedAt, filePath),
      summary: data.summary || "",
      image: data.image || "",
      images: data.images || [],
      tag: data.tag || "",
      tags: data.tags || [],
      team: data.team || [],
      link: data.link || "",
      featured: Boolean(data.featured),
    },
  };
}

// Newest first. Dates are ISO strings, so comparing the strings orders them.
function readDirectory(...segments: string[]): ContentEntry[] {
  const dir = path.join(process.cwd(), ...segments);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => path.extname(file) === ".mdx")
    .map((file) => readEntry(path.join(dir, file)))
    .sort(
      (a, b) =>
        b.metadata.publishedAt.localeCompare(a.metadata.publishedAt) ||
        a.slug.localeCompare(b.slug),
    );
}

export function getBlogPosts() {
  return readDirectory("src", "app", "blog", "posts");
}

export function getProjects() {
  return readDirectory("src", "app", "work", "projects");
}

// The order the site shows projects in: featured case studies, then side projects.
export function getProjectsInOrder() {
  const projects = getProjects();
  return [
    ...projects.filter((project) => project.metadata.featured),
    ...projects.filter((project) => !project.metadata.featured),
  ];
}

// Rough reading time at 220 words a minute, code included.
export function readingMinutes(content: string) {
  const words = content.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
