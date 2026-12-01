import React, { useMemo } from 'react';
import katex from 'katex';

interface KatexFormulaProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export const KatexFormula: React.FC<KatexFormulaProps> = ({
  tex,
  block = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex, block]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders mixed prose with $$...$$ block math, $...$ inline math,
 * and `inline code` cleanly using React nodes (no raw HTML injection of user text).
 */
export const RichMathText: React.FC<{
  content: string;
  className?: string;
  inline?: boolean;
}> = ({ content, className = '', inline = false }) => {
  const blocks = useMemo(() => {
    return content.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  }, [content]);

  if (inline) {
    return <span className={className}>{renderInlineTokens(content)}</span>;
  }

  return (
    <div className={`space-y-2.5 leading-relaxed ${className}`}>
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith('```') && trimmed.endsWith('```')) {
          const lines = trimmed.split('\n');
          const codeBody = lines.slice(1, -1).join('\n');
          return (
            <pre
              key={bIdx}
              className="p-3 rounded-lg text-xs font-mono overflow-x-auto border"
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <code>{codeBody}</code>
            </pre>
          );
        }

        // Subheading block (### Title)
        if (trimmed.startsWith('### ')) {
          return (
            <h4
              key={bIdx}
              className="text-sm font-semibold pt-1"
              style={{ color: 'var(--color-primary)' }}
            >
              {renderInlineTokens(trimmed.slice(4).trim())}
            </h4>
          );
        }

        // Split into lines for bullet lists or paragraphs
        const lines = trimmed.split('\n');
        const isList = lines.every((l) => /^(\s*[-*]|\s*\d+\.)\s+/.test(l));
        if (isList) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-4 list-disc">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>
                  {renderInlineTokens(line.replace(/^(\s*[-*]|\s*\d+\.)\s+/, ''))}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {renderInlineTokens(line)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
};

function renderInlineTokens(text: string): React.ReactNode[] {
  // Match $$...$$, $...$, **...**, or `...`
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*(?:[^*\n]|(?:\*[^*\n]))+?\*\*|`[^`]+?`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('$$') && part.endsWith('$$')) {
      return (
        <KatexFormula
          key={idx}
          tex={part.slice(2, -2).trim()}
          block
          className="block my-2"
        />
      );
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return <KatexFormula key={idx} tex={part.slice(1, -1)} />;
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {renderInlineTokens(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded text-[0.88em] font-mono"
          style={{
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
