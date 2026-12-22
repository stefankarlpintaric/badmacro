import { Catalog } from "@/components/site";
import { metadataFor } from "../seo";
export const metadata = metadataFor(
  "/releases",
  "Releases — Bad Macro",
  "Music by Bad Macro, including Glimmer, Lotus Flower and Corridors.",
);
export default function Releases() {
  return <Catalog />;
}
