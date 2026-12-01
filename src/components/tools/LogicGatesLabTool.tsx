import React, { useMemo, useState } from 'react';
import {
  evaluateFullAdder,
  evaluateGate,
  evaluateHalfAdder,
  type GateKind,
} from '../../utils/tieLogicAndSets';

interface LogicGatesLabToolProps {
  initialPreset?: 'gates' | 'half-adder' | 'full-adder';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const GATES: GateKind[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'];

const GATE_FORMULAS: Record<GateKind, string> = {
  AND: 'Y = A · B',
  OR: 'Y = A + B',
  NOT: 'Y = Ā',
  NAND: 'Y = (A · B)′',
  NOR: 'Y = (A + B)′',
  XOR: 'Y = A ⊕ B',
  XNOR: 'Y = (A ⊕ B)′',
};

export const LogicGatesLabTool: React.FC<LogicGatesLabToolProps> = ({
  initialPreset = 'gates',
  compact = false,
  onStateChange,
}) => {
  const [circuitMode, setCircuitMode] = useState<'gates' | 'half-adder' | 'full-adder'>(
    initialPreset
  );
  const [selectedGate, setSelectedGate] = useState<GateKind>('NAND');
  const [inA, setInA] = useState<0 | 1>(1);
  const [inB, setInB] = useState<0 | 1>(0);
  const [inC, setInC] = useState<0 | 1>(1);

  const singleOut = useMemo(
    () => evaluateGate(selectedGate, inA, inB),
    [selectedGate, inA, inB]
  );
  const halfAdder = useMemo(() => evaluateHalfAdder(inA, inB), [inA, inB]);
  const fullAdder = useMemo(
    () => evaluateFullAdder(inA, inB, inC),
    [inA, inB, inC]
  );

  const toggleA = () => {
    const next: 0 | 1 = inA === 1 ? 0 : 1;
    setInA(next);
    onStateChange?.(`Logic Gates (${circuitMode}): A=${next}, B=${inB}`);
  };
  const toggleB = () => {
    const next: 0 | 1 = inB === 1 ? 0 : 1;
    setInB(next);
    onStateChange?.(`Logic Gates (${circuitMode}): A=${inA}, B=${next}`);
  };
  const toggleC = () => {
    const next: 0 | 1 = inC === 1 ? 0 : 1;
    setInC(next);
    onStateChange?.(`Logic Gates (${circuitMode}): A=${inA}, B=${inB}, Cin=${next}`);
  };

  const wireColor = (bit: 0 | 1) => (bit === 1 ? 'var(--color-primary)' : 'var(--text-muted)');

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'gates', label: 'Basic & Universal Gates' },
              { id: 'half-adder', label: 'Half-Adder' },
              { id: 'full-adder', label: 'Full-Adder' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCircuitMode(item.id);
                onStateChange?.(`Logic Gates mode: ${item.label}`);
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: circuitMode === item.id ? 'var(--bg-surface)' : 'transparent',
                color: circuitMode === item.id ? 'var(--color-cta)' : 'var(--text-muted)',
                boxShadow: circuitMode === item.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          TIE Form V CS 1.1(b) · Physics 1.1(c)
        </span>
      </div>

      {circuitMode === 'gates' && (
        <div className="flex flex-wrap gap-1.5">
          {GATES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setSelectedGate(g);
                onStateChange?.(`Logic Gate ${g}: A=${inA}, B=${inB}`);
              }}
              className="px-2.5 py-1 text-xs font-mono font-semibold rounded-xl border whitespace-nowrap shrink-0"
              style={{
                backgroundColor: selectedGate === g ? 'var(--color-cta-soft)' : 'var(--bg-surface)',
                borderColor: selectedGate === g ? 'var(--color-cta)' : 'var(--border-subtle)',
                color: selectedGate === g ? 'var(--color-cta)' : 'var(--text-main)',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      {/* Interactive Switch Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl apple-surface">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleA}
            className="px-3 py-1.5 rounded-xl border text-xs font-mono font-bold whitespace-nowrap"
            style={{
              backgroundColor: inA === 1 ? 'var(--color-primary)' : 'var(--bg-base)',
              borderColor: inA === 1 ? 'var(--color-primary)' : 'var(--border-subtle)',
              color: inA === 1 ? '#FFFFFF' : 'var(--text-main)',
            }}
          >
            Input A = {inA}
          </button>

          {(circuitMode !== 'gates' || selectedGate !== 'NOT') && (
            <button
              type="button"
              onClick={toggleB}
              className="px-3 py-1.5 rounded-xl border text-xs font-mono font-bold whitespace-nowrap"
              style={{
                backgroundColor: inB === 1 ? 'var(--color-primary)' : 'var(--bg-base)',
                borderColor: inB === 1 ? 'var(--color-primary)' : 'var(--border-subtle)',
                color: inB === 1 ? '#FFFFFF' : 'var(--text-main)',
              }}
            >
              Input B = {inB}
            </button>
          )}

          {circuitMode === 'full-adder' && (
            <button
              type="button"
              onClick={toggleC}
              className="px-3 py-1.5 rounded-xl border text-xs font-mono font-bold whitespace-nowrap"
              style={{
                backgroundColor: inC === 1 ? 'var(--color-primary)' : 'var(--bg-base)',
                borderColor: inC === 1 ? 'var(--color-primary)' : 'var(--border-subtle)',
                color: inC === 1 ? '#FFFFFF' : 'var(--text-main)',
              }}
            >
              Carry-In Cᵢₙ = {inC}
            </button>
          )}
        </div>

        <div className="text-xs font-mono font-bold tabular-nums" style={{ color: 'var(--color-cta)' }}>
          {circuitMode === 'gates' && `${GATE_FORMULAS[selectedGate]} → Y = ${singleOut}`}
          {circuitMode === 'half-adder' && `Sum S = ${halfAdder.sum} · Carry C = ${halfAdder.carry}`}
          {circuitMode === 'full-adder' &&
            `Sum S = ${fullAdder.sum} · Carry-Out Cₒᵤₜ = ${fullAdder.cout}`}
        </div>
      </div>

      {/* Live Gate Schematic */}
      <div className="rounded-2xl apple-surface p-3.5">
        <svg
          viewBox="0 0 460 170"
          className="w-full max-w-[560px] mx-auto block"
          role="img"
          aria-label="Digital logic gate schematic with live signal states"
        >
          {circuitMode === 'gates' && (
            <>
              <line x1="60" y1="62" x2="175" y2="62" stroke={wireColor(inA)} strokeWidth="3" />
              <text x="36" y="66" fontSize="11" fontFamily="JetBrains Mono, monospace" fill={wireColor(inA)}>
                A:{inA}
              </text>
              {selectedGate !== 'NOT' && (
                <>
                  <line x1="60" y1="108" x2="175" y2="108" stroke={wireColor(inB)} strokeWidth="3" />
                  <text x="36" y="112" fontSize="11" fontFamily="JetBrains Mono, monospace" fill={wireColor(inB)}>
                    B:{inB}
                  </text>
                </>
              )}
              <rect
                x="175"
                y="42"
                width="110"
                height="86"
                rx="16"
                fill="var(--bg-elevated)"
                stroke="var(--border-subtle)"
                strokeWidth="2"
              />
              <text x="230" y="88" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                {selectedGate}
              </text>
              <line x1="285" y1="85" x2="395" y2="85" stroke={wireColor(singleOut)} strokeWidth="3.5" />
              <circle cx="408" cy="85" r="14" fill={singleOut ? 'var(--color-primary)' : 'var(--bg-base)'} stroke={wireColor(singleOut)} strokeWidth="2.5" />
              <text x="408" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={singleOut ? '#FFFFFF' : 'var(--text-main)'}>
                {singleOut}
              </text>
            </>
          )}

          {circuitMode === 'half-adder' && (
            <>
              <line x1="56" y1="54" x2="175" y2="54" stroke={wireColor(inA)} strokeWidth="2.6" />
              <line x1="56" y1="116" x2="175" y2="116" stroke={wireColor(inB)} strokeWidth="2.6" />
              <line x1="120" y1="54" x2="120" y2="102" stroke={wireColor(inA)} strokeWidth="2" />
              <line x1="120" y1="102" x2="175" y2="102" stroke={wireColor(inA)} strokeWidth="2" />
              <line x1="138" y1="116" x2="138" y2="68" stroke={wireColor(inB)} strokeWidth="2" />
              <line x1="138" y1="68" x2="175" y2="68" stroke={wireColor(inB)} strokeWidth="2" />
              <text x="24" y="58" fontSize="11" fontFamily="JetBrains Mono, monospace" fill={wireColor(inA)}>A:{inA}</text>
              <text x="24" y="120" fontSize="11" fontFamily="JetBrains Mono, monospace" fill={wireColor(inB)}>B:{inB}</text>

              <rect x="175" y="38" width="95" height="42" rx="10" fill="var(--bg-elevated)" stroke="var(--border-subtle)" strokeWidth="1.8" />
              <text x="222" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">XOR</text>

              <rect x="175" y="92" width="95" height="42" rx="10" fill="var(--bg-elevated)" stroke="var(--border-subtle)" strokeWidth="1.8" />
              <text x="222" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">AND</text>

              <line x1="270" y1="59" x2="365" y2="59" stroke={wireColor(halfAdder.sum)} strokeWidth="3" />
              <text x="376" y="63" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={wireColor(halfAdder.sum)}>Sum = {halfAdder.sum}</text>

              <line x1="270" y1="113" x2="365" y2="113" stroke={wireColor(halfAdder.carry)} strokeWidth="3" />
              <text x="376" y="117" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={wireColor(halfAdder.carry)}>Carry = {halfAdder.carry}</text>
            </>
          )}

          {circuitMode === 'full-adder' && (
            <>
              <text x="16" y="46" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill={wireColor(inA)}>A:{inA}</text>
              <text x="16" y="72" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill={wireColor(inB)}>B:{inB}</text>
              <text x="16" y="132" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill={wireColor(inC)}>Cin:{inC}</text>

              <rect x="78" y="32" width="84" height="46" rx="8" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
              <text x="120" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                HA₁ (A⊕B)
              </text>
              <line x1="162" y1="48" x2="215" y2="48" stroke={wireColor(fullAdder.halfSum)} strokeWidth="2.4" />

              <rect x="215" y="34" width="90" height="46" rx="8" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
              <text x="260" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                XOR (Sum)
              </text>
              <line x1="305" y1="57" x2="375" y2="57" stroke={wireColor(fullAdder.sum)} strokeWidth="3" />
              <text x="382" y="61" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={wireColor(fullAdder.sum)}>
                S = {fullAdder.sum}
              </text>

              <rect x="215" y="102" width="90" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
              <text x="260" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                OR (Cout)
              </text>
              <line x1="305" y1="124" x2="375" y2="124" stroke={wireColor(fullAdder.cout)} strokeWidth="3" />
              <text x="382" y="128" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={wireColor(fullAdder.cout)}>
                Cout = {fullAdder.cout}
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Live Highlighted Truth Table */}
      {!compact && (
        <div className="rounded-2xl apple-surface overflow-x-auto">
          <table className="w-full text-xs font-mono text-left">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th className="px-3 py-2">A</th>
                {(circuitMode !== 'gates' || selectedGate !== 'NOT') && <th className="px-3 py-2">B</th>}
                {circuitMode === 'full-adder' && <th className="px-3 py-2">Cᵢₙ</th>}
                {circuitMode === 'gates' ? (
                  <th className="px-3 py-2" style={{ color: 'var(--color-primary)' }}>Y</th>
                ) : (
                  <>
                    <th className="px-3 py-2" style={{ color: 'var(--color-primary)' }}>Sum</th>
                    <th className="px-3 py-2" style={{ color: 'var(--color-cta)' }}>Carry</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {circuitMode === 'gates' && selectedGate === 'NOT'
                ? ([0, 1] as const).map((a) => {
                    const active = a === inA;
                    const y = evaluateGate('NOT', a);
                    return (
                      <tr
                        key={a}
                        style={{
                          backgroundColor: active ? 'var(--color-cta-soft)' : 'transparent',
                        }}
                      >
                        <td className="px-3 py-1.5">{a}</td>
                        <td className="px-3 py-1.5 font-bold" style={{ color: 'var(--color-primary)' }}>{y}</td>
                      </tr>
                    );
                  })
                : circuitMode === 'full-adder'
                  ? (
                      [
                        [0, 0, 0],
                        [0, 0, 1],
                        [0, 1, 0],
                        [0, 1, 1],
                        [1, 0, 0],
                        [1, 0, 1],
                        [1, 1, 0],
                        [1, 1, 1],
                      ] as const
                    ).map(([a, b, c]) => {
                      const active = a === inA && b === inB && c === inC;
                      const out = evaluateFullAdder(a, b, c);
                      return (
                        <tr
                          key={`${a}${b}${c}`}
                          style={{
                            backgroundColor: active ? 'var(--color-cta-soft)' : 'transparent',
                          }}
                        >
                          <td className="px-3 py-1.5">{a}</td>
                          <td className="px-3 py-1.5">{b}</td>
                          <td className="px-3 py-1.5">{c}</td>
                          <td className="px-3 py-1.5 font-bold" style={{ color: 'var(--color-primary)' }}>{out.sum}</td>
                          <td className="px-3 py-1.5 font-bold" style={{ color: 'var(--color-cta)' }}>{out.cout}</td>
                        </tr>
                      );
                    })
                  : (
                      [
                        [0, 0],
                        [0, 1],
                        [1, 0],
                        [1, 1],
                      ] as const
                    ).map(([a, b]) => {
                      const active = a === inA && b === inB;
                      if (circuitMode === 'gates') {
                        const y = evaluateGate(selectedGate, a, b);
                        return (
                          <tr
                            key={`${a}${b}`}
                            style={{
                              backgroundColor: active ? 'var(--color-cta-soft)' : 'transparent',
                            }}
                          >
                            <td className="px-3 py-1.5">{a}</td>
                            <td className="px-3 py-1.5">{b}</td>
                            <td className="px-3 py-1.5 font-bold" style={{ color: 'var(--color-primary)' }}>{y}</td>
                          </tr>
                        );
                      }
                      const ha = evaluateHalfAdder(a, b);
                      return (
                        <tr
                          key={`${a}${b}`}
                          style={{
                            backgroundColor: active ? 'var(--color-cta-soft)' : 'transparent',
                          }}
                        >
                          <td className="px-3 py-1.5">{a}</td>
                          <td className="px-3 py-1.5">{b}</td>
                          <td className="px-3 py-1.5 font-bold" style={{ color: 'var(--color-primary)' }}>{ha.sum}</td>
                          <td className="px-3 py-1.5 font-bold" style={{ color: 'var(--color-cta)' }}>{ha.carry}</td>
                        </tr>
                      );
                    })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
