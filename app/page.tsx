import Image from "next/image";
import { Artist, Catalog, Portrait } from "@/components/site";
import flyover from "@/assets/flyover.png";
import { metadataFor } from "./seo";

export const metadata = metadataFor(
  "/",
  "Bad Macro — Electronic music from Toronto",
  "Listen to Glimmer, the forthcoming single from Bad Macro. Explore Lotus Flower and Corridors.",
);

export default function Home() {
  return (
    <div className="home wrap">
      <h1 className="sr-only">Bad Macro</h1>
      <Image
        className="panorama"
        src={flyover}
        sizes="92vw"
        quality={90}
        loading="eager"
        alt="A person carries a bucket between vegetable plots planted along a raised motorway amid rows of apartment blocks."
      />
      <Catalog home />
      <Portrait home />
      <Artist home />
    </div>
  );
}
