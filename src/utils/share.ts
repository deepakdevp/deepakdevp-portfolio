import { about, blog, home, resume, work } from "@/resources";
import { formatDate } from "./formatDate";
import { getBlogPosts, getProjects } from "./utils";

export type ShareCard = {
  // Where the image lives under /og, for example ["blog", "my-post"].
  path: string[];
  // The small line above the title.
  kicker: string;
  title: string;
  // A part of the title to set in italics, in the accent colour.
  emphasis?: string;
};

// One share image per page. The paths mirror the pages' own, with "home" for "/"
// (see `ogImage` in seo.ts).
export function shareCards(): ShareCard[] {
  const section = (path: string) => path.replace(/^\//, "");

  return [
    {
      path: ["home"],
      kicker: "Portfolio",
      title: home.headline,
      emphasis: home.headlineEmphasis,
    },
    { path: [section(about.path)], kicker: about.label, title: about.shareTitle },
    { path: [section(work.path)], kicker: work.label, title: work.shareTitle },
    { path: [section(blog.path)], kicker: blog.label, title: blog.shareTitle },
    { path: [section(resume.path)], kicker: resume.label, title: resume.shareTitle },
    ...getBlogPosts().map((post) => ({
      path: [section(blog.path), post.slug],
      kicker: `${blog.label} / ${formatDate(post.metadata.publishedAt)}`,
      title: post.metadata.title,
    })),
    ...getProjects().map((project) => ({
      path: [section(work.path), project.slug],
      kicker: project.metadata.featured ? `${work.label} / Case study` : work.label,
      title: project.metadata.title,
    })),
  ];
}
