import type { MetadataRoute } from "next";
import { products, services, site } from "@/lib/site";
import { guides } from "@/lib/guides";
import { categories, tools } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/projects", "/guides", "/apps/flowcanvas", "/apps/searchdesk", "/apps/biodata", "/apps/signqr", "/tools", "/plan", "/contact", "/privacy", "/terms", "/disclaimer", ...services.map((s) => `/services/${s.slug}`), ...tools.map((t) => `/tools/${t.slug}`), ...categories.map((c) => `/tools/category/${c.slug}`), ...products.map((p) => `/projects/${p.slug}`), ...guides.map((g) => `/guides/${g.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
