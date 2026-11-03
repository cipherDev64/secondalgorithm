import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { work } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...work.map((w) => `/work/${w.slug}`), ...services.map((s) => `/services/${s.slug}`), "/privacy", "/terms"];
  return paths.map((p) => ({ url: new URL(p, site.url).toString() }));
}
