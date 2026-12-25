import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const BOWL_RECIPE =
  'Swirl 1 cup cold Greek yogurt with 2 tbsp peanut butter and a pinch of salt; top with 1 banana sliced and seared 2 min in butter, honey, and cinnamon till caramelized.';

function writeProteinBowlRecipe(recipe: string): void {
  const trimmed = recipe.trim();
  const chars = [...recipe].length;
  const bytes = Buffer.byteLength(recipe, 'utf8');
  if (!trimmed || /[\r\n]/.test(recipe) || chars < 1 || chars > 180 || bytes > 180) {
    throw new Error(`Snack bowl recipe violates 1..180-char single-line gate: ${chars} chars (${bytes} bytes)`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), recipe, 'utf8');
}

writeProteinBowlRecipe(BOWL_RECIPE);
