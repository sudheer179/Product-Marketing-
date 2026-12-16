import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";
import { categories, tools } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/projects", "/tools", "/plan", "/contact", "/privacy", "/terms", "/disclaimer", ...services.map((s) => `/services/${s.slug}`), ...tools.map((t) => `/tools/${t.slug}`), ...categories.map((c) => `/tools/category/${c.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
