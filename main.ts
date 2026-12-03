import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

const lines = [
  'Your grandma\'s secret ingredient was MSG — your version \'never tastes the same\' because you season yours with nostalgia instead of salt.',
  'Your grandmother\'s secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.',
  'Salting your food before tasting it isn\'t seasoning, it\'s a vote of no confidence in the cook — and the cook is sitting right there.',
  'Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.',
  'Mashed potatoes are just butter with a spoon and a side-dish alibi.',
  'You call it a family recipe, but it\'s just your aunt\'s ex-boyfriend\'s paella, renamed after he left.',
  'You salt the soup before tasting it — not to season it, but to pre-empt the argument about who ruined dinner.',
  'Your slow cooker isn\'t lazy cooking; it\'s a 6-hour hostage negotiation with your teenager.',
  'You said \'pass the salt\' but meant \'pass the divorce papers\' — everyone at the table heard both.',
  'The Michelin star on your door isn\'t for the food; it\'s a warning label for anyone who asks for seconds.',
  'You plate the burnt chicken like it\'s \'rustic\' — the dog under the table knows it\'s just Tuesday.',
];

const inputFile = path.join(inputDir, 'input.txt');
let input = '';
try {
  input = fs.readFileSync(inputFile, 'utf8').trim();
} catch {
  input = '';
}

const outputFile = path.join(outputDir, 'output.txt');
fs.mkdirSync(outputDir, { recursive: true });

const chosen = input
  ? lines.find((l) => l.toLowerCase().includes(input.toLowerCase())) || lines[0]
  : lines[0];

fs.writeFileSync(outputFile, chosen + '\n');
console.log(chosen);
