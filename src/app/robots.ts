import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_META.baseUrl.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
