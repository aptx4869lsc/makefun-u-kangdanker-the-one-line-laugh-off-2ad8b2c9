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
  'You call it a family recipe, but it\'s just your aunt\'s ex-boyfriend\'s ex who tasted it once in 1997 and now nobody can touch it without her permission.',
  'You salt the soup before tasting it because you\'re not seasoning dinner, you\'re settling a score with your mother-in-law.',
  'You say you hate cilantro, but you\'ve never ordered a dish without it — you just want someone to notice you\'re eating it.',
  'You microwave the leftovers because you\'re not reheating food, you\'re rehearsing the apology you owe the person who cooked it.',
  'You call it comfort food, but you\'re just eating grief with a side of butter and calling it dinner.',
  'You take the last piece of bread because you\'re not hungry, you\'re just making sure nobody else gets to have something you can\'t give back.',
  'You say you don\'t cook, but you\'ve memorized every recipe your mother burned — you\'re just waiting for your turn to burn them too.',
];

const candidates = [
  'You salt the soup before tasting it because you\'re not seasoning dinner, you\'re settling a score with your mother-in-law.',
  'You microwave the leftovers because you\'re not reheating food, you\'re rehearsing the apology you owe the person who cooked it.',
  'You say you hate cilantro, but you\'ve never ordered a dish without it — you just want someone to notice you\'re eating it.',
  'You call it a family recipe, but it\'s just your aunt\'s ex-boyfriend\'s ex who tasted it once in 1997 and now nobody can touch it without her permission.',
  'You take the last piece of bread because you\'re not hungry, you\'re just making sure nobody else gets to have something you can\'t give back.',
  'You say you don\'t cook, but you\'ve memorized every recipe your mother burned — you\'re just waiting for your turn to burn them too.',
  'You call it comfort food, but you\'re just eating grief with a side of butter and calling it dinner.',
  'You order the expensive wine because you\'re not tasting it, you\'re just making sure the person across from you feels it in the bill.',
  'You say you\'re on a diet, but you\'ve already eaten the kids\' leftovers — you\'re just not ready to admit you\'re the one who cooked them.',
  'You keep the recipe card because you\'re not preserving a memory, you\'re just making sure nobody else gets to claim it was theirs.',
];

function score(line: string): number {
  let s = 0;
  if (/\byou\b/i.test(line)) s += 2;
  if (/\b(grandma|grandmother|aunt|mother|father|cook|table|dinner|recipe|salt|butter|food|wine|bread|cilantro|leftovers)\b/i.test(line)) s += 2;
  if (/—|—|but|because|just|not\b/i.test(line)) s += 2;
  if (/\b(MSG|1997|mother-in-law|ex-boyfriend|leftovers|cilantro|recipe card|comfort food|expensive wine)\b/i.test(line)) s += 3;
  if (line.length >= 80 && line.length <= 160) s += 2;
  return s;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a) || b.length - a.length);
const winner = ranked[0];

const output = { winner, candidates: ranked };

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'result.json'), JSON.stringify(output, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outputDir, 'winner.txt'), winner + '\n', 'utf8');

console.log(winner);
