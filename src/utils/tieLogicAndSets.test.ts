import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateTruthTable,
  evaluateSetPresetMembership,
  computeThreeSetUnionCardinality,
  evaluateGate,
  evaluateHalfAdder,
  evaluateFullAdder,
} from './tieLogicAndSets';

test('evaluateTruthTable verifies modus ponens tautology and De Morgan equivalence', () => {
  const modusPonens = evaluateTruthTable('((p -> q) && p) -> q');
  assert.equal(modusPonens.ok, true);
  assert.equal(modusPonens.classification, 'Tautology');
  assert.equal(modusPonens.rows.length, 4);

  const contradiction = evaluateTruthTable('p && !p');
  assert.equal(contradiction.ok, true);
  assert.equal(contradiction.classification, 'Contradiction');

  const deMorgan = evaluateTruthTable('!(p || q) <-> (!p && !q)');
  assert.equal(deMorgan.ok, true);
  assert.equal(deMorgan.classification, 'Tautology');
});

test('evaluateSetPresetMembership & 3-set inclusion-exclusion compute exact regions', () => {
  assert.equal(evaluateSetPresetMembership('demorgan-1', { inA: false, inB: false, inC: false }), true);
  assert.equal(evaluateSetPresetMembership('demorgan-1', { inA: true, inB: false, inC: false }), false);
  assert.equal(evaluateSetPresetMembership('only-a-and-b-not-c', { inA: true, inB: true, inC: false }), true);
  assert.equal(evaluateSetPresetMembership('only-a-and-b-not-c', { inA: true, inB: true, inC: true }), false);

  const card = computeThreeSetUnionCardinality({
    nA: 30,
    nB: 25,
    nC: 20,
    nAB: 10,
    nBC: 8,
    nAC: 7,
    nABC: 3,
  });
  assert.equal(card.unionTotal, 53);
  assert.equal(card.onlyA, 16);
  assert.equal(card.onlyB, 10);
  assert.equal(card.onlyC, 8);
});

test('digital logic gates, half-adder, and full-adder satisfy binary arithmetic', () => {
  assert.equal(evaluateGate('NAND', 1, 1), 0);
  assert.equal(evaluateGate('XOR', 1, 0), 1);
  assert.deepEqual(evaluateHalfAdder(1, 1), { sum: 0, carry: 1 });

  const full = evaluateFullAdder(1, 1, 1);
  assert.equal(full.sum, 1);
  assert.equal(full.cout, 1);
});
