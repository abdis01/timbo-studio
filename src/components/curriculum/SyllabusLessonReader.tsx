import React from 'react';
import { ArrowLeft, BookOpen, Cpu, Lightbulb } from 'lucide-react';
import { SYLLABUS_COURSES } from '../../data/syllabusCourses';
import type { ToolLaunchPreset } from '../../types';
import { KatexFormula, RichMathText } from '../MathText';
import { CourseDiagram } from '../CourseDiagram';

interface SyllabusLessonReaderProps {
  courseId: string;
  sectionIndex?: number;
  topicContextLabel: string;
  onBack: () => void;
  onOpenInStudio?: (preset: ToolLaunchPreset) => void;
}

export const SyllabusLessonReader: React.FC<SyllabusLessonReaderProps> = ({
  courseId,
  sectionIndex = 0,
  topicContextLabel,
  onBack,
  onOpenInStudio,
}) => {
  const course = SYLLABUS_COURSES.find((c) => c.id === courseId);

  if (!course) {
    return (
      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border apple-subsurface text-xs font-semibold"
          style={{ color: 'var(--text-main)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to topic</span>
        </button>
        <p className="mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>
          Lesson record not found.
        </p>
      </main>
    );
  }

  const sections = course.sections;
  const activeSection = sections[sectionIndex] ?? sections[0];

  return (
    <main className="max-w-[1040px] mx-auto px-4 sm:px-6 py-5 pb-24 md:pb-12 space-y-5">
      {/* Top Bar */}
      <div className="rounded-2xl apple-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border apple-subsurface text-xs font-semibold whitespace-nowrap shrink-0 min-h-[36px]"
            style={{ color: 'var(--text-main)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to topic</span>
          </button>

          <div className="min-w-0">
            <div
              className="text-[11px] font-medium truncate"
              style={{ color: 'var(--text-muted)' }}
            >
              {topicContextLabel}
            </div>
            <h1
              className="font-display text-sm sm:text-base font-semibold truncate"
              style={{ color: 'var(--text-main)' }}
            >
              {course.title}
            </h1>
          </div>
        </div>

        {onOpenInStudio && (
          <button
            type="button"
            onClick={() => onOpenInStudio(course.studioPreset)}
            className="apple-cta inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 min-h-[36px]"
          >
            <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open {course.embeddedLabel} in Studio</span>
          </button>
        )}
      </div>

      {/* Lesson Article */}
      <article className="rounded-2xl apple-surface p-5 sm:p-7 space-y-6">
        <header className="space-y-2 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div
            className="flex items-center gap-2 text-xs font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
            <span>{course.domain}</span>
            <span aria-hidden="true">·</span>
            <span>
              {course.syllabusLevel
                .replace(/\bForm VI\b/g, 'Intermediate')
                .replace(/\bForm V\b/g, 'Beginner')
                .replace(/\bForms?\s+[IV–-]+\b/g, 'Beginner & Intermediate')}
            </span>
          </div>
          <h2
            className="font-display text-xl sm:text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-main)' }}
          >
            {activeSection.title}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {course.summary}
          </p>
        </header>

        {/* Explanation */}
        <section className="space-y-3">
          <div className="text-sm leading-relaxed" style={{ color: 'var(--text-main)' }}>
            <RichMathText content={activeSection.summary} />
          </div>

          <CourseDiagram type={activeSection.diagramType} />
        </section>

        {/* Key Equations */}
        {activeSection.equations.length > 0 && (
          <section className="space-y-2.5">
            <h3
              className="font-display text-sm font-semibold"
              style={{ color: 'var(--text-main)' }}
            >
              Key Equations &amp; Identities
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {activeSection.equations.map((eq, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 rounded-xl border overflow-x-auto apple-subsurface"
                  style={{ color: 'var(--text-main)' }}
                >
                  <KatexFormula tex={eq} block />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Code Example */}
        {activeSection.codeExample && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3
                className="font-display text-sm font-semibold"
                style={{ color: 'var(--text-main)' }}
              >
                Code Illustration ({activeSection.codeExample.language.toUpperCase()})
              </h3>
              {onOpenInStudio && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenInStudio({
                      toolId: 'code-lab',
                      codeLanguage: activeSection.codeExample!.language,
                      codeSnippet: activeSection.codeExample!.snippet,
                    })
                  }
                  className="text-xs font-semibold hover:underline"
                  style={{ color: 'var(--color-cta)' }}
                >
                  Run in Code Lab
                </button>
              )}
            </div>
            <pre
              className="p-3.5 rounded-xl border text-xs font-mono overflow-x-auto leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-base)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <code>{activeSection.codeExample.snippet}</code>
            </pre>
          </section>
        )}

        {/* Worked Example */}
        <section
          className="rounded-xl border p-4 sm:p-5 space-y-3 apple-subsurface"
        >
          <div
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--color-primary)' }}
          >
            Worked Example
          </div>
          <div className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
            <RichMathText content={activeSection.workedExample.problem} />
          </div>
          <div
            className="pt-3 border-t text-sm"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <RichMathText content={activeSection.workedExample.solution} />
          </div>
        </section>

        {/* Key Takeaways */}
        {course.keyTakeaways.length > 0 && (
          <section
            className="pt-4 border-t space-y-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <h3
              className="font-display text-sm font-semibold flex items-center gap-1.5"
              style={{ color: 'var(--text-main)' }}
            >
              <Lightbulb className="w-4 h-4" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
              <span>Key Takeaways</span>
            </h3>
            <ul className="space-y-1.5">
              {course.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="text-sm leading-relaxed flex items-start gap-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span style={{ color: 'var(--color-primary)' }} aria-hidden="true">
                    •
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
};
