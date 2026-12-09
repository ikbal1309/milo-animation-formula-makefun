import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface SceneBeat {
  readonly window: string;
  readonly visual: string;
}

interface FormulaSpec {
  readonly characterAndStyle: string;
  readonly scenes: readonly SceneBeat[];
  readonly soundLock: string;
  readonly toolChain: string;
  readonly qualityGate: string;
}

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const FORMULA_SPEC: FormulaSpec = {
  characterAndStyle:
    "LOCK: Milo, small orange tabby kitten, 3 heads tall, green eyes, white chest patch, bent left whisker, blue knit scarf w/ frayed 3rd stripe (ref milo-ref.png, seed 4242). 3D Pixar, 9:16, 24fps.",
  scenes: [
    {
      window: "0-6s",
      visual:
        "Cold blue alley; rain drums a tin roof as Milo shivers, scarf snagged on a rusted nail.",
    },
    {
      window: "6-12s",
      visual:
        "Chipped blue mug of warm milk waits on a doorstep, steam curling up.",
    },
    {
      window: "12-18s",
      visual:
        "Cracked lantern corner throws a five-point star on wet cobbles.",
    },
    {
      window: "18-24s",
      visual:
        "Warm gold vs cold blue; Milo pours his last milk for a shivering grey mouse.",
    },
  ],
  soundLock:
    "SOUND: Every scene keeps rain -18dB + 220Hz sine lantern hum -24dB; milk-pour glug; 60bpm music-box lullaby, no drums; one narrator at 140wpm.",
  toolChain:
    "PIPELINE: Midjourney stills (seed 4242) -> Runway Gen-4 motion (camera lock) -> ElevenLabs Milo-Narrator (stability 0.5) -> CapCut 24fps, LUT Warm Rain +8 sat.",
  qualityGate:
    "GATE: Match frame 1 of each scene to S1 ref before rendering onward.",
};

const SCENE_TAGS = ["0-6s:", "6-12s:", "12-18s:", "18-24s:"] as const;

/**
 * Scene order locks both story flow and visual continuity: S1 establishes
 * the baseline reference look in the cold alley, and each 6-second beat
 * builds toward the warm-gold resolution in S4. Reordering or dropping a
 * beat would break the S1 frame-1 reference check and the narrative arc.
 */
function joinValidatedScenes(sceneLines: readonly string[]): string {
  if (sceneLines.length !== SCENE_TAGS.length) {
    throw new Error(
      `Scene gate failed: expected ${SCENE_TAGS.length} scenes, got ${sceneLines.length}.`,
    );
  }
  const validated = sceneLines.map((line, index) => {
    const expectedTag = SCENE_TAGS[index];
    const trimmed = line.trim();
    if (trimmed.length === 0) {
      throw new Error(`Scene gate failed: scene ${index + 1} is empty.`);
    }
    if (!trimmed.startsWith(expectedTag)) {
      throw new Error(
        `Scene gate failed: scene ${index + 1} must start with "${expectedTag}".`,
      );
    }
    if (trimmed.slice(expectedTag.length).trim().length === 0) {
      throw new Error(
        `Scene gate failed: scene ${index + 1} has no description after "${expectedTag}".`,
      );
    }
    return trimmed;
  });
  return validated.join("\n");
}

function composeFormula(spec: FormulaSpec): string {
  const sceneLines = spec.scenes.map(
    (scene) => `${scene.window}: ${scene.visual}`,
  );
  const sceneBlock = joinValidatedScenes(sceneLines);
  return [
    spec.characterAndStyle,
    "SCENES:",
    sceneBlock,
    spec.soundLock,
    spec.toolChain,
    spec.qualityGate,
  ].join("\n");
}

const REQUIRED_TOKENS = [
  "milo-ref.png",
  "4242",
  "0-6s:",
  "6-12s:",
  "12-18s:",
  "18-24s:",
] as const;

function assertFormulaGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Formula gate failed: output is empty or whitespace-only.");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Formula gate failed: length ${text.length} is outside ${MIN_CHARS}-${MAX_CHARS} chars.`,
    );
  }
  if (text.includes("\r")) {
    throw new Error("Formula gate failed: CR characters break LF byte determinism.");
  }
  for (const token of REQUIRED_TOKENS) {
    if (!text.includes(token)) {
      throw new Error(`Formula gate failed: missing required lock token "${token}".`);
    }
  }
}

function main(): void {
  const formula = composeFormula(FORMULA_SPEC);
  assertFormulaGate(formula);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, formula, "utf8");

  console.log(`Wrote ${outputPath} (${formula.length} chars)`);
}

main();
