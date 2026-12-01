import React, { useEffect, useMemo, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import {
  runBFS,
  runDFS,
  runDijkstra,
  runPrimMST,
} from '../../utils/graphAlgorithms';
import type {
  GraphEdgeData,
  GraphNodeData,
  GraphStep,
} from '../../utils/graphAlgorithms';
import { Play, RotateCcw, Plus } from 'lucide-react';

interface GraphTheoryToolProps {
  initialAlgorithm?: 'dijkstra' | 'bfs' | 'dfs' | 'prim';
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const DEFAULT_NODES: GraphNodeData[] = [
  { id: 'DSM', label: 'Dar es Salaam', x: 380, y: 260 },
  { id: 'MOR', label: 'Morogoro', x: 280, y: 220 },
  { id: 'DOD', label: 'Dodoma', x: 180, y: 170 },
  { id: 'TAN', label: 'Tanga', x: 380, y: 120 },
  { id: 'ARU', label: 'Arusha', x: 250, y: 70 },
  { id: 'MZA', label: 'Mwanza', x: 90, y: 90 },
  { id: 'MBY', label: 'Mbeya', x: 100, y: 270 },
];

const DEFAULT_EDGES: GraphEdgeData[] = [
  { id: 'e1', source: 'DSM', target: 'MOR', weight: 195 },
  { id: 'e2', source: 'DSM', target: 'TAN', weight: 350 },
  { id: 'e3', source: 'MOR', target: 'DOD', weight: 260 },
  { id: 'e4', source: 'MOR', target: 'MBY', weight: 630 },
  { id: 'e5', source: 'TAN', target: 'ARU', weight: 430 },
  { id: 'e6', source: 'DOD', target: 'ARU', weight: 425 },
  { id: 'e7', source: 'DOD', target: 'MZA', weight: 660 },
  { id: 'e8', source: 'ARU', target: 'MZA', weight: 575 },
  { id: 'e9', source: 'DOD', target: 'MBY', weight: 590 },
];

export const GraphTheoryTool: React.FC<GraphTheoryToolProps> = ({
  initialAlgorithm = 'dijkstra',
  compact = false,
  onStateChange,
}) => {
  const [nodes, setNodes] = useState<GraphNodeData[]>(DEFAULT_NODES);
  const [edges, setEdges] = useState<GraphEdgeData[]>(DEFAULT_EDGES);
  const [algorithm, setAlgorithm] = useState<'dijkstra' | 'bfs' | 'dfs' | 'prim'>(
    initialAlgorithm
  );
  const [startNode, setStartNode] = useState('DSM');
  const [targetNode, setTargetNode] = useState('MZA');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [edgeSource, setEdgeSource] = useState('DSM');
  const [edgeTarget, setEdgeTarget] = useState('DOD');
  const [edgeWeight, setEdgeWeight] = useState(300);

  const cyContainerRef = useRef<HTMLDivElement | null>(null);
  const cyRef = useRef<cytoscape.Core | null>(null);

  const steps: GraphStep[] = useMemo(() => {
    if (algorithm === 'bfs') return runBFS(nodes, edges, startNode, targetNode);
    if (algorithm === 'dfs') return runDFS(nodes, edges, startNode, targetNode);
    if (algorithm === 'prim') return runPrimMST(nodes, edges, startNode);
    return runDijkstra(nodes, edges, startNode, targetNode);
  }, [nodes, edges, algorithm, startNode, targetNode]);

  const currentStep = steps[Math.min(stepIdx, Math.max(0, steps.length - 1))];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algorithm, startNode, targetNode, nodes.length, edges.length]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((i) => Math.min(steps.length - 1, i + 1));
    }, 700);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  useEffect(() => {
    const container = cyContainerRef.current;
    if (!container) return;

    const elements: cytoscape.ElementDefinition[] = [
      ...nodes.map((n) => ({
        data: { id: n.id, label: n.label },
        position: n.x !== undefined && n.y !== undefined ? { x: n.x, y: n.y } : undefined,
      })),
      ...edges.map((e) => ({
        data: {
          id: e.id,
          source: e.source,
          target: e.target,
          weight: e.weight,
        },
      })),
    ];

    const cy = cytoscape({
      container,
      elements,
      layout: { name: 'preset', fit: true, padding: 28 },
      style: [
        {
          selector: 'node',
          style: {
            'background-color': '#1F2D28',
            'border-color': '#52796F',
            'border-width': 2,
            label: 'data(id)',
            color: '#E6EDF3',
            'font-family': 'JetBrains Mono, monospace',
            'font-size': '11px',
            'text-valign': 'center',
            'text-halign': 'center',
            width: 38,
            height: 38,
          },
        },
        {
          selector: 'node.visited',
          style: {
            'background-color': '#065F46',
            'border-color': '#10B981',
          },
        },
        {
          selector: 'node.current',
          style: {
            'background-color': '#D97706',
            'border-color': '#FDE68A',
            'border-width': 3,
          },
        },
        {
          selector: 'node.path',
          style: {
            'background-color': '#10B981',
            'border-color': '#FFFFFF',
            color: '#0B1210',
          },
        },
        {
          selector: 'edge',
          style: {
            width: 2,
            'line-color': '#52796F',
            'line-opacity': 0.5,
            label: 'data(weight)',
            'font-size': '10px',
            color: '#7FA393',
            'text-background-color': '#0B1210',
            'text-background-opacity': 0.8,
            'text-background-padding': '2px',
            'curve-style': 'bezier',
          },
        },
        {
          selector: 'edge.active',
          style: {
            width: 3.5,
            'line-color': '#22C55E',
            'line-opacity': 1,
          },
        },
      ],
    });

    cyRef.current = cy;
    return () => {
      cy.destroy();
      cyRef.current = null;
    };
  }, [nodes, edges]);

  useEffect(() => {
    const cy = cyRef.current;
    if (!cy || !currentStep) return;

    cy.nodes().removeClass('visited current path');
    cy.edges().removeClass('active');

    for (const id of currentStep.visited) {
      cy.getElementById(id).addClass('visited');
    }
    if (currentStep.currentNode) {
      cy.getElementById(currentStep.currentNode).addClass('current');
    }
    for (const id of currentStep.path) {
      cy.getElementById(id).addClass('path');
    }
    for (const eid of currentStep.highlightedEdges) {
      cy.getElementById(eid).addClass('active');
    }

    onStateChange?.(
      `Graph (${algorithm.toUpperCase()}) ${startNode} -> ${targetNode}: ${currentStep.description}`
    );
  }, [currentStep, algorithm, startNode, targetNode, onStateChange]);

  const addCustomNode = () => {
    const nextNum = nodes.length + 1;
    const id = `N${nextNum}`;
    setNodes((prev) => [
      ...prev,
      {
        id,
        label: id,
        x: 120 + ((nextNum * 67) % 260),
        y: 80 + ((nextNum * 53) % 190),
      },
    ]);
  };

  const addCustomEdge = () => {
    if (edgeSource === edgeTarget) return;
    const exists = edges.some(
      (e) =>
        (e.source === edgeSource && e.target === edgeTarget) ||
        (e.source === edgeTarget && e.target === edgeSource)
    );
    if (exists) return;
    setEdges((prev) => [
      ...prev,
      {
        id: `e${Date.now()}`,
        source: edgeSource,
        target: edgeTarget,
        weight: Math.max(1, edgeWeight),
      },
    ]);
  };

  return (
    <div className="flex flex-col gap-2.5 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap p-[3px] rounded-xl apple-subsurface gap-0.5">
          {([
            { id: 'dijkstra', label: 'Dijkstra' },
            { id: 'bfs', label: 'BFS' },
            { id: 'dfs', label: 'DFS' },
            { id: 'prim', label: "Prim's MST" },
          ] as const).map((alg) => (
            <button
              key={alg.id}
              type="button"
              onClick={() => setAlgorithm(alg.id)}
              className="px-3 py-1 text-xs font-medium rounded-[9px] transition-all whitespace-nowrap shrink-0"
              style={{
                backgroundColor:
                  algorithm === alg.id ? 'var(--bg-surface)' : 'transparent',
                color: algorithm === alg.id ? 'var(--color-primary)' : 'var(--text-muted)',
                boxShadow: algorithm === alg.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {alg.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Start node"
            value={startNode}
            onChange={(e) => setStartNode(e.target.value)}
            className="px-2.5 py-1.5 text-xs font-mono rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                Start: {n.id}
              </option>
            ))}
          </select>
          {algorithm !== 'prim' && (
            <select
              aria-label="Target node"
              value={targetNode}
              onChange={(e) => setTargetNode(e.target.value)}
              className="px-2.5 py-1.5 text-xs font-mono rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  Target: {n.id}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div
        className={`relative rounded-2xl border overflow-hidden ${compact ? 'h-[250px]' : 'h-[320px]'}`}
        style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#0E1714' }}
      >
        <div
          ref={cyContainerRef}
          data-testid="cytoscape-graph"
          className="w-full h-full"
        />
      </div>

      <div className="p-2.5 rounded-xl apple-surface flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono flex-1 min-w-[200px]" style={{ color: 'var(--text-main)' }}>
          {currentStep?.description ?? 'Ready'}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="apple-cta inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            {playing ? 'Pause' : 'Animate'}
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            className="px-2.5 py-1.5 text-xs font-medium rounded-xl border whitespace-nowrap shrink-0"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
          >
            Step ({stepIdx + 1}/{Math.max(1, steps.length)})
          </button>
          <button
            type="button"
            onClick={() => {
              setNodes(DEFAULT_NODES);
              setEdges(DEFAULT_EDGES);
              setStepIdx(0);
              setPlaying(false);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-xl border whitespace-nowrap shrink-0"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {!compact && (
        <div className="p-2.5 rounded-xl apple-surface flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={addCustomNode}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-semibold whitespace-nowrap shrink-0"
            style={{ borderColor: 'var(--color-cta)', backgroundColor: 'var(--color-cta-soft)', color: 'var(--color-cta)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Node
          </button>
          <span style={{ color: 'var(--text-muted)' }}>Connect:</span>
          <select
            aria-label="Edge source"
            value={edgeSource}
            onChange={(e) => setEdgeSource(e.target.value)}
            className="px-2 py-1 rounded-xl border font-mono"
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>{n.id}</option>
            ))}
          </select>
          <span>—</span>
          <select
            aria-label="Edge target"
            value={edgeTarget}
            onChange={(e) => setEdgeTarget(e.target.value)}
            className="px-2 py-1 rounded-xl border font-mono"
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>{n.id}</option>
            ))}
          </select>
          <input
            type="number"
            aria-label="Edge weight"
            value={edgeWeight}
            onChange={(e) => setEdgeWeight(parseInt(e.target.value, 10) || 1)}
            className="w-16 px-2 py-1 rounded-xl border font-mono"
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
          />
          <button
            type="button"
            onClick={addCustomEdge}
            className="px-2.5 py-1.5 rounded-xl border font-medium whitespace-nowrap shrink-0"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-main)' }}
          >
            Add Edge
          </button>
        </div>
      )}
    </div>
  );
};
