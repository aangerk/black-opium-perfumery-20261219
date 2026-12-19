// Kitchen Perfumery: An Inspired-By Black Opium Recipe — one short,
// original DIY perfume recipe for a small batch. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `After-Hours Espresso (30.0g, my own blend inspired by Black Opium's public notes, not its formula)
Top: pear accord 0.6g, pink pepper oil 0.2g, orange blossom absolute 0.5g.
Heart: black coffee accord 1.0g, jasmine absolute 0.6g.
Base: vanilla accord 1.0g, patchouli oil 0.4g, cedarwood oil 0.2g.
Fragrance 1.3+1.6+1.6=4.5g; + perfumer's alcohol 25.5g = 30.0g (15%).
1. Use skin-safe undiluted oils/accords within supplier limits; never apply concentrate neat. On a 0.1g scale, tare a dark 50ml spray bottle; weigh base, then heart, then top.
2. Add alcohol, cap, label/date, shake 30 seconds. Keep away from flame and eyes.
3. Macerate 21 days cool/dark, shaking daily for the first week; test on a paper strip before skin.
Patch test: dab a little on one inner forearm, wait 24 hours; do not use if red, itchy or sore.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-1000 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 1000) throw new Error(`gate: ${chars} chars, need 1-999`);
  if (!text.trim()) throw new Error("gate: whitespace only");

  // Formula arithmetic in integer tenths of a gram, so no float drift:
  // top 1.3g + heart 1.6g + base 1.6g = 4.5g fragrance; + 25.5g alcohol
  // = 30.0g total, and 4.5 / 30.0 is exactly 15%.
  const topTenths = 6 + 2 + 5;
  const heartTenths = 10 + 6;
  const baseTenths = 10 + 4 + 2;
  const fragranceTenths = topTenths + heartTenths + baseTenths;
  if (topTenths !== 13) throw new Error("top must total 1.3g");
  if (heartTenths !== 16) throw new Error("heart must total 1.6g");
  if (baseTenths !== 16) throw new Error("base must total 1.6g");
  if (fragranceTenths !== 45) throw new Error("fragrance must total 4.5g");
  if (fragranceTenths + 255 !== 300) throw new Error("bottle must total 30.0g");
  if (fragranceTenths * 100 !== 300 * 15) throw new Error("strength must be 15%");

  // Every public note, in its layer, with its gram amount; the alcohol,
  // maceration and patch-test note are required too.
  const required = [
    "my own blend inspired by Black Opium's public notes, not its formula",
    "Top: pear accord 0.6g, pink pepper oil 0.2g, orange blossom absolute 0.5g.",
    "Heart: black coffee accord 1.0g, jasmine absolute 0.6g.",
    "Base: vanilla accord 1.0g, patchouli oil 0.4g, cedarwood oil 0.2g.",
    "Fragrance 1.3+1.6+1.6=4.5g; + perfumer's alcohol 25.5g = 30.0g (15%).",
    "Macerate 21 days",
    "Patch test: dab a little on one inner forearm, wait 24 hours",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
