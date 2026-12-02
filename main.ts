// Placard from 3026 — make.fun entry #367.
//
// Writes one single-sentence museum wall card to /output/entry.txt:
// a year-3026 gallery label explaining an ordinary 2026 household
// object (the television remote control) to future archaeologists.
// The text is fixed and deterministic: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Remote control, 2026: a palm-sized plastic slab with forty-two buttons, " +
  "of which its owners pressed only five, used from the sofa to command " +
  "the moving pictures on the wall, its missing battery cover traditionally " +
  "held in place by a rubber band.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
