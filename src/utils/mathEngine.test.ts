import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateExpression,
  symbolicDerivative,
  simpsonIntegral,
  numericalDerivativeAtX,
  sampleFunction2D,
} from './mathEngine';

test('evaluateExpression handles arithmetic, matrices, and LaTeX', () => {
  const res = evaluateExpression('det([[2, 1], [1, 3]])');
  assert.equal(res.ok, true);
  assert.equal(res.numericValue, 5);
  assert.ok(res.latex.length > 0);
});

test('symbolicDerivative differentiates polynomial accurately', () => {
  const res = symbolicDerivative('x^3 + 2*x');
  assert.equal(res.ok, true);
  const valAt2 = evaluateExpression(res.derivative, { x: 2 });
  assert.equal(valAt2.numericValue, 14);
});

test('simpsonIntegral computes definite integral of x^2 from 0 to 3 as 9', () => {
  const integral = simpsonIntegral('x^2', 0, 3);
  assert.ok(integral !== null);
  assert.ok(Math.abs(integral - 9) < 1e-6);
});

test('numericalDerivativeAtX computes derivative of sin(x) at 0 as 1', () => {
  const d = numericalDerivativeAtX('sin(x)', 0);
  assert.ok(d !== null);
  assert.ok(Math.abs(d - 1) < 1e-6);
});

test('sampleFunction2D returns requested number of points', () => {
  const pts = sampleFunction2D('x^2 - 1', -2, 2, 50);
  assert.equal(pts.length, 50);
  assert.equal(pts[0].x, -2);
  assert.equal(pts[0].y, 3);
});
