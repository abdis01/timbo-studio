import React, { useMemo, useState } from 'react';
import {
  analyzeDcCircuit,
  analyzeMetreBridge,
} from '../../utils/tiePhysicsLab';

interface DcCircuitsLabToolProps {
  initialMode?: 'ohms' | 'bridge' | 'rc';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

export const DcCircuitsLabTool: React.FC<DcCircuitsLabToolProps> = ({
  initialMode = 'ohms',
  compact = false,
  onStateChange,
}) => {
  const [mode, setMode] = useState<'ohms' | 'bridge' | 'rc'>(initialMode);

  // Mode 1: Internal resistance & resistors
  const [emfVolts, setEmfVolts] = useState(12);
  const [internalR, setInternalR] = useState(1.0);
  const [r1, setR1] = useState(5.0);
  const [r2, setR2] = useState(6.0);
  const [topology, setTopology] = useState<'series' | 'parallel'>('series');

  // Mode 2: Metre Bridge / Wheatstone Null Detector
  const [rKnown, setRKnown] = useState(10);
  const [rUnknownActual, setRUnknownActual] = useState(15);
  const [jockeyCm, setJockeyCm] = useState(40);

  // Mode 3: RC Charging / Discharging
  const [rcVoltage, setRcVoltage] = useState(12);
  const [rcResKOhm, setRcResKOhm] = useState(10);
  const [rcCapUf, setRcCapUf] = useState(220);
  const [rcCharging, setRcCharging] = useState(true);

  const dc = useMemo(
    () =>
      analyzeDcCircuit({
        emfVolts,
        internalResistance: internalR,
        r1,
        r2,
        topology,
      }),
    [emfVolts, internalR, r1, r2, topology]
  );

  const bridge = useMemo(
    () =>
      analyzeMetreBridge({
        rKnown,
        rUnknownActual,
        jockeyCm,
      }),
    [rKnown, rUnknownActual, jockeyCm]
  );

  const tauSec = (rcResKOhm * 1000) * (rcCapUf * 1e-6);

  const renderRcCurve = () => {
    const w = 440;
    const h = 165;
    const pad = { l: 42, r: 18, t: 18, b: 28 };
    const iw = w - pad.l - pad.r;
    const ih = h - pad.t - pad.b;
    const maxT = Math.max(0.5, tauSec * 5);

    const points: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * maxT;
      const ratio = rcCharging ? 1 - Math.exp(-t / tauSec) : Math.exp(-t / tauSec);
      const px = pad.l + (t / maxT) * iw;
      const py = pad.t + ih * (1 - ratio);
      points.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }

    const tauX = pad.l + (tauSec / maxT) * iw;
    const tauRatio = rcCharging ? 0.632 : 0.368;
    const tauY = pad.t + ih * (1 - tauRatio);

    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full max-w-[540px] mx-auto block"
        role="img"
        aria-label="RC Capacitor charging and discharging voltage curve"
      >
        <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ih} stroke="var(--text-muted)" strokeWidth="1.2" />
        <line x1={pad.l} y1={pad.t + ih} x2={pad.l + iw} y2={pad.t + ih} stroke="var(--text-muted)" strokeWidth="1.2" />
        <path d={points.join(' ')} fill="none" stroke="var(--color-primary)" strokeWidth="2.5" />
        <line x1={tauX} y1={pad.t + ih} x2={tauX} y2={tauY} stroke="var(--color-cta)" strokeDasharray="4,3" strokeWidth="1.4" />
        <circle cx={tauX} cy={tauY} r="4.5" fill="var(--color-cta)" />
        <text x={tauX + 6} y={tauY - 4} fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--color-cta)">
          τ = {tauSec.toFixed(2)}s ({(rcVoltage * tauRatio).toFixed(1)}V)
        </text>
        <text x={pad.l - 6} y={pad.t + 6} textAnchor="end" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
          {rcVoltage}V
        </text>
        <text x={pad.l + iw} y={pad.t + ih + 18} textAnchor="end" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
          5τ = {maxT.toFixed(1)}s
        </text>
      </svg>
    );
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'ohms', label: 'Cell & Resistors' },
              { id: 'bridge', label: 'Metre Bridge' },
              { id: 'rc', label: 'RC Time Constant' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMode(item.id);
                onStateChange?.(`DC Circuits Lab: ${item.label}`);
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: mode === item.id ? 'var(--bg-surface)' : 'transparent',
                color: mode === item.id ? 'var(--color-cta)' : 'var(--text-muted)',
                boxShadow: mode === item.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          TIE Form VI · Current Electricity
        </span>
      </div>

      {mode === 'ohms' && (
        <div className="space-y-3">
          <div className="rounded-2xl apple-surface p-3.5">
            <svg
              viewBox="0 0 440 165"
              className="w-full max-w-[540px] mx-auto block"
              role="img"
              aria-label="DC Circuit diagram with EMF E, internal resistance r, and R1, R2"
            >
              {/* Main Loop */}
              <rect
                x="58"
                y="28"
                width="324"
                height="110"
                rx="10"
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="2"
              />
              {/* Cell E & Internal r on left leg */}
              <rect x="34" y="54" width="48" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <line x1="48" y1="74" x2="68" y2="74" stroke="var(--color-primary)" strokeWidth="2.8" />
              <line x1="52" y1="84" x2="64" y2="84" stroke="var(--color-primary)" strokeWidth="1.8" />
              <text x="58" y="104" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                E={emfVolts}V, r={internalR}Ω
              </text>

              {/* Ammeter */}
              <circle cx="220" cy="28" r="14" fill="var(--bg-surface)" stroke="var(--color-cta)" strokeWidth="2" />
              <text x="220" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-cta)">
                A
              </text>
              <text x="244" y="20" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--color-cta)">
                I = {dc.currentAmps.toFixed(2)} A
              </text>

              {/* R1 & R2 */}
              {topology === 'series' ? (
                <>
                  <rect x="130" y="124" width="66" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--color-primary)" strokeWidth="1.8" />
                  <text x="163" y="141" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                    R₁={r1}Ω
                  </text>
                  <rect x="244" y="124" width="66" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--color-primary)" strokeWidth="1.8" />
                  <text x="277" y="141" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                    R₂={r2}Ω
                  </text>
                </>
              ) : (
                <>
                  <line x1="160" y1="138" x2="280" y2="138" stroke="var(--bg-surface)" strokeWidth="6" />
                  <path d="M 160 138 L 160 112 L 280 112 L 280 138" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" />
                  <path d="M 160 138 L 160 156 L 280 156 L 280 138" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" />
                  <rect x="190" y="100" width="60" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--color-primary)" strokeWidth="1.6" />
                  <text x="220" y="114" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                    R₁={r1}Ω
                  </text>
                  <rect x="190" y="144" width="60" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--color-primary)" strokeWidth="1.6" />
                  <text x="220" y="158" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                    R₂={r2}Ω
                  </text>
                </>
              )}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
              {(['series', 'parallel'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopology(t)}
                  className="px-3 py-1 text-xs font-medium rounded-[9px] capitalize whitespace-nowrap"
                  style={{
                    backgroundColor: topology === t ? 'var(--bg-surface)' : 'transparent',
                    color: topology === t ? 'var(--color-primary)' : 'var(--text-muted)',
                  }}
                >
                  {t} Resistors
                </button>
              ))}
            </div>
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              E = I(R + r) · V = E − Ir
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { label: `EMF E: ${emfVolts} V`, val: emfVolts, min: 1.5, max: 24, step: 0.5, set: setEmfVolts },
              { label: `Internal r: ${internalR} Ω`, val: internalR, min: 0, max: 5, step: 0.1, set: setInternalR },
              { label: `R₁: ${r1} Ω`, val: r1, min: 1, max: 30, step: 0.5, set: setR1 },
              { label: `R₂: ${r2} Ω`, val: r2, min: 1, max: 30, step: 0.5, set: setR2 },
            ].map((s) => (
              <div key={s.label} className="p-2.5 rounded-xl apple-surface">
                <div className="font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                  {s.label}
                </div>
                <input
                  type="range"
                  aria-label={s.label}
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.val}
                  onChange={(e) => s.set(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl apple-surface grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
            <div>
              <div style={{ color: 'var(--text-muted)' }}>External R_eq</div>
              <div className="text-sm font-bold">{dc.equivalentExternalResistance.toFixed(2)} Ω</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Circuit Current I</div>
              <div className="text-sm font-bold" style={{ color: 'var(--color-cta)' }}>
                {dc.currentAmps.toFixed(3)} A
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Terminal p.d. V</div>
              <div className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
                {dc.terminalPdVolts.toFixed(2)} V (Lost {dc.lostVolts.toFixed(2)}V)
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Load Power / Eff.</div>
              <div className="text-sm font-bold">
                {dc.powerExternalWatts.toFixed(2)} W ({dc.efficiencyPct.toFixed(1)}%)
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'bridge' && (
        <div className="space-y-3">
          <div className="rounded-2xl apple-surface p-3.5">
            <svg
              viewBox="0 0 460 155"
              className="w-full max-w-[560px] mx-auto block"
              role="img"
              aria-label="100 cm Metre Bridge with known R, unknown Rx, and sliding jockey"
            >
              {/* Top copper strips & gaps */}
              <path d="M 40 50 L 40 30 L 125 30 M 195 30 L 265 30 M 335 30 L 420 30 L 420 50" fill="none" stroke="var(--text-muted)" strokeWidth="3" />
              {/* Left Gap: Known R */}
              <rect x="125" y="18" width="70" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--color-primary)" strokeWidth="1.8" />
              <text x="160" y="34" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                R = {rKnown}Ω
              </text>
              {/* Right Gap: Unknown Rx */}
              <rect x="265" y="18" width="70" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--color-cta)" strokeWidth="1.8" />
              <text x="300" y="34" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                Rₓ = {rUnknownActual}Ω
              </text>

              {/* Galvanometer */}
              <circle cx="230" cy="68" r="17" fill="var(--bg-surface)" stroke={bridge.isBalanced ? 'var(--color-primary)' : 'var(--color-cta)'} strokeWidth="2" />
              <line x1="230" y1="30" x2="230" y2="51" stroke="var(--text-muted)" strokeWidth="1.5" />
              {/* Galvanometer Needle */}
              <line
                x1="230"
                y1="76"
                x2={230 + bridge.galvanometerImbalance * 13}
                y2="55"
                stroke={bridge.isBalanced ? 'var(--color-primary)' : 'var(--color-cta)'}
                strokeWidth="2.4"
              />
              <text x="230" y="96" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill={bridge.isBalanced ? 'var(--color-primary)' : 'var(--color-cta)'}>
                {bridge.isBalanced ? 'NULL BALANCE (I_g = 0)' : 'Deflection'}
              </text>

              {/* 100 cm Resistance Wire */}
              <line x1="40" y1="122" x2="420" y2="122" stroke="var(--color-primary)" strokeWidth="3" />
              <text x="40" y="142" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">0 cm</text>
              <text x="230" y="142" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">50 cm</text>
              <text x="420" y="142" textAnchor="end" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">100 cm</text>

              {/* Jockey contact */}
              {(() => {
                const jx = 40 + (jockeyCm / 100) * 380;
                return (
                  <g>
                    <line x1="230" y1="85" x2={jx} y2="120" stroke="var(--text-muted)" strokeDasharray="3,2" strokeWidth="1.4" />
                    <polygon points={`${jx},122 ${jx - 6},110 ${jx + 6},110`} fill="var(--color-cta)" />
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 rounded-xl apple-surface">
              <div className="font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                Known Resistor R: {rKnown} Ω
              </div>
              <input
                type="range"
                aria-label="Known resistor R"
                min={2}
                max={40}
                step={1}
                value={rKnown}
                onChange={(e) => setRKnown(parseInt(e.target.value, 10))}
                className="w-full"
              />
            </div>

            <div className="p-2.5 rounded-xl apple-surface">
              <div className="font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
                Target Rₓ: {rUnknownActual} Ω
              </div>
              <input
                type="range"
                aria-label="Unknown resistor Rx"
                min={2}
                max={40}
                step={1}
                value={rUnknownActual}
                onChange={(e) => setRUnknownActual(parseInt(e.target.value, 10))}
                className="w-full"
              />
            </div>

            <div className="p-2.5 rounded-xl apple-surface">
              <div className="font-medium mb-1" style={{ color: 'var(--color-cta)' }}>
                Jockey Position l: {jockeyCm.toFixed(1)} cm
              </div>
              <input
                type="range"
                aria-label="Jockey position in cm"
                min={5}
                max={95}
                step={0.5}
                value={jockeyCm}
                onChange={(e) => setJockeyCm(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="p-3 rounded-2xl apple-surface flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums">
            <span>Formula: R / Rₓ = l / (100 − l)</span>
            <span style={{ color: 'var(--color-primary)' }}>
              True Balance l₀ = {bridge.balanceLengthCm.toFixed(1)} cm
            </span>
            <span>Measured Rₓ = {bridge.unknownCalculatedOhms.toFixed(2)} Ω</span>
          </div>
        </div>
      )}

      {mode === 'rc' && (
        <div className="space-y-3">
          <div className="rounded-2xl apple-surface p-3.5">{renderRcCurve()}</div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
              <button
                type="button"
                onClick={() => setRcCharging(true)}
                className="px-3 py-1 text-xs font-medium rounded-[9px]"
                style={{
                  backgroundColor: rcCharging ? 'var(--bg-surface)' : 'transparent',
                  color: rcCharging ? 'var(--color-primary)' : 'var(--text-muted)',
                }}
              >
                Charging V₀(1 − e^(-t/RC))
              </button>
              <button
                type="button"
                onClick={() => setRcCharging(false)}
                className="px-3 py-1 text-xs font-medium rounded-[9px]"
                style={{
                  backgroundColor: !rcCharging ? 'var(--bg-surface)' : 'transparent',
                  color: !rcCharging ? 'var(--color-cta)' : 'var(--text-muted)',
                }}
              >
                Discharging V₀e^(-t/RC)
              </button>
            </div>
            <span className="text-xs font-mono font-semibold" style={{ color: 'var(--color-primary)' }}>
              τ = RC = {tauSec.toFixed(3)} s
            </span>
          </div>

          {!compact && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl apple-surface">
                <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Supply V₀: {rcVoltage} V</div>
                <input
                  type="range"
                  aria-label="Supply voltage V0"
                  min={3}
                  max={24}
                  step={1}
                  value={rcVoltage}
                  onChange={(e) => setRcVoltage(parseInt(e.target.value, 10))}
                  className="w-full"
                />
              </div>
              <div className="p-2.5 rounded-xl apple-surface">
                <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Resistance R: {rcResKOhm} kΩ</div>
                <input
                  type="range"
                  aria-label="Resistance R in kilo-ohms"
                  min={1}
                  max={50}
                  step={1}
                  value={rcResKOhm}
                  onChange={(e) => setRcResKOhm(parseInt(e.target.value, 10))}
                  className="w-full"
                />
              </div>
              <div className="p-2.5 rounded-xl apple-surface">
                <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Capacitance C: {rcCapUf} µF</div>
                <input
                  type="range"
                  aria-label="Capacitance C in microfarads"
                  min={50}
                  max={1000}
                  step={10}
                  value={rcCapUf}
                  onChange={(e) => setRcCapUf(parseInt(e.target.value, 10))}
                  className="w-full"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
