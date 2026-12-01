import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface WaveOpticsToolProps {
  initialMode?: 'double-slit' | 'standing' | 'single';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

export const WaveOpticsTool: React.FC<WaveOpticsToolProps> = ({
  initialMode = 'double-slit',
  compact = false,
  onStateChange,
}) => {
  const [mode, setMode] = useState<'double-slit' | 'standing' | 'single'>(initialMode);
  const [wavelength, setWavelength] = useState(28);
  const [slitSep, setSlitSep] = useState(84);
  const [frequency, setFrequency] = useState(2.4);
  const [running, setRunning] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ mode, wavelength, slitSep, frequency, running });
  stateRef.current = { mode, wavelength, slitSep, frequency, running };

  useEffect(() => {
    onStateChange?.(
      `Wave Optics (${mode}): λ=${wavelength}px, slit d=${slitSep}px, f=${frequency}Hz`
    );
  }, [mode, wavelength, slitSep, frequency, onStateChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 620;
    const height = compact ? 270 : 350;
    // Render field at 2x2 pixel resolution for crisp 60fps software performance
    const simW = Math.floor(width / 2);
    const simH = Math.floor(height / 2);
    canvas.width = simW;
    canvas.height = simH;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const imgData = ctx.createImageData(simW, simH);
    const buf = imgData.data;

    let time = 0;
    let last = performance.now();
    let raf = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = stateRef.current;
      if (s.running) time += dt * s.frequency * 3.2;

      const k = (2 * Math.PI) / (s.wavelength / 2);
      const halfD = s.slitSep / 4;
      const sx = Math.floor(simW * 0.18);
      const sy1 = simH / 2 - halfD;
      const sy2 = simH / 2 + halfD;

      for (let y = 0; y < simH; y++) {
        for (let x = 0; x < simW; x++) {
          let amp = 0;
          if (s.mode === 'standing') {
            const nx = (x / simW) * Math.PI * (60 / Math.max(12, s.wavelength)) * 2;
            const envelope = Math.sin(nx) * Math.cos(time);
            const distFromCenter = Math.abs(y - simH / 2) / (simH * 0.35);
            const bell = Math.exp(-distFromCenter * distFromCenter * 2.5);
            amp = envelope * bell;
          } else if (s.mode === 'single') {
            const dx = x - simW / 2;
            const dy = y - simH / 2;
            const r = Math.sqrt(dx * dx + dy * dy);
            amp = Math.sin(k * r - time) / (1 + r * 0.025);
          } else {
            const d1 = Math.sqrt((x - sx) ** 2 + (y - sy1) ** 2);
            const d2 = Math.sqrt((x - sx) ** 2 + (y - sy2) ** 2);
            const w1 = Math.sin(k * d1 - time) / (1 + d1 * 0.015);
            const w2 = Math.sin(k * d2 - time) / (1 + d2 * 0.015);
            amp = (w1 + w2) * 0.65;
          }

          const idx = (y * simW + x) * 4;
          const norm = Math.max(-1, Math.min(1, amp));
          if (norm >= 0) {
            // Emerald constructive crest
            buf[idx] = Math.floor(14 + norm * 32);
            buf[idx + 1] = Math.floor(28 + norm * 195);
            buf[idx + 2] = Math.floor(22 + norm * 118);
          } else {
            // Deep obsidian/teal destructive trough
            const neg = -norm;
            buf[idx] = Math.floor(11);
            buf[idx + 1] = Math.floor(20 + neg * 70);
            buf[idx + 2] = Math.floor(18 + neg * 88);
          }
          buf[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);

      // Draw slit barrier marker in double-slit mode
      if (s.mode === 'double-slit') {
        ctx.fillStyle = '#E6EDF3';
        ctx.fillRect(sx - 2, 0, 3, sy1 - 4);
        ctx.fillRect(sx - 2, sy1 + 4, 3, sy2 - sy1 - 8);
        ctx.fillRect(sx - 2, sy2 + 4, 3, simH - sy2);
      }

      raf = requestAnimationFrame(renderFrame);
    };

    raf = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(raf);
  }, [compact]);

  return (
    <div className="flex flex-col gap-2.5 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap p-[3px] rounded-xl apple-subsurface gap-0.5">
          {([
            { id: 'double-slit', label: 'Double-Slit Interference' },
            { id: 'single', label: 'Point Ripple' },
            { id: 'standing', label: 'Standing Wave' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className="px-3 py-1 text-xs font-medium rounded-[9px] transition-all whitespace-nowrap shrink-0"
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

        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border whitespace-nowrap shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-main)',
          }}
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {running ? 'Pause' : 'Play'}
        </button>
      </div>

      <div
        className="rounded-2xl border overflow-hidden"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <canvas
          ref={canvasRef}
          data-testid="wave-optics-canvas"
          className={`block w-full ${compact ? 'h-[270px]' : 'h-[350px]'}`}
          style={{ imageRendering: 'auto' }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="p-2.5 rounded-xl apple-surface">
          <div className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
            Wavelength λ: {wavelength} px
          </div>
          <input
            type="range"
            aria-label="Wavelength"
            min={14}
            max={56}
            value={wavelength}
            onChange={(e) => setWavelength(parseInt(e.target.value, 10))}
            className="w-full"
          />
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
            Slit Separation d: {slitSep} px
          </div>
          <input
            type="range"
            aria-label="Slit separation"
            min={24}
            max={160}
            value={slitSep}
            onChange={(e) => setSlitSep(parseInt(e.target.value, 10))}
            className="w-full"
          />
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>
            Frequency: {frequency.toFixed(1)} Hz
          </div>
          <input
            type="range"
            aria-label="Wave frequency"
            min={0.5}
            max={5.0}
            step={0.1}
            value={frequency}
            onChange={(e) => setFrequency(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div
        className="px-3 py-2 rounded-xl apple-subsurface flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums"
        style={{ color: 'var(--text-main)' }}
      >
        <span>
          {mode === 'double-slit'
            ? 'Young’s Double Slit: Δy = λD / d'
            : mode === 'standing'
              ? 'Standing Wave Nodes: L = n(λ / 2)'
              : 'Progressive Wave: y = A sin(kx − ωt)'}
        </span>
        <span style={{ color: 'var(--color-primary)' }}>
          v = fλ = {(frequency * wavelength).toFixed(1)} px/s
          {mode === 'double-slit' ? ` · Δy/D = ${(wavelength / slitSep).toFixed(3)}` : ''}
        </span>
      </div>
    </div>
  );
};
