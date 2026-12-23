import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/destinations",
    "/countries",
    "/success-stories",
    "/reviews",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
  ];

  return routes.map((route) => ({
    url: `${SITE_META.domain}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" || route === "/services" || route === "/destinations" ? 0.9 : 0.7,
  }));
}
