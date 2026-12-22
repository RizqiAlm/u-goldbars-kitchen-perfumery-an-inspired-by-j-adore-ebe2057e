// The Pear Goes In Cold — an inspired-by J'adore kitchen perfumery recipe.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Built from a realistic subset of the public J'adore notes: pear, magnolia,
// peach, mandarin and bergamot on top; jasmine, lily-of-the-valley, tuberose
// and rose in the heart; musk, vanilla and cedar in the base. A 10 g batch
// at 20% parfum strength: 2.00 g of scent materials in 8.00 g of alcohol.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `The Pear Goes In Cold — 10 g, inspired by J'adore

Base: white musk 0.30 g, vanilla absolute 0.25 g, Virginia cedarwood 0.15 g.
Heart: jasmine absolute 0.35 g, lily-of-the-valley accord 0.25 g, tuberose absolute 0.15 g, rose absolute 0.10 g.
Top: pear accord 0.20 g, melon accord 0.05 g, magnolia 0.05 g, peach accord 0.05 g, mandarin 0.05 g, bergamot FCF 0.05 g.
Scent 2.00 g + perfumer's alcohol 8.00 g = 10.00 g.

Warm base in a shot glass in hand-hot water till pourable, stir in heart, then half the alcohol. Rest capped overnight; next day, fully cool, add top notes and rest of alcohol — cold pear last keeps it bright, not cooked jam. Funnel into a dark 10 ml spray.

Macerate cool/dark 14 days, shake gently every other day, rest 48 hours before spraying.
Patch-test inside elbow 24 hours; stop if it itches/reddens. Avoid eyes/broken skin; flammable until dry.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
