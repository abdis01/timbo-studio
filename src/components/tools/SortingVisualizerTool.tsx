import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  generateSortSteps,
  generateSearchSteps,
  type SortAlgorithmId,
  type SearchAlgorithmId,
} from '../../utils/sortingAlgorithms';
import { Play, Pause, Shuffle, Search } from 'lucide-react';

export type SortingVizMode = 'sort' | 'binary-search' | 'linear-search';

interface SortingVisualizerToolProps {
  initialMode?: SortingVizMode;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

function makeArray(size: number): number[] {
  return Array.from({ length: size }, (_, i) =>
    Math.round(12 + ((i * 37 + 19) % 85))
  );
}

export const SortingVisualizerTool: React.FC<SortingVisualizerToolProps> = ({
  initialMode = 'sort',
  compact = false,
  onStateChange,
}) => {
  const [vizMode, setVizMode] = useState<SortingVizMode>(initialMode);
  const [sortAlg, setSortAlg] = useState<SortAlgorithmId>('quicksort');
  const [size, setSize] = useState(16);
  const [seedArray, setSeedArray] = useState<number[]>(() => makeArray(16));
  const [targetVal, setTargetVal] = useState<number>(() => makeArray(16)[5]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(120);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(600);

  const isSearchMode = vizMode !== 'sort';
  const searchAlg: SearchAlgorithmId =
    vizMode === 'linear-search' ? 'linear' : 'binary';

  const sortSteps = useMemo(
    () => generateSortSteps(seedArray, sortAlg),
    [seedArray, sortAlg]
  );

  const searchSteps = useMemo(
    () => generateSearchSteps(seedArray, targetVal, searchAlg),
    [seedArray, targetVal, searchAlg]
  );

  const activeStepsLen = isSearchMode ? searchSteps.length : sortSteps.length;
  const clampedStepIdx = Math.min(stepIdx, activeStepsLen - 1);
  const currentSort = sortSteps[Math.min(clampedStepIdx, sortSteps.length - 1)];
  const currentSearch =
    searchSteps[Math.min(clampedStepIdx, searchSteps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [vizMode, sortAlg, seedArray, targetVal]);

  useEffect(() => {
    if (!playing) return;
    if (clampedStepIdx >= activeStepsLen - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((i) => Math.min(activeStepsLen - 1, i + 1));
    }, speedMs);
    return () => clearTimeout(timer);
  }, [playing, clampedStepIdx, activeStepsLen, speedMs]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(Math.max(280, Math.floor(entry.contentRect.width)));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (isSearchMode) {
      onStateChange?.(
        `Search Visualizer (${searchAlg}, target=${targetVal}): step ${clampedStepIdx + 1}/${searchSteps.length}, comparisons=${currentSearch.comparisons}, note="${currentSearch.note}"`
      );
    } else {
      onStateChange?.(
        `Sorting Visualizer (${sortAlg}): step ${clampedStepIdx + 1}/${sortSteps.length}, comparisons=${currentSort.comparisons}, swaps=${currentSort.swaps}`
      );
    }
  }, [
    isSearchMode,
    searchAlg,
    targetVal,
    sortAlg,
    clampedStepIdx,
    searchSteps.length,
    sortSteps.length,
    currentSearch,
    currentSort,
    onStateChange,
  ]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const arr = isSearchMode ? currentSearch.array : currentSort.array;
    const height = compact ? 220 : 280;
    const margin = { top: 18, right: 12, bottom: 26, left: 12 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand()
      .domain(arr.map((_, i) => String(i)))
      .range([0, innerW])
      .padding(0.18);

    const y = d3
      .scaleLinear()
      .domain([0, Math.max(100, d3.max(arr) || 100)])
      .range([innerH, 0]);

    if (!isSearchMode) {
      const comparingSet = new Set(currentSort.comparing);
      const swappingSet = new Set(currentSort.swapping);
      const sortedSet = new Set(currentSort.sorted);

      g.selectAll('rect')
        .data(arr)
        .join('rect')
        .attr('x', (_d, i) => x(String(i)) || 0)
        .attr('y', (d) => y(d))
        .attr('width', x.bandwidth())
        .attr('height', (d) => innerH - y(d))
        .attr('rx', 3)
        .attr('fill', (_d, i) => {
          if (swappingSet.has(i)) return '#D97706';
          if (comparingSet.has(i)) return 'var(--color-accent)';
          if (sortedSet.has(i)) return 'var(--color-primary)';
          return 'var(--text-muted)';
        })
        .attr('fill-opacity', (_d, i) =>
          swappingSet.has(i) || comparingSet.has(i) || sortedSet.has(i) ? 1 : 0.45
        );
    } else {
      g.selectAll('rect')
        .data(arr)
        .join('rect')
        .attr('x', (_d, i) => x(String(i)) || 0)
        .attr('y', (d) => y(d))
        .attr('width', x.bandwidth())
        .attr('height', (d) => innerH - y(d))
        .attr('rx', 3)
        .attr('fill', (_d, i) => {
          if (currentSearch.foundIndex === i) return '#10B981';
          if (currentSearch.mid === i) return '#D97706';
          if (i >= currentSearch.low && i <= currentSearch.high) return 'var(--color-primary)';
          return 'var(--text-muted)';
        })
        .attr('fill-opacity', (_d, i) => {
          if (currentSearch.foundIndex === i || currentSearch.mid === i) return 1;
          if (i >= currentSearch.low && i <= currentSearch.high) return 0.78;
          return 0.25;
        });
    }

    if (arr.length <= 24) {
      g.selectAll('text')
        .data(arr)
        .join('text')
        .attr('x', (_d, i) => (x(String(i)) || 0) + x.bandwidth() / 2)
        .attr('y', innerH + 15)
        .attr('text-anchor', 'middle')
        .style('font-family', 'JetBrains Mono, monospace')
        .style('font-size', '10px')
        .style('fill', 'var(--text-muted)')
        .text((d) => d);
    }
  }, [isSearchMode, currentSort, currentSearch, width, compact]);

  const shuffleArray = (len: number) => {
    const arr = Array.from({ length: len }, () =>
      Math.floor(10 + Math.random() * 88)
    );
    setSeedArray(arr);
    setTargetVal(arr[Math.floor(len / 2)]);
  };

  return (
    <div className="flex flex-col gap-2.5 h-full">
      {/* Algorithm selector: Sorting + Searching (TIE Form VI 1.5c-d, g) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'quicksort', label: 'QuickSort', kind: 'sort' },
              { id: 'mergesort', label: 'MergeSort', kind: 'sort' },
              { id: 'insertionsort', label: 'Insertion', kind: 'sort' },
              { id: 'bubblesort', label: 'Bubble', kind: 'sort' },
              { id: 'binary-search', label: 'Binary Search', kind: 'binary-search' },
              { id: 'linear-search', label: 'Linear Search', kind: 'linear-search' },
            ] as const
          ).map((item) => {
            const active =
              item.kind === 'sort'
                ? vizMode === 'sort' && sortAlg === item.id
                : vizMode === item.kind;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.kind === 'sort') {
                    setVizMode('sort');
                    setSortAlg(item.id);
                  } else {
                    setVizMode(item.kind);
                  }
                }}
                className="px-2.5 py-1 text-xs font-medium rounded-[9px] transition-all whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--color-cta)' : 'var(--text-muted)',
                  boxShadow: active ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (clampedStepIdx >= activeStepsLen - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="apple-cta inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : isSearchMode ? 'Search' : 'Sort'}
          </button>
          <button
            type="button"
            onClick={() => shuffleArray(size)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <Shuffle className="w-3.5 h-3.5" />
            New Data
          </button>
        </div>
      </div>

      {/* Target selector bar in Search mode */}
      {isSearchMode && (
        <div className="px-3 py-2 rounded-xl apple-subsurface flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" style={{ color: 'var(--color-cta)' }} />
            <span className="font-medium" style={{ color: 'var(--text-muted)' }}>
              Target Value:
            </span>
            <input
              type="number"
              aria-label="Search target value"
              value={targetVal}
              onChange={(e) => setTargetVal(parseInt(e.target.value, 10) || 0)}
              className="w-20 px-2 py-1 text-xs font-mono rounded-lg border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[11px] mr-1" style={{ color: 'var(--text-muted)' }}>
              Pick from array:
            </span>
            {currentSearch.array.slice(0, 6).map((v, idx) => (
              <button
                key={`${v}-${idx}`}
                type="button"
                onClick={() => setTargetVal(v)}
                className="px-2 py-0.5 text-[11px] font-mono rounded-md border"
                style={{
                  backgroundColor:
                    targetVal === v ? 'var(--color-cta-soft)' : 'var(--bg-surface)',
                  borderColor:
                    targetVal === v ? 'var(--color-cta)' : 'var(--border-subtle)',
                  color: targetVal === v ? 'var(--color-cta)' : 'var(--text-main)',
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        ref={wrapRef}
        className="rounded-2xl apple-surface overflow-hidden p-2"
      >
        <svg
          ref={svgRef}
          width={width}
          height={compact ? 220 : 280}
          className="block w-full"
          aria-label="Sorting and searching algorithm visualization"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-xl apple-surface">
          <div className="font-mono tabular-nums" style={{ color: 'var(--text-main)' }}>
            {isSearchMode
              ? `Comparisons: ${currentSearch.comparisons} · Range [${currentSearch.low}, ${currentSearch.high}]`
              : `Comparisons: ${currentSort.comparisons} · Writes: ${currentSort.swaps}`}
          </div>
          <div className="mt-1 truncate" style={{ color: 'var(--text-muted)' }}>
            {isSearchMode ? currentSearch.note : currentSort.note}
          </div>
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div className="mb-1" style={{ color: 'var(--text-muted)' }}>
            Array Size: {size}
          </div>
          <input
            type="range"
            aria-label="Array size"
            min={8}
            max={24}
            value={size}
            onChange={(e) => {
              const n = parseInt(e.target.value, 10);
              setSize(n);
              shuffleArray(n);
            }}
            className="w-full"
          />
        </div>

        <div className="p-2.5 rounded-xl apple-surface">
          <div className="mb-1" style={{ color: 'var(--text-muted)' }}>
            Step Delay: {speedMs} ms
          </div>
          <input
            type="range"
            aria-label="Animation step delay"
            min={40}
            max={450}
            step={10}
            value={speedMs}
            onChange={(e) => setSpeedMs(parseInt(e.target.value, 10))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
