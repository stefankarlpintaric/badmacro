import { site } from "./catalog";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: site + "/sitemap.xml" };
}
