import { about, blog, work } from "./content";

// Canonical production origin. Used for metadata, the sitemap, robots and structured data.
export const baseURL = "https://www.deepakdevp.dev";

// Primary navigation, in order.
export const navigation = [
  { href: work.path, label: work.label },
  { href: blog.path, label: blog.label },
  { href: about.path, label: about.label },
];

// Profiles that are the same person, for structured data.
export const sameAs = [
  "https://github.com/deepakdevp",
  "https://www.linkedin.com/in/deepak-dev-panwar-166187135/",
  "https://x.com/DeepakDev2012",
];
