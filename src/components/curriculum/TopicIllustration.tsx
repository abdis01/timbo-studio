import React from 'react';

export type IllustrationKind =
  | 'python-code'
  | 'oop-code'
  | 'algorithm'
  | 'data-structures'
  | 'database'
  | 'logic-gates'
  | 'architecture'
  | 'operating-system'
  | 'network'
  | 'security'
  | 'web'
  | 'ai-emerging'
  | 'data-analysis'
  | 'algebra'
  | 'functions'
  | 'calculus'
  | 'differential-eq'
  | 'probability'
  | 'statistics'
  | 'sets-logic'
  | 'vectors-3d'
  | 'trigonometry'
  | 'conics'
  | 'linear-prog'
  | 'complex'
  | 'measurement'
  | 'mechanics'
  | 'waves-optics'
  | 'thermal'
  | 'electrostatics'
  | 'circuits'
  | 'electromagnetism'
  | 'electronics'
  | 'atomic'
  | 'energy'
  | 'medical'
  | 'experiment'
  | 'project'
  | 'linux'
  | 'cloud'
  | 'finance'
  | 'relativity'
  | 'optics'
  | 'quantum';

export function resolveTopicIllustration(topicId: string): IllustrationKind {
  const id = topicId.toLowerCase();
  if (id.includes('python')) return 'python-code';
  if (id.includes('oop')) return 'oop-code';
  if (id.includes('linux') || id.includes('compilers')) return 'linux';
  if (id.includes('system-design')) return 'cloud';
  if (id.includes('number-systems')) return 'logic-gates';
  if (id.includes('dynamic-programming') || id.includes('sorting-searching')) return 'algorithm';
  if (id.includes('testing-clean-code')) return 'project';
  if (id.includes('linear-trees-graphs')) return 'data-structures';
  if (id.includes('databases')) return 'database';
  if (id.includes('boolean-gates')) return 'logic-gates';
  if (id.includes('arch-classification') || id.includes('memory-isa')) return 'architecture';
  if (id.includes('operating-systems')) return 'operating-system';
  if (id.includes('network-layers')) return 'network';
  if (id.includes('security') || id.includes('cybersecurity')) return 'security';
  if (id.includes('web-')) return 'web';
  if (id.includes('emerging-ai') || id.includes('automated-systems')) return 'ai-emerging';
  if (id.includes('data-analysis')) return 'data-analysis';

  if (id.includes('game-financial')) return 'finance';
  if (id.includes('linear-algebra')) return 'vectors-3d';
  if (id.includes('number-theory') || id.includes('sequences-series') || id.includes('algebra')) return 'algebra';
  if (id.includes('functions') || id.includes('hyperbolic')) return 'functions';
  if (id.includes('multivariable') || id.includes('differentiation') || id.includes('integration') || id.includes('diff-') || id.includes('int-') || id.includes('numerical')) return 'calculus';
  if (id.includes('fourier-laplace') || id.includes('differential-equations') || id.includes('de-applications')) return 'differential-eq';
  if (id.includes('probability') || id.includes('random-variables')) return 'probability';
  if (id.includes('statistics')) return 'statistics';
  if (id.includes('set-theory') || id.includes('logic')) return 'sets-logic';
  if (id.includes('vector')) return 'vectors-3d';
  if (id.includes('trigonometry')) return 'trigonometry';
  if (id.includes('coordinate') || id.includes('conics')) return 'conics';
  if (id.includes('linear-programming')) return 'linear-prog';
  if (id.includes('complex')) return 'complex';

  if (id.includes('relativity') || id.includes('astrophysics')) return 'relativity';
  if (id.includes('optics-instruments')) return 'optics';
  if (id.includes('quantum')) return 'quantum';
  if (id.includes('acoustics-doppler') || id.includes('waves')) return 'waves-optics';
  if (id.includes('materials-semiconductors') || id.includes('electronics')) return 'electronics';
  if (id.includes('measurement') || id.includes('instruments') || id.includes('efficacy')) return 'measurement';
  if (id.includes('mechanics')) return 'mechanics';
  if (id.includes('thermal')) return 'thermal';
  if (id.includes('electrostatics')) return 'electrostatics';
  if (id.includes('current-electricity')) return 'circuits';
  if (id.includes('electromagnetism')) return 'electromagnetism';
  if (id.includes('atomic')) return 'atomic';
  if (id.includes('energy')) return 'energy';
  if (id.includes('medical')) return 'medical';
  if (id.includes('experiments')) return 'experiment';
  if (id.includes('project')) return 'project';

  return 'algebra';
}

interface TopicIllustrationProps {
  kind: IllustrationKind;
  className?: string;
}

export const TopicIllustration: React.FC<TopicIllustrationProps> = ({
  kind,
  className = 'w-[86px] h-[72px]',
}) => {
  const ink = 'var(--text-main)';
  const accent = 'var(--color-primary)';
  const soft = 'var(--color-secondary)';

  return (
    <svg
      viewBox="0 0 96 78"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {kind === 'python-code' && (
        <g stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="13" width="64" height="52" rx="6" fill={soft} />
          <path d="M16 24h64" />
          <rect x="16" y="13" width="64" height="11" rx="4" fill={accent} />
          <circle cx="23" cy="18.5" r="1.4" fill="#FFFFFF" stroke="none" />
          <circle cx="29" cy="18.5" r="1.4" fill="#FFFFFF" stroke="none" />
          <circle cx="35" cy="18.5" r="1.4" fill="#FFFFFF" stroke="none" />
          <path d="M36 39l-8 6 8 6" strokeWidth="2.4" />
          <path d="M60 39l8 6-8 6" strokeWidth="2.4" />
          <path d="M51 35l-6 20" stroke={accent} strokeWidth="2.4" />
        </g>
      )}

      {kind === 'oop-code' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="12" width="32" height="24" rx="4" fill={soft} />
          <path d="M14 20h32" />
          <path d="M20 26h18M20 31h12" />
          <rect x="50" y="42" width="32" height="24" rx="4" fill={soft} />
          <path d="M50 50h32" />
          <path d="M56 56h18M56 61h12" />
          <path d="M46 24h20v14" stroke={accent} />
          <path d="M62 34l4 4 4-4" stroke={accent} />
          <circle cx="22" cy="16" r="1.3" fill={accent} stroke="none" />
        </g>
      )}

      {kind === 'algorithm' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="35" y="8" width="26" height="10" rx="5" fill={accent} />
          <path d="M48 18v7" />
          <polygon points="48,25 60,34 48,43 36,34" fill={soft} />
          <path d="M36 34H23v12M60 34h13v12" />
          <rect x="14" y="46" width="18" height="11" rx="2.5" fill={soft} />
          <rect x="64" y="46" width="18" height="11" rx="2.5" fill={soft} />
          <path d="M23 57v6h15M73 57v6H58" />
          <rect x="38" y="58" width="20" height="10" rx="5" fill={accent} />
        </g>
      )}

      {kind === 'data-structures' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 18L29 36M48 18l19 18M29 36l-11 20M29 36l11 20M67 36l11 20" />
          <circle cx="48" cy="16" r="6.5" fill={accent} />
          <circle cx="29" cy="36" r="5.5" fill={soft} />
          <circle cx="67" cy="36" r="5.5" fill={soft} />
          <circle cx="18" cy="58" r="5" fill={soft} />
          <circle cx="40" cy="58" r="5" fill={soft} />
          <circle cx="78" cy="58" r="5" fill={accent} />
        </g>
      )}

      {kind === 'database' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 20v34c0 4.5 9.8 8 22 8s22-3.5 22-8V20" fill={accent} />
          <ellipse cx="44" cy="20" rx="22" ry="7" fill={soft} />
          <path d="M22 32c0 4 9.8 7 22 7s22-3 22-7" />
          <path d="M22 44c0 4 9.8 7 22 7s22-3 22-7" />
          <path d="M50 38v24c0 3.2 6.7 5.5 15 5.5s15-2.3 15-5.5V38" fill={soft} />
          <ellipse cx="65" cy="38" rx="15" ry="5" fill={soft} />
          <path d="M50 48c0 2.8 6.7 5 15 5s15-2.2 15-5" />
        </g>
      )}

      {kind === 'logic-gates' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 24h16M12 36h16M12 52h24" />
          <path d="M28 18h12a12 12 0 0 1 0 24H28V18z" fill={soft} />
          <path d="M52 30h8v10h10" />
          <path d="M36 44c6 0 10 4 14 10-4 6-8 10-14 10 3-6 3-14 0-20z" fill={accent} />
          <path d="M50 54h12v-10h8" />
          <circle cx="74" cy="44" r="4" fill={soft} />
          <path d="M78 44h8" />
        </g>
      )}

      {kind === 'architecture' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="28" y="19" width="40" height="40" rx="5" fill={soft} />
          <rect x="37" y="28" width="22" height="22" rx="3" fill={accent} />
          <path d="M36 11v8M48 11v8M60 11v8M36 59v8M48 59v8M60 59v8" />
          <path d="M19 29h9M19 39h9M19 49h9M68 29h9M68 39h9M68 49h9" />
        </g>
      )}

      {kind === 'operating-system' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="14" width="64" height="50" rx="5" fill={soft} />
          <path d="M16 25h64" />
          <rect x="23" y="32" width="22" height="11" rx="2" fill={accent} />
          <rect x="51" y="32" width="22" height="11" rx="2" fill="var(--bg-base)" />
          <rect x="23" y="48" width="50" height="9" rx="2" fill="var(--bg-base)" />
          <path d="M27 52.5h28" stroke={accent} strokeWidth="2.4" />
        </g>
      )}

      {kind === 'network' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 20L24 44M48 20l24 24M24 44h48M24 44l24 18M72 44L48 62" />
          <circle cx="48" cy="18" r="6" fill={accent} />
          <circle cx="24" cy="44" r="6" fill={soft} />
          <circle cx="72" cy="44" r="6" fill={soft} />
          <circle cx="48" cy="62" r="5" fill={accent} />
        </g>
      )}

      {kind === 'security' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 10l24 9v18c0 15-10 25-24 31-14-6-24-16-24-31V19l24-9z" fill={soft} />
          <rect x="37" y="36" width="22" height="17" rx="3" fill={accent} />
          <path d="M41 36v-5a7 7 0 0 1 14 0v5" />
          <circle cx="48" cy="44.5" r="2" fill="#FFFFFF" stroke="none" />
        </g>
      )}

      {kind === 'web' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="14" width="68" height="50" rx="5" fill={soft} />
          <path d="M14 25h68" />
          <rect x="21" y="31" width="54" height="11" rx="2.5" fill={accent} />
          <rect x="21" y="47" width="24" height="11" rx="2.5" fill="var(--bg-base)" />
          <rect x="51" y="47" width="24" height="11" rx="2.5" fill="var(--bg-base)" />
          <circle cx="21" cy="19.5" r="1.4" fill={ink} stroke="none" />
          <circle cx="27" cy="19.5" r="1.4" fill={ink} stroke="none" />
        </g>
      )}

      {kind === 'ai-emerging' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 22l24-5M24 22l24 17M24 39l24-22M24 39l24 0M24 39l24 19M24 56l24-17M24 56l24 2" />
          <path d="M48 17l24 13M48 39l24-9M48 39l24 11M48 58l24-8" />
          <circle cx="24" cy="22" r="4.5" fill={soft} />
          <circle cx="24" cy="39" r="4.5" fill={soft} />
          <circle cx="24" cy="56" r="4.5" fill={soft} />
          <circle cx="48" cy="17" r="4.5" fill={accent} />
          <circle cx="48" cy="39" r="4.5" fill={accent} />
          <circle cx="48" cy="58" r="4.5" fill={accent} />
          <circle cx="72" cy="30" r="5" fill={soft} />
          <circle cx="72" cy="50" r="5" fill={soft} />
        </g>
      )}

      {kind === 'data-analysis' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 16v46h60" />
          <rect x="26" y="42" width="9" height="20" rx="1.5" fill={soft} />
          <rect x="41" y="32" width="9" height="30" rx="1.5" fill={accent} />
          <rect x="56" y="24" width="9" height="38" rx="1.5" fill={soft} />
          <path d="M26 36l16-12 18-7 13-4" stroke={accent} strokeWidth="2.1" />
          <circle cx="73" cy="13" r="2.5" fill={accent} stroke="none" />
        </g>
      )}

      {kind === 'algebra' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <text
            x="16"
            y="24"
            fill={ink}
            stroke="none"
            fontSize="12"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            x = √a²+b²
          </text>
          <text
            x="16"
            y="42"
            fill={ink}
            stroke="none"
            fontSize="12"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            (a+b)ⁿ
          </text>
          <path d="M58 63V34M52 57h28" />
          <path d="M57 56c8-3 14-11 18-22" stroke={accent} strokeWidth="2.3" />
          <text
            x="16"
            y="60"
            fill={accent}
            stroke="none"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            Σ xᵢ = 0
          </text>
        </g>
      )}

      {kind === 'functions' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 14v50M14 48h68" />
          <path d="M20 22c9 26 24 26 38 14s16-18 22-22" stroke={accent} strokeWidth="2.3" />
          <circle cx="42" cy="40" r="3" fill={accent} />
          <path d="M30 40h24" strokeDasharray="3 3" />
        </g>
      )}

      {kind === 'calculus' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 14v48h62" />
          <path d="M26 56c4-22 14-34 24-34s17 12 22 22V62H26z" fill={soft} stroke="none" />
          <path d="M22 58c6-24 16-36 28-36s18 14 24 26" stroke={accent} strokeWidth="2.3" />
          <path d="M31 32l34-14" stroke={ink} strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="48" cy="24.5" r="3" fill={accent} />
        </g>
      )}

      {kind === 'differential-eq' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 14v48h62" />
          <path d="M24 22c14 14 28 24 50 30" stroke={accent} strokeWidth="2.3" />
          <path d="M24 34c14 10 28 16 50 20" stroke={ink} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M24 46c14 6 28 10 50 12" stroke={ink} strokeWidth="1.5" opacity="0.6" />
          <text
            x="45"
            y="24"
            fill={ink}
            stroke="none"
            fontSize="11"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            dy/dx
          </text>
        </g>
      )}

      {kind === 'probability' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Bar chart in upper right */}
          <path d="M52 12v22h28" />
          <rect x="57" y="25" width="5" height="9" fill={soft} />
          <rect x="65" y="19" width="5" height="15" fill={accent} />
          <rect x="73" y="14" width="5" height="20" fill={soft} />
          {/* Two isometric-style dice */}
          <rect x="18" y="34" width="24" height="24" rx="4" fill={soft} />
          <circle cx="25" cy="41" r="1.7" fill={ink} stroke="none" />
          <circle cx="35" cy="41" r="1.7" fill={ink} stroke="none" />
          <circle cx="30" cy="46" r="1.7" fill={ink} stroke="none" />
          <circle cx="25" cy="51" r="1.7" fill={ink} stroke="none" />
          <circle cx="35" cy="51" r="1.7" fill={ink} stroke="none" />

          <rect x="44" y="42" width="24" height="24" rx="4" fill={accent} />
          <circle cx="51" cy="49" r="1.7" fill="#FFFFFF" stroke="none" />
          <circle cx="56" cy="54" r="1.7" fill="#FFFFFF" stroke="none" />
          <circle cx="61" cy="59" r="1.7" fill="#FFFFFF" stroke="none" />
        </g>
      )}

      {kind === 'statistics' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 58h68" />
          <path d="M18 58c10 0 16-36 30-36s20 36 30 36z" fill={soft} />
          <path d="M18 58c10 0 16-36 30-36s20 36 30 36" stroke={accent} strokeWidth="2.3" />
          <path d="M48 20v38" strokeDasharray="3 3" />
          <circle cx="48" cy="22" r="2.8" fill={accent} />
        </g>
      )}

      {kind === 'sets-logic' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="15" width="68" height="48" rx="4" fill="none" />
          <circle cx="39" cy="39" r="17" fill={soft} fillOpacity="0.85" />
          <circle cx="57" cy="39" r="17" fill={accent} fillOpacity="0.45" />
          <circle cx="39" cy="39" r="17" />
          <circle cx="57" cy="39" r="17" />
          <text
            x="27"
            y="43"
            fill={ink}
            stroke="none"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            A
          </text>
          <text
            x="64"
            y="43"
            fill={ink}
            stroke="none"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            B
          </text>
        </g>
      )}

      {kind === 'vectors-3d' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M44 13v34l28 14M44 47L20 62" />
          <path d="M44 47l26-18" stroke={accent} strokeWidth="2.4" />
          <path d="M64 28l6 1-2 6" stroke={accent} strokeWidth="2.2" />
          <path d="M44 13l-4 6M44 13l4 6" />
          <circle cx="44" cy="47" r="2.8" fill={ink} stroke="none" />
        </g>
      )}

      {kind === 'trigonometry' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="33" cy="39" r="18" fill={soft} />
          <path d="M12 39h72M33 15v48" />
          <path d="M33 39l13-13v13" stroke={accent} strokeWidth="2.1" />
          <path d="M53 39c4-12 10-12 14 0s10 12 14 0" stroke={accent} strokeWidth="2.2" />
        </g>
      )}

      {kind === 'conics' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="48" cy="39" rx="28" ry="17" fill={soft} />
          <path d="M14 39h68M48 16v46" />
          <circle cx="31" cy="39" r="2.8" fill={accent} />
          <circle cx="65" cy="39" r="2.8" fill={accent} />
        </g>
      )}

      {kind === 'linear-prog' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 14v48h58" />
          <polygon points="20,62 20,30 44,24 60,46 60,62" fill={soft} stroke="none" />
          <path d="M18 30l48-10M34 16l34 46" stroke={accent} strokeWidth="1.9" />
          <circle cx="44" cy="24" r="3.2" fill={accent} />
        </g>
      )}

      {kind === 'complex' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 14v50M14 54h66" />
          <path d="M24 54L64 24" stroke={accent} strokeWidth="2.4" />
          <path d="M64 24v30" strokeDasharray="3 3" />
          <circle cx="64" cy="24" r="3.4" fill={accent} />
          <text
            x="55"
            y="19"
            fill={ink}
            stroke="none"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            a+ib
          </text>
        </g>
      )}

      {kind === 'measurement' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="22" width="68" height="15" rx="2" fill={soft} />
          <path d="M18 37l-4 18 8-7V37" fill={soft} />
          <rect x="34" y="34" width="28" height="12" rx="1.5" fill={accent} />
          <path d="M40 37l-4 16 6-6v-10" fill={accent} />
          <path d="M22 22v6M28 22v4M34 22v6M40 22v4M46 22v6M52 22v4M58 22v6M64 22v4M70 22v6" />
        </g>
      )}

      {kind === 'mechanics' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 60h60" />
          <polygon points="22,60 72,60 72,26" fill={soft} />
          <g transform="rotate(-34 49 41)">
            <rect x="41" y="27" width="16" height="12" rx="2" fill={accent} />
          </g>
          <path d="M46 31l15-10" stroke={accent} strokeWidth="2.2" />
          <path d="M56 20l5 1-2 5" stroke={accent} strokeWidth="2" />
        </g>
      )}

      {kind === 'waves-optics' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 39h72" opacity="0.45" />
          <path d="M14 39c6-20 14-20 20 0s14 20 20 0 14-20 20 0 8 10 10 0" stroke={accent} strokeWidth="2.5" />
          <path d="M24 22v34" strokeDasharray="2 3" />
          <path d="M24 22l-3 4M24 22l3 4" />
        </g>
      )}

      {kind === 'thermal' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="41" y="13" width="14" height="36" rx="7" fill={soft} />
          <circle cx="48" cy="53" r="11" fill={accent} />
          <path d="M48 25v24" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M62 22h8M62 30h6M62 38h8" />
          <path d="M24 25c3 4-3 8 0 12M31 23c3 4-3 8 0 12" stroke={accent} />
        </g>
      )}

      {kind === 'electrostatics' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="31" cy="39" r="9" fill={accent} />
          <circle cx="65" cy="39" r="9" fill={soft} />
          <path d="M27 39h8M31 35v8" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M61 39h8" stroke={ink} strokeWidth="2" />
          <path d="M38 32c6-9 14-9 20 0M38 46c6 9 14 9 20 0M40 39h16" stroke={accent} />
        </g>
      )}

      {kind === 'circuits' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 24v30h56V24H62M20 24h14" />
          <path d="M34 24l4-6 5 12 5-12 5 12 5-12 4 6" stroke={accent} strokeWidth="2.2" />
          <path d="M44 47v14M52 50v8" strokeWidth="2.4" />
          <circle cx="20" cy="39" r="6" fill={soft} />
          <text
            x="17.2"
            y="42.5"
            fill={ink}
            stroke="none"
            fontSize="9"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            A
          </text>
        </g>
      )}

      {kind === 'electromagnetism' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 44h12c0-10 8-10 8 0s8 10 8 0 8-10 8 0 8 10 8 0 8-10 8 0h12" stroke={accent} strokeWidth="2.3" />
          <ellipse cx="48" cy="44" rx="22" ry="18" strokeDasharray="3 3" opacity="0.7" />
          <path d="M44 26l5-2-3 5" />
        </g>
      )}

      {kind === 'electronics' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="48" cy="39" r="18" fill={soft} />
          <path d="M20 39h18M38 29v20M38 35l14-10v-9M38 43l14 10v10" />
          <path d="M46 49l6 4-4-6" fill={accent} />
        </g>
      )}

      {kind === 'atomic' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="48" cy="39" rx="28" ry="11" transform="rotate(30 48 39)" />
          <ellipse cx="48" cy="39" rx="28" ry="11" transform="rotate(-30 48 39)" />
          <ellipse cx="48" cy="39" rx="28" ry="11" transform="rotate(90 48 39)" />
          <circle cx="48" cy="39" r="6" fill={accent} />
          <circle cx="71" cy="26" r="2.5" fill={soft} />
          <circle cx="25" cy="52" r="2.5" fill={soft} />
        </g>
      )}

      {kind === 'energy' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="52,12 29,43 46,43 42,66 67,34 50,34" fill={soft} />
          <polygon points="50,18 35,40 47,40 45,57 61,37 49,37" fill={accent} stroke="none" />
        </g>
      )}

      {kind === 'medical' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="16" width="64" height="46" rx="6" fill={soft} />
          <path d="M22 41h12l5-13 7 24 6-17 4 6h18" stroke={accent} strokeWidth="2.4" />
        </g>
      )}

      {kind === 'experiment' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 14h20M42 14v17L26 58a4 4 0 0 0 3.5 6h37a4 4 0 0 0 3.5-6L54 31V14" fill={soft} />
          <path d="M31 49h34l4.5 9a3 3 0 0 1-2.7 4H29.2a3 3 0 0 1-2.7-4l4.5-9z" fill={accent} stroke="none" />
          <circle cx="44" cy="54" r="1.8" fill="#FFFFFF" stroke="none" />
          <circle cx="53" cy="56" r="1.5" fill="#FFFFFF" stroke="none" />
        </g>
      )}

      {kind === 'project' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="14" width="56" height="50" rx="5" fill={soft} />
          <path d="M31 28h34M31 39h34M31 50h22" />
          <circle cx="62" cy="51" r="8" fill={accent} />
          <path d="M59 51l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" />
        </g>
      )}

      {kind === 'linux' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="15" width="64" height="48" rx="6" fill={soft} />
          <rect x="16" y="15" width="64" height="10" rx="4" fill={accent} />
          <path d="M26 37l8 6-8 6" strokeWidth="2.4" />
          <path d="M40 49h18" stroke={accent} strokeWidth="2.4" />
        </g>
      )}

      {kind === 'cloud' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M27 52h41a11 11 0 0 0 2-21.8A16 16 0 0 0 38 25a13 13 0 0 0-11 27z" fill={soft} />
          <circle cx="35" cy="62" r="4" fill={accent} />
          <circle cx="48" cy="62" r="4" fill={accent} />
          <circle cx="61" cy="62" r="4" fill={accent} />
          <path d="M35 52v6M48 52v6M61 52v6" />
        </g>
      )}

      {kind === 'finance' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="44" width="12" height="18" rx="2" fill={soft} />
          <rect x="40" y="34" width="12" height="28" rx="2" fill={soft} />
          <rect x="60" y="22" width="12" height="40" rx="2" fill={accent} />
          <path d="M20 34l18-10 14 4 18-14" stroke={accent} strokeWidth="2.2" />
          <path d="M64 14h6v6" stroke={accent} strokeWidth="2.2" />
        </g>
      )}

      {kind === 'relativity' && (
        <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="48" cy="44" rx="30" ry="14" fill={soft} />
          <circle cx="48" cy="36" r="10" fill={accent} />
          <ellipse cx="48" cy="40" rx="22" ry="7" transform="rotate(-18 48 40)" />
        </g>
      )}

      {kind === 'optics' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 14c10 14 10 36 0 50c-10-14-10-36 0-50z" fill={soft} />
          <path d="M16 29h27l30 16M16 49h27l30-16" stroke={accent} strokeWidth="2" />
        </g>
      )}

      {kind === 'quantum' && (
        <g stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 39c8-18 16 18 24 0s16 18 24 0s12-10 20 0" stroke={accent} strokeWidth="2.4" />
          <circle cx="48" cy="39" r="22" strokeDasharray="4 4" />
        </g>
      )}
    </svg>
  );
};
