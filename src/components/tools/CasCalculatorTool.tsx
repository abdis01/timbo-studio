import React, { useState, useMemo } from 'react';
import {
  evaluateExpression,
  symbolicDerivative,
  simplifyExpression,
} from '../../utils/mathEngine';
import { KatexFormula } from '../MathText';
import { Trash2, Plus } from 'lucide-react';

interface CasCalculatorToolProps {
  initialExpression?: string;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

interface HistoryEntry {
  id: string;
  mode: 'evaluate' | 'derivative' | 'simplify';
  input: string;
  output: string;
  latex: string;
}

const PRESETS = [
  { label: '3×3 Determinant', mode: 'evaluate' as const, expr: 'det([[2, 1, 0], [0, 3, 1], [1, 0, 2]])' },
  { label: 'd/dx Derivative', mode: 'derivative' as const, expr: 'x^3 * sin(x) + 4*x' },
  { label: 'Complex (1.1j)', mode: 'evaluate' as const, expr: '(3 + 4i) * (1 - 2i)' },
  { label: 'Simplify Algebra', mode: 'simplify' as const, expr: '2*x^2 + 3*x + x^2 - x + 4' },
  { label: 'Photon E = hc/λ', mode: 'evaluate' as const, expr: '6.626e-34 * 3e8 / 589e-9' },
];

export const CasCalculatorTool: React.FC<CasCalculatorToolProps> = ({
  initialExpression = 'det([[2, 1, 0], [0, 3, 1], [1, 0, 2]])',
  compact = false,
  onStateChange,
}) => {
  const [expr, setExpr] = useState(initialExpression);
  const [mode, setMode] = useState<'evaluate' | 'derivative' | 'simplify'>('evaluate');
  const [xVal, setXVal] = useState('2');
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const result = useMemo(() => {
    const parsedX = parseFloat(xVal);
    const scope: Record<string, number> = Number.isFinite(parsedX)
      ? { x: parsedX }
      : {};
    if (mode === 'derivative') {
      const d = symbolicDerivative(expr, 'x');
      return {
        ok: d.ok,
        output: d.derivative,
        latex: d.latex ? `\\frac{d}{dx}\\left(${expr}\\right) = ${d.latex}` : '',
        error: d.error,
      };
    }
    if (mode === 'simplify') {
      const s = simplifyExpression(expr);
      return {
        ok: s.ok,
        output: s.simplified,
        latex: s.latex || '',
        error: s.error,
      };
    }
    const ev = evaluateExpression(expr, scope);
    return {
      ok: ev.ok,
      output: ev.formatted,
      latex: ev.latex ? `${ev.latex} = ${ev.formatted}` : '',
      error: ev.error,
    };
  }, [expr, mode, xVal]);

  const commitToTape = () => {
    if (!result.ok || !result.output) return;
    const entry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      mode,
      input: expr,
      output: result.output,
      latex: result.latex,
    };
    setHistory((prev) => [entry, ...prev].slice(0, 12));
    onStateChange?.(`CAS ${mode}: ${expr} -> ${result.output}`);
  };

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center p-[3px] rounded-xl apple-subsurface">
          {(['evaluate', 'derivative', 'simplify'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className="px-3 py-1 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0 capitalize"
              style={{
                backgroundColor: mode === m ? 'var(--bg-surface)' : 'transparent',
                color: mode === m ? 'var(--color-primary)' : 'var(--text-muted)',
                boxShadow: mode === m ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {m === 'evaluate' ? 'Evaluate' : m === 'derivative' ? 'd/dx Derivative' : 'Simplify'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            x =
          </label>
          <input
            type="number"
            aria-label="Scope variable x"
            value={xVal}
            onChange={(e) => setXVal(e.target.value)}
            className="w-20 px-2.5 py-1.5 text-xs font-mono rounded-xl border focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            type="text"
            aria-label="Mathematical expression"
            value={expr}
            onChange={(e) => {
              setExpr(e.target.value);
              onStateChange?.(`CAS expression: ${e.target.value}`);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitToTape();
            }}
            placeholder="e.g. det([[2,1],[1,3]]) or x^3 * sin(x)"
            className="flex-1 px-3 py-2 text-sm font-mono rounded-xl border focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          />
          <button
            type="button"
            onClick={commitToTape}
            className="apple-cta inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Record
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setMode(p.mode);
                setExpr(p.expr);
              }}
              className="px-2.5 py-1 text-xs rounded-xl border transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-2xl apple-surface min-h-[96px] flex flex-col justify-center">
        {result.ok ? (
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
              Rendered Output
            </div>
            <div className="overflow-x-auto py-0.5" style={{ color: 'var(--text-main)' }}>
              <KatexFormula tex={result.latex || result.output} block />
            </div>
            <div
              className="text-sm font-mono tabular-nums pt-1.5 border-t"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--color-primary)' }}
            >
              = {result.output}
            </div>
          </div>
        ) : (
          <div className="text-xs font-mono text-amber-600 dark:text-amber-400">
            {result.error}
          </div>
        )}
      </div>

      {!compact && (
        <div className="flex-1 min-h-[150px] rounded-2xl apple-surface p-3.5 flex flex-col">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-main)' }}>
              Calculation Tape
            </span>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="inline-flex items-center gap-1 text-xs hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <div className="text-xs my-auto text-center py-5" style={{ color: 'var(--text-muted)' }}>
              Press Record or Enter to log symbolic steps and evaluations to the tape.
            </div>
          ) : (
            <div className="space-y-1.5 overflow-y-auto pr-1">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl border flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                      {item.mode} · {item.input}
                    </div>
                    <div className="text-sm font-mono font-medium truncate" style={{ color: 'var(--text-main)' }}>
                      = {item.output}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMode(item.mode);
                      setExpr(item.input);
                    }}
                    className="text-xs px-2.5 py-1 rounded-xl border shrink-0"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    Reuse
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
