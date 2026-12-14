import type { MetadataRoute } from "next"
import { SITE_URL } from "@/data/site"
export default function sitemap(): MetadataRoute.Sitemap {
  const domain = SITE_URL
  return domain ? ["/", "/classic", "/resume"].map((path) => ({ url: new URL(path, domain).href })) : []
}
