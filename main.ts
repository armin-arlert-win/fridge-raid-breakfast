// Fridge Raid Breakfast entry — writes the recipe to /output/entry.txt.
// Node 22, no dependencies. Run from any cwd; all paths are absolute.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `The 10-Minute Full English on Toast

1 serving · 10 minutes · about 35g protein · one pan · about $1.50

Ingredients
- 2 slices bread
- 1/2 tin baked beans (200g)
- 2 eggs
- 30g grated cheddar (a small handful)
- 1 tsp butter
- 1/2 tsp smoked paprika
- Salt, pepper and hot sauce

Steps
1. Melt the butter in a pan over medium heat. Tip in the beans and paprika, stir and simmer 3 minutes until thick and steamy.
2. Push the beans to one side. Crack both eggs into the empty half with a pinch of salt and pepper, and fry 2 minutes until the whites set and the yolks stay runny — keep the heat medium.
3. While the eggs fry, toast the bread — in the toaster, or a dry corner of the pan.
4. Pile the beans on the toast, slide the eggs on top, and scatter the cheddar so it melts into the hot beans.
5. Finish with black pepper and hot sauce. Eat straight away — break a yolk over the top and let it run into the beans.

Protein per serving: about 35g (eggs ~12g, beans ~9g, cheddar ~7g, bread ~7g).`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
