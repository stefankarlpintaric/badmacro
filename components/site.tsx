import Image from "next/image";
import { featured, profiles, releases, status, type Release } from "@/app/catalog";
import windowPhoto from "@/assets/window.png";
import { CampaignLink } from "./links";
import { Player } from "./player";

export function Arrow({ internal = false }: { internal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d={internal ? "M1 9h15M10 3l6 6-6 6" : "M3 15 15 3M4 3h11v11"} />
    </svg>
  );
}

export function Header() {
  return (
    <header className="mast wrap">
      <CampaignLink href="/" className="brand">
        Bad Macro
      </CampaignLink>
      <nav aria-label="Main">
        <CampaignLink href="/releases">Music</CampaignLink>
        <CampaignLink href="/about">About</CampaignLink>
        <CampaignLink href="/about#contact">Contact</CampaignLink>
      </nav>
      <div className="socials">
        <a href={profiles.Spotify} aria-label="Spotify">
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="currentColor" />
            <g fill="none" stroke="var(--paper)" strokeLinecap="round">
              <path d="M5.1 8.4c4.1-1.3 10.1-1.1 14 1.2" strokeWidth="2.2" />
              <path d="M5.9 12.1c4-1.2 8.5-.9 12 1.2" strokeWidth="1.9" />
              <path d="M6.6 15.6c3.6-1 7.1-.7 10.1 1.1" strokeWidth="1.5" />
            </g>
          </svg>
        </a>
        <a href={profiles.Instagram} aria-label="Instagram">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.8" cy="6.2" r="1.2" stroke="none" fill="currentColor" />
          </svg>
        </a>
        <a href={profiles.YouTube} aria-label="YouTube">
          <svg width="23" height="20" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M1 5Q1.3 2.6 4 2.3Q12 1.6 20 2.3Q22.7 2.6 23 5Q24 10 23 15Q22.7 17.4 20 17.7Q12 18.4 4 17.7Q1.3 17.4 1 15Q0 10 1 5M10 6.2V13.8L16.4 10Z"
            />
          </svg>
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap">
      <CampaignLink href="/" className="brand">
        Bad Macro
      </CampaignLink>
      <nav aria-label="Follow Bad Macro">
        {Object.entries(profiles).map(([name, url]) => (
          <a key={url} href={url}>
            {name} <Arrow />
          </a>
        ))}
      </nav>
    </footer>
  );
}

export function Cover({
  release,
  large = false,
  compact = false,
}: {
  release: Release;
  large?: boolean;
  compact?: boolean;
}) {
  return (
    <Image
      src={`/art/${release.slug}.webp`}
      alt={large ? release.alt : ""}
      width={1000}
      height={1000}
      priority={large}
      loading="eager"
      quality={90}
      sizes={
        large
          ? "(max-width: 760px) 92vw, 46vw"
          : compact
            ? "(max-width: 1100px) 104px, 8vw"
            : "(max-width: 760px) 26vw, 16vw"
      }
      className="cover"
    />
  );
}

export function Stores({ release }: { release: Release }) {
  if (!Object.keys(release.links).length) return null;
  return (
    <div className="stores">
      {Object.entries(release.links).map(([name, url]) => (
        <a key={url} href={url} aria-label={`Listen to ${release.title} on ${name}`}>
          {name} <Arrow />
        </a>
      ))}
    </div>
  );
}

export function TrackList({ release }: { release: Release }) {
  if (release.tracks.length === 1) return <Player track={release.tracks[0]} />;
  return (
    <ol className="tracks" aria-label={release.title + " track listing"}>
      {release.tracks.map((track) => (
        <li key={track.file}>
          {track.title}
          <Player track={track} />
        </li>
      ))}
    </ol>
  );
}

export function Catalog({ home = false }: { home?: boolean }) {
  const selection = home ? featured : releases;
  return (
    <section className={home ? "featured" : "catalog wrap"} id="releases" aria-label="Music">
      {!home && (
        <div className="catalog-heading">
          <h1>Releases</h1>
          <a href={profiles.Spotify}>
            Follow on Spotify <Arrow />
          </a>
        </div>
      )}
      {selection.map((release) => (
        <article key={release.slug} className="record">
          <CampaignLink className="record-title" href={"/" + release.slug}>
            <Cover release={release} compact={home} />
            <div>
              <h2>{release.title}</h2>
              <p>{status(release)}</p>
            </div>
          </CampaignLink>
          <TrackList release={release} />
          <div className="record-actions">
            <CampaignLink className="detail" href={"/" + release.slug}>
              <span>
                View release<span className="sr-only"> for {release.title}</span>
              </span>
              <Arrow internal />
            </CampaignLink>
            <Stores release={release} />
          </div>
        </article>
      ))}
      {home && (
        <CampaignLink className="all-releases" href="/releases">
          All releases <Arrow internal />
        </CampaignLink>
      )}
    </section>
  );
}

export function Portrait({ home = false }: { home?: boolean }) {
  return (
    <Image
      src={windowPhoto}
      className="portrait"
      alt="A single room glows among rows of weathered blue-green balconies. A sheet dries beside a small greenhouse."
      priority={!home}
      loading="eager"
      sizes="(max-width:760px) 92vw, 46vw"
      quality={90}
    />
  );
}

export function Artist({ home = false }: { home?: boolean }) {
  if (home)
    return (
      <section className="artist-note">
        <h2 className="label">About</h2>
        <p>Bad Macro makes electronic songs in Toronto.</p>
        <CampaignLink className="text-link" href="/about">
          About Bad Macro <Arrow internal />
        </CampaignLink>
      </section>
    );

  return (
    <article className="artist spread wrap">
      <Portrait />
      <div className="liner">
        <h1>Bad Macro</h1>
        <p>
          Bad Macro makes electronic songs in Toronto. A quiet voice moves through quick, fractured drums
          and the sounds of the world outside.
        </p>
        <div id="contact">
          <h2>Press, bookings &amp; collaborations</h2>
          <a className="text-link" href={profiles.Instagram}>
            @bad.macro <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}
