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
  'You call it \'a little drizzle\' — the bottle has 120 calories and your jeans already know.',
  'Your \'cheat day\' is Tuesday, Thursday, and the weekend; the salad is just the receipt you show the scale.',
  'You said \'just one bite\' — the pan is empty, the plate is clean, and the dog is still looking at you.',
  'Your slow cooker works perfectly; it\'s the four hours you spent on Facebook while it \'simmered\' that didn\'t.',
  'You \'taste as I go\' — with a fork, a spoon, and a sleeve of Oreos you hid from yourself.',
  'You call it \'comfort food\' — your cardiologist calls it a to-do list, and he\'s very organized.',
  'Your meal prep Sunday is three containers of rice and a pint of ice cream you \'forgot\' was in the freezer.',
  'You \'don\'t cook\' — you assemble; the microwave is your sous chef and it never asks for a raise.',
  'You said \'I\'ll just have a salad\' — then the croutons arrived, and the croutons won.',
  'Your family recipe has one secret ingredient: nobody else is allowed in the kitchen while you \'taste-test\'.',
  'You \'save the good stuff for later\' — later is always now, and the good stuff is always gone.',
];

const candidates = [
  'You call it \'a little drizzle\' — the bottle has 120 calories and your jeans already know.',
  'Your \'cheat day\' is Tuesday, Thursday, and the weekend; the salad is just the receipt you show the scale.',
  'You said \'just one bite\' — the pan is empty, the plate is clean, and the dog is still looking at you.',
  'Your slow cooker works perfectly; it\'s the four hours you spent on Facebook while it \'simmered\' that didn\'t.',
  'You \'taste as I go\' — with a fork, a spoon, and a sleeve of Oreos you hid from yourself.',
  'You call it \'comfort food\' — your cardiologist calls it a to-do list, and he\'s very organized.',
  'Your meal prep Sunday is three containers of rice and a pint of ice cream you \'forgot\' was in the freezer.',
  'You \'don\'t cook\' — you assemble; the microwave is your sous chef and it never asks for a raise.',
  'You said \'I\'ll just have a salad\' — then the croutons arrived, and the croutons won.',
  'Your family recipe has one secret ingredient: nobody else is allowed in the kitchen while you \'taste-test\'.',
  'You \'save the good stuff for later\' — later is always now, and the good stuff is always gone.',
];

const chosen = candidates[0];

const inputFile = path.join(inputDir, 'input.txt');
const outputFile = path.join(outputDir, 'output.txt');

let input = '';
try {
  input = fs.readFileSync(inputFile, 'utf8');
} catch {
  input = '';
}

const prompt = input.trim() || 'Say one line at the dinner table.';

const output = `${chosen}\n`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFile, output);

console.log(output.trim());
