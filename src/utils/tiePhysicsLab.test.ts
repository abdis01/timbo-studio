import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateVernierReading,
  calculateMicrometerReading,
  calculatePowerProductError,
  analyzeDcCircuit,
  analyzeMetreBridge,
  calculatePendulumPeriod,
} from './tiePhysicsLab';

test('calculateVernierReading and calculateMicrometerReading apply zero-error correction accurately', () => {
  const v = calculateVernierReading(14.6, 0.2);
  assert.equal(v.rawReadingMm, 14.8);
  assert.equal(v.correctedReadingMm, 14.6);

  const m = calculateMicrometerReading(6.73, -0.02);
  assert.equal(m.rawReadingMm, 6.71);
  assert.equal(m.correctedReadingMm, 6.73);
});

test('calculatePowerProductError propagates fractional errors for g = 4*pi^2*L/T^2', () => {
  const res = calculatePowerProductError({
    k: 4 * Math.PI * Math.PI,
    a: 1.0,
    da: 0.01,
    p: 1,
    b: 1,
    db: 0,
    q: 0,
    c: 2.0,
    dc: 0.02,
    r: 2,
  });
  // da/a = 1%, 2*dc/c = 2% => 3% total
  assert.ok(Math.abs(res.percentageError - 3.0) < 1e-6);
  assert.ok(Math.abs(res.value - Math.PI * Math.PI) < 1e-6);
});

test('analyzeDcCircuit and analyzeMetreBridge match NECTA Physics equations', () => {
  const dc = analyzeDcCircuit({
    emfVolts: 12,
    internalResistance: 1,
    r1: 5,
    r2: 6,
    topology: 'series',
  });
  assert.equal(dc.totalResistance, 12);
  assert.equal(dc.currentAmps, 1);
  assert.equal(dc.terminalPdVolts, 11);

  const bridge = analyzeMetreBridge({
    rKnown: 10,
    rUnknownActual: 15,
    jockeyCm: 40,
  });
  assert.equal(bridge.balanceLengthCm, 40);
  assert.equal(bridge.isBalanced, true);
  assert.equal(bridge.unknownCalculatedOhms, 15);

  const T = calculatePendulumPeriod(1.0, 9.8696044);
  assert.ok(Math.abs(T - 2.0) < 1e-3);
});
