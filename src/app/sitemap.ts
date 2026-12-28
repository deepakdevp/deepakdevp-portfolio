import type { MetadataRoute } from "next";
import { about, baseURL, blog, home, resume, work } from "@/resources";
import { getBlogPosts, getProjects } from "@/utils/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  // Both lists are newest first.
  const posts = getBlogPosts();
  const projects = getProjects();

  const newestPost = posts[0]?.metadata.publishedAt;
  const newestProject = projects[0]?.metadata.publishedAt;
  const newest = [newestPost, newestProject].filter(Boolean).sort().at(-1);

  // A list page changes when its newest entry is published.
  const pages = [
    { path: home.path, lastModified: newest },
    { path: work.path, lastModified: newestProject },
    { path: blog.path, lastModified: newestPost },
    { path: about.path, lastModified: undefined },
    { path: resume.path, lastModified: undefined },
  ].map(({ path, lastModified }) => ({
    url: `${baseURL}${path === "/" ? "" : path}`,
    lastModified,
  }));

  const blogEntries = posts.map((post) => ({
    url: `${baseURL}${blog.path}/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const workEntries = projects.map((project) => ({
    url: `${baseURL}${work.path}/${project.slug}`,
    lastModified: project.metadata.publishedAt,
  }));

  return [...pages, ...blogEntries, ...workEntries];
}
