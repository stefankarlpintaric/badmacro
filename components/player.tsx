"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { glimmer, time } from "@/app/catalog";
import { CampaignLink } from "./links";
import peaks from "./glimmer-wave.json";

function useGlimmer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(glimmer.tracks[0].seconds);
  const [error, setError] = useState(false);
  const [muted, setMuted] = useState(false);

  async function toggle() {
    const el = audio.current!;
    if (!el.paused) return el.pause();
    if (error) el.load();
    setError(false);
    try {
      await el.play();
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setError(true);
    }
  }

  function seek(to: number) {
    const el = audio.current!;
    if (!el.readyState) el.preload = "metadata";
    el.currentTime = to;
    setPosition(to);
  }

  function stop() {
    audio.current!.pause();
    seek(0);
    setError(false);
  }

  return {
    audio,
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

const Playback = createContext<ReturnType<typeof useGlimmer> | null>(null);

export function ListeningSession({ children }: { children: ReactNode }) {
  const track = useGlimmer();
  const path = usePathname();
  const showDock =
    !["/", "/glimmer", "/releases"].includes(path) &&
    (track.playing || track.position > 0 || track.error);
  return (
    <Playback.Provider value={track}>
      <audio
        ref={track.audio}
        muted={track.muted}
        src="/signals/Glimmer.mp3"
        preload="none"
        onPlay={() => track.setPlaying(true)}
        onPause={() => track.setPlaying(false)}
        onError={() => {
          track.setPlaying(false);
          track.setError(true);
        }}
        onLoadedMetadata={(e) => track.setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => track.setPosition(e.currentTarget.currentTime)}
        onEnded={track.stop}
      />
      {children}
      {showDock && (
        <aside className="dock wrap" aria-label="Now playing">
          <CampaignLink href="/glimmer">Glimmer</CampaignLink>
          <Player />
          <button onClick={track.stop} aria-label="Stop Glimmer and close player">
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

export function Player() {
  const { playing, position, duration, toggle, muted, setMuted, seek, error } = useContext(Playback)!;
  return (
    <div className="player" role="group" aria-label="Glimmer by Bad Macro">
      <button
        className="play"
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause Glimmer" : "Play Glimmer"}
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
      {error ? (
        <p role="alert">
          Playback failed.{" "}
          <a className="underline" href="/signals/Glimmer.mp3">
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
              aria-label="Seek in Glimmer"
              type="range"
              min={0}
              max={duration}
              step="1"
              value={position}
              aria-valuetext={time(position) + " of " + time(Math.round(duration))}
              onChange={(e) => seek(e.target.valueAsNumber)}
            />
          </div>
          <span className="clock">
            {time(position)} <span>/</span> {time(Math.round(duration))}
          </span>
          <button
            type="button"
            className="volume"
            onClick={() => setMuted(!muted)}
            aria-label={muted ? "Unmute" : "Mute"}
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
