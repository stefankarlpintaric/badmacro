import { Artist } from "@/components/site";
import { metadataFor } from "../seo";
export const metadata = metadataFor(
  "/about",
  "About — Bad Macro",
  "Electronic songs from Toronto. About Bad Macro and contact for press, bookings and collaborations.",
);
export default function About() {
  return <Artist />;
}
