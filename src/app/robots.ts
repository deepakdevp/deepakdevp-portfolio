import type { MetadataRoute } from "next";
import { baseURL } from "@/resources";

export default function robots(): MetadataRoute.Robots {
  return {
    // Nothing is disallowed: the share images under /og have to stay crawlable.
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${baseURL}/sitemap.xml`,
  };
}
