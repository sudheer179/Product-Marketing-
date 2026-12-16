import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/projects", "/tools", "/plan", "/contact", "/privacy", "/terms", "/disclaimer", ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
