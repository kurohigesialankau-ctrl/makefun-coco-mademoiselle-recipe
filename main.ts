// The Coco Mademoiselle Copycat Perfume Recipe Contest
// Writes one short DIY inspired-by perfume recipe, built from the public
// notes, to /output/entry.txt. Node 22+, standard library only.
// Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Coco Mademoiselle at home — one 30 mL spray, mixed base-first so the citrus stays sparkling.\n\n" +
  "In a 30 mL spray bottle (a funnel helps), add fragrance/essential oils in order, swirling after each layer:\n" +
  "1. BASE: patchouli 12 drops, white musk 14, vanilla 10, vetiver 6 — the warm, powdery floor.\n" +
  "2. HEART: May rose 14, jasmine 10, lychee 8 — rose blooming over patchouli.\n" +
  "3. TOP, last: Sicilian orange 16, bergamot (FCF, skin-safe) 10.\n" +
  "4. Top up with 25 mL perfumer's alcohol: 100 drops (~5 mL) + 25 mL = about 17%, a real eau de parfum. Cap, shake 30 seconds.\n" +
  "5. Rest 3 days in a dark cupboard, shaking daily. Patch-test, then 2 sprays on pulse points: citrus sparkle, rose-jasmine heart, patchouli-musk warmth for hours. Keep from heat/light; use within a year.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// Gate: 1-800 characters, not only whitespace.
const length = [...ENTRY].length;
if (length < 1 || length > 800) fail(`length ${length} outside 1-800 gate`);
if (!/\S/.test(ENTRY)) fail("must not be only whitespace");

// Every public note, in its pyramid layer.
for (const note of [
  "Sicilian orange", "bergamot", "May rose", "jasmine", "lychee",
  "patchouli", "vetiver", "vanilla", "white musk",
]) {
  if (!ENTRY.includes(note)) fail(`missing public note: ${note}`);
}

// Drops must total exactly 100, so 100 drops (~5 mL) + 25 mL alcohol = 30 mL.
// Each ingredient phrase is checked verbatim, so the recipe text and the
// amounts below can never drift apart.
const recipe: Array<[string, number]> = [
  ["patchouli 12 drops", 12], ["white musk 14", 14], ["vanilla 10", 10],
  ["vetiver 6", 6], ["May rose 14", 14], ["jasmine 10", 10], ["lychee 8", 8],
  ["Sicilian orange 16", 16], ["bergamot (FCF, skin-safe) 10", 10],
];
let total = 0;
for (const [phrase, drops] of recipe) {
  if (!ENTRY.includes(phrase)) fail(`recipe must state: ${phrase}`);
  total += drops;
}
if (total !== 100) fail(`ingredient drops must total 100, got ${total}`);
for (const phrase of ["25 mL perfumer's alcohol", "Rest 3 days", "Patch-test", "2 sprays on pulse points"]) {
  if (!ENTRY.includes(phrase)) fail(`recipe must state: ${phrase}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`ok: ${length} chars, ${total} drops`);
