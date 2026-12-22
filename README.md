# Bad Macro

An independent electronic music site built with Next.js App Router, TypeScript and Tailwind. [Audit and migration plan](AUDIT.md).

## Run locally

Use npm ci, then npm run dev. If macOS reports Watchpack EMFILE or fails to discover pages, use WATCHPACK_POLLING=true npm run dev. Stop the development server before running npm run build. Run npm run lint and npx tsc --noEmit as separate checks. Use npm start to review the production build.

The production domain redirects to www.badmacro.com. Keep the canonical origin in app/catalog.ts aligned with Vercel. Push feature branches for preview. Reserve main for approved releases.

## Add music

- Update app/catalog.ts. Each slug generates its own page, metadata, discography entry and sitemap URL. Supply a square web image under public/art using the slug with .webp, plus a 1200 × 630 JPEG named with the slug and -share.jpg. Check slugs against existing routes. List releases in reverse chronological order.
- Use only confirmed destination URLs and public dates. Without a date the page says forthcoming. On release day add the ISO date, store URLs and any official video, and update the home description and editorial feature. Verify artist and recording separately. Keep the dedicated YouTube channel in profiles even if a distributed recording uses a Topic URL.
- The Glimmer page and home play the original four-minute public file on request. For a new master update the source and initial duration in components/player.tsx and replace components/glimmer-wave.json. The graph samples mono RMS in 125 ms windows centred in 96 equal sections, normalized to 2–42 px with a 0.7 exponent. Do not replace archived masters in place.
- The campaign art is a web derivative of the 3000 × 3000 Glimmer JPEG. The two previous single covers were retrieved via their respective Apple Music listings and are identical. Confirm art and public audio availability before launch. The older MP3s remain in public/signals and are accessible directly. Hiding links does not restrict access.
- When a film is approved, replace the visuals route's notFound call with the gallery. Start with one poster, descriptive title, credits and a captioned, click-to-play film. Link it from the corresponding release, navigation and sitemap. Until then the route returns 404.

## Identity

The mark uses five offset ellipses. Use the standalone app/icon.svg or public/art/avatar.png on small surfaces. Keep the wordmark and mark together on larger surfaces. Allow at least half a mark of clear space. Use Geist for body and navigation, medium capitals at 0.195 em tracking for the artist, Instrument Serif for release titles. Keep the campaign lyric in sentence case.

Global tokens are in app/globals.css. Use ink #090e13, paper #f5f4ee and silver #c8d0d6. Reserve amber #ffb16c for the ember, player progress, hover and focus. Gutters scale from 24 px to 6vw with a 128 px maximum, reducing to 18 px on narrow phones. Keep surfaces unboxed. Build new scenes around one light source, with real photographic grain and room for the type.

| Surface | Working size | Composition |
| --- | --- | --- |
| Cover | 3000 × 3000 | Untouched square master, sRGB. Derive a WebP for the site. |
| Desktop | 2560 × 1440 | Subject in the right third. Leave the left two fifths quiet. |
| YouTube banner | 2560 × 1440 | Keep wordmark and light inside the central 1546 × 423 area. Check TV and phone crops. |
| Avatar | 1024 × 1024 | Export the standalone mark from SVG. Check the circular crop at 32 px. |
| Instagram feed | 1080 × 1350 | One frame, small wordmark, one release line. |
| Reel, story, Canvas source | 1080 × 1920 | Place the light above centre. Keep type clear of top and bottom controls. Keep Canvas free of promotional text. |
| Sharing | 1200 × 630 | Solid ink on the left for artist and title, square art on the right. |

For the next photography brief, frame one warm reflection on cold water at night. Capture both horizontal and vertical originals, with no identifiable performer. Keep future single imagery independent of the ember.

## Campaign measurement

Use /glimmer?utm_source=instagram&utm_medium=social&utm_campaign=glimmer&utm_content=rain for the Rain edit. Change only utm_content for the other creative variants. CampaignLink carries the standard campaign keys internally. Canonicals and outbound store links stay clean.

No tracking SDK or cookies are added. If analytics is enabled later, start with aggregate landing visits by campaign and creative. Count first actual playback, 30 seconds played, outbound listening clicks by provider and follow clicks separately. Use the release slug and provider, avoid personal identifiers and raw query strings, and report playback and store clicks per landing visit separately. An outbound click cannot confirm a stream.
