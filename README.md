# Kitchen Perfumery: An Inspired-By Black Opium Recipe

[![make.fun · u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/aangerk/black-opium-perfumery-20261219/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/aangerk/black-opium-perfumery-20261219/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

One short, original beginner DIY perfume recipe for a small batch,
inspired by Black Opium's public notes. See the bounty:
https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135

## The entry (820 characters)

> After-Hours Espresso (30.0g, my own blend inspired by Black Opium's public notes, not its formula)
> Top: pear accord 0.6g, pink pepper oil 0.2g, orange blossom absolute 0.5g.
> Heart: black coffee accord 1.0g, jasmine absolute 0.6g.
> Base: vanilla accord 1.0g, patchouli oil 0.4g, cedarwood oil 0.2g.
> Fragrance 1.3+1.6+1.6=4.5g; + perfumer's alcohol 25.5g = 30.0g (15%).
> 1. Use skin-safe undiluted oils/accords within supplier limits; never apply concentrate neat. On a 0.1g scale, tare a dark 50ml spray bottle; weigh base, then heart, then top.
> 2. Add alcohol, cap, label/date, shake 30 seconds. Keep away from flame and eyes.
> 3. Macerate 21 days cool/dark, shaking daily for the first week; test on a paper strip before skin.
> Patch test: dab a little on one inner forearm, wait 24 hours; do not use if red, itchy or sore.

## Why this recipe

- **Every public note, in its public layer:** pear, pink pepper and
  orange blossom on top; black coffee and jasmine in the heart;
  vanilla, patchouli and cedar in the base — nothing dropped, nothing
  extra added.
- **Coffee and vanilla carry it, as they should:** they are the two
  largest ingredients (1.0g each), so the gourmand core the scent is
  known for leads, while pear (0.6g) and the two white flowers
  (0.5g + 0.6g) keep the opening bright rather than syrupy. Pink
  pepper, patchouli and cedar stay small (0.2–0.4g) as seasoning and
  dry-down structure, not the main event.
- **Beginner-measurable grams:** one 30.0g batch at 15% strength,
  every amount in grams, the smallest 0.2g — two divisions of an
  ordinary 0.1g kitchen scale, no drops and no percentages to
  convert. The layers add up in the open: 1.3g + 1.6g + 1.6g = 4.5g
  fragrance, plus 25.5g perfumer's alcohol.
- **Accords where a beginner needs them:** pear, black coffee and
  vanilla are named as accords — the form a first-time maker can
  actually buy undiluted and weigh, instead of brewing or infusing.
- **Safe beginner steps:** skin-safe materials within supplier limits,
  weighing base-to-top straight into a dark spray bottle, flame/eye
  caution, 21 days' maceration with a week of daily shaking, a
  paper-strip test before skin, and one clear patch-test note with a
  24-hour wait and a stop rule.
- **Original, not a copy:** the title line says plainly that this is
  an inspired-by interpretation of the public notes, not the
  proprietary formula, and the proportions are this recipe's own.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–999 characters (820, or 821 with the
trailing newline, inside the 1–1000 gate), that the formula
arithmetic holds in integer tenths of a gram (top 1.3g + heart 1.6g
+ base 1.6g = 4.5g fragrance; + 25.5g alcohol = 30.0g at exactly
15%), and that every required note, amount, maceration step and the
patch-test note are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 820 characters (821 with the trailing newline, 821 bytes
  UTF-8), inside the 1–1000 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
