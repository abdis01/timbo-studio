import { useEffect, useState } from 'react';
import type { AppSection, ToolId, ToolLaunchPreset } from './types';
import type { CurriculumSubjectId } from './curriculum/types';
import type { CourseLevelFilter } from './curriculum';
import { TopNav } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { LearnView } from './components/LearnView';
import { StudioView } from './components/StudioView';
import { ProjectsView } from './components/ProjectsView';
import { AiView } from './components/AiView';
import { TimboLogo } from './components/TimboLogo';

function readInitialSection(): AppSection {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const s = params.get('section') || params.get('autostart');
  if (s === 'studio' || s === '1') return 'studio';
  if (s === 'learn') return 'learn';
  if (s === 'ai') return 'ai';
  if (s === 'projects') return 'projects';
  return 'home';
}

export default function App() {
  const [section, setSection] = useState<AppSection>(readInitialSection);
  const [isDark, setIsDark] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [activeSubjectId, setActiveSubjectId] =
    useState<CurriculumSubjectId>('mathematics');
  const [activeLevel, setActiveLevel] = useState<CourseLevelFilter>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [studioPreset, setStudioPreset] = useState<ToolLaunchPreset>({
    toolId: 'code-lab',
    codeLanguage: 'python',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const navigateTo = (next: AppSection) => {
    setSection(next);
    window.scrollTo(0, 0);
  };

  const handleLaunchStudio = (preset: ToolLaunchPreset) => {
    setStudioPreset(preset);
    navigateTo('studio');
  };

  const handleSelectStudioTool = (toolId: ToolId) => {
    setStudioPreset({ toolId });
  };

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200 pb-16 md:pb-0"
      style={{
        backgroundColor: 'var(--bg-base)',
        color: 'var(--text-main)',
      }}
    >
      <TopNav
        activeSection={section}
        onNavigate={navigateTo}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <div className="flex-1">
        {section === 'home' && (
          <HomeView
            isDark={isDark}
            onNavigate={navigateTo}
            onLaunchStudioTool={handleLaunchStudio}
            onOpenCourse={(courseId) => {
              setSelectedCourseId(courseId);
              navigateTo('learn');
            }}
          />
        )}

        {section === 'learn' && (
          <LearnView
            selectedCourseId={selectedCourseId}
            onSelectCourse={setSelectedCourseId}
            activeSubjectId={activeSubjectId}
            onSelectSubjectId={setActiveSubjectId}
            activeLevel={activeLevel}
            onSelectLevel={setActiveLevel}
            selectedTopicId={selectedTopicId}
            onSelectTopicId={setSelectedTopicId}
            onOpenInStudio={handleLaunchStudio}
          />
        )}

        {section === 'studio' && (
          <StudioView
            activePreset={studioPreset}
            onSelectTool={handleSelectStudioTool}
          />
        )}

        {section === 'ai' && <AiView />}

        {section === 'projects' && <ProjectsView />}
      </div>

      {section !== 'ai' && (
        <footer
          className="border-t py-4 px-5 pb-24 md:pb-4 text-xs apple-blur"
          style={{
            backgroundColor: 'var(--bg-glass)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2">
            <TimboLogo size={20} />
            <span>timbo studio · Mathematics, Physics &amp; Computer Science</span>
          </div>
          <div className="flex items-center gap-5">
            {(
              [
                ['home', 'Home'],
                ['learn', 'Learn'],
                ['studio', 'Studio'],
                ['ai', 'timbo ai'],
                ['projects', 'Projects'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigateTo(id)}
                className="hover:underline"
              >
                {label}
              </button>
            ))}
            <a
              href="https://github.com/abdis01/timbo-studio"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>
        </footer>
      )}
    </div>
  );
}
