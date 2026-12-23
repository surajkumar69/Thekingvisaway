import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_META.domain}/sitemap.xml`,
  };
}
