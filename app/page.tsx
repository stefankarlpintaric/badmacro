import Image from "next/image";
import { Arrow, Artist, Catalog } from "@/components/site";
import { CampaignLink } from "@/components/links";
import { Player } from "@/components/player";
import { glimmer, status } from "./catalog";
import { metadataFor } from "./seo";

export const metadata = metadataFor(
  "/",
  "Bad Macro — Electronic music from Toronto",
  "Listen to Glimmer, the forthcoming single from Bad Macro. Explore Lotus Flower, Corridors and more.",
);

export default function Home() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="title">
        <div className="scene">
          <Image
            src="/art/glimmer.webp"
            alt={glimmer.alt}
            fill
            priority
            sizes="(max-width: 760px) 110vh, 104vw"
            quality={90}
          />
        </div>
        <div className="intro">
          <p className="label lit">{status(glimmer)}</p>
          <h1 id="title">{glimmer.title}</h1>
          <p className="lyric">The rain isn’t coming.</p>
          <Player />
          <CampaignLink href="/glimmer" className="underline-link">
            Release details <Arrow />
          </CampaignLink>
        </div>
        <a href="#releases" className="down" aria-label="Scroll to releases">
          <svg
            width="22"
            height="28"
            viewBox="0 0 22 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
          >
            <path d="M11 1v24m-8-8 8 8 8-8" />
          </svg>
        </a>
      </section>
      <Catalog home />
      <Artist home />
    </>
  );
}
