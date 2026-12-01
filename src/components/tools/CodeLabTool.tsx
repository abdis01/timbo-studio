import React, { useEffect, useRef, useState } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { python } from '@codemirror/lang-python';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  runEducationalCode,
  type CodeLanguage,
  type CodeRunResult,
} from '../../utils/codeRunner';
import { Play, RotateCcw } from 'lucide-react';

interface CodeLabToolProps {
  initialLanguage?: CodeLanguage;
  initialCode?: string;
  syncNonce?: number;
  hideLanguageSwitch?: boolean;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const DEFAULT_PYTHON = `# Compute Fibonacci sequence & verify golden ratio approximation
def fib(n):
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[i - 1] + seq[i - 2])
    return seq

terms = fib(10)
print("Terms:", terms)
ratio = terms[9] / terms[8]
print("Ratio F(9)/F(8):", round(ratio * 10000) / 10000)`;

const DEFAULT_CPP = `#include <iostream>
using namespace std;

int gcd(int a, int b) {
    while (b != 0) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

int main() {
    int x = 108;
    int y = 72;
    cout << "GCD(" << x << "," << y << ") =" << gcd(x, y) << endl;
    return 0;
}`;

export const CodeLabTool: React.FC<CodeLabToolProps> = ({
  initialLanguage = 'python',
  initialCode,
  syncNonce = 0,
  hideLanguageSwitch = false,
  compact = false,
  onStateChange,
}) => {
  const [language, setLanguage] = useState<CodeLanguage>(initialLanguage);
  const [code, setCode] = useState(
    initialCode ?? (initialLanguage === 'cpp' ? DEFAULT_CPP : DEFAULT_PYTHON)
  );
  const [result, setResult] = useState<CodeRunResult>(() =>
    runEducationalCode(
      initialCode ?? (initialLanguage === 'cpp' ? DEFAULT_CPP : DEFAULT_PYTHON),
      initialLanguage
    )
  );
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('dark')
  );

  const editorHostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);

  // Watch theme class changes so CodeMirror updates cleanly
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = editorHostRef.current;
    if (!host) return;

    const extensions = [
      basicSetup,
      language === 'python' ? python() : cpp(),
      EditorView.updateListener.of((update) => {
        if (update.docChanged) {
          setCode(update.state.doc.toString());
        }
      }),
      EditorView.theme({
        '&': {
          height: compact ? '210px' : '270px',
          fontSize: '12.5px',
          fontFamily: "'JetBrains Mono', monospace",
        },
        '.cm-scroller': { overflow: 'auto' },
      }),
    ];
    if (isDark) extensions.push(oneDark);

    const state = EditorState.create({
      doc: code,
      extensions,
    });
    const view = new EditorView({ state, parent: host });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [language, isDark, compact]);

  // Sync external initialCode updates (e.g. switching course lessons or loading solution)
  useEffect(() => {
    if (initialCode === undefined) return;
    setCode(initialCode);
    setResult(runEducationalCode(initialCode, language));
    if (viewRef.current && viewRef.current.state.doc.toString() !== initialCode) {
      viewRef.current.dispatch({
        changes: {
          from: 0,
          to: viewRef.current.state.doc.length,
          insert: initialCode,
        },
      });
    }
  }, [initialCode, language, syncNonce]);

  const handleRun = () => {
    const out = runEducationalCode(code, language);
    setResult(out);
    onStateChange?.(
      `Code Lab (${language}): ${out.ok ? out.stdout.join(' | ') : out.error}`
    );
  };

  const switchLanguage = (nextLang: CodeLanguage) => {
    setLanguage(nextLang);
    const nextCode = nextLang === 'python' ? DEFAULT_PYTHON : DEFAULT_CPP;
    setCode(nextCode);
    setResult(runEducationalCode(nextCode, nextLang));
  };

  return (
    <div className="flex flex-col gap-2.5 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {hideLanguageSwitch ? (
          <span
            className="text-xs font-semibold font-mono px-2.5 py-1 rounded-lg border"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            Python 3 · Live Sandbox
          </span>
        ) : (
          <div className="inline-flex p-[3px] rounded-xl apple-subsurface">
            {(['python', 'cpp'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => switchLanguage(lang)}
                className="px-3 py-1 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: language === lang ? 'var(--bg-surface)' : 'transparent',
                  color: language === lang ? 'var(--color-cta)' : 'var(--text-muted)',
                  boxShadow: language === lang ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {lang === 'python' ? 'Python 3' : 'C++'}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRun}
            className="apple-cta inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            Run Code
          </button>
          <button
            type="button"
            onClick={() => {
              const resetCode =
                initialCode && language === initialLanguage
                  ? initialCode
                  : language === 'python'
                    ? DEFAULT_PYTHON
                    : DEFAULT_CPP;
              setCode(resetCode);
              if (viewRef.current) {
                viewRef.current.dispatch({
                  changes: {
                    from: 0,
                    to: viewRef.current.state.doc.length,
                    insert: resetCode,
                  },
                });
              }
              setResult(runEducationalCode(resetCode, language));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-xl border whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {!hideLanguageSwitch && (
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              {
                label: 'Binary Search (Py)',
                lang: 'python' as const,
                snippet: `# TIE Form VI (1.5c): Binary Search O(log n)
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

nums = [12, 18, 25, 34, 49, 63, 77]
print("Index of 49:", binary_search(nums, 49))`,
              },
              {
                label: 'Grade Mean & SD (Py)',
                lang: 'python' as const,
                snippet: `# TIE Form VI (2.2a): Summary Statistics in Python
scores = [68, 74, 81, 79, 92, 85]
mean = sum(scores) / len(scores)
var = sum((s - mean) ** 2 for s in scores) / len(scores)
print("Mean:", round(mean * 100) / 100, "StdDev:", round(sqrt(var) * 100) / 100)`,
              },
              {
                label: 'Factorial Recursion (C++)',
                lang: 'cpp' as const,
                snippet: `#include <iostream>
using namespace std;

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    for (int k = 1; k <= 6; k++) {
        cout << k << "! =" << factorial(k) << endl;
    }
    return 0;
}`,
              },
              {
                label: 'GCD Euclid (C++)',
                lang: 'cpp' as const,
                snippet: DEFAULT_CPP,
              },
            ] as const
          ).map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setLanguage(preset.lang);
                setCode(preset.snippet);
                if (viewRef.current) {
                  viewRef.current.dispatch({
                    changes: {
                      from: 0,
                      to: viewRef.current.state.doc.length,
                      insert: preset.snippet,
                    },
                  });
                }
                setResult(runEducationalCode(preset.snippet, preset.lang));
              }}
              className="px-2.5 py-1 text-xs rounded-xl border transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      <div
        ref={editorHostRef}
        data-testid="codemirror-editor"
        className="rounded-2xl apple-surface overflow-hidden"
      />

      <div className="rounded-2xl apple-surface p-3.5 flex-1 min-h-[116px] flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
            Console Output
          </span>
          <span className="font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {result.stepsExecuted} steps
          </span>
        </div>

        {result.error ? (
          <pre className="text-xs font-mono text-amber-600 dark:text-amber-400 whitespace-pre-wrap">
            {result.error}
          </pre>
        ) : result.stdout.length === 0 ? (
          <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            Program completed with no stdout output.
          </div>
        ) : (
          <pre
            className="text-xs font-mono whitespace-pre-wrap leading-relaxed"
            style={{ color: 'var(--color-primary)' }}
          >
            {result.stdout.join('\n')}
          </pre>
        )}

        {Object.keys(result.variables).length > 0 && (
          <div
            className="mt-2 pt-2 border-t flex flex-wrap gap-1.5"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {Object.entries(result.variables).map(([name, val]) => (
              <span
                key={name}
                className="px-2 py-0.5 rounded-md text-[11px] font-mono border"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                <span style={{ color: 'var(--text-muted)' }}>{name} = </span>
                {val}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
