import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ERAS, TITLES } from '../js/data.js';
import { average, filterTitles, suggest, progress } from '../js/catalog.js';
import { seeded } from '../js/poster.js';

const ALL = { fm: 'all', ty: 'all', ss: 'all', so: 'chrono', q: '', nc: true };
const none = () => 'todo';

test('les identifiants sont uniques', () => {
  const ids = TITLES.map(x => x.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('chaque titre appartient à une ère connue et a des données valides', () => {
  const eras = new Set(ERAS.map(e => e.k));
  for (const x of TITLES) {
    assert.ok(eras.has(x.e), `${x.id} : ère inconnue ${x.e}`);
    assert.ok(['live', 'anim'].includes(x.ty), `${x.id} : type invalide`);
    assert.equal(x.h.length, 2, `${x.id} : deux couleurs attendues`);
    for (const [, score] of x.rt) assert.ok(score >= 0 && score <= 100, `${x.id} : note hors bornes`);
  }
});

test('average calcule la moyenne arrondie, ou null sans note', () => {
  assert.equal(average({ rt: [['a', 90], ['b', 85]] }), 88);
  assert.equal(average({ rt: [] }), null);
});

test('le filtre Films ne garde que les films', () => {
  const films = filterTitles(TITLES, { ...ALL, fm: 'film' }, none);
  assert.ok(films.length > 0);
  assert.ok(films.every(x => x.k));
});

test('le hors canon est masqué par défaut', () => {
  const list = filterTitles(TITLES, { ...ALL, nc: false }, none);
  assert.ok(list.every(x => x.c));
});

test('le tri chronologique respecte l’ordre de l’histoire', () => {
  const list = filterTitles(TITLES, ALL, none);
  for (let i = 1; i < list.length; i++) assert.ok(list[i - 1].o <= list[i].o);
});

test('la recherche trouve aussi par titre anglais', () => {
  const list = filterTitles(TITLES, { ...ALL, q: 'empire strikes' }, none);
  assert.deepEqual(list.map(x => x.id), ['esb']);
});

test('la suggestion privilégie un titre en cours', () => {
  const status = id => (id === 'obi' ? 'doing' : 'todo');
  assert.equal(suggest(TITLES, status).title.id, 'obi');
});

test('la suggestion ignore les titres déjà vus', () => {
  const pick = suggest(TITLES, none, () => 0);
  const status = id => (id === pick.title.id ? 'done' : 'todo');
  assert.notEqual(suggest(TITLES, status, () => 0).title.id, pick.title.id);
});

test('la progression compte uniquement le canon', () => {
  const p = progress(TITLES, () => 'done');
  assert.equal(p.done, TITLES.filter(x => x.c).length);
  assert.equal(p.pct, 100);
});

test('le générateur d’affiches est déterministe', () => {
  const a = seeded('andor'), b = seeded('andor');
  assert.equal(a(), b());
});
