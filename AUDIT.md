# Bad Macro website review

Reviewed main at a3e3a35 against https://www.badmacro.com/ on 22 December 2026. The apex redirects to www. The deployed list, corridor, type and routes match the source. The live Spotify and Apple Music pages return placeholder text. The deployed Glimmer page exposes the full MP3.

## Inventory

- Home has no h1 or player. At 1126 × 849 the Glimmer link starts around y=798. At 390 × 844 it starts around y=1170 behind two sections of placeholders. There is no direct listening destination in the first view.
- Music (Apple Music, Spotify, YouTube), Booking (Inquiries, Availability, Contact) and System (Updates, Archive, Process) have placeholder indexes and detail routes. The repeated arrows have no action. Signals lists four working native audio pages. All 18 pages inherit generic metadata. No canonical, sitemap, structured data, share art or site icon.
- Both .png images are JPEGs. Home requests quality 100 from a 7376 × 3412, 5.6 MB source. The 1024 × 576 alternate is unused. Two display fonts compete with Impact. Dark red on black and the dense columns make reading harder. The native audio controls and real links are worth preserving in spirit.
- Public signals contains Glimmer.mp3 (identical to the supplied four-minute recording), the-lifted-wip.mp3, fried-chips.mp3 and lotus-flower-final.mp3. These remain public by direct URL. Review exposure before launch, especially the WIP. A published title does not establish that the archive file is the master.
- Next App Router, TypeScript, Tailwind, standard Vercel build. No analytics found. The baseline build succeeds. The install reports dependency advisories that need a separate review.

## Decisions and implementation plan

1. Use the approved square Glimmer JPEG from the cover conversation. Adapt its framing to the viewport. Keep the ember unobstructed. Pair a quiet wordmark with the serif seen in the campaign films. Put user-initiated playback above the fold, using the already public recording. Keep the full ending.
2. Replace the two catch-all templates with home, releases, per-release pages and about. Retire placeholders via explicit redirects. Hold Visuals out of navigation while Rain, Stone, Birds and Canvas are campaign variants awaiting publication decisions. Route inquiries to the public artist Instagram.
3. The official [YouTube channel](https://www.youtube.com/@badmacromusic) links [Instagram](https://www.instagram.com/bad.macro/) and [Corridors](https://music.amazon.ca/albums/B0GZSYW3ML). Both tracks match [Apple Music](https://music.apple.com/ca/artist/bad-macro/1896357137), which also lists Lotus Flower. Use published links for these singles. Treat Glimmer as forthcoming. No verified date, store links for Glimmer, Spotify artist, Topic channel, public email or official video found.
4. Add per-page metadata, social assets, canonical www links, semantic controls and motion preferences. Verify desktop and mobile, audio, routes, accessibility and build before preview. Keep main untouched.
