import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  Eye,
  FileText,
  Info,
  Lightbulb,
} from 'lucide-react';
import type {
  CurriculumSubjectId,
  CurriculumTopic,
  EducationForm,
  TopicLessonRef,
} from '../../curriculum/types';
import { formatCourseLevel } from '../../curriculum';
import { getTopicStudyGuide } from '../../curriculum/studyGuides';
import type { ToolLaunchPreset } from '../../types';
import { KatexFormula, RichMathText } from '../MathText';

interface TopicDetailViewProps {
  topic: CurriculumTopic;
  onBack: () => void;
  onOpenPythonLesson: (lessonId?: string) => void;
  onOpenSyllabusLesson: (courseId: string, sectionIndex: number) => void;
  onOpenInStudio?: (preset: ToolLaunchPreset) => void;
  onSelectRelatedTopic?: (
    subjectId: CurriculumSubjectId,
    form: EducationForm,
    topicId: string
  ) => void;
}

interface UnifiedPracticeItem {
  id: string;
  difficulty: string;
  prompt: string;
  hint?: string;
  answer?: string;
}

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  onBack,
  onOpenPythonLesson,
  onOpenSyllabusLesson,
  onOpenInStudio,
  onSelectRelatedTopic,
}) => {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const studyGuide = getTopicStudyGuide(topic.id);

  const hasMissingContent =
    !studyGuide &&
    (topic.contentStatus.lessons !== 'authored' ||
      topic.contentStatus.workedExamples !== 'authored' ||
      topic.contentStatus.exercises !== 'authored');

  const mergedWorkedExamples = [
    ...topic.workedExamples,
    ...(studyGuide?.workedExamples ?? []),
  ];

  const mergedPracticeQuestions: UnifiedPracticeItem[] = [
    ...topic.practiceQuestions.map((q) => ({
      id: q.id,
      difficulty: q.difficulty,
      prompt: q.prompt,
      hint: q.hint,
      answer: q.answerOutline,
    })),
    ...(studyGuide?.practiceQuestions ?? []).map((q) => ({
      id: q.id,
      difficulty: q.difficulty,
      prompt: q.prompt,
      hint: q.hint,
      answer: q.answer,
    })),
  ];

  const handleOpenLesson = (lesson: TopicLessonRef) => {
    if (lesson.linkedPythonLessonIds && lesson.linkedPythonLessonIds.length > 0) {
      onOpenPythonLesson(lesson.linkedPythonLessonIds[0]);
      return;
    }
    if (lesson.linkedCourseId) {
      onOpenSyllabusLesson(
        lesson.linkedCourseId,
        lesson.linkedCourseSectionIndex ?? 0
      );
    }
  };

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-5 pb-24 md:pb-12 space-y-5">
      {/* Top Breadcrumb Bar */}
      <div className="rounded-[14px] apple-surface px-4 py-2.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border apple-subsurface text-xs font-semibold whitespace-nowrap shrink-0 min-h-[36px]"
          style={{ color: 'var(--text-main)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to {topic.subject}</span>
        </button>

        <a
          href={topic.officialSourceReference.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline whitespace-nowrap shrink-0"
          style={{ color: 'var(--color-primary)' }}
        >
          <span>Syllabus PDF</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Topic Header Card */}
      <section className="rounded-[14px] apple-surface p-5 sm:p-6 space-y-3.5">
        <div
          className="text-xs font-semibold"
          style={{ color: 'var(--color-primary)' }}
        >
          {topic.subject} — {formatCourseLevel(topic.form)}
        </div>

        <h1
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
          style={{ color: 'var(--text-main)' }}
        >
          {topic.officialTopicName}
        </h1>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {studyGuide && (
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('topic-study-guide')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-3 py-1.5 rounded-[8px] border apple-subsurface text-xs font-medium min-h-[34px] hover:opacity-90"
              style={{ color: 'var(--text-main)' }}
            >
              Study Guide ({studyGuide.sections.length})
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('topic-worked-examples')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-3 py-1.5 rounded-[8px] border apple-subsurface text-xs font-medium min-h-[34px] hover:opacity-90"
            style={{ color: 'var(--text-main)' }}
          >
            Examples ({mergedWorkedExamples.length})
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('topic-practice-exercises')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-3 py-1.5 rounded-[8px] border apple-subsurface text-xs font-medium min-h-[34px] hover:opacity-90"
            style={{ color: 'var(--text-main)' }}
          >
            Practice ({mergedPracticeQuestions.length})
          </button>
          {topic.relatedTools.length > 0 && onOpenInStudio && (
            <button
              type="button"
              onClick={() => onOpenInStudio(topic.relatedTools[0].preset)}
              className="apple-cta inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold min-h-[34px]"
            >
              <span>Open in Studio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {/* Honest Content Coverage Notice (shown only if no study guide exists yet) */}
      {hasMissingContent && (
        <section
          aria-label="Content coverage status"
          className="rounded-[14px] border p-4 sm:p-5 flex items-start gap-3 apple-subsurface"
        >
          <Info
            className="w-4 h-4 shrink-0 mt-0.5"
            style={{ color: 'var(--color-cta)' }}
            aria-hidden="true"
          />
          <div className="space-y-1.5 text-xs leading-relaxed">
            <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
              Curriculum Coverage Status —{' '}
              {topic.contentStatus.lessons === 'planned'
                ? 'Official Syllabus Outline Mapped (Lessons Not Yet Authored)'
                : 'Partial Authored Materials'}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>
              <span>Lessons: {topic.contentStatus.lessons}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>Worked examples: {topic.contentStatus.workedExamples}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>Exercises: {topic.contentStatus.exercises}</span>
            </div>
            {topic.contentStatus.missingNotes.length > 0 && (
              <ul className="space-y-1 pt-1" style={{ color: 'var(--text-muted)' }}>
                {topic.contentStatus.missingNotes.map((note) => (
                  <li key={note} className="flex items-start gap-1.5">
                    <span aria-hidden="true">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Main Two-Column Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Rich Study Guide & Curriculum Content */}
        <div className="lg:col-span-8 space-y-5">
          {/* Plain-Language Overview & Detailed Study Guide */}
          {studyGuide && (
            <article
              id="topic-study-guide"
              className="rounded-[14px] apple-surface p-5 sm:p-7 space-y-6"
            >
              <div className="space-y-2.5 max-w-[68ch]">
                <h2
                  className="font-display text-lg font-semibold flex items-center gap-2"
                  style={{ color: 'var(--text-main)' }}
                >
                  <BookOpen
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--color-primary)' }}
                    aria-hidden="true"
                  />
                  <span>In Simple Words</span>
                </h2>
                <div className="text-[15px]" style={{ color: 'var(--text-main)' }}>
                  <RichMathText content={studyGuide.overview} />
                </div>
              </div>

              {studyGuide.sections.length >= 4 && (
                <nav
                  aria-label="Study guide sections"
                  className="pt-4 border-t max-w-[68ch]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div
                    className="text-xs font-semibold mb-2"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    In This Guide
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {studyGuide.sections.map((section, idx) => (
                      <button
                        key={section.heading}
                        type="button"
                        onClick={() =>
                          document
                            .getElementById(`study-sec-${idx}`)
                            ?.scrollIntoView({ behavior: 'smooth' })
                        }
                        className="text-left text-xs font-medium px-2.5 py-2 rounded-[8px] border apple-subsurface hover:opacity-90 leading-snug"
                        style={{ color: 'var(--text-main)' }}
                      >
                        <RichMathText content={section.heading} inline />
                      </button>
                    ))}
                  </div>
                </nav>
              )}

              <div
                className="pt-5 border-t space-y-7"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {studyGuide.sections.map((section, idx) => (
                  <section
                    key={section.heading}
                    id={`study-sec-${idx}`}
                    className="space-y-3 max-w-[68ch] scroll-mt-6"
                  >
                    <h3
                      className="font-display text-base font-semibold"
                      style={{ color: 'var(--text-main)' }}
                    >
                      <RichMathText content={section.heading} inline />
                    </h3>

                    <div className="text-[15px]" style={{ color: 'var(--text-main)' }}>
                      <RichMathText content={section.explanation} />
                    </div>

                    {section.formula && (
                      <div
                        className="rounded-[8px] border px-4 py-3 overflow-x-auto"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-main)',
                        }}
                      >
                        <KatexFormula tex={section.formula} block />
                      </div>
                    )}

                    {section.codeSnippet && (
                      <pre
                        className="rounded-[8px] border p-3.5 text-xs font-mono overflow-x-auto leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-main)',
                        }}
                      >
                        <code>{section.codeSnippet}</code>
                      </pre>
                    )}

                    {section.keyIdea && (
                      <div
                        className="rounded-[8px] border px-3.5 py-2.5 flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-main)',
                        }}
                      >
                        <Lightbulb
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--color-primary)' }}
                          aria-hidden="true"
                        />
                        <div>
                          <span className="font-semibold">Key idea: </span>
                          <RichMathText content={section.keyIdea} inline />
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Common Mistakes */}
              {studyGuide.commonMistakes.length > 0 && (
                <div
                  className="pt-5 border-t space-y-2.5 max-w-[68ch]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <h3
                    className="font-display text-base font-semibold flex items-center gap-2"
                    style={{ color: 'var(--text-main)' }}
                  >
                    <AlertCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: 'var(--color-cta)' }}
                      aria-hidden="true"
                    />
                    <span>Common Mistakes to Avoid</span>
                  </h3>
                  <ul className="space-y-2">
                    {studyGuide.commonMistakes.map((mistake) => (
                      <li
                        key={mistake}
                        className="rounded-[8px] border px-3.5 py-2.5 text-sm leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-main)',
                        }}
                      >
                        <RichMathText content={mistake} inline />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quick Recap */}
              {studyGuide.quickRecap.length > 0 && (
                <div
                  className="pt-5 border-t space-y-2.5 max-w-[68ch]"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <h3
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--text-main)' }}
                  >
                    Quick Recap
                  </h3>
                  <ul className="space-y-2">
                    {studyGuide.quickRecap.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-main)' }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--color-primary)' }}
                          aria-hidden="true"
                        />
                        <RichMathText content={point} inline />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          )}

          {/* Worked Examples */}
          <section
            id="topic-worked-examples"
            className="rounded-[14px] apple-surface p-5 sm:p-6 space-y-3"
          >
            <h2
              className="font-display text-base font-semibold"
              style={{ color: 'var(--text-main)' }}
            >
              Worked Examples ({mergedWorkedExamples.length})
            </h2>

            {mergedWorkedExamples.length === 0 ? (
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                No worked examples authored yet for this topic.
              </p>
            ) : (
              <div className="space-y-3">
                {mergedWorkedExamples.map((we) => (
                  <div
                    key={we.id}
                    className="rounded-[8px] border p-4 apple-subsurface space-y-2.5"
                  >
                    <div
                      className="text-sm font-semibold"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      <RichMathText content={we.title} inline />
                    </div>
                    <div className="text-sm max-w-[68ch]" style={{ color: 'var(--text-main)' }}>
                      <RichMathText content={we.problem} />
                    </div>
                    <div
                      className="pt-2.5 border-t text-sm max-w-[68ch]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-main)',
                      }}
                    >
                      <RichMathText content={we.solution} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Practice Exercises */}
          <section
            id="topic-practice-exercises"
            className="rounded-[14px] apple-surface p-5 sm:p-6 space-y-3"
          >
            <h2
              className="font-display text-base font-semibold"
              style={{ color: 'var(--text-main)' }}
            >
              Practice Exercises ({mergedPracticeQuestions.length})
            </h2>

            {mergedPracticeQuestions.length === 0 ? (
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                No practice questions authored yet for this topic.
              </p>
            ) : (
              <div className="space-y-3">
                {mergedPracticeQuestions.map((q, idx) => {
                  const hintVisible = Boolean(openHints[q.id]);
                  const answerVisible = Boolean(openAnswers[q.id]);
                  return (
                    <div
                      key={q.id}
                      className="rounded-[8px] border p-4 apple-subsurface space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className="font-mono font-semibold tabular-nums"
                          style={{ color: 'var(--color-primary)' }}
                        >
                          Exercise {idx + 1} · {q.difficulty}
                        </span>
                        <div className="flex items-center gap-3">
                          {q.hint && (
                            <button
                              type="button"
                              aria-expanded={hintVisible}
                              aria-label={`${hintVisible ? 'Hide' : 'Show'} hint for Exercise ${idx + 1}`}
                              onClick={() =>
                                setOpenHints((prev) => ({
                                  ...prev,
                                  [q.id]: !prev[q.id],
                                }))
                              }
                              className="inline-flex items-center gap-1.5 font-medium px-2.5 py-1 rounded-[8px] border min-h-[32px] transition-colors hover:opacity-90"
                              style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--text-main)',
                              }}
                            >
                              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{hintVisible ? 'Hide hint' : 'Show hint'}</span>
                            </button>
                          )}
                          {q.answer && (
                            <button
                              type="button"
                              aria-expanded={answerVisible}
                              aria-label={`${answerVisible ? 'Hide' : 'Show'} answer for Exercise ${idx + 1}`}
                              onClick={() =>
                                setOpenAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: !prev[q.id],
                                }))
                              }
                              className="inline-flex items-center gap-1.5 font-semibold px-2.5 py-1 rounded-[8px] border min-h-[32px] transition-colors hover:opacity-90"
                              style={{
                                borderColor: answerVisible
                                  ? 'var(--color-primary)'
                                  : 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--color-primary)',
                              }}
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{answerVisible ? 'Hide answer' : 'Show answer'}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="text-sm max-w-[68ch]" style={{ color: 'var(--text-main)' }}>
                        <RichMathText content={q.prompt} />
                      </div>

                      {hintVisible && q.hint && (
                        <div
                          className="text-xs px-3 py-2.5 rounded-[8px] border max-w-[68ch]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                            Hint:{' '}
                          </span>
                          <RichMathText content={q.hint} inline />
                        </div>
                      )}

                      {answerVisible && q.answer && (
                        <div
                          className="text-sm px-3.5 py-3 rounded-[8px] border max-w-[68ch]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--color-primary)',
                            color: 'var(--text-main)',
                          }}
                        >
                          <div
                            className="text-xs font-semibold mb-1"
                            style={{ color: 'var(--color-primary)' }}
                          >
                            Answer
                          </div>
                          <RichMathText content={q.answer} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Interactive Lessons (if linked to Python or Syllabus courses) */}
          {(topic.relatedLessons.length > 0 || !studyGuide) && (
            <section className="rounded-[14px] apple-surface p-5 sm:p-6 space-y-3">
              <h2
                className="font-display text-base font-semibold flex items-center gap-2"
                style={{ color: 'var(--text-main)' }}
              >
                <BookOpen className="w-4 h-4" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                <span>Interactive Course Modules ({topic.relatedLessons.length})</span>
              </h2>

              {topic.relatedLessons.length === 0 ? (
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  No interactive modules have been linked to this topic yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {topic.relatedLessons.map((lesson) => {
                    const clickable = Boolean(
                      lesson.linkedCourseId ||
                        (lesson.linkedPythonLessonIds &&
                          lesson.linkedPythonLessonIds.length > 0)
                    );
                    return (
                      <div
                        key={lesson.id}
                        className="rounded-[8px] border p-4 apple-subsurface flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div
                            className="font-display text-sm font-semibold"
                            style={{ color: 'var(--text-main)' }}
                          >
                            {lesson.title}
                          </div>
                          <p
                            className="text-xs leading-relaxed"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {lesson.summary}
                          </p>
                        </div>
                        {clickable && (
                          <button
                            type="button"
                            onClick={() => handleOpenLesson(lesson)}
                            className="apple-cta inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-xs font-semibold whitespace-nowrap shrink-0 min-h-[36px]"
                          >
                            <span>Open lesson</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Topic Outline */}
          <section className="rounded-[14px] apple-surface p-5 sm:p-6 space-y-3">
            <h2
              className="font-display text-base font-semibold"
              style={{ color: 'var(--text-main)' }}
            >
              Topic Outline ({topic.subtopics.length})
            </h2>
            <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {topic.subtopics.map((sub, i) => (
                <div
                  key={sub.id}
                  className="py-2 flex items-baseline gap-2.5 text-sm"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span
                    className="text-xs font-mono tabular-nums shrink-0"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{ color: 'var(--text-main)' }}>{sub.title}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Studio Tools, Cross-Subject Links & Official Citations */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Related Studio Tools */}
          <section className="rounded-[14px] apple-surface p-5 space-y-3">
            <h2
              className="font-display text-base font-semibold flex items-center gap-2"
              style={{ color: 'var(--text-main)' }}
            >
              <Cpu className="w-4 h-4" style={{ color: 'var(--color-cta)' }} aria-hidden="true" />
              <span>Related Studio Tools</span>
            </h2>

            {topic.relatedTools.length === 0 ? (
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                No dedicated interactive Studio tool is mapped to this topic yet.
              </p>
            ) : (
              <div className="space-y-2.5">
                {topic.relatedTools.map((tool) => (
                  <div
                    key={`${tool.toolId}-${tool.label}`}
                    className="rounded-[8px] border p-3.5 apple-subsurface space-y-2"
                  >
                    <div
                      className="text-sm font-semibold"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {tool.label}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {tool.reason}
                    </p>
                    {onOpenInStudio && (
                      <button
                        type="button"
                        onClick={() => onOpenInStudio(tool.preset)}
                        className="apple-cta w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[8px] text-xs font-semibold min-h-[36px]"
                      >
                        <span>Open in Studio</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Cross-Subject Connections (Strictly linked, never duplicated) */}
          {topic.crossSubjectLinks && topic.crossSubjectLinks.length > 0 && (
            <section className="rounded-[14px] apple-surface p-5 space-y-3">
              <h2
                className="font-display text-base font-semibold flex items-center gap-2"
                style={{ color: 'var(--text-main)' }}
              >
                <Compass className="w-4 h-4" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                <span>Cross-Subject Links</span>
              </h2>
              <div className="space-y-2">
                {topic.crossSubjectLinks.map((link) => (
                  <button
                    key={`${link.subjectId}-${link.topicId}`}
                    type="button"
                    onClick={() =>
                      onSelectRelatedTopic?.(
                        link.subjectId,
                        link.form,
                        link.topicId
                      )
                    }
                    className="w-full text-left rounded-[8px] border p-3 apple-subsurface space-y-1 transition-colors hover:opacity-90"
                  >
                    <div
                      className="text-xs font-semibold flex items-center justify-between gap-2"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {link.relation}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Official TIE Reference & Suggested Resources */}
          <section className="rounded-[14px] apple-surface p-5 space-y-3">
            <h2
              className="font-display text-base font-semibold flex items-center gap-2"
              style={{ color: 'var(--text-main)' }}
            >
              <FileText className="w-4 h-4" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
              <span>Official Source Reference</span>
            </h2>
            <div className="text-xs space-y-1.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                {topic.officialSourceReference.documentTitle}
              </div>
              <div>
                TIE {topic.officialSourceReference.editionYear} · ISBN{' '}
                {topic.officialSourceReference.isbn}
              </div>
              <div>
                {topic.officialSourceReference.section
                  .replace(/\bForm VI\b/g, 'Intermediate')
                  .replace(/\bForm V\b/g, 'Beginner')}{' '}
                ({topic.officialSourceReference.pages})
              </div>
              <a
                href={topic.officialSourceReference.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold hover:underline pt-1"
                style={{ color: 'var(--color-primary)' }}
              >
                <span>Open official TIE PDF</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            {topic.suggestedResources.length > 0 && (
              <div
                className="pt-3 border-t space-y-1.5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text-main)' }}
                >
                  TIE Suggested Resources
                </div>
                <ul className="space-y-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {topic.suggestedResources.map((res) => (
                    <li key={res} className="flex items-start gap-1.5">
                      <span aria-hidden="true">•</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
};
