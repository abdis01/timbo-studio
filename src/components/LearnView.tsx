import React, { useEffect, useMemo, useState } from 'react';
import {
  ALL_PYTHON_LESSONS,
  PYTHON_COURSE,
  type LessonLevel,
  type PythonLesson,
} from '../data/pythonCourse';
import type { ToolLaunchPreset } from '../types';
import { CodeLabTool } from './tools/CodeLabTool';
import { findTopicById, formatCourseLevel, type CourseLevelFilter } from '../curriculum';
import type {
  CurriculumSubjectId,
  CurriculumTopic,
} from '../curriculum/types';
import { CurriculumExplorer } from './curriculum/CurriculumExplorer';
import { TopicDetailView } from './curriculum/TopicDetailView';
import { SyllabusLessonReader } from './curriculum/SyllabusLessonReader';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Lightbulb,
  ListTree,
  Play,
  X,
} from 'lucide-react';

interface LearnViewProps {
  selectedCourseId: string | null;
  onSelectCourse: (courseId: string | null) => void;
  activeSubjectId: CurriculumSubjectId;
  onSelectSubjectId: (subjectId: CurriculumSubjectId) => void;
  activeLevel: CourseLevelFilter;
  onSelectLevel: (level: CourseLevelFilter) => void;
  selectedTopicId: string | null;
  onSelectTopicId: (topicId: string | null) => void;
  onOpenInStudio?: (preset: ToolLaunchPreset) => void;
}

const STORAGE_KEY = 'timbo_python_course_completed_v1';

const LEVEL_ACCENT: Record<LessonLevel, string> = {
  Beginner: 'var(--color-primary)',
  Core: '#0EA5E9',
  Intermediate: '#8B5CF6',
  Higher: 'var(--color-cta)',
};

const PythonEmblem: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M8 7h5a3 3 0 0 1 3 3v2H9a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h6" />
    <path d="M16 17h-5a3 3 0 0 1-3-3v-2h7a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H9" />
    <circle cx="10.5" cy="6.5" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="13.5" cy="17.5" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

export const LearnView: React.FC<LearnViewProps> = ({
  selectedCourseId,
  onSelectCourse,
  activeSubjectId,
  onSelectSubjectId,
  activeLevel,
  onSelectLevel,
  selectedTopicId,
  onSelectTopicId,
  onOpenInStudio,
}) => {
  const [activeSyllabusLesson, setActiveSyllabusLesson] = useState<{
    courseId: string;
    sectionIndex: number;
  } | null>(null);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [activeLessonId, setActiveLessonId] = useState<string>(
    ALL_PYTHON_LESSONS[0].id
  );
  const [editorCode, setEditorCode] = useState<string>(
    ALL_PYTHON_LESSONS[0].codeSnippet
  );
  const [loadNonce, setLoadNonce] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [copiedLessonId, setCopiedLessonId] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'lesson' | 'code'>('lesson');
  const [mobileSyllabusOpen, setMobileSyllabusOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    if (!mobileSyllabusOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSyllabusOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileSyllabusOpen]);

  const isCourseOpen = selectedCourseId === PYTHON_COURSE.id;

  const selectedTopic: CurriculumTopic | undefined = useMemo(
    () =>
      selectedTopicId
        ? findTopicById(activeSubjectId, selectedTopicId)
        : undefined,
    [activeSubjectId, selectedTopicId]
  );

  const activeIndex = useMemo(
    () =>
      Math.max(
        0,
        ALL_PYTHON_LESSONS.findIndex((l) => l.id === activeLessonId)
      ),
    [activeLessonId]
  );
  const activeLesson: PythonLesson = ALL_PYTHON_LESSONS[activeIndex];
  const prevLesson =
    activeIndex > 0 ? ALL_PYTHON_LESSONS[activeIndex - 1] : null;
  const nextLesson =
    activeIndex < ALL_PYTHON_LESSONS.length - 1
      ? ALL_PYTHON_LESSONS[activeIndex + 1]
      : null;

  const progressPct = Math.round(
    (completedIds.length / ALL_PYTHON_LESSONS.length) * 100
  );

  const toggleCompleted = (lessonId: string) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const selectLesson = (lesson: PythonLesson) => {
    setActiveLessonId(lesson.id);
    setEditorCode(lesson.codeSnippet);
    setShowHint(false);
    setMobileSyllabusOpen(false);
    setMobileTab('lesson');
  };

  const openPythonAtLesson = (lessonId?: string) => {
    if (lessonId) {
      const target = ALL_PYTHON_LESSONS.find((l) => l.id === lessonId);
      if (target) {
        selectLesson(target);
      }
    }
    onSelectCourse(PYTHON_COURSE.id);
    window.scrollTo(0, 0);
  };

  const handleCompleteAndNext = () => {
    if (!completedIds.includes(activeLesson.id)) {
      setCompletedIds((prev) => [...prev, activeLesson.id]);
    }
    if (nextLesson) {
      selectLesson(nextLesson);
      window.scrollTo(0, 0);
    }
  };

  const copySnippet = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLessonId(id);
      setTimeout(() => setCopiedLessonId(null), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  // =========================================================================
  // 1. TIE CURRICULUM EXPLORER, TOPIC DETAIL & AUTHORED LESSON READER
  // =========================================================================
  if (!isCourseOpen) {
    if (activeSyllabusLesson && selectedTopic) {
      return (
        <SyllabusLessonReader
          courseId={activeSyllabusLesson.courseId}
          sectionIndex={activeSyllabusLesson.sectionIndex}
          topicContextLabel={`${selectedTopic.subject} · ${formatCourseLevel(selectedTopic.form)}`}
          onBack={() => {
            setActiveSyllabusLesson(null);
            window.scrollTo(0, 0);
          }}
          onOpenInStudio={onOpenInStudio}
        />
      );
    }

    if (selectedTopic) {
      return (
        <TopicDetailView
          topic={selectedTopic}
          onBack={() => {
            onSelectTopicId(null);
            setActiveSyllabusLesson(null);
            window.scrollTo(0, 0);
          }}
          onOpenPythonLesson={openPythonAtLesson}
          onOpenSyllabusLesson={(courseId, sectionIndex) => {
            setActiveSyllabusLesson({ courseId, sectionIndex });
            window.scrollTo(0, 0);
          }}
          onOpenInStudio={onOpenInStudio}
          onSelectRelatedTopic={(subjectId, _form, topicId) => {
            onSelectSubjectId(subjectId);
            onSelectTopicId(topicId);
            setActiveSyllabusLesson(null);
            window.scrollTo(0, 0);
          }}
        />
      );
    }

    return (
      <CurriculumExplorer
        activeSubjectId={activeSubjectId}
        activeLevel={activeLevel}
        onSelectSubject={(subjectId) => {
          onSelectSubjectId(subjectId);
          onSelectTopicId(null);
          setActiveSyllabusLesson(null);
        }}
        onSelectLevel={(level) => {
          onSelectLevel(level);
          onSelectTopicId(null);
          setActiveSyllabusLesson(null);
        }}
        onOpenTopic={(topic) => {
          onSelectSubjectId(topic.subjectId);
          onSelectTopicId(topic.id);
          setActiveSyllabusLesson(null);
          window.scrollTo(0, 0);
        }}
        onOpenPythonCourse={() => openPythonAtLesson()}
      />
    );
  }

  // =========================================================================
  // 2. PROGRAMMING WITH PYTHON INTERACTIVE COURSE WORKSPACE
  // =========================================================================
  const syllabusContent = (
    <nav aria-label="Course curriculum" className="space-y-4">
      {PYTHON_COURSE.modules.map((mod) => (
        <div key={mod.id} className="space-y-1.5">
          <div className="px-2 flex items-center justify-between">
            <span
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: LEVEL_ACCENT[mod.level] }}
            >
              {mod.title}
            </span>
          </div>

          <div className="space-y-1">
            {mod.lessons.map((lesson) => {
              const active = lesson.id === activeLesson.id;
              const done = completedIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => selectLesson(lesson)}
                  aria-current={active ? 'true' : undefined}
                  className="w-full text-left px-3 py-2.5 rounded-xl border transition-all flex items-start gap-2.5"
                  style={{
                    backgroundColor: active
                      ? 'var(--bg-elevated)'
                      : 'transparent',
                    borderColor: active ? 'var(--color-cta)' : 'transparent',
                    color: 'var(--text-main)',
                  }}
                >
                  <div className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2
                        className="w-4 h-4"
                        style={{ color: 'var(--color-primary)' }}
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="text-[11px] font-mono font-semibold tabular-nums"
                        style={{
                          color: active
                            ? 'var(--color-cta)'
                            : 'var(--text-muted)',
                        }}
                      >
                        {lesson.number}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold leading-snug">
                      {lesson.title}
                    </div>
                    <div
                      className="text-[11px] mt-0.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {lesson.level} · {lesson.duration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <main className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 pb-24 md:pb-10">
      {/* Top Course Bar */}
      <div className="rounded-2xl apple-surface px-4 py-3 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => onSelectCourse(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border apple-subsurface text-xs font-semibold shrink-0 min-h-[36px]"
            style={{ color: 'var(--text-main)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileSyllabusOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border apple-subsurface text-xs font-semibold shrink-0 min-h-[36px]"
            style={{ color: 'var(--text-main)' }}
          >
            <ListTree className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lessons</span>
          </button>

          <div className="min-w-0 hidden sm:block">
            <h1
              className="font-display text-sm sm:text-base font-semibold tracking-tight truncate"
              style={{ color: 'var(--text-main)' }}
            >
              {PYTHON_COURSE.title} — Lesson {activeLesson.number}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <div className="flex items-center gap-2">
            <div
              className="w-24 sm:w-32 h-1.5 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: 'var(--color-primary)',
                }}
              />
            </div>
            <span
              className="text-xs font-mono tabular-nums whitespace-nowrap"
              style={{ color: 'var(--text-muted)' }}
            >
              {completedIds.length}/{ALL_PYTHON_LESSONS.length}
            </span>
          </div>

          {onOpenInStudio && (
            <button
              type="button"
              onClick={() =>
                onOpenInStudio({
                  toolId: 'code-lab',
                  codeLanguage: 'python',
                  codeSnippet: editorCode,
                })
              }
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border apple-subsurface text-xs font-semibold shrink-0 min-h-[36px]"
              style={{ color: 'var(--text-main)' }}
            >
              <Cpu className="w-3.5 h-3.5" style={{ color: 'var(--color-cta)' }} aria-hidden="true" />
              <span>Open in Studio</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Syllabus Drawer */}
      {mobileSyllabusOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Course curriculum"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileSyllabusOpen(false)}
          />
          <div
            className="relative z-10 w-[85vw] max-w-[330px] h-full p-4 overflow-y-auto border-r apple-blur rounded-r-2xl"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sheet)',
            }}
          >
            <div
              className="flex items-center justify-between pb-3 mb-3 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span
                className="font-display text-sm font-semibold"
                style={{ color: 'var(--text-main)' }}
              >
                Course Curriculum
              </span>
              <button
                type="button"
                onClick={() => setMobileSyllabusOpen(false)}
                aria-label="Close curriculum"
                className="p-2 rounded-xl"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {syllabusContent}
          </div>
        </div>
      )}

      {/* Mobile Lesson vs Live Python Switcher */}
      <div className="lg:hidden mb-3.5">
        <div
          role="tablist"
          aria-label="Course workspace view"
          className="grid grid-cols-2 p-[3px] rounded-xl apple-subsurface"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'lesson'}
            onClick={() => setMobileTab('lesson')}
            className="py-2 text-xs font-semibold rounded-lg transition-colors"
            style={{
              backgroundColor:
                mobileTab === 'lesson' ? 'var(--bg-surface)' : 'transparent',
              color:
                mobileTab === 'lesson'
                  ? 'var(--color-cta)'
                  : 'var(--text-muted)',
            }}
          >
            Lesson Material
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'code'}
            onClick={() => setMobileTab('code')}
            className="py-2 text-xs font-semibold rounded-lg transition-colors"
            style={{
              backgroundColor:
                mobileTab === 'code' ? 'var(--bg-surface)' : 'transparent',
              color:
                mobileTab === 'code'
                  ? 'var(--color-cta)'
                  : 'var(--text-muted)',
            }}
          >
            Python 3 Runner
          </button>
        </div>
      </div>

      {/* 3-Column Desktop Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl apple-surface p-3.5 lg:sticky lg:top-[68px] max-h-[calc(100vh-92px)] overflow-y-auto">
          {syllabusContent}
        </aside>

        <article
          className={`${
            mobileTab === 'lesson' ? 'block' : 'hidden lg:block'
          } lg:col-span-5 rounded-2xl apple-surface p-5 sm:p-6 space-y-6`}
        >
          <header className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: LEVEL_ACCENT[activeLesson.level] }}
              >
                Lesson {activeLesson.number} · {activeLesson.level}
              </span>
              <button
                type="button"
                onClick={() => toggleCompleted(activeLesson.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border apple-subsurface text-xs font-semibold min-h-[32px]"
                style={{
                  color: completedIds.includes(activeLesson.id)
                    ? 'var(--color-primary)'
                    : 'var(--text-muted)',
                }}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {completedIds.includes(activeLesson.id)
                    ? 'Completed'
                    : 'Mark complete'}
                </span>
              </button>
            </div>

            <h2
              className="font-display text-xl sm:text-2xl font-bold tracking-tight"
              style={{ color: 'var(--text-main)' }}
            >
              {activeLesson.title}
            </h2>

            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {activeLesson.intro}
            </p>
          </header>

          <div className="space-y-4">
            {activeLesson.concepts.map((block) => (
              <section
                key={block.heading}
                className="pt-4 border-t space-y-2.5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <h3
                  className="font-display text-base font-semibold"
                  style={{ color: 'var(--text-main)' }}
                >
                  {block.heading}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-main)' }}
                >
                  {block.explanation}
                </p>
                {block.exampleCode && (
                  <pre
                    className="px-3.5 py-2.5 rounded-xl border text-xs font-mono overflow-x-auto leading-relaxed"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }}
                  >
                    <code>{block.exampleCode}</code>
                  </pre>
                )}
                {block.keyTakeaway && (
                  <div
                    className="px-3.5 py-2.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2 apple-subsurface"
                    style={{ color: 'var(--text-main)' }}
                  >
                    <Lightbulb
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: 'var(--color-primary)' }}
                      aria-hidden="true"
                    />
                    <span>{block.keyTakeaway}</span>
                  </div>
                )}
              </section>
            ))}
          </div>

          {activeLesson.commonMistake && (
            <section
              className="rounded-xl border p-4 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--color-cta-soft)',
                borderColor: 'var(--color-cta)',
              }}
            >
              <AlertTriangle
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: 'var(--color-cta)' }}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <div
                  className="text-xs font-semibold"
                  style={{ color: 'var(--color-cta)' }}
                >
                  Watch Out — {activeLesson.commonMistake.title}
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'var(--text-main)' }}
                >
                  {activeLesson.commonMistake.note}
                </p>
              </div>
            </section>
          )}

          {/* Code Example */}
          <section className="rounded-2xl border overflow-hidden apple-subsurface">
            <div
              className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <div
                  className="text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Example
                </div>
                <div
                  className="font-display text-sm font-semibold"
                  style={{ color: 'var(--text-main)' }}
                >
                  {activeLesson.codeTitle}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    copySnippet(activeLesson.codeSnippet, activeLesson.id)
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold min-h-[34px]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                >
                  {copiedLessonId === activeLesson.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditorCode(activeLesson.codeSnippet);
                    setLoadNonce((n) => n + 1);
                    setMobileTab('code');
                  }}
                  className="apple-cta inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold min-h-[34px]"
                >
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Load &amp; Run</span>
                </button>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <p
                className="text-xs leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {activeLesson.codeExplanation}
              </p>
              <pre
                className="p-3.5 rounded-xl border text-xs font-mono overflow-x-auto leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                <code>{activeLesson.codeSnippet}</code>
              </pre>
              {activeLesson.walkthrough.length > 0 && (
                <div
                  className="pt-2.5 border-t space-y-1.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div
                    className="text-xs font-semibold"
                    style={{ color: 'var(--text-main)' }}
                  >
                    How It Runs
                  </div>
                  <ol className="space-y-1">
                    {activeLesson.walkthrough.map((step, i) => (
                      <li
                        key={step}
                        className="text-xs leading-relaxed flex items-start gap-2"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span
                          className="font-mono font-semibold shrink-0 tabular-nums"
                          style={{ color: 'var(--color-primary)' }}
                        >
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </section>

          {/* Practice Challenge */}
          <section className="rounded-2xl border p-4 space-y-3 apple-subsurface">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--color-primary)' }}
              >
                Practice Challenge
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditorCode(activeLesson.challenge.solutionCode);
                    setLoadNonce((n) => n + 1);
                    setMobileTab('code');
                  }}
                  className="text-xs font-semibold hover:underline"
                  style={{ color: 'var(--color-cta)' }}
                >
                  Load Solution
                </button>
              </div>
            </div>

            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--text-main)' }}
            >
              {activeLesson.challenge.prompt}
            </p>

            {showHint && (
              <p
                className="text-xs px-3 py-2 rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                {activeLesson.challenge.hint}
              </p>
            )}
          </section>

          {/* Bottom Stepper */}
          <footer
            className="pt-4 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && selectLesson(prevLesson)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border apple-subsurface text-xs font-semibold disabled:opacity-40 min-h-[38px]"
              style={{ color: 'var(--text-main)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleCompleteAndNext}
              className="apple-cta inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold min-h-[38px]"
            >
              <span>
                {nextLesson ? 'Complete & Next' : 'Finish Course'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </footer>
        </article>

        {/* Right Sticky Live Python Sandbox */}
        <aside
          className={`${
            mobileTab === 'code' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-4 lg:sticky lg:top-[68px] rounded-2xl apple-surface p-4 flex-col gap-3`}
        >
          <div
            className="flex items-center justify-between pb-2 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <div
                className="text-[11px] font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                Interactive Sandbox
              </div>
              <div
                className="font-display text-sm font-semibold"
                style={{ color: 'var(--text-main)' }}
              >
                Python 3 Runner
              </div>
            </div>
            <PythonEmblem className="w-5 h-5" />
          </div>

          <CodeLabTool
            initialLanguage="python"
            initialCode={editorCode}
            syncNonce={loadNonce}
            hideLanguageSwitch
            compact
          />
        </aside>
      </div>
    </main>
  );
};
