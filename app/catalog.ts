export const site = "https://www.badmacro.com";

export const profiles = {
  YouTube: "https://www.youtube.com/@badmacromusic",
  Instagram: "https://www.instagram.com/bad.macro/",
  "Apple Music": "https://music.apple.com/ca/artist/bad-macro/1896357137",
};

type Store = "Apple Music" | "Spotify" | "Amazon Music" | "YouTube";

export type Release = {
  slug: string;
  title: string;
  kind: "Single" | "EP" | "Album";
  date?: string;
  alt: string;
  description: string;
  tracks: { title: string; seconds: number }[];
  links: Partial<Record<Store, string>>;
};

export const glimmer: Release = {
  slug: "glimmer",
  title: "Glimmer",
  kind: "Single",
  alt: "A single ember on the tip of a charred branch in a blue-grey forest",
  description:
    "A voice waits for rain over a restless breakbeat. Halfway through Glimmer, the drums fall away and the birds keep singing.",
  tracks: [{ title: "Glimmer", seconds: 201.53 }],
  links: {},
};

export const releases: Release[] = [
  glimmer,
  {
    slug: "lotus-flower",
    title: "Lotus Flower",
    kind: "Single",
    date: "2026-05-11",
    alt: "A bird beats its wings in a blur of blue-grey light, its feet gripping a dark branch",
    description: "Listen to Lotus Flower, a single by Bad Macro released on 11 May 2026.",
    tracks: [{ title: "Lotus Flower", seconds: 294 }],
    links: { "Apple Music": "https://music.apple.com/ca/album/lotus-flower-single/1896462673" },
  },
  {
    slug: "corridors",
    title: "Corridors",
    kind: "Single",
    date: "2026-05-08",
    alt: "A lone figure walking down a white corridor lit by circles of light",
    description: "Two tracks by Bad Macro. Fried Chips opens Corridors, followed by The Lifted.",
    tracks: [
      { title: "Fried Chips", seconds: 359 },
      { title: "The Lifted", seconds: 195 },
    ],
    links: {
      "Apple Music": "https://music.apple.com/ca/album/corridors-single/1896357377",
      "Amazon Music": "https://music.amazon.ca/albums/B0GZSYW3ML",
    },
  },
];

export function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export function status(release: Release) {
  if (!release.date) return "Forthcoming " + release.kind.toLowerCase();
  return (
    release.kind +
    " · " +
    new Date(release.date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
  );
}
