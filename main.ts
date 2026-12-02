// One Pound, One Perfect Banana Cake — make.fun entry
// Writes the recipe text (1-1000 chars) to entry.txt and validates
// the competition gate before finishing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = [
  "One Pound Banana Cake",
  "Use 1 lb (454 g) each: flour, butter, sugar, eggs, very ripe bananas. Plus 2 tsp baking powder, pinch salt, 1 tsp vanilla.",
  "1. Heat oven to 175°C (350°F). Line a deep 23x13 cm (9x5 in) loaf pan.",
  "2. Mash bananas until soupy. Beat butter+sugar 3 min until pale. Add eggs one by one, beating well.",
  "3. Fold in flour, baking powder, salt just until no dry streaks show. Fold in banana + vanilla.",
  "4. Bake 60-70 min until deep golden, centre springs back, skewer clean. Cool 10 min in pan, then turn out.",
  "Tender close crumb, warm butter-vanilla aroma, clear caramel-banana flavour in every slice.",
  "Variations: A) Brown butter + 100 g toasted walnuts. B) Cocoa swirl: 2 tbsp cocoa, 100 g choc chips, 1 tsp cinnamon.",
  "Tips: Moist crumb — stop once flour vanishes; extra mixing builds tough gluten. Even rise — room-temp butter+eggs emulsify; cold batter curdles. Banana flavour — use black-skinned, sweet-smelling fruit; pale bananas taste flat.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

function charCount(s: string): number {
  return [...s].length;
}

function main(): void {
  const n = charCount(TEXT);
  if (n < 1 || n > 1000) {
    throw new Error(`gate failed: text is ${n} chars, must be 1-1000`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("gate failed: text is only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, TEXT, "utf8");
  const back = readFileSync(outFile, "utf8");
  if (back !== TEXT) {
    throw new Error("verification failed: entry.txt does not match the text");
  }
  if (charCount(back) > 1000) {
    throw new Error(`verification failed: entry.txt is ${charCount(back)} chars`);
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${outFile} (${charCount(back)} chars, ${bytes} bytes)`);
}

main();
