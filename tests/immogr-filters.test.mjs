import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterPropertyCards } from '../src/immogr/property-display-model.ts';

const cards = [
  { id: 'a', title: 'Small', locality: 'A', rooms: 2, askingRentCHF: 1200, areaSqm: 48 },
  { id: 'b', title: 'Family', locality: 'B', rooms: 4, priceText: "CHF 2'400 / month", areaSqm: 105 },
  { id: 'c', title: 'Large', locality: 'A', rooms: 5, priceText: 'CHF 3,100', areaSqm: 150 },
  { id: 'd', title: 'Unknown', locality: 'B', rooms: null, priceText: null, areaSqm: null, areaSqmReported: 80 },
];

test('ImmoGR filters room counts and preserves five-plus semantics', () => {
  assert.deepEqual(filterPropertyCards(cards, { rooms: 2 }).map(card => card.id), ['a']);
  assert.deepEqual(filterPropertyCards(cards, { rooms: '5+' }).map(card => card.id), ['c']);
});

test('ImmoGR filters CHF price ranges from numeric and formatted price fields', () => {
  assert.deepEqual(filterPropertyCards(cards, { minPrice: 1500, maxPrice: 2500 }).map(card => card.id), ['b']);
});

test('ImmoGR filters only known dwelling area and does not mistake reported/building area for it', () => {
  assert.deepEqual(filterPropertyCards(cards, { minArea: 50, maxArea: 120 }).map(card => card.id), ['b']);
});

test('combined filters intersect and unknown values are excluded only while that field is filtered', () => {
  assert.deepEqual(filterPropertyCards(cards, { rooms: 4, minPrice: 2000, minArea: 100 }).map(card => card.id), ['b']);
  assert.deepEqual(filterPropertyCards(cards, {}).map(card => card.id), ['a', 'b', 'c', 'd']);
});

test('ImmoGR all-locality screen exposes settings, apply and reset controls', () => {
  const ui = readFileSync(new URL('../src/ImmoGR.tsx', import.meta.url), 'utf8');
  assert.match(ui, /data-testid="immogr-filter-settings"/);
  assert.match(ui, /data-testid="immogr-filter-dialog"/);
  assert.match(ui, /data-testid="immogr-filter-apply"/);
  assert.match(ui, /Сбросить/);
  assert.match(ui, /filterPropertyCards\(cards,activeFilters\)/);
  assert.match(ui, /for\(const card of allFilteredCards\)/);
  assert.doesNotMatch(ui, /Select a locality to start a new search/);
});
