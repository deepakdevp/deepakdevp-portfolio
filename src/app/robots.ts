import type { MetadataRoute } from "next";
import { baseURL } from "@/resources";

export default function robots(): MetadataRoute.Robots {
  return {
    // /api/og serves the share images, so it has to stay crawlable.
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${baseURL}/sitemap.xml`,
  };
}
