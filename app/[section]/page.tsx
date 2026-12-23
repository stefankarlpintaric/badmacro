import { notFound } from "next/navigation";
import { CampaignLink } from "@/components/links";
import { Cover, Stores, Arrow, TrackList } from "@/components/site";
import { releases, site, status, profiles, glimmer } from "../catalog";
import { metadataFor } from "../seo";

type Props = { params: Promise<{ section: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return releases.map((release) => ({ section: release.slug }));
}

async function resolve({ params }: Props) {
  const { section } = await params;
  return releases.find((item) => item.slug === section) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const release = await resolve(props);
  return metadataFor(
    "/" + release.slug,
    release.title + " — Bad Macro",
    release.description,
    release.slug,
  );
}

export default async function ReleasePage(props: Props) {
  const release = await resolve(props);
  const recording = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: release.title,
    byArtist: { "@id": site + "/#artist" },
    url: site + "/" + release.slug,
    image: site + "/art/" + release.slug + ".webp",
    datePublished: release.date,
    sameAs: Object.values(release.links),
  };
  return (
    <article className="release spread wrap">
      <Cover release={release} large />
      <div className="liner">
        <p className="label">{status(release)}</p>
        <h1>{release.title}</h1>
        <TrackList release={release} />
        <Stores release={release} />
        {release === glimmer && (
          <div className="notes">
            <blockquote>“The rain isn’t coming.”</blockquote>
            <p>{release.description}</p>
          </div>
        )}
        {release === glimmer && <p className="credit">Written, sung and produced by Bad Macro</p>}
        <div className="more">
          <a href={profiles.YouTube}>
            Follow on YouTube <Arrow />
          </a>
          <CampaignLink href="/releases">
            All releases <Arrow internal />
          </CampaignLink>
        </div>
      </div>
      {release.tracks.length === 1 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(recording) }}
        />
      )}
    </article>
  );
}
