import type { NextConfig } from "next";
import { profiles } from "./app/catalog";

const routes: Record<string, string> = {
  "/music": "/releases",
  "/music/apple-music": profiles["Apple Music"],
  "/music/youtube": profiles.YouTube,
  "/music/spotify": profiles.Spotify,
  "/booking": "/about#contact",
  "/booking/:topic(inquiries|availability|contact)": "/about#contact",
  "/signals": "/releases",
  "/signals/glimmer": "/glimmer",
  "/signals/:track(the-lifted-wip|fried-chips)": "/corridors",
  "/signals/lotus-flower-final": "/lotus-flower",
  "/system": "/about",
  "/system/:topic(updates|archive)": "/releases",
  "/system/process": "/about",
};

const config: NextConfig = {
  devIndicators: false,
  images: { qualities: [75, 90] },
  async redirects() {
    return Object.entries(routes).map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default config;
