export type LogicClassification = 'Tautology' | 'Contradiction' | 'Contingency';

export interface TruthTableResult {
  ok: boolean;
  error?: string;
  variables: string[];
  rows: Array<{
    inputs: Record<string, boolean>;
    result: boolean;
  }>;
  classification?: LogicClassification;
  switchingDescription?: string;
}

type AstNode =
  | { type: 'var'; name: string }
  | { type: 'const'; value: boolean }
  | { type: 'not'; child: AstNode }
  | { type: 'bin'; op: 'AND' | 'OR' | 'XOR' | 'IMP' | 'IFF'; left: AstNode; right: AstNode };

interface Token {
  kind: 'var' | 'const' | 'not' | 'and' | 'or' | 'xor' | 'imp' | 'iff' | 'lparen' | 'rparen';
  value: string;
}

function tokenizeLogic(raw: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ kind: 'lparen', value: '(' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ kind: 'rparen', value: ')' });
      i++;
      continue;
    }
    if (raw.slice(i, i + 3) === '<->' || raw.slice(i, i + 3) === '<=>') {
      tokens.push({ kind: 'iff', value: '<->' });
      i += 3;
      continue;
    }
    if (raw.slice(i, i + 2) === '->' || raw.slice(i, i + 2) === '=>') {
      tokens.push({ kind: 'imp', value: '->' });
      i += 2;
      continue;
    }
    if (raw.slice(i, i + 2) === '&&' || ch === '&' || ch === '∧') {
      tokens.push({ kind: 'and', value: 'AND' });
      i += raw.slice(i, i + 2) === '&&' ? 2 : 1;
      continue;
    }
    if (raw.slice(i, i + 2) === '||' || ch === '|' || ch === '∨' || ch === '+') {
      tokens.push({ kind: 'or', value: 'OR' });
      i += raw.slice(i, i + 2) === '||' ? 2 : 1;
      continue;
    }
    if (ch === '^' || ch === '⊕') {
      tokens.push({ kind: 'xor', value: 'XOR' });
      i++;
      continue;
    }
    if (ch === '!' || ch === '~' || ch === '¬' || ch === "'") {
      tokens.push({ kind: 'not', value: 'NOT' });
      i++;
      continue;
    }
    if (/[a-zA-Z01]/.test(ch)) {
      let word = '';
      while (i < raw.length && /[a-zA-Z0-9_]/.test(raw[i])) {
        word += raw[i++];
      }
      const upper = word.toUpperCase();
      if (upper === 'AND') tokens.push({ kind: 'and', value: 'AND' });
      else if (upper === 'OR') tokens.push({ kind: 'or', value: 'OR' });
      else if (upper === 'XOR') tokens.push({ kind: 'xor', value: 'XOR' });
      else if (upper === 'NOT') tokens.push({ kind: 'not', value: 'NOT' });
      else if (upper === 'T' || upper === 'TRUE' || word === '1') {
        tokens.push({ kind: 'const', value: '1' });
      } else if (upper === 'F' || upper === 'FALSE' || word === '0') {
        tokens.push({ kind: 'const', value: '0' });
      } else if (word.length === 1 && /[a-z]/i.test(word)) {
        tokens.push({ kind: 'var', value: word.toLowerCase() });
      } else {
        throw new Error(`Unexpected identifier "${word}". Use single-letter variables like p, q, r.`);
      }
      continue;
    }
    throw new Error(`Unsupported symbol "${ch}". Use p, q, r, AND/&, OR/|, NOT/!, ->, <->.`);
  }
  return tokens;
}

function parseLogicTokens(tokens: Token[]): AstNode {
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const parseIff = (): AstNode => {
    let left = parseImp();
    while (peek()?.kind === 'iff') {
      consume();
      left = { type: 'bin', op: 'IFF', left, right: parseImp() };
    }
    return left;
  };

  const parseImp = (): AstNode => {
    const left = parseOr();
    if (peek()?.kind === 'imp') {
      consume();
      return { type: 'bin', op: 'IMP', left, right: parseImp() };
    }
    return left;
  };

  const parseOr = (): AstNode => {
    let left = parseXor();
    while (peek()?.kind === 'or') {
      consume();
      left = { type: 'bin', op: 'OR', left, right: parseXor() };
    }
    return left;
  };

  const parseXor = (): AstNode => {
    let left = parseAnd();
    while (peek()?.kind === 'xor') {
      consume();
      left = { type: 'bin', op: 'XOR', left, right: parseAnd() };
    }
    return left;
  };

  const parseAnd = (): AstNode => {
    let left = parseUnary();
    while (peek()?.kind === 'and') {
      consume();
      left = { type: 'bin', op: 'AND', left, right: parseUnary() };
    }
    return left;
  };

  const parseUnary = (): AstNode => {
    if (peek()?.kind === 'not') {
      consume();
      return { type: 'not', child: parseUnary() };
    }
    return parsePrimary();
  };

  const parsePrimary = (): AstNode => {
    const t = peek();
    if (!t) throw new Error('Incomplete logical expression.');
    if (t.kind === 'lparen') {
      consume();
      const inner = parseIff();
      if (peek()?.kind !== 'rparen') throw new Error('Missing closing parenthesis ")".');
      consume();
      return inner;
    }
    if (t.kind === 'var') {
      consume();
      return { type: 'var', name: t.value };
    }
    if (t.kind === 'const') {
      consume();
      return { type: 'const', value: t.value === '1' };
    }
    throw new Error(`Unexpected token "${t.value}".`);
  };

  const ast = parseIff();
  if (pos < tokens.length) {
    throw new Error(`Unexpected trailing token "${tokens[pos].value}".`);
  }
  return ast;
}

function collectVariables(node: AstNode, set: Set<string>) {
  if (node.type === 'var') set.add(node.name);
  else if (node.type === 'not') collectVariables(node.child, set);
  else if (node.type === 'bin') {
    collectVariables(node.left, set);
    collectVariables(node.right, set);
  }
}

function evalAst(node: AstNode, env: Record<string, boolean>): boolean {
  if (node.type === 'var') return Boolean(env[node.name]);
  if (node.type === 'const') return node.value;
  if (node.type === 'not') return !evalAst(node.child, env);
  const l = evalAst(node.left, env);
  const r = evalAst(node.right, env);
  switch (node.op) {
    case 'AND':
      return l && r;
    case 'OR':
      return l || r;
    case 'XOR':
      return l !== r;
    case 'IMP':
      return !l || r;
    case 'IFF':
      return l === r;
  }
}

function describeSwitching(node: AstNode): string {
  if (node.type === 'var') return `Switch ${node.name.toUpperCase()}`;
  if (node.type === 'const') return node.value ? 'Closed link' : 'Open link';
  if (node.type === 'not') return `Complement (${describeSwitching(node.child)})'`;
  if (node.op === 'AND') {
    return `[${describeSwitching(node.left)} —series— ${describeSwitching(node.right)}]`;
  }
  if (node.op === 'OR') {
    return `[${describeSwitching(node.left)} ∥ parallel ∥ ${describeSwitching(node.right)}]`;
  }
  return `${describeSwitching(node.left)} ${node.op} ${describeSwitching(node.right)}`;
}

export function evaluateTruthTable(expression: string): TruthTableResult {
  const trimmed = expression.trim();
  if (!trimmed) {
    return { ok: false, error: 'Enter a logical statement such as (p && q) || !p.', variables: [], rows: [] };
  }
  try {
    const tokens = tokenizeLogic(trimmed);
    const ast = parseLogicTokens(tokens);
    const varSet = new Set<string>();
    collectVariables(ast, varSet);
    const variables = Array.from(varSet).sort();
    if (variables.length === 0) {
      return { ok: false, error: 'Include at least one statement variable (e.g. p, q).', variables: [], rows: [] };
    }
    if (variables.length > 4) {
      return { ok: false, error: 'Limit propositions to at most 4 variables (e.g. p, q, r, s).', variables: [], rows: [] };
    }

    const totalRows = 1 << variables.length;
    const rows: TruthTableResult['rows'] = [];
    let trueCount = 0;

    for (let mask = totalRows - 1; mask >= 0; mask--) {
      const inputs: Record<string, boolean> = {};
      variables.forEach((v, idx) => {
        const bit = (mask >> (variables.length - 1 - idx)) & 1;
        inputs[v] = bit === 1;
      });
      const result = evalAst(ast, inputs);
      if (result) trueCount++;
      rows.push({ inputs, result });
    }

    const classification: LogicClassification =
      trueCount === totalRows
        ? 'Tautology'
        : trueCount === 0
          ? 'Contradiction'
          : 'Contingency';

    return {
      ok: true,
      variables,
      rows,
      classification,
      switchingDescription: describeSwitching(ast),
    };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid logical expression.',
      variables: [],
      rows: [],
    };
  }
}

export type SetOperationPresetId =
  | 'a-union-b'
  | 'a-inter-b'
  | 'a-minus-b'
  | 'sym-diff'
  | 'demorgan-1'
  | 'demorgan-2'
  | 'three-union'
  | 'three-inter'
  | 'only-a-and-b-not-c';

export interface VennRegionEvaluation {
  inA: boolean;
  inB: boolean;
  inC: boolean;
}

export function evaluateSetPresetMembership(
  preset: SetOperationPresetId,
  region: VennRegionEvaluation
): boolean {
  const { inA, inB, inC } = region;
  switch (preset) {
    case 'a-union-b':
      return inA || inB;
    case 'a-inter-b':
      return inA && inB;
    case 'a-minus-b':
      return inA && !inB;
    case 'sym-diff':
      return (inA || inB) && !(inA && inB);
    case 'demorgan-1':
      // (A U B)' == A' ∩ B'
      return !(inA || inB);
    case 'demorgan-2':
      // (A ∩ B)' == A' U B'
      return !(inA && inB);
    case 'three-union':
      return inA || inB || inC;
    case 'three-inter':
      return inA && inB && inC;
    case 'only-a-and-b-not-c':
      return inA && inB && !inC;
  }
}

export function computeThreeSetUnionCardinality(params: {
  nA: number;
  nB: number;
  nC: number;
  nAB: number;
  nBC: number;
  nAC: number;
  nABC: number;
}): {
  unionTotal: number;
  onlyA: number;
  onlyB: number;
  onlyC: number;
  onlyAB: number;
  onlyBC: number;
  onlyAC: number;
  allThree: number;
} {
  const onlyAB = params.nAB - params.nABC;
  const onlyBC = params.nBC - params.nABC;
  const onlyAC = params.nAC - params.nABC;
  const onlyA = params.nA - onlyAB - onlyAC - params.nABC;
  const onlyB = params.nB - onlyAB - onlyBC - params.nABC;
  const onlyC = params.nC - onlyAC - onlyBC - params.nABC;
  const unionTotal =
    params.nA +
    params.nB +
    params.nC -
    params.nAB -
    params.nBC -
    params.nAC +
    params.nABC;
  return {
    unionTotal,
    onlyA,
    onlyB,
    onlyC,
    onlyAB,
    onlyBC,
    onlyAC,
    allThree: params.nABC,
  };
}

export type GateKind = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

export function evaluateGate(kind: GateKind, a: 0 | 1, b: 0 | 1 = 0): 0 | 1 {
  switch (kind) {
    case 'AND':
      return a && b ? 1 : 0;
    case 'OR':
      return a || b ? 1 : 0;
    case 'NOT':
      return a ? 0 : 1;
    case 'NAND':
      return a && b ? 0 : 1;
    case 'NOR':
      return a || b ? 0 : 1;
    case 'XOR':
      return a !== b ? 1 : 0;
    case 'XNOR':
      return a === b ? 1 : 0;
  }
}

export function evaluateHalfAdder(a: 0 | 1, b: 0 | 1): { sum: 0 | 1; carry: 0 | 1 } {
  return {
    sum: evaluateGate('XOR', a, b),
    carry: evaluateGate('AND', a, b),
  };
}

export function evaluateFullAdder(
  a: 0 | 1,
  b: 0 | 1,
  cin: 0 | 1
): { sum: 0 | 1; cout: 0 | 1; halfSum: 0 | 1; c1: 0 | 1; c2: 0 | 1 } {
  const halfSum = evaluateGate('XOR', a, b);
  const c1 = evaluateGate('AND', a, b);
  const sum = evaluateGate('XOR', halfSum, cin);
  const c2 = evaluateGate('AND', halfSum, cin);
  const cout = evaluateGate('OR', c1, c2);
  return { sum, cout, halfSum, c1, c2 };
}
