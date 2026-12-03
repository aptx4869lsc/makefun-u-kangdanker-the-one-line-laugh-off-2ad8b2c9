import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

const lines = [
  "That dish doesn't taste the same because you're not missing an ingredient, you're missing the woman who ate first and told everyone else it was perfect.",
  'Your grandmother\'s secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.',
  'Salting your food before tasting it isn\'t seasoning, it\'s a vote of no confidence in the cook — and the cook is sitting right there.',
  'Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.',
  'Mashed potatoes are just butter with a spoon and a side-dish alibi.',
  'You call it a family recipe, but it\'s just your aunt\'s ex-husband\'s ex who got the credit.',
  'You salt the soup before tasting it because you trust your tongue less than your grudge.',
  'You say you don\'t eat the crusts — you just eat around them like a coward with a knife.',
  'You call it comfort food because it\'s the only thing that doesn\'t argue back.',
  'You always burn the rice and call it \'crispy\' — the smoke detector has heard that joke before.',
];

const inputFile = path.join(inputDir, 'input.txt');
let input = '';
try {
  input = fs.readFileSync(inputFile, 'utf8');
} catch {
  input = '';
}

const candidates = input
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l.length > 0);

const chosen = candidates.length > 0 ? candidates[0] : lines[0];

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(path.join(outputDir, 'output.txt'), chosen + '\n');
// revised in build pass 2: tightened output
