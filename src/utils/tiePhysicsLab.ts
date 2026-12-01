export interface VernierReadingResult {
  mainScaleMm: number;
  vernierCoincidence: number;
  rawReadingMm: number;
  correctedReadingMm: number;
  correctedReadingCm: number;
}

export function calculateVernierReading(
  trueThicknessMm: number,
  zeroErrorMm = 0
): VernierReadingResult {
  const clamped = Math.max(0, Math.min(45, trueThicknessMm));
  const apparentMm = Math.max(0, Math.round((clamped + zeroErrorMm) * 10) / 10);
  const mainScaleMm = Math.floor(apparentMm);
  const vernierCoincidence = Math.round((apparentMm - mainScaleMm) * 10) % 10;
  const rawReadingMm = mainScaleMm + vernierCoincidence * 0.1;
  const correctedReadingMm = Math.round((rawReadingMm - zeroErrorMm) * 100) / 100;
  return {
    mainScaleMm,
    vernierCoincidence,
    rawReadingMm: Math.round(rawReadingMm * 100) / 100,
    correctedReadingMm,
    correctedReadingCm: Math.round((correctedReadingMm / 10) * 1000) / 1000,
  };
}

export interface MicrometerReadingResult {
  sleeveMm: number;
  thimbleDiv: number;
  rawReadingMm: number;
  correctedReadingMm: number;
}

export function calculateMicrometerReading(
  trueDiameterMm: number,
  zeroErrorMm = 0
): MicrometerReadingResult {
  const clamped = Math.max(0, Math.min(20, trueDiameterMm));
  const apparentMm = Math.max(0, Math.round((clamped + zeroErrorMm) * 100) / 100);
  const sleeveMm = Math.floor(apparentMm * 2) / 2;
  const thimbleDiv = Math.round((apparentMm - sleeveMm) * 100) % 50;
  const rawReadingMm = sleeveMm + thimbleDiv * 0.01;
  const correctedReadingMm = Math.round((rawReadingMm - zeroErrorMm) * 1000) / 1000;
  return {
    sleeveMm,
    thimbleDiv,
    rawReadingMm: Math.round(rawReadingMm * 1000) / 1000,
    correctedReadingMm,
  };
}

export interface ErrorPropagationResult {
  value: number;
  absoluteError: number;
  fractionalError: number;
  percentageError: number;
}

/**
 * Computes z = k * a^p * b^q / c^r with standard Form V error propagation:
 * dz/z = |p|(da/a) + |q|(db/b) + |r|(dc/c)
 */
export function calculatePowerProductError(params: {
  k?: number;
  a: number;
  da: number;
  p: number;
  b: number;
  db: number;
  q: number;
  c: number;
  dc: number;
  r: number;
}): ErrorPropagationResult {
  const k = params.k ?? 1;
  const safeA = Math.abs(params.a) > 1e-9 ? params.a : 1;
  const safeB = Math.abs(params.b) > 1e-9 ? params.b : 1;
  const safeC = Math.abs(params.c) > 1e-9 ? params.c : 1;

  const value = (k * Math.pow(params.a, params.p) * Math.pow(params.b, params.q)) / Math.pow(safeC, params.r);
  const fractionalError =
    Math.abs(params.p) * (Math.abs(params.da) / Math.abs(safeA)) +
    Math.abs(params.q) * (Math.abs(params.db) / Math.abs(safeB)) +
    Math.abs(params.r) * (Math.abs(params.dc) / Math.abs(safeC));
  const absoluteError = Math.abs(value) * fractionalError;

  return {
    value,
    absoluteError,
    fractionalError,
    percentageError: fractionalError * 100,
  };
}

export interface DcCircuitAnalysis {
  equivalentExternalResistance: number;
  totalResistance: number;
  currentAmps: number;
  terminalPdVolts: number;
  lostVolts: number;
  powerExternalWatts: number;
  efficiencyPct: number;
}

export function analyzeDcCircuit(params: {
  emfVolts: number;
  internalResistance: number;
  r1: number;
  r2: number;
  topology: 'series' | 'parallel';
}): DcCircuitAnalysis {
  const rExt =
    params.topology === 'series'
      ? params.r1 + params.r2
      : (params.r1 * params.r2) / Math.max(0.001, params.r1 + params.r2);
  const rTotal = rExt + params.internalResistance;
  const currentAmps = params.emfVolts / Math.max(0.001, rTotal);
  const terminalPdVolts = currentAmps * rExt;
  const lostVolts = currentAmps * params.internalResistance;
  const powerExternalWatts = currentAmps * currentAmps * rExt;
  const efficiencyPct = rTotal > 0 ? (rExt / rTotal) * 100 : 0;

  return {
    equivalentExternalResistance: rExt,
    totalResistance: rTotal,
    currentAmps,
    terminalPdVolts,
    lostVolts,
    powerExternalWatts,
    efficiencyPct,
  };
}

export interface MetreBridgeAnalysis {
  balanceLengthCm: number;
  unknownCalculatedOhms: number;
  galvanometerImbalance: number; // -1..+1 scaled deflection at current jockey position
  isBalanced: boolean;
}

/**
 * TIE Form VI Physics Metre Bridge (100 cm wire):
 * Known R_known on left gap, unknown R_x on right gap (or tested against jockey l cm).
 * At balance: R_known / R_x = l / (100 - l) => l_bal = 100 * R_known / (R_known + R_x)
 */
export function analyzeMetreBridge(params: {
  rKnown: number;
  rUnknownActual: number;
  jockeyCm: number;
}): MetreBridgeAnalysis {
  const sum = Math.max(0.001, params.rKnown + params.rUnknownActual);
  const balanceLengthCm = (100 * params.rKnown) / sum;
  const clampedL = Math.max(1, Math.min(99, params.jockeyCm));
  const unknownCalculatedOhms = (params.rKnown * (100 - clampedL)) / clampedL;
  const diffRatio = (params.jockeyCm - balanceLengthCm) / 50;
  const galvanometerImbalance = Math.max(-1, Math.min(1, diffRatio));
  const isBalanced = Math.abs(params.jockeyCm - balanceLengthCm) <= 0.6;

  return {
    balanceLengthCm,
    unknownCalculatedOhms,
    galvanometerImbalance,
    isBalanced,
  };
}

export function calculatePendulumPeriod(lengthMeters: number, gravityMs2: number): number {
  return 2 * Math.PI * Math.sqrt(Math.max(0.05, lengthMeters) / Math.max(0.5, gravityMs2));
}
