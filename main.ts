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
  'You call it a family recipe, but it\'s just your aunt\'s ex-boyfriend\'s paella that nobody ever asked to taste again.',
  'Your slow cooker isn\'t lazy cooking, it\'s a hostage negotiation where the beef finally agreed to be tender.',
  'You didn\'t forget the salt, you just seasoned the whole meal with the silent judgment of everyone who watched you cook it.',
  'Your soufflé collapsed because you opened the oven door — so did your uncle after three glasses of the wine you\'re now serving as dessert.',
  'You keep calling it \'rustic\', but burnt garlic is just a cry for help from a pan that deserved better.',
  'The secret to your brisket is low heat, patience, and the fact that your cousin has been threatening to leave since 2019.',
];

const best = lines[0];

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'one-line.txt'), best + '\n');
