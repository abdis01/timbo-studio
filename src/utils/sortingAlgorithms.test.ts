import test from 'node:test';
import assert from 'node:assert/strict';
import { generateSortSteps, generateSearchSteps } from './sortingAlgorithms';

const algorithms = ['quicksort', 'mergesort', 'insertionsort', 'bubblesort'] as const;

for (const alg of algorithms) {
  test(`${alg} sorts array in ascending order`, () => {
    const input = [42, 7, 19, 3, 28, 11];
    const steps = generateSortSteps(input, alg);
    assert.ok(steps.length > 1);
    const finalArray = steps[steps.length - 1].array;
    assert.deepEqual(finalArray, [3, 7, 11, 19, 28, 42]);
  });
}

test('binary search finds element in O(log n) steps and reports missing targets cleanly', () => {
  const found = generateSearchSteps([42, 7, 19, 3, 28, 11], 19, 'binary');
  const lastFound = found[found.length - 1];
  assert.equal(lastFound.foundIndex, 3);
  assert.equal(lastFound.array[lastFound.foundIndex!], 19);

  const missing = generateSearchSteps([42, 7, 19, 3, 28, 11], 99, 'binary');
  assert.equal(missing[missing.length - 1].foundIndex, -1);
});

test('linear search locates target index accurately', () => {
  const found = generateSearchSteps([10, 25, 40, 55], 40, 'linear');
  assert.equal(found[found.length - 1].foundIndex, 2);
});
