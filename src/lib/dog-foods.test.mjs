import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FOODS, VERDICTS, CATEGORIES, findFood, suggest, normalize, singular, bySlug } from './dog-foods.mjs';

test('every food is complete and sourced', () => {
  assert.ok(FOODS.length >= 100, `only ${FOODS.length} foods`);
  for (const f of FOODS) {
    assert.match(f.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, f.slug);
    assert.ok(VERDICTS.includes(f.verdict), f.slug);
    assert.ok(CATEGORIES[f.category], `${f.slug}: category ${f.category}`);
    assert.match(f.source, /^https:\/\//, f.slug);
    assert.ok(f.why.length > 20, f.slug);
    if (f.urgent) assert.equal(f.verdict, 'no', `${f.slug}: urgent must be a "no"`);
    if (f.verdict !== 'no') assert.ok(f.how, `${f.slug}: yes/caution needs a how line`);
    assert.doesNotMatch(f.why + f.how, /mg\s*\/\s*kg|mg per kg/i, `${f.slug}: no doses`);
  }
});

test('slugs and search names never collide', () => {
  const seen = new Map();
  for (const f of FOODS) {
    for (const k of [f.slug, normalize(f.name), ...f.aliases.map(normalize)]) {
      assert.ok(!seen.has(k) || seen.get(k) === f.slug, `"${k}" used by ${seen.get(k)} and ${f.slug}`);
      seen.set(k, f.slug);
    }
  }
});

test('the classic poisons are there and urgent', () => {
  for (const q of ['grapes', 'raisins', 'chocolate', 'xylitol', 'macadamia nuts', 'onion']) {
    const f = findFood(q);
    assert.ok(f, q);
    assert.equal(f.verdict, 'no', q);
    assert.ok(f.urgent, q);
  }
});

test('search understands questions, plurals and aliases', () => {
  assert.equal(normalize('Can dogs eat grapes?'), 'grapes');
  assert.equal(normalize('Can my puppy have cheese?'), 'cheese');
  assert.equal(singular('cherries'), 'cherry');
  assert.equal(singular('tomatoes'), 'tomato');
  assert.equal(singular('grass'), 'grass');
  assert.equal(findFood('Can dogs eat bananas?')?.verdict, 'yes');
  assert.equal(findFood('nothing-like-this'), null);
  assert.equal(findFood(''), null);
});

test('suggestions: prefix first, capped', () => {
  const s = suggest('ch', 5);
  assert.ok(s.length > 0 && s.length <= 5);
  assert.ok(suggest('choc').some((f) => f.slug.startsWith('chocolate')));
  assert.deepEqual(suggest('   '), []);
  assert.equal(suggest('grapes')[0].slug, findFood('grapes').slug, 'exact match first');
  assert.equal(bySlug(FOODS[0].slug), FOODS[0]);
  assert.equal(bySlug('nope'), null);
});
