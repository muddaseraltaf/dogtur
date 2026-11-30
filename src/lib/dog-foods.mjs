// "Can my dog eat…?" lookup. Food verdicts live in dog-foods-data.mjs, each with
// the source page it came from (ASPCA, AKC, PDSA, Pet Poison Helpline, Merck...).
// Verdicts: yes (plain, small amounts), caution (only some ways / small amounts /
// sources disagree), no (toxic or dangerous). urgent = call a vet now.
import { FOODS } from './dog-foods-data.mjs';

export { FOODS };
export const VERDICTS = ['yes', 'caution', 'no'];

export const CATEGORIES = {
  fruit: 'Fruit',
  vegetable: 'Vegetables',
  'nuts-seeds': 'Nuts and seeds',
  'meat-fish-eggs': 'Meat, fish and eggs',
  dairy: 'Dairy',
  'grains-bakery': 'Grains, bread and pasta',
  'snacks-sweets': 'Snacks and sweets',
  drinks: 'Drinks',
  'herbs-spices': 'Herbs, spices and seasonings',
  dishes: 'Dishes and takeaway food',
  other: 'Other',
};

// "Can dogs eat grapes?" -> "grapes"
export function normalize(q) {
  return String(q ?? '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/^\s*(can|is|are)\s+(my\s+)?(dogs?|puppy|puppies)\s+(eat|have|drink)\s+/, '')
    .replace(/\b(safe|ok|okay|bad|good|toxic)\s+for\s+(dogs?|puppies)\b/, '')
    .replace(/[?!.,]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Rough singular, enough for food names: cherries->cherry, tomatoes->tomato, grapes->grape.
export function singular(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && /(oes|ches|shes|sses|xes)$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

const sing = (s) => s.split(' ').map(singular).join(' ');
const keysOf = (f) => [f.name, f.slug.replace(/-/g, ' '), ...f.aliases].map(normalize);
const INDEX = FOODS.map((f) => ({ f, keys: keysOf(f), skeys: keysOf(f).map(sing) }));

export function findFood(query) {
  const q = normalize(query);
  if (!q) return null;
  const s = sing(q);
  const hit = INDEX.find((e) => e.keys.includes(q) || e.skeys.includes(s));
  return hit ? hit.f : null;
}

export function suggest(query, limit = 8) {
  const q = normalize(query);
  if (!q) return [];
  const s = sing(q);
  const exact = [], starts = [], contains = [];
  for (const e of INDEX) {
    if (e.keys.includes(q) || e.skeys.includes(s)) { exact.push(e.f); continue; }
    if (e.keys.some((k) => k.startsWith(q)) || e.skeys.some((k) => k.startsWith(s))) starts.push(e.f);
    else if (e.keys.some((k) => k.includes(q))) contains.push(e.f);
  }
  return [...exact, ...starts, ...contains].slice(0, limit);
}

export const bySlug = (slug) => FOODS.find((f) => f.slug === slug) ?? null;
