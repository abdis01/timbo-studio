export type AppSection = 'home' | 'learn' | 'studio' | 'ai' | 'projects';

export type SubjectDomain = 'Mathematics' | 'Physics' | 'Computer Science';

export type ToolId =
  | 'cas-math'
  | 'plot-2d'
  | 'surface-3d'
  | 'set-logic'
  | 'physics-2d'
  | 'vernier-lab'
  | 'circuits-lab'
  | 'wave-optics'
  | 'physics-3d'
  | 'logic-gates'
  | 'sql-lab'
  | 'graph-theory'
  | 'sorting-viz'
  | 'code-lab';

export interface StudioToolMeta {
  id: ToolId;
  name: string;
  domain: SubjectDomain;
  shortDesc: string;
  library: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  model?: string;
}

export interface ToolLaunchPreset {
  toolId: ToolId;
  expression?: string;
  surfaceFormula?: string;
  vector3dMode?: 'revolution' | 'vectors';
  setLogicMode?: 'venn' | 'truth-table';
  physicsPreset?: 'sandbox' | 'projectile' | 'cradle' | 'ramp' | 'orbit';
  physicsLabTab?: 'vernier' | 'micrometer' | 'errors';
  circuitsMode?: 'ohms' | 'bridge' | 'rc';
  wavePreset?: 'double-slit' | 'standing' | 'single';
  pendulum3dMode?: 'pendulum' | 'orbit';
  logicGatePreset?: 'gates' | 'half-adder' | 'full-adder';
  sqlPreset?: string;
  graphAlgorithm?: 'dijkstra' | 'bfs' | 'dfs' | 'prim';
  sortingMode?: 'sort' | 'binary-search' | 'linear-search';
  codeLanguage?: 'python' | 'cpp';
  codeSnippet?: string;
  cipherSeed?: string;
}
