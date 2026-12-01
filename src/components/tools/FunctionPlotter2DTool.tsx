import React, { useMemo, useRef, useState, useEffect } from 'react';
import * as d3 from 'd3';
import {
  sampleFunction2D,
  evaluateAtX,
  numericalDerivativeAtX,
  simpsonIntegral,
  symbolicDerivative,
} from '../../utils/mathEngine';
import { KatexFormula } from '../MathText';

interface FunctionPlotter2DToolProps {
  initialExpression?: string;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const PRESET_CURVES = [
  { label: 'Stationary Pts', expr: 'x^3 - 3*x + 1' },
  { label: 'Hyperbolic cosh(x)', expr: 'cosh(x)' },
  { label: 'Conic Parabola', expr: '0.25*x^2 - 2' },
  { label: 'Normal PDF', expr: 'exp(-0.5 * x^2) / sqrt(2 * pi)' },
  { label: 'Damped SHM', expr: 'exp(-0.2*x^2) * cos(3*x)' },
];

export const FunctionPlotter2DTool: React.FC<FunctionPlotter2DToolProps> = ({
  initialExpression = 'x^3 - 3*x + 1',
  compact = false,
  onStateChange,
}) => {
  const [expr, setExpr] = useState(initialExpression);
  const [secondaryExpr, setSecondaryExpr] = useState('sin(x)');
  const [showSecondary, setShowSecondary] = useState(false);
  const [xMin, setXMin] = useState(-5);
  const [xMax, setXMax] = useState(5);
  const [tangentX, setTangentX] = useState(1);
  const [integralA, setIntegralA] = useState(0);
  const [integralB, setIntegralB] = useState(2);
  const [showIntegral, setShowIntegral] = useState(true);
  const [showTangent, setShowTangent] = useState(true);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dims, setDims] = useState({ width: 640, height: compact ? 290 : 380 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(300, Math.floor(entry.contentRect.width));
        const h = compact ? 280 : Math.max(320, Math.min(440, Math.floor(w * 0.56)));
        setDims({ width: w, height: h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [compact]);

  const calculusStats = useMemo(() => {
    const fx0 = evaluateAtX(expr, tangentX);
    const slope = numericalDerivativeAtX(expr, tangentX);
    const area = simpsonIntegral(expr, integralA, integralB);
    const sym = symbolicDerivative(expr, 'x');
    return { fx0, slope, area, sym };
  }, [expr, tangentX, integralA, integralB]);

  useEffect(() => {
    onStateChange?.(
      `2D Plotter f(x)=${expr}, f(${tangentX})=${calculusStats.fx0?.toFixed(3) ?? 'N/A'}, integral[${integralA},${integralB}]=${calculusStats.area?.toFixed(4) ?? 'N/A'}`
    );
  }, [expr, tangentX, integralA, integralB, calculusStats.fx0, calculusStats.area, onStateChange]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const { width, height } = dims;
    const margin = { top: 18, right: 20, bottom: 32, left: 42 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const primaryPts = sampleFunction2D(expr, xMin, xMax, 320);
    const secondaryPts = showSecondary
      ? sampleFunction2D(secondaryExpr, xMin, xMax, 320)
      : [];

    const validYs = [
      ...primaryPts.map((p) => p.y),
      ...secondaryPts.map((p) => p.y),
    ].filter((y): y is number => y !== null);

    let yMin = validYs.length ? Math.min(...validYs) : -5;
    let yMax = validYs.length ? Math.max(...validYs) : 5;
    if (Math.abs(yMax - yMin) < 1e-3) {
      yMin -= 2;
      yMax += 2;
    } else {
      const pad = (yMax - yMin) * 0.14;
      yMin -= pad;
      yMax += pad;
    }
    yMin = Math.max(-25, yMin);
    yMax = Math.min(25, yMax);

    const xScale = d3.scaleLinear().domain([xMin, xMax]).range([0, innerW]);
    const yScale = d3.scaleLinear().domain([yMin, yMax]).range([innerH, 0]);

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Clip path
    const clipId = `plot-clip-${compact ? 'c' : 'f'}`;
    svg
      .append('defs')
      .append('clipPath')
      .attr('id', clipId)
      .append('rect')
      .attr('width', innerW)
      .attr('height', innerH);

    // Subtle gridlines
    const xTicks = xScale.ticks(8);
    const yTicks = yScale.ticks(6);

    g.append('g')
      .selectAll('line')
      .data(xTicks)
      .join('line')
      .attr('x1', (d) => xScale(d))
      .attr('x2', (d) => xScale(d))
      .attr('y1', 0)
      .attr('y2', innerH)
      .attr('stroke', 'var(--border-subtle)')
      .attr('stroke-width', 1)
      .attr('stroke-opacity', 0.65);

    g.append('g')
      .selectAll('line')
      .data(yTicks)
      .join('line')
      .attr('x1', 0)
      .attr('x2', innerW)
      .attr('y1', (d) => yScale(d))
      .attr('y2', (d) => yScale(d))
      .attr('stroke', 'var(--border-subtle)')
      .attr('stroke-width', 1)
      .attr('stroke-opacity', 0.65);

    // Axes lines at 0
    if (xMin <= 0 && xMax >= 0) {
      g.append('line')
        .attr('x1', xScale(0))
        .attr('x2', xScale(0))
        .attr('y1', 0)
        .attr('y2', innerH)
        .attr('stroke', 'var(--text-muted)')
        .attr('stroke-width', 1.25);
    }
    if (yMin <= 0 && yMax >= 0) {
      g.append('line')
        .attr('x1', 0)
        .attr('x2', innerW)
        .attr('y1', yScale(0))
        .attr('y2', yScale(0))
        .attr('stroke', 'var(--text-muted)')
        .attr('stroke-width', 1.25);
    }

    const plotBody = g.append('g').attr('clip-path', `url(#${clipId})`);

    // Shaded integral area
    if (showIntegral && integralA !== integralB) {
      const lo = Math.min(integralA, integralB);
      const hi = Math.max(integralA, integralB);
      const intPts = sampleFunction2D(expr, lo, hi, 120).filter(
        (p): p is { x: number; y: number } => p.y !== null
      );
      if (intPts.length > 1) {
        const areaGen = d3
          .area<{ x: number; y: number }>()
          .x((d) => xScale(d.x))
          .y0(yScale(0))
          .y1((d) => yScale(d.y));
        plotBody
          .append('path')
          .datum(intPts)
          .attr('d', areaGen)
          .attr('fill', 'var(--color-accent)')
          .attr('fill-opacity', 0.2);
      }
    }

    const lineGen = d3
      .line<{ x: number; y: number | null }>()
      .defined((d) => d.y !== null && d.y >= yMin - 5 && d.y <= yMax + 5)
      .x((d) => xScale(d.x))
      .y((d) => yScale(d.y as number));

    // Secondary function
    if (showSecondary && secondaryPts.length > 0) {
      plotBody
        .append('path')
        .datum(secondaryPts)
        .attr('fill', 'none')
        .attr('stroke', 'var(--color-accent)')
        .attr('stroke-width', 1.75)
        .attr('stroke-dasharray', '5,4')
        .attr('d', lineGen);
    }

    // Primary function
    plotBody
      .append('path')
      .datum(primaryPts)
      .attr('fill', 'none')
      .attr('stroke', 'var(--color-primary)')
      .attr('stroke-width', 2.5)
      .attr('d', lineGen);

    // Tangent line & point
    if (
      showTangent &&
      calculusStats.fx0 !== null &&
      calculusStats.slope !== null
    ) {
      const y0 = calculusStats.fx0;
      const m = calculusStats.slope;
      const span = (xMax - xMin) * 0.28;
      const x1 = tangentX - span;
      const x2 = tangentX + span;
      const y1 = y0 + m * (x1 - tangentX);
      const y2 = y0 + m * (x2 - tangentX);

      plotBody
        .append('line')
        .attr('x1', xScale(x1))
        .attr('y1', yScale(y1))
        .attr('x2', xScale(x2))
        .attr('y2', yScale(y2))
        .attr('stroke', '#D97706')
        .attr('stroke-width', 2);

      plotBody
        .append('circle')
        .attr('cx', xScale(tangentX))
        .attr('cy', yScale(y0))
        .attr('r', 5)
        .attr('fill', '#D97706')
        .attr('stroke', 'var(--bg-surface)')
        .attr('stroke-width', 2);
    }

    // Axis ticks
    g.append('g')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(xScale).ticks(8))
      .selectAll('text')
      .style('fill', 'var(--text-muted)')
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-size', '10px');

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(6))
      .selectAll('text')
      .style('fill', 'var(--text-muted)')
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-size', '10px');

    g.selectAll('.domain, .tick line').attr('stroke', 'var(--border-subtle)');
  }, [
    dims,
    expr,
    secondaryExpr,
    showSecondary,
    xMin,
    xMax,
    tangentX,
    integralA,
    integralB,
    showIntegral,
    showTangent,
    calculusStats,
    compact,
  ]);

  return (
    <div className="flex flex-col gap-2.5 h-full">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-[220px]">
          <span className="text-xs font-mono font-semibold" style={{ color: 'var(--color-primary)' }}>
            f(x) =
          </span>
          <input
            type="text"
            aria-label="Primary function f(x)"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className="flex-1 px-3 py-1.5 text-sm font-mono rounded-xl border focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESET_CURVES.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setExpr(p.expr)}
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

      <div
        ref={containerRef}
        className="rounded-2xl apple-surface overflow-hidden"
      >
        <svg
          ref={svgRef}
          width={dims.width}
          height={dims.height}
          className="block w-full"
          aria-label="2D mathematical function graph"
        />
      </div>

      <div className={`grid gap-2 ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
        <div className="p-2.5 rounded-xl apple-surface">
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Tangent x₀ = {tangentX.toFixed(1)}
            </label>
            <input
              type="checkbox"
              aria-label="Show tangent line"
              checked={showTangent}
              onChange={(e) => setShowTangent(e.target.checked)}
            />
          </div>
          <input
            type="range"
            aria-label="Tangent point x0"
            min={xMin}
            max={xMax}
            step={0.1}
            value={tangentX}
            onChange={(e) => setTangentX(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="text-xs font-mono tabular-nums mt-1" style={{ color: 'var(--text-main)' }}>
            f&apos;(x₀) = {calculusStats.slope !== null ? calculusStats.slope.toFixed(3) : 'N/A'}
          </div>
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              Simpson Integral [{integralA}, {integralB}]
            </span>
            <input
              type="checkbox"
              aria-label="Show integral shading"
              checked={showIntegral}
              onChange={(e) => setShowIntegral(e.target.checked)}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              aria-label="Integral lower bound a"
              value={integralA}
              step={0.5}
              onChange={(e) => setIntegralA(parseFloat(e.target.value) || 0)}
              className="w-14 px-2 py-1 text-xs font-mono rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--border-subtle)',
              }}
            />
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>to</span>
            <input
              type="number"
              aria-label="Integral upper bound b"
              value={integralB}
              step={0.5}
              onChange={(e) => setIntegralB(parseFloat(e.target.value) || 0)}
              className="w-14 px-2 py-1 text-xs font-mono rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--border-subtle)',
              }}
            />
          </div>
          <div className="text-xs font-mono tabular-nums mt-1" style={{ color: 'var(--color-primary)' }}>
            ∫ f(x)dx ≈ {calculusStats.area !== null ? calculusStats.area.toFixed(4) : 'N/A'}
          </div>
        </div>

        <div
          className={`p-2.5 rounded-xl apple-surface flex flex-col justify-between gap-2 ${compact ? 'sm:col-span-2' : ''}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              Domain &amp; Compare
            </span>
            <button
              type="button"
              onClick={() => setShowSecondary((s) => !s)}
              className="text-xs underline whitespace-nowrap shrink-0"
              style={{ color: 'var(--color-primary)' }}
            >
              {showSecondary ? 'Hide g(x)' : '+ Add g(x)'}
            </button>
          </div>
          {showSecondary ? (
            <input
              type="text"
              aria-label="Secondary function g(x)"
              value={secondaryExpr}
              onChange={(e) => setSecondaryExpr(e.target.value)}
              className="px-2.5 py-1 text-xs font-mono rounded-xl border my-0.5"
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--border-subtle)',
              }}
            />
          ) : (
            <div className="text-xs overflow-x-auto py-0.5">
              {calculusStats.sym.ok && (
                <KatexFormula tex={`f'(x) = ${calculusStats.sym.latex}`} />
              )}
            </div>
          )}
          <div className="flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setXMin((v) => v * 1.4);
                setXMax((v) => v * 1.4);
              }}
              className="px-2.5 py-1 rounded-xl border whitespace-nowrap shrink-0"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              Zoom Out
            </button>
            <button
              type="button"
              onClick={() => {
                setXMin((v) => v * 0.7);
                setXMax((v) => v * 0.7);
              }}
              className="px-2.5 py-1 rounded-xl border whitespace-nowrap shrink-0"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              Zoom In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
