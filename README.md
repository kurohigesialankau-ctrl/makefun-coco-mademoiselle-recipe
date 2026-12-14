# The Coco Mademoiselle Copycat Perfume Recipe Contest

[![make.fun · u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/kurohigesialankau-ctrl/makefun-coco-mademoiselle-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/kurohigesialankau-ctrl/makefun-coco-mademoiselle-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

Entry for the make.fun bounty **"The Coco Mademoiselle Copycat Perfume Recipe Contest"** — one short DIY recipe for a homemade perfume in the spirit of Coco Mademoiselle, built from its public notes.

## The recipe

> Coco Mademoiselle at home — one 30 mL spray, mixed base-first so the citrus stays sparkling.
>
> In a 30 mL spray bottle (a funnel helps), add fragrance/essential oils in order, swirling after each layer:
> 1. BASE: patchouli 12 drops, white musk 14, vanilla 10, vetiver 6 — the warm, powdery floor.
> 2. HEART: May rose 14, jasmine 10, lychee 8 — rose blooming over patchouli.
> 3. TOP, last: Sicilian orange 16, bergamot (FCF, skin-safe) 10.
> 4. Top up with 25 mL perfumer's alcohol: 100 drops (~5 mL) + 25 mL = about 17%, a real eau de parfum. Cap, shake 30 seconds.
> 5. Rest 3 days in a dark cupboard, shaking daily. Patch-test, then 2 sprays on pulse points: citrus sparkle, rose-jasmine heart, patchouli-musk warmth for hours. Keep from heat/light; use within a year.

An original inspired-by blend: all nine public notes in their pyramid layers, drops totalling exactly 100 so the dilution maths checks out (100 drops ≈ 5 mL + 25 mL alcohol = 30 mL at about 17%), ordinary fragrance/essential oils and household equipment, a 3-day rest instead of long maceration, and one distinct idea — mix base-first and add the volatile citrus last so it stays sparkling.

## Run it

```bash
node main.ts
```

`main.ts` (Node 22+, standard library only, deterministic — no network, clock, or randomness) validates the recipe first — all nine public notes present, ingredient drops totalling exactly 100, dilution, rest, patch-test and application notes, 1–800 characters — then writes it to `/output/entry.txt`.

## Competition

- Bounty: https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
- Reward: $2 total across 5 paid places (1st $0.80, 2nd $0.50, 3rd $0.32, 4th $0.22, 5th $0.16)
- Deadline: 2026-12-15T00:30:00Z
- Entry: free
