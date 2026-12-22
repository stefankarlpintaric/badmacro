import type { Metadata } from "next";
import { site } from "./catalog";

export function metadataFor(
  path: string,
  title: string,
  description: string,
  card = "artist",
): Metadata {
  const url = site + path;
  const images = [{ url: site + "/art/" + card + "-share.jpg", width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Bad Macro", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
