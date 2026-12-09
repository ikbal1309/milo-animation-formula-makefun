// Scene-Locked: The Milo Animation Formula — make.fun entry.
// v2 anchors: chipped blue mug of warm milk, cracked lantern casting a 5-point star, the last milk poured for a shivering grey mouse.
// Writes the formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when run locally). Deterministic: same bytes on every run, no time, no
// randomness, no network, no environment reads beyond the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_CHARS = 1000;
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILENAME = "entry.txt";

const HEADER = "MILO FORMULA v2.";
const LOCK =
  "Lock (verbatim): 'Milo, small orange tabby kitten, green eyes, blue knit scarf (frayed 3rd stripe), white chest patch, bent left whisker, 3 heads tall, seed 4242, ref milo-ref.png.'";
const TEMPLATE =
  "Template: '[LOCK]+[action]+[setting], 3D Pixar, 9:16, 24fps, seed 4242.'";
const S1 =
  "S1 0-6s: Cold blue alley, rain drumming on tin roof; Milo shivers, scarf snagged on rusted nail, wide.";
const S2 =
  "S2 6-12s: Frees scarf, finds chipped blue mug, warm milk on doorstep, steam curling, close-up.";
const S3 =
  "S3 12-18s: Cracked lantern corner casts 5-point star on wet cobbles; Milo drinks, ears pink, slow push-in.";
const S4 =
  "S4 18-24s: Pours last milk for shivering grey mouse; both warm under lantern star, gold vs cold blue, wide.";
const SOUND =
  "Sound: rain -18dB + lantern hum 220Hz -24dB/scene; milk-pour glug + music-box lullaby 60bpm, no drums; 1 narrator 140wpm.";
const CHAIN =
  "Chain: Midjourney stills seed 4242→Runway Gen-4 motion 5, cam lock→ElevenLabs 'Milo-Narrator' stability 0.5→CapCut 24fps, LUT 'Warm Rain' +8 sat.";
const GATE = "Gate: frame 1 vs S1 ref before render.";

function buildFormula(sections: readonly string[]): string {
  return sections.join(" ");
}

// Gate self-check: UTF-8, 1-1000 Unicode characters, not whitespace only.
function assertEntryGate(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > MAX_ENTRY_CHARS || text.trim().length === 0) {
    throw new Error(`entry gate failed: ${charCount} characters`);
  }
}

function writeEntry(outDir: string, content: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILENAME), content, "utf8");
}

const entry = buildFormula([
  HEADER,
  LOCK,
  TEMPLATE,
  S1,
  S2,
  S3,
  S4,
  SOUND,
  CHAIN,
  GATE,
]);

assertEntryGate(entry);
writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR, entry);
