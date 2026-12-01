import React from 'react';
import type { CourseSection } from '../data/syllabusCourses';

export const CourseDiagram: React.FC<{ type: CourseSection['diagramType'] }> = ({
  type,
}) => {
  return (
    <div
      className="w-full rounded-xl border p-4 my-4"
      style={{
        backgroundColor: 'var(--bg-base)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <svg
        viewBox="0 0 420 130"
        className="w-full h-[120px] block"
        aria-label={`${type} schematic diagram`}
      >
        {(type === 'calculus' || type === 'conics' || type === 'probability') && (
          <g>
            <line x1="30" y1="105" x2="390" y2="105" stroke="var(--text-muted)" strokeWidth="1.2" />
            <line x1="70" y1="15" x2="70" y2="115" stroke="var(--text-muted)" strokeWidth="1.2" />
            <path
              d="M 70 100 Q 170 20, 250 65 T 370 28"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
            />
            <path
              d="M 130 105 L 130 58 Q 185 38, 235 60 L 235 105 Z"
              fill="var(--color-accent)"
              fillOpacity="0.22"
            />
            <line x1="120" y1="74" x2="245" y2="34" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="178" cy="55" r="4.5" fill="#D97706" />
            <text x="246" y="42" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
              tangent slope f&apos;(x)
            </text>
            <text x="155" y="96" fill="var(--color-primary)" fontSize="10" fontFamily="JetBrains Mono">
              Area = ∫ f(x) dx
            </text>
          </g>
        )}

        {(type === 'projectile' || type === 'orbit' || type === 'vectors') && (
          <g>
            <line x1="30" y1="108" x2="390" y2="108" stroke="var(--text-muted)" strokeWidth="1.2" />
            <path
              d="M 45 108 Q 200 10, 355 108"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.4"
              strokeDasharray="5 4"
            />
            <line x1="45" y1="108" x2="108" y2="62" stroke="#D97706" strokeWidth="2.2" />
            <circle cx="45" cy="108" r="4" fill="var(--color-primary)" />
            <circle cx="200" cy="59" r="5.5" fill="var(--color-accent)" />
            <line x1="200" y1="59" x2="255" y2="59" stroke="var(--color-primary)" strokeWidth="1.8" />
            <line x1="200" y1="59" x2="200" y2="95" stroke="#D97706" strokeWidth="1.8" />
            <text x="108" y="56" fill="#D97706" fontSize="10" fontFamily="JetBrains Mono">
              v₀ (θ)
            </text>
            <text x="260" y="62" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
              vₓ = const
            </text>
            <text x="206" y="92" fill="#D97706" fontSize="10" fontFamily="JetBrains Mono">
              g
            </text>
          </g>
        )}

        {(type === 'waves' || type === 'circuits') && (
          <g>
            <line x1="25" y1="65" x2="395" y2="65" stroke="var(--border-subtle)" strokeWidth="1" />
            <path
              d="M 30 65 Q 60 15, 90 65 T 150 65 T 210 65 T 270 65 T 330 65 T 390 65"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.4"
            />
            <path
              d="M 30 65 Q 60 35, 90 65 T 150 65 T 210 65 T 270 65 T 330 65 T 390 65"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
            <line x1="60" y1="22" x2="180" y2="22" stroke="var(--text-muted)" strokeWidth="1.2" />
            <text x="105" y="16" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono">
              wavelength λ
            </text>
          </g>
        )}

        {(type === 'python' || type === 'cpp' || type === 'cybersecurity' || type === 'ai-search' || type === 'database') && (
          <g>
            {[
              { x: 55, y: 65, label: 'Input' },
              { x: 165, y: 32, label: 'State A' },
              { x: 165, y: 98, label: 'State B' },
              { x: 275, y: 65, label: 'Verify' },
              { x: 365, y: 65, label: 'Output' },
            ].map((node, i) => (
              <g key={i}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="19"
                  fill="var(--bg-surface)"
                  stroke={i === 0 || i === 4 ? 'var(--color-primary)' : 'var(--color-accent)'}
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y + 3}
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="9"
                  fontFamily="JetBrains Mono"
                >
                  {node.label}
                </text>
              </g>
            ))}
            <line x1="74" y1="58" x2="146" y2="38" stroke="var(--text-muted)" strokeWidth="1.5" />
            <line x1="74" y1="72" x2="146" y2="92" stroke="var(--text-muted)" strokeWidth="1.5" />
            <line x1="184" y1="38" x2="256" y2="58" stroke="var(--color-primary)" strokeWidth="1.8" />
            <line x1="184" y1="92" x2="256" y2="72" stroke="var(--text-muted)" strokeWidth="1.5" />
            <line x1="294" y1="65" x2="346" y2="65" stroke="var(--color-primary)" strokeWidth="2" />
          </g>
        )}
      </svg>
    </div>
  );
};
