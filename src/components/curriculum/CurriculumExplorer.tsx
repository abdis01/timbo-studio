import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  CURRICULUM_SUBJECTS,
  formatCourseLevel,
  getAllTopicsForSubject,
  getSubjectCurriculum,
  getTopicsForSubjectForm,
  type CourseLevelFilter,
} from '../../curriculum';
import type {
  CurriculumSubjectId,
  CurriculumTopic,
} from '../../curriculum/types';
import {
  resolveTopicIllustration,
  TopicIllustration,
} from './TopicIllustration';

interface CurriculumExplorerProps {
  activeSubjectId: CurriculumSubjectId;
  activeLevel: CourseLevelFilter;
  onSelectSubject: (subjectId: CurriculumSubjectId) => void;
  onSelectLevel: (level: CourseLevelFilter) => void;
  onOpenTopic: (topic: CurriculumTopic) => void;
  onOpenPythonCourse: () => void;
}

const SUBJECT_ROW_ORDER: CurriculumSubjectId[] = [
  'computer-science',
  'mathematics',
  'physics',
];

const SHORT_CARD_TITLES: Record<string, string> = {
  'cs-ext-python-track': 'Python Programming',
  'cs-v-arch-classification': 'Computer Architectures',
  'cs-v-boolean-gates': 'Boolean & Logic Gates',
  'cs-v-memory-isa-io-pipelining': 'Memory, ISA & Pipelining',
  'cs-v-network-layers': 'Networks & TCP/IP',
  'cs-v-network-security': 'Network Security',
  'cs-ext-cybersecurity': 'Applied Cryptography',
  'cs-v-oop-paradigm': 'OOP Fundamentals',
  'cs-v-oop-constructs': 'OOP Classes & Files',
  'cs-v-operating-systems': 'Operating Systems',
  'cs-v-databases': 'Databases & SQL',
  'cs-vi-web-frontend': 'Front-End Web',
  'cs-vi-web-backend': 'Back-End & REST APIs',
  'cs-vi-linear-trees-graphs': 'Data Structures',
  'cs-vi-sorting-searching': 'Sorting & Searching',
  'cs-vi-automated-systems': 'Automated Systems',
  'cs-vi-emerging-ai': 'AI & Machine Learning',
  'cs-vi-data-analysis': 'Data Analysis',
  'cs-ext-number-systems': 'Binary, Hex & UTF-8',
  'cs-ext-linux-cli': 'Linux Shell & Git',
  'cs-ext-compilers': 'Compilers & Regex',
  'cs-ext-system-design': 'Cloud & System Design',
  'cs-ext-dynamic-programming': 'Dynamic Programming',
  'cs-ext-testing-clean-code': 'Testing & Design Patterns',
  'math-v-linear-programming': 'Linear Programming',
  'math-v-coordinate-geometry': 'Coordinate Geometry',
  'math-v-diff-applications': 'Diff. Applications',
  'math-v-int-applications': 'Integral Applications',
  'math-v-logic': 'Logic & Switching',
  'math-v-project': 'Math Project (Beginner)',
  'math-ext-number-theory': 'Number Theory & Proofs',
  'math-ext-sequences-series': 'Series & Taylor',
  'math-ext-linear-algebra': 'Linear Algebra',
  'math-vi-differential-equations': 'Differential Equations',
  'math-vi-de-applications': 'DE Applications',
  'math-vi-conics-polar': 'Conics & Polar',
  'math-vi-vector-applications': 'Vector Applications',
  'math-vi-statistics': 'Advanced Statistics',
  'math-vi-project': 'Math Project (Intermediate)',
  'math-ext-multivariable': 'Multivariable Calculus',
  'math-ext-fourier-laplace': 'Laplace & Fourier',
  'math-ext-game-financial': 'Finance & Game Theory',
  'phy-v-measurement': 'Measurement Principles',
  'phy-v-mechanics': 'Mechanics & 2D Motion',
  'phy-v-thermal': 'Thermal Properties',
  'phy-v-waves': 'Vibrations & Waves',
  'phy-v-instruments': 'Measurement Instruments',
  'phy-v-efficacy': 'Instrument Efficacy',
  'phy-v-experiments': 'Physics Experiments',
  'phy-v-project': 'Physics Project (Beginner)',
  'phy-ext-relativity': 'Special Relativity',
  'phy-ext-optics-instruments': 'Optics & Lenses',
  'phy-ext-astrophysics': 'Astrophysics & Stars',
  'phy-vi-electronics': 'Electronics & Telecom',
  'phy-vi-energy': 'Energy Sources',
  'phy-vi-instruments': 'Precision Instruments',
  'phy-vi-efficacy': 'Measurement Efficacy',
  'phy-vi-experiments': 'Experiments & ICT',
  'phy-vi-project': 'Physics Project (Intermediate)',
  'phy-ext-quantum': 'Quantum Mechanics',
  'phy-ext-acoustics-doppler': 'Acoustics & Doppler',
  'phy-ext-materials-semiconductors': 'Semiconductors & Solids',
};

const LEVEL_TABS: { id: CourseLevelFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Beginner', label: 'Beginner' },
  { id: 'Intermediate', label: 'Intermediate' },
];

function formatCardSubtitle(topic: CurriculumTopic): string {
  if (topic.id === 'cs-ext-python-track') {
    return '16 lessons';
  }
  return formatCourseLevel(topic.form);
}

export const CurriculumExplorer: React.FC<CurriculumExplorerProps> = ({
  activeLevel,
  onSelectLevel,
  onOpenTopic,
  onOpenPythonCourse,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const subjectRows = useMemo(() => {
    return SUBJECT_ROW_ORDER.map((subjectId) => {
      const subject = getSubjectCurriculum(subjectId);
      const pool =
        activeLevel === 'all' || isSearching
          ? getAllTopicsForSubject(subjectId)
          : getTopicsForSubjectForm(
              subjectId,
              activeLevel === 'Intermediate' ? 'Form VI' : 'Form V'
            );

      const filtered = pool.filter((topic) => {
        if (!normalizedQuery) return true;
        return (
          topic.officialTopicName.toLowerCase().includes(normalizedQuery) ||
          topic.specificCompetence.toLowerCase().includes(normalizedQuery) ||
          topic.mainCompetence.toLowerCase().includes(normalizedQuery) ||
          formatCourseLevel(topic.form).toLowerCase().includes(normalizedQuery) ||
          topic.subtopics.some((s) =>
            s.title.toLowerCase().includes(normalizedQuery)
          )
        );
      });

      // Keep Programming with Python first in Computer Science row when present
      const ordered = [...filtered].sort((a, b) => {
        if (a.id === 'cs-ext-python-track') return -1;
        if (b.id === 'cs-ext-python-track') return 1;
        return 0;
      });

      return {
        subject,
        topics: ordered,
      };
    }).filter((row) => !isSearching || row.topics.length > 0);
  }, [activeLevel, isSearching, normalizedQuery]);

  const scrollRow = (subjectId: string, direction: -1 | 1) => {
    const el = rowRefs.current[subjectId];
    if (!el) return;
    el.scrollBy({
      left: direction * 420,
      behavior: 'smooth',
    });
  };

  const handleCardClick = (topic: CurriculumTopic) => {
    if (topic.id === 'cs-ext-python-track') {
      onOpenPythonCourse();
      return;
    }
    onOpenTopic(topic);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 sm:py-5 pb-24 md:pb-10 space-y-5">
      <h1 className="sr-only">Learn Courses &amp; TIE Curriculum</h1>

      {/* Minimal Search + Form Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-muted)' }}
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search courses and syllabus topics"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses and topics..."
            className="w-full pl-9 pr-8 py-2 text-sm rounded-[10px] border bg-white dark:bg-[#17201D] focus:outline-none min-h-[40px]"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Course level"
          className="inline-flex items-center p-1 rounded-[10px] border apple-subsurface self-start sm:self-auto"
        >
          {LEVEL_TABS.map((tab) => {
            const active = tab.id === activeLevel;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectLevel(tab.id)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-[8px] transition-colors whitespace-nowrap shrink-0 min-h-[34px]"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--color-primary)' : 'var(--text-muted)',
                  boxShadow: active ? 'var(--shadow-sm)' : 'none',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Search State */}
      {subjectRows.length === 0 && (
        <section
          className="rounded-[14px] border bg-white dark:bg-[#17201D] p-8 text-center space-y-2"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
            No courses or topics match &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-xs font-semibold hover:underline"
            style={{ color: 'var(--color-cta)' }}
          >
            Clear search
          </button>
        </section>
      )}

      {/* Three Clean Subject Rows: Computer Science -> Mathematics -> Physics */}
      <div className="space-y-5">
        {subjectRows.map(({ subject, topics }, rowIdx) => (
          <section
            key={subject.id}
            aria-label={subject.name}
            className={rowIdx > 0 ? 'pt-4 border-t' : ''}
            style={
              rowIdx > 0 ? { borderColor: 'var(--border-subtle)' } : undefined
            }
          >
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-baseline gap-2.5 min-w-0">
                <h2
                  className="font-display text-lg sm:text-xl font-semibold tracking-tight"
                  style={{ color: 'var(--text-main)' }}
                >
                  {subject.name}
                </h2>
                <span
                  className="text-xs font-normal tabular-nums whitespace-nowrap"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={`Scroll ${subject.name} left`}
                  onClick={() => scrollRow(subject.id, -1)}
                  className="w-8 h-8 rounded-[8px] border bg-white dark:bg-[#17201D] inline-flex items-center justify-center transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={`Scroll ${subject.name} right`}
                  onClick={() => scrollRow(subject.id, 1)}
                  className="w-8 h-8 rounded-[8px] border bg-white dark:bg-[#17201D] inline-flex items-center justify-center transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={(el) => {
                rowRefs.current[subject.id] = el;
              }}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
            >
              {topics.map((topic) => {
                const displayTitle =
                  SHORT_CARD_TITLES[topic.id] ?? topic.officialTopicName;
                const subtitle = formatCardSubtitle(topic);

                return (
                  <button
                    key={topic.id}
                    type="button"
                    title={topic.officialTopicName}
                    aria-label={topic.officialTopicName}
                    onClick={() => handleCardClick(topic)}
                    className="group w-[170px] sm:w-[184px] h-[160px] sm:h-[170px] shrink-0 snap-start rounded-[14px] border bg-white dark:bg-[#17201D] p-3.5 flex flex-col items-center justify-between text-center transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    <div className="flex-1 flex items-center justify-center w-full">
                      <TopicIllustration
                        kind={resolveTopicIllustration(topic.id)}
                        className="w-[82px] h-[68px] shrink-0"
                      />
                    </div>

                    <div className="w-full space-y-0.5">
                      <div
                        className="text-[13.5px] font-semibold leading-snug line-clamp-2"
                        style={{ color: 'var(--text-main)' }}
                      >
                        {displayTitle}
                      </div>
                      <div
                        className="text-[11px] font-mono truncate"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Quiet Official TIE Syllabus Attribution */}
      <div
        className="pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-muted)',
        }}
      >
        <span>Tanzania Institute of Education (2023) Syllabuses</span>
        <div className="flex flex-wrap items-center gap-4">
          {CURRICULUM_SUBJECTS.map((s) => (
            <a
              key={s.id}
              href={s.sourceDocument.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
              style={{ color: 'var(--color-primary)' }}
            >
              {s.name} PDF
            </a>
          ))}
        </div>
      </div>
    </main>
  );
};
