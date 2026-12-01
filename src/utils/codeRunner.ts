export type CodeLanguage = 'python' | 'cpp';

export interface CodeRunResult {
  ok: boolean;
  stdout: string[];
  variables: Record<string, string>;
  error?: string;
  stepsExecuted: number;
}

const MAX_STEPS = 5000;

export function runEducationalCode(
  code: string,
  language: CodeLanguage
): CodeRunResult {
  const stdout: string[] = [];
  const variables: Record<string, string> = {};
  let stepsExecuted = 0;

  try {
    const jsCode =
      language === 'python' ? transpilePythonSubset(code) : transpileCppSubset(code);

    const __print = (...args: unknown[]) => {
      stdout.push(
        args
          .map((a) => (Array.isArray(a) ? `[${a.join(', ')}]` : String(a)))
          .join(' ')
      );
    };

    const __tick = () => {
      stepsExecuted++;
      if (stepsExecuted > MAX_STEPS) {
        throw new Error('Execution step limit exceeded (possible infinite loop).');
      }
    };

    const __range = (start: number, stop?: number, step = 1): number[] => {
      const s = stop === undefined ? 0 : start;
      const e = stop === undefined ? start : stop;
      const out: number[] = [];
      if (step === 0) return out;
      if (step > 0) {
        for (let i = s; i < e; i += step) {
          __tick();
          out.push(i);
        }
      } else {
        for (let i = s; i > e; i += step) {
          __tick();
          out.push(i);
        }
      }
      return out;
    };

    const __math = {
      sqrt: Math.sqrt,
      pow: Math.pow,
      abs: Math.abs,
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      floor: Math.floor,
      ceil: Math.ceil,
      round: Math.round,
      min: Math.min,
      max: Math.max,
      len: (x: unknown[] | string) => x.length,
      sum: (arr: number[]) => arr.reduce((a, b) => a + b, 0),
      int: (x: unknown) => parseInt(String(x), 10),
      float: (x: unknown) => parseFloat(String(x)),
      str: (x: unknown) => String(x),
    };

    const __capture = (name: string, val: unknown) => {
      if (typeof val !== 'function') {
        variables[name] = Array.isArray(val)
          ? `[${val.join(', ')}]`
          : typeof val === 'object' && val !== null
            ? JSON.stringify(val)
            : String(val);
      }
    };

    const fn = new Function(
      '__print',
      '__tick',
      '__range',
      '__math',
      '__capture',
      `"use strict";\n${jsCode}`
    );

    fn(__print, __tick, __range, __math, __capture);

    return {
      ok: true,
      stdout,
      variables,
      stepsExecuted,
    };
  } catch (err: unknown) {
    return {
      ok: false,
      stdout,
      variables,
      error: err instanceof Error ? err.message : 'Execution error.',
      stepsExecuted,
    };
  }
}

function transpilePythonSubset(src: string): string {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  const indentStack: number[] = [0];
  const moduleDeclaredVars = new Set<string>();
  const fnScopeStack: Array<{ depth: number; vars: Set<string> }> = [];
  const topLevelVars = new Set<string>();

  const activeDeclaredSet = () =>
    fnScopeStack.length > 0
      ? fnScopeStack[fnScopeStack.length - 1].vars
      : moduleDeclaredVars;

  const helpers = `const { sqrt, pow, abs, sin, cos, tan, floor, ceil, round, min, max, len, sum, int, float, str } = __math;\nconst range = __range;\nconst print = __print;\n`;
  out.push(helpers);

  for (let idx = 0; idx < lines.length; idx++) {
    const raw = lines[idx];
    const withoutComment = stripPythonComment(raw);
    if (!withoutComment.trim()) continue;

    const indent = raw.search(/\S/);
    let trimmed = withoutComment.trim();

    if (/^(import|from)\s+/.test(trimmed)) {
      continue;
    }

    while (indent < indentStack[indentStack.length - 1]) {
      indentStack.pop();
      out.push('}');
      if (
        fnScopeStack.length > 0 &&
        indentStack.length <= fnScopeStack[fnScopeStack.length - 1].depth
      ) {
        fnScopeStack.pop();
      }
    }

    if (indent > indentStack[indentStack.length - 1]) {
      throw new Error(`Line ${idx + 1}: Unexpected indentation.`);
    }

    // Replace Python keywords & operators carefully outside strings
    trimmed = normalizePythonExpr(trimmed);

    if (trimmed.startsWith('def ') && trimmed.endsWith(':')) {
      const sig = trimmed.slice(4, -1).trim();
      const paramMatch = sig.match(/\(([^)]*)\)/);
      const paramVars = new Set<string>(
        (paramMatch?.[1] ?? '')
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean)
      );
      fnScopeStack.push({ depth: indentStack.length, vars: paramVars });
      out.push(`function ${sig} { __tick();`);
      indentStack.push(peekNextIndent(lines, idx, indent));
      continue;
    }

    if (trimmed.startsWith('if ') && trimmed.endsWith(':')) {
      out.push(`if (${trimmed.slice(3, -1).trim()}) { __tick();`);
      indentStack.push(peekNextIndent(lines, idx, indent));
      continue;
    }

    if (trimmed.startsWith('elif ') && trimmed.endsWith(':')) {
      out.push(`else if (${trimmed.slice(5, -1).trim()}) { __tick();`);
      indentStack.push(peekNextIndent(lines, idx, indent));
      continue;
    }

    if (trimmed === 'else:') {
      out.push(`else { __tick();`);
      indentStack.push(peekNextIndent(lines, idx, indent));
      continue;
    }

    if (trimmed.startsWith('while ') && trimmed.endsWith(':')) {
      out.push(`while (${trimmed.slice(6, -1).trim()}) { __tick();`);
      indentStack.push(peekNextIndent(lines, idx, indent));
      continue;
    }

    const forMatch = trimmed.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+):$/);
    if (forMatch) {
      const [, varName, iterExpr] = forMatch;
      out.push(`for (let ${varName} of ${iterExpr}) { __tick();`);
      activeDeclaredSet().add(varName);
      indentStack.push(peekNextIndent(lines, idx, indent));
      continue;
    }

    // Variable assignment (not ==, !=, <=, >=)
    const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=|=)\s*(.+)$/);
    if (assignMatch && !trimmed.startsWith('return ')) {
      const [, varName, op, rhs] = assignMatch;
      const declaredVars = activeDeclaredSet();
      if (op === '=' && !declaredVars.has(varName) && indent === 0) {
        declaredVars.add(varName);
        topLevelVars.add(varName);
        out.push(`let ${varName} = ${rhs}; __tick(); __capture(${JSON.stringify(varName)}, ${varName});`);
      } else if (op === '=' && !declaredVars.has(varName)) {
        declaredVars.add(varName);
        out.push(`let ${varName} = ${rhs}; __tick();`);
      } else {
        out.push(`${varName} ${op} ${rhs}; __tick();${indent === 0 || topLevelVars.has(varName) ? ` __capture(${JSON.stringify(varName)}, ${varName});` : ''}`);
      }
      continue;
    }

    // List append convenience
    const appendMatch = trimmed.match(/^([a-zA-Z_]\w*)\.append\((.+)\)$/);
    if (appendMatch) {
      out.push(`${appendMatch[1]}.push(${appendMatch[2]}); __tick();`);
      continue;
    }

    out.push(`${trimmed}; __tick();`);
  }

  while (indentStack.length > 1) {
    indentStack.pop();
    out.push('}');
  }

  return out.join('\n');
}

function peekNextIndent(lines: string[], currentIdx: number, currentIndent: number): number {
  for (let i = currentIdx + 1; i < lines.length; i++) {
    const clean = stripPythonComment(lines[i]).trim();
    if (clean) {
      const nextInd = lines[i].search(/\S/);
      return nextInd > currentIndent ? nextInd : currentIndent + 2;
    }
  }
  return currentIndent + 2;
}

function stripPythonComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) return line.slice(0, i);
  }
  return line;
}

function normalizePythonExpr(expr: string): string {
  return expr
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\s+/g, '!')
    .replace(/(\([^()]+\)|[a-zA-Z0-9_.]+)\s*\/\/\s*(\([^()]+\)|[a-zA-Z0-9_.]+)/g, 'Math.floor($1 / $2)')
    .replace(/\*\*/g, '**');
}

function transpileCppSubset(src: string): string {
  let code = src.replace(/\r\n/g, '\n');

  // Strip #include and using namespace std;
  code = code
    .replace(/^\s*#include\s*<[^>]+>\s*$/gm, '')
    .replace(/^\s*using\s+namespace\s+std\s*;\s*$/gm, '')
    .replace(/\/\/.*$/gm, '');

  // Convert C++ cout << a << b << endl;
  code = code.replace(/((?:std::)?cout\s*<<[^;]+);/g, (_match, chain: string) => {
    const parts = chain
      .replace(/^(?:std::)?cout\s*<<\s*/, '')
      .split('<<')
      .map((p) => p.trim())
      .filter((p) => p && p !== 'endl' && p !== 'std::endl' && p !== '"\\n"');
    return `__print(${parts.join(', ')});`;
  });

  // Convert function definitions: int foo(int a, int b) { ... } or int main() {
  code = code.replace(
    /\b(?:int|double|float|void|bool|string)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{/g,
    (_m, name: string, params: string) => {
      const cleanParams = params
        .split(',')
        .map((p) => p.trim().replace(/^(?:const\s+)?(?:int|double|float|bool|string|auto)\s+&?\s*/, ''))
        .filter(Boolean)
        .join(', ');
      return `function ${name}(${cleanParams}) { __tick();`;
    }
  );

  // Convert C++ vector<T> name = { ... };
  code = code.replace(
    /\b(?:std::)?vector\s*<[^>]+>\s+([a-zA-Z_]\w*)\s*=\s*\{([^}]*)\}\s*;/g,
    'let $1 = [$2];'
  );

  // Convert C++ array declarations: int arr[] = {1, 2, 3};
  code = code.replace(
    /\b(?:int|double|float)\s+([a-zA-Z_]\w*)\s*\[\s*\d*\s*\]\s*=\s*\{([^}]*)\}\s*;/g,
    'let $1 = [$2];'
  );

  // Convert variable declarations inside for/statements: int x = 5; -> let x = 5;
  code = code.replace(
    /\b(?:int|double|float|bool|string|auto)\s+([a-zA-Z_]\w*)/g,
    'let $1'
  );

  // Add loop step guard into for / while blocks
  code = code.replace(/\b(for|while)\s*\(([^)]*)\)\s*\{/g, '$1 ($2) { __tick();');

  // Remove return 0; inside main and auto-invoke main() if present
  const hasMain = /\bfunction\s+main\s*\(/.test(code);
  const helpers = `const { sqrt, pow, abs, sin, cos, tan, floor, ceil, round, min, max } = __math;\n`;
  return `${helpers}${code}\n${hasMain ? 'main();' : ''}`;
}
