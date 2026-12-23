# Bad Macro

An independent electronic music site built with Next.js App Router, TypeScript and Tailwind. [Audit and migration plan](AUDIT.md).

## Run locally

Use npm ci, then npm run dev. If macOS reports Watchpack EMFILE or fails to discover pages, use WATCHPACK_POLLING=true npm run dev. Stop the development server before running npm run build. Run npm run lint and npx tsc --noEmit as separate checks. Use npm start to review the production build.

The production domain redirects to www.badmacro.com. Keep the canonical origin in app/catalog.ts aligned with Vercel. Push feature branches for preview. Reserve main for approved releases.

## Add music

- Update app/catalog.ts. Each slug generates its own page, metadata, discography entry and sitemap URL. Supply a square web image under public/art using the slug with .webp, plus a 1200 × 630 JPEG named with the slug and -share.jpg. Check slugs against existing routes. List releases in reverse chronological order.
- Use only confirmed destination URLs and public dates. Without a date the page says forthcoming. On release day add the ISO date, store URLs and any official video, and update the home description and editorial feature. Verify artist and recording separately. Keep the dedicated YouTube channel in profiles even if a distributed recording uses a Topic URL.
- Set each track's title and exact MP3 filename in app/catalog.ts. Files live in public/signals. The artist confirmed all four tracks for playback, including The Lifted under its original the-lifted-wip.mp3 filename. Glimmer.mp3 contains GlimmerMaster.mp3.
- After changing audio, run `node --experimental-strip-types scripts/waveforms.mjs` with Node 22.6+ and FFmpeg on PATH or set FFMPEG to its executable path. Commit components/waveforms.json with the change. The script measures durations and samples mono RMS in 125 ms windows centred in 96 equal sections. Building and running the site require no audio tools.
- Glimmer uses the 3000 × 3000 campaign JPEG. Lotus Flower uses the artist-supplied 1254 × 1254 bird artwork. Corridors uses its Apple Music cover. Confirm art and public audio availability before adding releases.
- When a film is approved, replace the visuals route's notFound call with the gallery. Start with one poster, descriptive title, credits and a captioned, click-to-play film. Link it from the corresponding release, navigation and sitemap. Until then the route returns 404.

## Identity

Keep the original PNGs in assets. The home grid in app/globals.css places the entire flyover above the music on wider screens and the entire square portrait above it through 760 px. Next Image generates responsive copies. Keep text, links and controls on paper, outside the images. Use the full square for the avatar, Apple touch icon and browser icon. Check the window in a circular crop.

Use Helvetica Neue, Helvetica or Arial, flush left with sentence case for labels. Keep durations monospaced. Type is carbon #242827 on warm ivory #e5e2d8, with concrete #a8a79e for fine rules. Keep photographs still and reserve movement for player feedback. The player in the shared layout keeps the same audio element through client-side navigation. Pages without an inline player show transport controls when a listening session is in progress.

Keep individual release covers square and independent of the artist photographs. For share cards, set Bad Macro and the optional release title on the left, with a 550 px square portrait or sleeve inset 40 px on the right. Use a 1200 × 630 px ivory background.

## Campaign measurement

Use /glimmer?utm_source=instagram&utm_medium=social&utm_campaign=glimmer&utm_content=rain for the Rain edit. Change only utm_content for the other creative variants. CampaignLink carries the standard campaign keys internally. Canonicals and outbound store links stay clean.

No tracking SDK or cookies are added. If analytics is enabled later, start with aggregate landing visits by campaign and creative. Count first actual playback, 30 seconds played, outbound listening clicks by provider and follow clicks separately. Use the release slug and provider, avoid personal identifiers and raw query strings, and report playback and store clicks per landing visit separately. An outbound click cannot confirm a stream.
