import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { releases } from "../app/catalog.ts";

// Only read tracks explicitly listed in the catalogue. The original MP3s stay intact.
const sampleRate = 16000;
const windowSize = sampleRate / 8;

function waveform(file) {
  const pcm = execFileSync(
    process.env.FFMPEG || "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      "public/signals/" + file,
      "-ac",
      "1",
      "-ar",
      String(sampleRate),
      "-f",
      "s16le",
      "pipe:1",
    ],
    { maxBuffer: 64 * 1024 * 1024 },
  );
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length / 2);
  const levels = Array.from({ length: 96 }, (_, i) => {
    const center = Math.floor(((i + 0.5) * samples.length) / 96);
    const start = Math.max(0, center - windowSize / 2);
    const end = Math.min(samples.length, center + windowSize / 2);
    let sum = 0;
    for (let j = start; j < end; j++) sum += samples[j] ** 2;
    return Math.sqrt(sum / (end - start));
  });
  const peak = Math.max(...levels);
  if (!peak) throw new Error("No audio signal in " + file);
  return {
    seconds: samples.length / sampleRate,
    peaks: levels.map((level) => Math.max(2, Math.round(42 * (level / peak) ** 0.7))),
  };
}

const tracks = releases.flatMap((release) => release.tracks);
const entries = tracks.map(({ file }) => `  ${JSON.stringify(file)}: ${JSON.stringify(waveform(file))}`);
writeFileSync("components/waveforms.json", "{\n" + entries.join(",\n") + "\n}\n");
