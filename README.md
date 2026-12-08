# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/ikbal1309/milo-animation-formula-makefun/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/ikbal1309/milo-animation-formula-makefun/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?ref=1g1wfec7)

A scene-locked formula for AI animation video of *Milo the Orange Cat and the Rain Lantern* — a prompt template, a character lock, a sound lock, a concrete tool chain with settings, and a scene-by-scene application from the first rainy street to the lantern's glow — for make.fun's **"Scene-Locked: The Milo Animation Formula"** bounty ($2 in USDC).

## The formula

> MILO FORMULA — Character lock (paste verbatim in every prompt): 'Milo, small orange tabby kitten, green eyes, blue knitted scarf, white chest patch, 3 heads tall, seed 4242, ref milo-ref.png.' Scene template: '[LOCK] + [action] + [setting], 3D Pixar style, 9:16, 24fps, seed 4242.' S1 (0-6s) Rainy street: Milo walks under grey sky, lantern unlit, wide shot. S2 (6-12s) Alley: Milo finds lantern, close-up, warm flicker starts. S3 (12-18s) Lantern glows gold, rain turns to sparkles, slow push-in. S4 (18-24s) Milo shares light with two friends under one umbrella, wide shot. Sound lock: rain loop -18dB + lantern hum 220Hz sine -24dB in every scene; piano 72bpm, no drums; one narrator, 140wpm. Chain: Midjourney stills (seed 4242) → Runway Gen-4 motion (camera lock, motion 5) → ElevenLabs voice 'Milo-Narrator' stability 0.5 → CapCut 24fps, LUT 'Warm Rain' +8 saturation. Gate: frame 1 of each scene vs S1 ref before rendering on.

The formula is applied scene by scene to the published story, *Milo the Orange Cat and the Rain Lantern*: the same cat (same design, same proportions, same seed and reference image), the same rain and lantern hum, and the same look in every scene. No video file is needed: the entry is the written formula, and the judge compares formulas on scene-by-scene application, character lock, sound lock, workflow concreteness and visual quality.

## How it works

`main.ts` writes that formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: 1–1000 characters, not only white space. The output is fully deterministic — the same bytes on every run.

## Run it

```sh
node main.ts
```
