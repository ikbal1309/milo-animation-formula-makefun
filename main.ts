// Scene-Locked: The Milo Animation Formula — make.fun entry.
// Writes the formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when run locally). Deterministic: same bytes on every run, no time, no
// randomness, no network, no environment reads beyond the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "MILO FORMULA — Character lock (paste verbatim in every prompt): 'Milo, small orange tabby kitten, green eyes, blue knitted scarf, white chest patch, 3 heads tall, seed 4242, ref milo-ref.png.' Scene template: '[LOCK] + [action] + [setting], 3D Pixar style, 9:16, 24fps, seed 4242.' S1 (0-6s) Rainy street: Milo walks under grey sky, lantern unlit, wide shot. S2 (6-12s) Alley: Milo finds lantern, close-up, warm flicker starts. S3 (12-18s) Lantern glows gold, rain turns to sparkles, slow push-in. S4 (18-24s) Milo shares light with two friends under one umbrella, wide shot. Sound lock: rain loop -18dB + lantern hum 220Hz sine -24dB in every scene; piano 72bpm, no drums; one narrator, 140wpm. Chain: Midjourney stills (seed 4242) → Runway Gen-4 motion (camera lock, motion 5) → ElevenLabs voice 'Milo-Narrator' stability 0.5 → CapCut 24fps, LUT 'Warm Rain' +8 saturation. Gate: frame 1 of each scene vs S1 ref before rendering on.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check: UTF-8, 1-1000 characters, not whitespace only.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} characters`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
