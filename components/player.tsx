"use client";

import { useRef, useState } from "react";
import peaks from "./glimmer-wave.json";

function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(201.53);
  const [error, setError] = useState(false);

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

  return (
    <div>
      <div className="player" role="group" aria-label="Glimmer by Bad Macro">
        <audio
          ref={audio}
          src="/signals/Glimmer.mp3"
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setPlaying(false);
            setError(true);
          }}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            setPlaying(false);
          }}
        />
        <button type="button" onClick={toggle} aria-label={playing ? "Pause Glimmer" : "Play Glimmer"}>
          <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true">
            <path
              d={
                playing
                  ? "M5 4h5v16H5zM14 4h5v16h-5z"
                  : "M6 3.6q0-1.5 1.4-.7l14 8.3q1.3.8 0 1.6l-14 8.3Q6 22 6 20.4Z"
              }
            />
          </svg>
        </button>
        <div className="wave">
          <svg viewBox="0 0 288 44" preserveAspectRatio="none" aria-hidden="true">
            {peaks.map((p, i) => (
              <rect
                key={i}
                x={3 * i}
                y={22 - p / 2}
                width="1.6"
                height={p}
                rx=".8"
                fill={i / peaks.length < position / duration ? "var(--amber)" : "currentColor"}
              />
            ))}
          </svg>
          <input
            aria-label="Seek in Glimmer"
            type="range"
            min={0}
            max={duration}
            step="1"
            value={position}
            aria-valuetext={time(position) + " of " + time(Math.round(duration))}
            onChange={(e) => {
              const el = audio.current!;
              if (!el.readyState) el.preload = "metadata";
              el.currentTime = e.target.valueAsNumber;
              setPosition(e.target.valueAsNumber);
            }}
          />
        </div>
        <span className="clock">
          {time(position)} <span>/</span> {time(Math.round(duration))}
        </span>
      </div>
      {error && (
        <p role="alert">
          Playback failed. Try again or{" "}
          <a className="underline" href="/signals/Glimmer.mp3">
            open the audio file
          </a>
          .
        </p>
      )}
    </div>
  );
}
