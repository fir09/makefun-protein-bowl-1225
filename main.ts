import * as fs from 'node:fs';
import * as path from 'node:path';

const BOWL_OUT_DIR = process.env['MAKEFUN_OUTPUT_DIR'] || '/output';
const BOWL_CHAR_LIMIT = 180;

const BOWL_RECIPE =
  'Swirl 1 cup cold Greek yogurt with 2 tbsp peanut butter and a pinch of salt; top with 1 banana sliced and seared 2 min in butter, honey, and cinnamon till caramelized.';

function writeProteinBowlRecipe(recipe: string): void {
  const trimmed = recipe.trim();
  const chars = [...recipe].length;
  const bytes = Buffer.byteLength(recipe, 'utf8');
  if (!trimmed || /[\r\n]/.test(recipe) || chars < 1 || chars > BOWL_CHAR_LIMIT || bytes > BOWL_CHAR_LIMIT) {
    throw new Error(`Snack bowl recipe violates 1..180-char single-line gate: ${chars} chars (${bytes} bytes)`);
  }
  for (const glyph of recipe) {
    const code = glyph.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`Disallowed control character U+${code.toString(16)} in snack bowl recipe`);
    }
  }
  const requiredStaples = ['Greek yogurt', 'peanut butter', 'banana', 'honey', 'cinnamon'];
  for (const item of requiredStaples) {
    if (!recipe.includes(item)) {
      throw new Error(`Missing everyday high-protein staple in bowl recipe: ${item}`);
    }
  }
  fs.mkdirSync(BOWL_OUT_DIR, { recursive: true });
  const targetTxt = path.resolve(BOWL_OUT_DIR, 'entry.txt');
  fs.writeFileSync(targetTxt, recipe, { encoding: 'utf8' });
  const verified = fs.readFileSync(targetTxt, 'utf8');
  if (verified !== recipe) {
    throw new Error('Round-trip verification failed for high-protein bowl entry.txt');
  }
}

writeProteinBowlRecipe(BOWL_RECIPE);
