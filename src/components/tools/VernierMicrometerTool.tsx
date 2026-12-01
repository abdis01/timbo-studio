import React, { useMemo, useState } from 'react';
import {
  calculateMicrometerReading,
  calculatePowerProductError,
  calculateVernierReading,
} from '../../utils/tiePhysicsLab';

interface VernierMicrometerToolProps {
  initialTab?: 'vernier' | 'micrometer' | 'errors';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

export const VernierMicrometerTool: React.FC<VernierMicrometerToolProps> = ({
  initialTab = 'vernier',
  compact = false,
  onStateChange,
}) => {
  const [tab, setTab] = useState<'vernier' | 'micrometer' | 'errors'>(initialTab);

  // Vernier state
  const [vernierThickness, setVernierThickness] = useState(14.6);
  const [vernierZeroErr, setVernierZeroErr] = useState(0.2);

  // Micrometer state
  const [microDiameter, setMicroDiameter] = useState(6.73);
  const [microZeroErr, setMicroZeroErr] = useState(-0.02);

  // Error propagation state (default: g = 4*pi^2 * L / T^2)
  const [constK, setConstK] = useState(39.4784);
  const [valA, setValA] = useState(1.0);
  const [errA, setErrA] = useState(0.01);
  const [powP, setPowP] = useState(1);
  const [valB, setValB] = useState(1.0);
  const [errB, setErrB] = useState(0);
  const [powQ, setPowQ] = useState(0);
  const [valC, setValC] = useState(2.0);
  const [errC, setErrC] = useState(0.02);
  const [powR, setPowR] = useState(2);

  const vernier = useMemo(
    () => calculateVernierReading(vernierThickness, vernierZeroErr),
    [vernierThickness, vernierZeroErr]
  );

  const micro = useMemo(
    () => calculateMicrometerReading(microDiameter, microZeroErr),
    [microDiameter, microZeroErr]
  );

  const errResult = useMemo(
    () =>
      calculatePowerProductError({
        k: constK,
        a: valA,
        da: errA,
        p: powP,
        b: valB,
        db: errB,
        q: powQ,
        c: valC,
        dc: errC,
        r: powR,
      }),
    [constK, valA, errA, powP, valB, errB, powQ, valC, errC, powR]
  );

  // Visual coordinates for Vernier scale SVG
  const vernierScaleX = 36 + (vernier.rawReadingMm / 40) * 320;
  // Micrometer visual coordinates
  const microSleeveX = 56 + Math.min(20, micro.rawReadingMm) * 11;

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'vernier', label: 'Vernier Caliper' },
              { id: 'micrometer', label: 'Micrometer Gauge' },
              { id: 'errors', label: 'Error Propagation' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                onStateChange?.(`Physics Measurement Lab: ${item.label}`);
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: tab === item.id ? 'var(--bg-surface)' : 'transparent',
                color: tab === item.id ? 'var(--color-cta)' : 'var(--text-muted)',
                boxShadow: tab === item.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          TIE Form V · Topics 1.1(a) &amp; 1.2
        </span>
      </div>

      {tab === 'vernier' && (
        <div className="space-y-3">
          <div className="rounded-2xl apple-surface p-3.5">
            <svg
              viewBox="0 0 460 155"
              className="w-full max-w-[560px] mx-auto block"
              role="img"
              aria-label="Vernier caliper main scale and sliding vernier scale"
            >
              {/* Main Fixed Jaw & Beam */}
              <path
                d="M 24 22 L 430 22 L 430 62 L 42 62 L 42 126 L 24 102 Z"
                fill="var(--bg-elevated)"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
              />
              {/* Main Scale Ticks (0 to 40 mm) */}
              {Array.from({ length: 41 }).map((_, mm) => {
                const x = 36 + (mm / 40) * 320;
                const major = mm % 10 === 0;
                const mid = mm % 5 === 0;
                return (
                  <g key={mm}>
                    <line
                      x1={x}
                      y1={62}
                      x2={x}
                      y2={major ? 42 : mid ? 48 : 53}
                      stroke="var(--text-main)"
                      strokeWidth={major ? 1.5 : 1}
                    />
                    {major && (
                      <text
                        x={x}
                        y={36}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fill="var(--text-main)"
                      >
                        {mm / 10}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x="372" y="42" fontSize="10" fill="var(--text-muted)">
                cm
              </text>

              {/* Sliding Vernier Jaw (0.9 mm per division => 10 divisions = 9 mm) */}
              <g transform={`translate(${vernierScaleX - 36}, 0)`}>
                <path
                  d="M 36 64 L 136 64 L 136 96 L 52 96 L 36 126 Z"
                  fill="var(--color-primary)"
                  fillOpacity="0.16"
                  stroke="var(--color-primary)"
                  strokeWidth="1.6"
                />
                {Array.from({ length: 11 }).map((_, div) => {
                  const dx = 36 + (div * 0.9 / 40) * 320;
                  const aligned = div === vernier.vernierCoincidence;
                  return (
                    <g key={div}>
                      <line
                        x1={dx}
                        y1={64}
                        x2={dx}
                        y2={aligned ? 83 : 75}
                        stroke={aligned ? 'var(--color-cta)' : 'var(--color-primary)'}
                        strokeWidth={aligned ? 2 : 1.1}
                      />
                      {(div === 0 || div === 5 || div === 10 || aligned) && (
                        <text
                          x={dx}
                          y={92}
                          textAnchor="middle"
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                          fill={aligned ? 'var(--color-cta)' : 'var(--text-main)'}
                        >
                          {div}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl apple-surface space-y-1.5">
              <div className="flex justify-between font-medium">
                <span style={{ color: 'var(--text-muted)' }}>Object Thickness (True)</span>
                <span className="font-mono tabular-nums">{vernierThickness.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                aria-label="Vernier object thickness in mm"
                min={0}
                max={38}
                step={0.1}
                value={vernierThickness}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setVernierThickness(v);
                  onStateChange?.(`Vernier reading=${v.toFixed(1)}mm`);
                }}
                className="w-full"
              />
            </div>

            <div className="p-3 rounded-xl apple-surface space-y-1.5">
              <div className="flex justify-between font-medium">
                <span style={{ color: 'var(--text-muted)' }}>Zero Error (e)</span>
                <span className="font-mono tabular-nums">
                  {vernierZeroErr >= 0 ? `+${vernierZeroErr.toFixed(1)}` : vernierZeroErr.toFixed(1)} mm
                </span>
              </div>
              <input
                type="range"
                aria-label="Vernier zero error in mm"
                min={-0.5}
                max={0.5}
                step={0.1}
                value={vernierZeroErr}
                onChange={(e) => setVernierZeroErr(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-2xl apple-surface grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Main Scale (MSR)</div>
              <div className="text-sm font-bold">{vernier.mainScaleMm} mm</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Vernier Coincidence</div>
              <div className="text-sm font-bold" style={{ color: 'var(--color-cta)' }}>
                {vernier.vernierCoincidence} × 0.1 mm
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Observed Reading</div>
              <div className="text-sm font-bold">{vernier.rawReadingMm.toFixed(2)} mm</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Corrected (Obs − e)</div>
              <div className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
                {vernier.correctedReadingMm.toFixed(2)} mm ({vernier.correctedReadingCm.toFixed(3)} cm)
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'micrometer' && (
        <div className="space-y-3">
          <div className="rounded-2xl apple-surface p-3.5">
            <svg
              viewBox="0 0 460 150"
              className="w-full max-w-[560px] mx-auto block"
              role="img"
              aria-label="Micrometer screw gauge sleeve and circular thimble"
            >
              {/* Anvil & Spindle */}
              <rect x="20" y="62" width="34" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
              <rect x={54 + Math.min(20, micro.rawReadingMm) * 4} y="66" width="44" height="16" fill="var(--color-primary)" fillOpacity="0.25" stroke="var(--color-primary)" />
              {/* Datum Sleeve */}
              <rect x="130" y="48" width="190" height="52" rx="4" fill="var(--bg-elevated)" stroke="var(--border-subtle)" />
              <line x1="138" y1="74" x2="318" y2="74" stroke="var(--text-main)" strokeWidth="1.5" />
              {Array.from({ length: 21 }).map((_, mm) => {
                const x = 140 + mm * 8.5;
                return (
                  <g key={mm}>
                    <line x1={x} y1={74} x2={x} y2={mm % 5 === 0 ? 57 : 63} stroke="var(--text-main)" strokeWidth={mm % 5 === 0 ? 1.4 : 0.9} />
                    {mm < 20 && (
                      <line x1={x + 4.25} y1={74} x2={x + 4.25} y2={82} stroke="var(--text-muted)" strokeWidth="0.9" />
                    )}
                    {mm % 5 === 0 && (
                      <text x={x} y={54} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="var(--text-main)">
                        {mm}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Moving Thimble */}
              <g transform={`translate(${Math.min(165, (microSleeveX - 56) * 0.72)}, 0)`}>
                <rect x="142" y="34" width="95" height="80" rx="8" fill="var(--color-primary)" fillOpacity="0.16" stroke="var(--color-primary)" strokeWidth="1.6" />
                {[-2, -1, 0, 1, 2].map((offset) => {
                  const div = (micro.thimbleDiv + offset + 50) % 50;
                  const y = 74 - offset * 12;
                  const active = offset === 0;
                  return (
                    <g key={offset}>
                      <line x1="142" y1={y} x2="165" y2={y} stroke={active ? 'var(--color-cta)' : 'var(--text-main)'} strokeWidth={active ? 2 : 1} />
                      <text x="172" y={y + 3} fontSize="10" fontFamily="JetBrains Mono, monospace" fill={active ? 'var(--color-cta)' : 'var(--text-main)'}>
                        {div}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl apple-surface space-y-1.5">
              <div className="flex justify-between font-medium">
                <span style={{ color: 'var(--text-muted)' }}>Wire Diameter (True)</span>
                <span className="font-mono tabular-nums">{microDiameter.toFixed(2)} mm</span>
              </div>
              <input
                type="range"
                aria-label="Wire diameter in mm"
                min={0.1}
                max={18}
                step={0.01}
                value={microDiameter}
                onChange={(e) => setMicroDiameter(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="p-3 rounded-xl apple-surface space-y-1.5">
              <div className="flex justify-between font-medium">
                <span style={{ color: 'var(--text-muted)' }}>Zero Error (e)</span>
                <span className="font-mono tabular-nums">
                  {microZeroErr >= 0 ? `+${microZeroErr.toFixed(2)}` : microZeroErr.toFixed(2)} mm
                </span>
              </div>
              <input
                type="range"
                aria-label="Micrometer zero error in mm"
                min={-0.1}
                max={0.1}
                step={0.01}
                value={microZeroErr}
                onChange={(e) => setMicroZeroErr(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-2xl apple-surface grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Sleeve (MSR)</div>
              <div className="text-sm font-bold">{micro.sleeveMm.toFixed(1)} mm</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Thimble Div</div>
              <div className="text-sm font-bold" style={{ color: 'var(--color-cta)' }}>
                {micro.thimbleDiv} × 0.01 mm
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Observed Reading</div>
              <div className="text-sm font-bold">{micro.rawReadingMm.toFixed(2)} mm</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Corrected (Obs − e)</div>
              <div className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
                {micro.correctedReadingMm.toFixed(2)} mm
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'errors' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl apple-surface space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                Error Propagation Formula: z = k · a^p · b^q / c^r
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setConstK(4 * Math.PI * Math.PI);
                    setValA(1.0);
                    setErrA(0.01);
                    setPowP(1);
                    setValB(1);
                    setErrB(0);
                    setPowQ(0);
                    setValC(2.0);
                    setErrC(0.02);
                    setPowR(2);
                  }}
                  className="px-2.5 py-1 rounded-xl border whitespace-nowrap"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  Pendulum g = 4π²L/T²
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConstK(1);
                    setValA(12.4);
                    setErrA(0.1);
                    setPowP(1);
                    setValB(0.5);
                    setErrB(0.01);
                    setPowQ(1);
                    setValC(1.0);
                    setErrC(0);
                    setPowR(0);
                  }}
                  className="px-2.5 py-1 rounded-xl border whitespace-nowrap"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  Ohm Law V = I·R
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { label: 'Constant k', val: constK, set: setConstK },
                { label: 'a (value)', val: valA, set: setValA },
                { label: 'Δa (error)', val: errA, set: setErrA },
                { label: 'Power p', val: powP, set: setPowP },
                { label: 'b (value)', val: valB, set: setValB },
                { label: 'Δb (error)', val: errB, set: setErrB },
                { label: 'Power q', val: powQ, set: setPowQ },
                { label: 'c (denom)', val: valC, set: setValC },
                { label: 'Δc (error)', val: errC, set: setErrC },
                { label: 'Power r', val: powR, set: setPowR },
              ].map((field) => (
                <label key={field.label} className="flex flex-col gap-1">
                  <span style={{ color: 'var(--text-muted)' }}>{field.label}</span>
                  <input
                    type="number"
                    step="any"
                    aria-label={field.label}
                    value={field.val}
                    onChange={(e) => field.set(parseFloat(e.target.value) || 0)}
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
          </div>

          {!compact && (
            <div className="p-3.5 rounded-2xl apple-surface grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
              <div>
                <div style={{ color: 'var(--text-muted)' }}>Computed Value ± Δz</div>
                <div className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
                  {errResult.value.toFixed(4)} ± {errResult.absoluteError.toFixed(4)}
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)' }}>Fractional Error (Δz / z)</div>
                <div className="text-sm font-bold">{errResult.fractionalError.toFixed(5)}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)' }}>Percentage Error</div>
                <div className="text-sm font-bold" style={{ color: 'var(--color-cta)' }}>
                  {errResult.percentageError.toFixed(2)}%
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
