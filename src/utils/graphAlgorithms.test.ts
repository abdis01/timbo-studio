import test from 'node:test';
import assert from 'node:assert/strict';
import { runBFS, runDFS, runDijkstra, runPrimMST } from './graphAlgorithms';
import type { GraphNodeData, GraphEdgeData } from './graphAlgorithms';

const nodes: GraphNodeData[] = [
  { id: 'A', label: 'A' },
  { id: 'B', label: 'B' },
  { id: 'C', label: 'C' },
  { id: 'D', label: 'D' },
];

const edges: GraphEdgeData[] = [
  { id: 'e1', source: 'A', target: 'B', weight: 2 },
  { id: 'e2', source: 'A', target: 'C', weight: 10 },
  { id: 'e3', source: 'B', target: 'C', weight: 3 },
  { id: 'e4', source: 'C', target: 'D', weight: 1 },
];

test('Dijkstra finds weighted shortest path A -> B -> C -> D (weight 6)', () => {
  const steps = runDijkstra(nodes, edges, 'A', 'D');
  const last = steps[steps.length - 1];
  assert.deepEqual(last.path, ['A', 'B', 'C', 'D']);
  assert.equal(last.distances.D, 6);
});

test('BFS finds minimum-hop path A -> C -> D', () => {
  const steps = runBFS(nodes, edges, 'A', 'D');
  const last = steps[steps.length - 1];
  assert.deepEqual(last.path, ['A', 'C', 'D']);
});

test('DFS visits all reachable nodes', () => {
  const steps = runDFS(nodes, edges, 'A');
  const last = steps[steps.length - 1];
  assert.equal(last.visited.length, 4);
});

test('Prim MST spans all 4 nodes with minimum cost 6', () => {
  const steps = runPrimMST(nodes, edges, 'A');
  const last = steps[steps.length - 1];
  assert.equal(last.visited.length, 4);
  assert.equal(last.distances.totalCost, 6);
});
