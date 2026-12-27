import type { MetadataRoute } from "next";
import { baseURL, routes as routesConfig } from "@/resources";
import { getPosts } from "@/utils/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts(["src", "app", "blog", "posts"]);
  const projects = getPosts(["src", "app", "work", "projects"]);

  const newest = (items: { metadata: { publishedAt: string } }[]) =>
    items
      .map((item) => item.metadata.publishedAt)
      .sort()
      .at(-1);

  // A list page changes when its newest entry is published.
  const lastModified: Record<string, string | undefined> = {
    "/": newest([...posts, ...projects]),
    "/blog": newest(posts),
    "/work": newest(projects),
  };

  const pages = Object.entries(routesConfig)
    .filter(([, enabled]) => enabled)
    .map(([route]) => ({
      url: `${baseURL}${route === "/" ? "" : route}`,
      lastModified: lastModified[route],
    }));

  const blogEntries = posts.map((post) => ({
    url: `${baseURL}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const workEntries = projects.map((post) => ({
    url: `${baseURL}/work/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  return [...pages, ...blogEntries, ...workEntries];
}
