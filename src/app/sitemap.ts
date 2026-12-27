import type { MetadataRoute } from "next"
import { SITE_URL } from "@/data/site"
import { chapters } from "@/mamak/menu"
export default function sitemap(): MetadataRoute.Sitemap {
  const domain = SITE_URL
  const paths = ["/", ...chapters.map(({ id }) => "/" + id), "/classic", "/resume"]
  return domain ? paths.map((path) => ({ url: new URL(path, domain).href })) : []
}
