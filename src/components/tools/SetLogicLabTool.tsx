import React, { useMemo, useState } from 'react';
import {
  computeThreeSetUnionCardinality,
  evaluateSetPresetMembership,
  evaluateTruthTable,
  type SetOperationPresetId,
} from '../../utils/tieLogicAndSets';

interface SetLogicLabToolProps {
  initialMode?: 'venn' | 'truth-table';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const SET_PRESETS: Array<{
  id: SetOperationPresetId;
  label: string;
  notation: string;
  sets: 2 | 3;
}> = [
  { id: 'a-union-b', label: 'A ∪ B', notation: 'A ∪ B', sets: 2 },
  { id: 'a-inter-b', label: 'A ∩ B', notation: 'A ∩ B', sets: 2 },
  { id: 'a-minus-b', label: 'A \\ B', notation: 'A − B = A ∩ B′', sets: 2 },
  { id: 'sym-diff', label: 'A △ B', notation: '(A \\ B) ∪ (B \\ A)', sets: 2 },
  { id: 'demorgan-1', label: "(A ∪ B)'", notation: "(A ∪ B)' = A' ∩ B' (De Morgan)", sets: 2 },
  { id: 'demorgan-2', label: "(A ∩ B)'", notation: "(A ∩ B)' = A' ∪ B' (De Morgan)", sets: 2 },
  { id: 'three-union', label: 'A ∪ B ∪ C', notation: 'A ∪ B ∪ C', sets: 3 },
  { id: 'three-inter', label: 'A ∩ B ∩ C', notation: 'A ∩ B ∩ C', sets: 3 },
  { id: 'only-a-and-b-not-c', label: '(A ∩ B) \\ C', notation: 'A ∩ B ∩ C′', sets: 3 },
];

const LOGIC_EXAMPLES = [
  { label: 'Modus Ponens', expr: '((p -> q) && p) -> q' },
  { label: 'De Morgan', expr: '!(p || q) <-> (!p && !q)' },
  { label: 'Implication', expr: '(p -> q) <-> (!p || q)' },
  { label: 'Contrapositive', expr: '(p -> q) <-> (!q -> !p)' },
  { label: 'Switch Series/Parallel', expr: '(p && q) || (p && !r)' },
];

export const SetLogicLabTool: React.FC<SetLogicLabToolProps> = ({
  initialMode = 'venn',
  compact = false,
  onStateChange,
}) => {
  const [mode, setMode] = useState<'venn' | 'truth-table'>(initialMode);
  const [setPreset, setSetPreset] = useState<SetOperationPresetId>('demorgan-1');
  const [nA, setNA] = useState(30);
  const [nB, setNB] = useState(25);
  const [nC, setNC] = useState(20);
  const [nAB, setNAB] = useState(10);
  const [nBC, setNBC] = useState(8);
  const [nAC, setNAC] = useState(7);
  const [nABC, setNABC] = useState(3);

  const [logicExpr, setLogicExpr] = useState('!(p || q) <-> (!p && !q)');

  const activeSetMeta = SET_PRESETS.find((p) => p.id === setPreset) ?? SET_PRESETS[0];

  const cardStats = useMemo(
    () =>
      computeThreeSetUnionCardinality({
        nA,
        nB,
        nC,
        nAB,
        nBC,
        nAC,
        nABC,
      }),
    [nA, nB, nC, nAB, nBC, nAC, nABC]
  );

  const truthResult = useMemo(() => evaluateTruthTable(logicExpr), [logicExpr]);

  const handleSelectSet = (id: SetOperationPresetId) => {
    setSetPreset(id);
    const meta = SET_PRESETS.find((p) => p.id === id);
    onStateChange?.(`Set Algebra: ${meta?.notation ?? id}`);
  };

  // Evaluate 20x14 grid of test points inside the SVG Venn canvas for crisp exact shading
  const renderVennCanvas = () => {
    const isThree = activeSetMeta.sets === 3;
    const w = 440;
    const h = 250;
    const cA = isThree ? { x: 180, y: 100, r: 68 } : { x: 175, y: 125, r: 72 };
    const cB = isThree ? { x: 260, y: 100, r: 68 } : { x: 265, y: 125, r: 72 };
    const cC = { x: 220, y: 162, r: 68 };

    const cellW = 10;
    const cellH = 10;
    const shadedCells: Array<{ x: number; y: number }> = [];
    for (let px = 16; px < w - 16; px += cellW) {
      for (let py = 14; py < h - 14; py += cellH) {
        const cx = px + cellW / 2;
        const cy = py + cellH / 2;
        const inA = Math.hypot(cx - cA.x, cy - cA.y) <= cA.r;
        const inB = Math.hypot(cx - cB.x, cy - cB.y) <= cB.r;
        const inC = isThree ? Math.hypot(cx - cC.x, cy - cC.y) <= cC.r : false;
        if (evaluateSetPresetMembership(setPreset, { inA, inB, inC })) {
          shadedCells.push({ x: px, y: py });
        }
      }
    }

    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full max-w-[540px] mx-auto block"
        role="img"
        aria-label={`Venn diagram shading for ${activeSetMeta.notation}`}
      >
        <rect
          x="8"
          y="8"
          width={w - 16}
          height={h - 16}
          rx="14"
          fill="var(--bg-base)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />
        <text x="20" y="28" fontSize="12" fontWeight="700" fill="var(--text-muted)">
          U
        </text>
        {shadedCells.map((cell, i) => (
          <rect
            key={i}
            x={cell.x}
            y={cell.y}
            width={cellW - 1}
            height={cellH - 1}
            rx="2"
            fill="var(--color-primary)"
            fillOpacity="0.28"
          />
        ))}
        <circle
          cx={cA.x}
          cy={cA.y}
          r={cA.r}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="2.2"
        />
        <circle
          cx={cB.x}
          cy={cB.y}
          r={cB.r}
          fill="none"
          stroke="var(--color-cta)"
          strokeWidth="2.2"
        />
        {isThree && (
          <circle
            cx={cC.x}
            cy={cC.y}
            r={cC.r}
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="2.2"
          />
        )}
        <text x={cA.x - 42} y={cA.y - 36} fontSize="13" fontWeight="700" fill="var(--color-primary)">
          A
        </text>
        <text x={cB.x + 32} y={cB.y - 36} fontSize="13" fontWeight="700" fill="var(--color-cta)">
          B
        </text>
        {isThree && (
          <text x={cC.x - 5} y={cC.y + 56} fontSize="13" fontWeight="700" fill="#0EA5E9">
            C
          </text>
        )}
      </svg>
    );
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'venn', label: 'Venn & Set Algebra' },
              { id: 'truth-table', label: 'Truth Tables & Switches' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className="px-3 py-1.5 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: mode === tab.id ? 'var(--bg-surface)' : 'transparent',
                color: mode === tab.id ? 'var(--color-cta)' : 'var(--text-muted)',
                boxShadow: mode === tab.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          TIE Form V · Competence 2.1
        </span>
      </div>

      {mode === 'venn' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SET_PRESETS.map((p) => {
              const active = setPreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectSet(p.id)}
                  className="px-2.5 py-1 text-xs font-mono rounded-xl border whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--color-cta-soft)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--color-cta)' : 'var(--border-subtle)',
                    color: active ? 'var(--color-cta)' : 'var(--text-main)',
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl apple-surface p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                Shaded Region: {activeSetMeta.notation}
              </span>
              <span className="font-mono tabular-nums" style={{ color: 'var(--color-primary)' }}>
                {activeSetMeta.sets}-Set Universe
              </span>
            </div>
            {renderVennCanvas()}
          </div>

          {!compact && (
            <div className="rounded-2xl apple-surface p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-main)' }}>
                  Inclusion–Exclusion Cardinality Solver: n(A ∪ B ∪ C)
                </span>
                <span className="text-xs font-mono font-semibold tabular-nums" style={{ color: 'var(--color-primary)' }}>
                  n(A ∪ B ∪ C) = {cardStats.unionTotal}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
                {[
                  { label: 'n(A)', val: nA, set: setNA },
                  { label: 'n(B)', val: nB, set: setNB },
                  { label: 'n(C)', val: nC, set: setNC },
                  { label: 'n(A∩B)', val: nAB, set: setNAB },
                  { label: 'n(B∩C)', val: nBC, set: setNBC },
                  { label: 'n(A∩C)', val: nAC, set: setNAC },
                  { label: 'n(A∩B∩C)', val: nABC, set: setNABC },
                ].map((item) => (
                  <label key={item.label} className="flex flex-col gap-1">
                    <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {item.label}
                    </span>
                    <input
                      type="number"
                      aria-label={item.label}
                      value={item.val}
                      min={0}
                      onChange={(e) => item.set(Math.max(0, parseInt(e.target.value, 10) || 0))}
                      className="px-2 py-1 rounded-xl border font-mono text-xs"
                      style={{
                        backgroundColor: 'var(--bg-base)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-main)',
                      }}
                    />
                  </label>
                ))}
              </div>

              <div
                className="text-xs font-mono tabular-nums pt-2 border-t flex flex-wrap gap-4"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <span>Only A: {cardStats.onlyA}</span>
                <span>Only B: {cardStats.onlyB}</span>
                <span>Only C: {cardStats.onlyC}</span>
                <span>Only A∩B: {cardStats.onlyAB}</span>
                <span>Only B∩C: {cardStats.onlyBC}</span>
                <span>Only A∩C: {cardStats.onlyAC}</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                aria-label="Logical statement"
                value={logicExpr}
                onChange={(e) => {
                  setLogicExpr(e.target.value);
                  onStateChange?.(`Truth Table: ${e.target.value}`);
                }}
                placeholder="e.g. (p -> q) && !r"
                className="flex-1 min-w-[220px] px-3 py-2 text-sm font-mono rounded-xl border focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              />
              {truthResult.ok && truthResult.classification && (
                <span
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--color-cta-soft)',
                    borderColor: 'var(--color-cta)',
                    color: 'var(--color-cta)',
                  }}
                >
                  {truthResult.classification}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LOGIC_EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => {
                    setLogicExpr(ex.expr);
                    onStateChange?.(`Truth Table: ${ex.label}`);
                  }}
                  className="px-2.5 py-1 text-xs rounded-xl border whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          {truthResult.ok ? (
            <>
              <div className="rounded-2xl apple-surface p-3 text-xs space-y-1">
                <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                  Equivalent Electrical Switching Network (TIE 2.1d)
                </div>
                <div className="font-mono" style={{ color: 'var(--color-primary)' }}>
                  {truthResult.switchingDescription}
                </div>
              </div>

              <div className="rounded-2xl apple-surface overflow-x-auto">
                <table className="w-full text-xs font-mono text-left">
                  <thead>
                    <tr
                      className="border-b"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                    >
                      {truthResult.variables.map((v) => (
                        <th key={v} className="px-3 py-2 font-semibold">
                          {v}
                        </th>
                      ))}
                      <th className="px-3 py-2 font-semibold" style={{ color: 'var(--color-primary)' }}>
                        {logicExpr}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {truthResult.rows.map((row, idx) => (
                      <tr
                        key={idx}
                        className="border-b last:border-b-0"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        {truthResult.variables.map((v) => (
                          <td
                            key={v}
                            className="px-3 py-1.5 tabular-nums"
                            style={{ color: 'var(--text-main)' }}
                          >
                            {row.inputs[v] ? 'T' : 'F'}
                          </td>
                        ))}
                        <td
                          className="px-3 py-1.5 font-bold tabular-nums"
                          style={{
                            color: row.result ? 'var(--color-primary)' : 'var(--color-cta)',
                          }}
                        >
                          {row.result ? 'T' : 'F'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="p-3 rounded-xl apple-surface text-xs font-mono text-amber-600 dark:text-amber-400">
              {truthResult.error}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
