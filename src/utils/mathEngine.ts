import { create, all } from 'mathjs';

const math = create(all, {});

export interface EvaluationResult {
  ok: boolean;
  formatted: string;
  latex: string;
  numericValue?: number;
  error?: string;
}

export function evaluateExpression(expr: string, scope: Record<string, number> = {}): EvaluationResult {
  const trimmed = expr.trim();
  if (!trimmed) {
    return { ok: false, formatted: '', latex: '', error: 'Enter an expression to evaluate.' };
  }

  try {
    const node = math.parse(trimmed);
    const latex = node.toTex();
    const compiled = node.compile();
    const value = compiled.evaluate({ ...scope });

    if (typeof value === 'function') {
      return { ok: true, formatted: 'Function defined', latex };
    }

    const formatted = math.format(value, { precision: 10 });
    const numericValue =
      typeof value === 'number' && Number.isFinite(value) ? value : undefined;

    return {
      ok: true,
      formatted,
      latex,
      numericValue,
    };
  } catch (err: unknown) {
    return {
      ok: false,
      formatted: '',
      latex: '',
      error: err instanceof Error ? err.message : 'Invalid mathematical expression.',
    };
  }
}

export function symbolicDerivative(
  expr: string,
  variable = 'x'
): { ok: boolean; derivative: string; latex: string; error?: string } {
  const trimmed = expr.trim();
  if (!trimmed) {
    return { ok: false, derivative: '', latex: '', error: 'Enter a function of x.' };
  }
  try {
    const d = math.derivative(trimmed, variable);
    return {
      ok: true,
      derivative: d.toString(),
      latex: d.toTex(),
    };
  } catch (err: unknown) {
    return {
      ok: false,
      derivative: '',
      latex: '',
      error: err instanceof Error ? err.message : 'Unable to differentiate expression.',
    };
  }
}

export function simplifyExpression(
  expr: string
): { ok: boolean; simplified: string; latex: string; error?: string } {
  const trimmed = expr.trim();
  if (!trimmed) {
    return { ok: false, simplified: '', latex: '', error: 'Enter an expression to simplify.' };
  }
  try {
    const s = math.simplify(trimmed);
    return {
      ok: true,
      simplified: s.toString(),
      latex: s.toTex(),
    };
  } catch (err: unknown) {
    return {
      ok: false,
      simplified: '',
      latex: '',
      error: err instanceof Error ? err.message : 'Unable to simplify expression.',
    };
  }
}

export function evaluateAtX(expr: string, x: number): number | null {
  try {
    const compiled = math.compile(expr);
    const val = compiled.evaluate({ x });
    if (typeof val === 'number' && Number.isFinite(val)) {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export function evaluateSurfaceXY(expr: string, x: number, y: number): number | null {
  try {
    const compiled = math.compile(expr);
    const val = compiled.evaluate({ x, y });
    if (typeof val === 'number' && Number.isFinite(val)) {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export function numericalDerivativeAtX(expr: string, x: number, h = 1e-5): number | null {
  const fPlus = evaluateAtX(expr, x + h);
  const fMinus = evaluateAtX(expr, x - h);
  if (fPlus === null || fMinus === null) return null;
  return (fPlus - fMinus) / (2 * h);
}

export function simpsonIntegral(
  expr: string,
  a: number,
  b: number,
  steps = 200
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  if (a === b) return 0;
  const n = steps % 2 === 0 ? steps : steps + 1;
  const h = (b - a) / n;
  const fa = evaluateAtX(expr, a);
  const fb = evaluateAtX(expr, b);
  if (fa === null || fb === null) return null;

  let sum = fa + fb;
  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    const fx = evaluateAtX(expr, x);
    if (fx === null) return null;
    sum += (i % 2 === 0 ? 2 : 4) * fx;
  }
  return (h / 3) * sum;
}

export function sampleFunction2D(
  expr: string,
  xMin: number,
  xMax: number,
  samples = 300
): Array<{ x: number; y: number | null }> {
  const result: Array<{ x: number; y: number | null }> = [];
  if (samples < 2 || xMax <= xMin) return result;
  let compiled: math.EvalFunction;
  try {
    compiled = math.compile(expr);
  } catch {
    return result;
  }
  const dx = (xMax - xMin) / (samples - 1);
  for (let i = 0; i < samples; i++) {
    const x = xMin + i * dx;
    try {
      const val = compiled.evaluate({ x });
      if (typeof val === 'number' && Number.isFinite(val) && Math.abs(val) < 1e5) {
        result.push({ x, y: val });
      } else {
        result.push({ x, y: null });
      }
    } catch {
      result.push({ x, y: null });
    }
  }
  return result;
}
