"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { featured, releases, time, type Track } from "@/app/catalog";
import { CampaignLink } from "./links";
import waveforms from "./waveforms.json";

function useListeningSession() {
  const audio = useRef<HTMLAudioElement>(null);
  const [active, setActive] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const [muted, setMuted] = useState(false);

  // Select the source within the user gesture, before calling play or seeking.
  function select(track: Track) {
    const el = audio.current!;
    if (active?.file !== track.file || el.error) {
      el.pause();
      el.src = "/signals/" + track.file;
      setActive(track);
      setPosition(0);
      setDuration(waveforms[track.file].seconds);
      setPlaying(false);
      setError(false);
    }
    return el;
  }

  async function toggle(track: Track) {
    const el = select(track);
    if (!el.paused) return el.pause();
    setError(false);
    try {
      await el.play();
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      if (el.getAttribute("src") === "/signals/" + track.file) setError(true);
    }
  }

  function seek(track: Track, to: number) {
    const el = select(track);
    if (!el.readyState) el.preload = "metadata";
    el.currentTime = to;
    setPosition(to);
  }

  function stop() {
    const el = audio.current!;
    el.pause();
    el.removeAttribute("src");
    el.load();
    setActive(null);
    setPlaying(false);
    setPosition(0);
    setError(false);
  }

  return {
    audio,
    active,
    playing,
    setPlaying,
    position,
    setPosition,
    duration,
    setDuration,
    error,
    setError,
    muted,
    setMuted,
    toggle,
    seek,
    stop,
  };
}

const Playback = createContext<ReturnType<typeof useListeningSession> | null>(null);

export function ListeningSession({ children }: { children: ReactNode }) {
  const session = useListeningSession();
  const { active } = session;
  const path = usePathname();
  const release = releases.find((item) => item.tracks.some((track) => track.file === active?.file));
  const inline =
    release &&
    (path === "/" + release.slug ||
      path === "/releases" ||
      (path === "/" && featured.includes(release)));
  return (
    <Playback.Provider value={session}>
      <audio
        ref={session.audio}
        muted={session.muted}
        preload="none"
        onPlay={() => session.setPlaying(true)}
        onPause={() => session.setPlaying(false)}
        onError={() => {
          session.setPlaying(false);
          session.setError(true);
        }}
        onLoadedMetadata={(e) => session.setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => session.setPosition(e.currentTarget.currentTime)}
        onEnded={session.stop}
      />
      {children}
      {active && release && !inline && (
        <aside className="dock wrap" aria-label="Now playing">
          <CampaignLink href={"/" + release.slug}>{active.title}</CampaignLink>
          <Player track={active} />
          <button onClick={session.stop} aria-label={`Stop ${active.title} and close player`}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 3l14 14M3 17 17 3" />
            </svg>
          </button>
        </aside>
      )}
    </Playback.Provider>
  );
}

export function Player({ track }: { track: Track }) {
  const session = useContext(Playback)!;
  const { toggle, muted, setMuted, seek } = session;
  const { peaks, seconds } = waveforms[track.file];
  const selected = session.active?.file === track.file;
  const playing = selected && session.playing;
  const position = selected ? session.position : 0;
  const duration = selected ? session.duration : seconds;
  return (
    <div className="player" role="group" aria-label={track.title + " by Bad Macro"}>
      <button
        className="play"
        type="button"
        onClick={() => toggle(track)}
        aria-label={(playing ? "Pause " : "Play ") + track.title}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
          <path
            d={
              playing
                ? "M5 4h5v16H5zM14 4h5v16h-5z"
                : "M6 3.6q0-1.5 1.4-.7l14 8.3q1.3.8 0 1.6l-14 8.3Q6 22 6 20.4Z"
            }
          />
        </svg>
      </button>
      {selected && session.error ? (
        <p role="alert">
          Playback failed.{" "}
          <a className="underline" href={"/signals/" + track.file}>
            Open audio file
          </a>
        </p>
      ) : (
        <>
          <div className="wave">
            <svg viewBox="0 0 288 44" preserveAspectRatio="none" aria-hidden="true">
              {peaks.map((height, i) => (
                <rect
                  key={i}
                  x={3 * i + 0.5}
                  y={22 - height / 2}
                  width="1.35"
                  height={height}
                  rx=".5"
                  fill={i / peaks.length < position / duration ? "var(--carbon)" : "currentColor"}
                />
              ))}
            </svg>
            {position > 0 && (
              <span className="playhead" style={{ left: (position / duration) * 100 + "%" }} />
            )}
            <input
              aria-label={"Seek in " + track.title}
              type="range"
              min={0}
              max={duration}
              step="1"
              value={position}
              aria-valuetext={time(position) + " of " + time(Math.round(duration))}
              onChange={(e) => seek(track, e.target.valueAsNumber)}
            />
          </div>
          <span className="clock">
            {time(position)} <span>/</span> {time(Math.round(duration))}
          </span>
          <button
            type="button"
            className="volume"
            onClick={() => setMuted(!muted)}
            aria-label={(muted ? "Unmute " : "Mute ") + track.title}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
              aria-hidden="true"
            >
              <path d="M3 9h4l5-4v14l-5-4H3z" />
              <path d={muted ? "M16 9l6 6m0-6-6 6" : "M16 9q3 3 0 6m3-9q6 6 0 12"} />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
