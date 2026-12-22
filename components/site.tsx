import Image from "next/image";
import { profiles, releases, status, type Release } from "@/app/catalog";
import { CampaignLink } from "./links";

export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
    >
      <path d="M3 13 13 3M3 3h10v10" />
    </svg>
  );
}

function Brand() {
  return (
    <CampaignLink href="/" className="brand">
      <svg
        aria-hidden="true"
        viewBox="0 0 48 44"
        width="44"
        height="42"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={15 + i * 4.5}
            cy="22"
            rx="9"
            ry="20"
            transform={`rotate(28 ${15 + i * 4.5} 22)`}
          />
        ))}
      </svg>
      Bad Macro
    </CampaignLink>
  );
}

export function Header() {
  return (
    <header className="mast wrap">
      <Brand />
      <nav aria-label="Main">
        <CampaignLink href="/releases">Releases</CampaignLink>
        <CampaignLink href="/about">About</CampaignLink>
        <span className="socials">
          <a href={profiles.Instagram} aria-label="Instagram">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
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
        </span>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap">
      <div className="foot">
        <Brand />
        <nav aria-label="Follow Bad Macro">
          {Object.entries(profiles).map(([name, url]) => (
            <a key={url} href={url}>
              {name} <Arrow />
            </a>
          ))}
          <CampaignLink href="/about#contact">Contact</CampaignLink>
        </nav>
      </div>
    </footer>
  );
}

export function Cover({ release, large = false }: { release: Release; large?: boolean }) {
  return (
    <Image
      src={`/art/${release.slug}.webp`}
      alt={large ? release.alt : ""}
      width={1000}
      height={1000}
      priority={large}
      sizes={large ? "(max-width: 760px) 85vw, 42vw" : "128px"}
      className="cover"
    />
  );
}

export function Stores({ release }: { release: Release }) {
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

export function Catalog({ home = false }: { home?: boolean }) {
  const Heading = home ? "h2" : "h1";
  return (
    <section className="catalog wrap" id="releases">
      <Heading>Releases</Heading>
      {releases.map((release) => (
        <article key={release.slug} className="record">
          <CampaignLink className="record-title" href={"/" + release.slug}>
            <Cover release={release} />
            <span>
              <span className="label">{status(release)}</span>
              <span className="name">{release.title}</span>
            </span>
          </CampaignLink>
          <Stores release={release} />
          <CampaignLink className="detail" href={"/" + release.slug}>
            {release.title} details <Arrow />
          </CampaignLink>
        </article>
      ))}
    </section>
  );
}

export function Artist({ home = false }: { home?: boolean }) {
  const Heading = home ? "h2" : "h1";
  return (
    <section className="artist wrap">
      <Heading className="label">{home ? "About" : "Bad Macro"}</Heading>
      <div>
        <p>
          Bad Macro makes electronic songs in Toronto. A quiet voice moves through quick, fractured drums
          and the sounds of the world outside.
        </p>
        {home ? (
          <CampaignLink className="underline-link" href="/about">
            About Bad Macro <Arrow />
          </CampaignLink>
        ) : (
          <div id="contact">
            <h2 className="label">Contact</h2>
            <p>
              For press, bookings and collaborations, message{" "}
              <a className="underline-link" href={profiles.Instagram}>
                @bad.macro <Arrow />
              </a>{" "}
              on Instagram.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
