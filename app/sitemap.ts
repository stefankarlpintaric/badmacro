import type { MetadataRoute } from "next";
import { site, releases } from "./catalog";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/releases", ...releases.map((item) => "/" + item.slug)].map((path) => ({
    url: site + path,
  }));
}
