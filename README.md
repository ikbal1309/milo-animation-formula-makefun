# Scene-Locked Milo Animation Formula

A deterministic Node 22 TypeScript entry that generates a compact, scene-locked 24-second 3D Pixar animation formula for Milo the tabby kitten, enforcing a strict 1–1000 character output gate.

- **Bounty:** https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
- **Output:** `entry.txt` in `/output` (or `$MAKEFUN_OUTPUT_DIR` when set)

## How to Run

Requires Node 22+ (native TypeScript type stripping):

```bash
MAKEFUN_OUTPUT_DIR=/tmp/milo-v3 node main.ts
```

Without `MAKEFUN_OUTPUT_DIR`, the script writes to `/output/entry.txt`.
