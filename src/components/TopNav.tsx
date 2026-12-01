import React from 'react';
import type { AppSection } from '../types';
import { TimboLogo } from './TimboLogo';
import { Sun, Moon, Compass, BookOpen, Cpu, FolderGit2, Sparkles } from 'lucide-react';

interface TopNavProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: Array<{
  id: AppSection;
  label: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  { id: 'home', label: 'Home', Icon: Compass },
  { id: 'learn', label: 'Learn', Icon: BookOpen },
  { id: 'studio', label: 'Studio', Icon: Cpu },
  { id: 'ai', label: 'timbo ai', Icon: Sparkles },
  { id: 'projects', label: 'Projects', Icon: FolderGit2 },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b apple-blur transition-colors duration-200"
        style={{
          backgroundColor: 'var(--bg-glass)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-12 md:h-[52px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 font-display text-[15px] md:text-[16px] font-semibold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: 'var(--text-main)' }}
          >
            <TimboLogo size={24} />
            <span>timbo studio</span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center p-[3px] rounded-full border apple-subsurface"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className="px-4 py-1 text-[13px] font-semibold rounded-full transition-colors whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                    color: active ? 'var(--color-cta)' : 'var(--text-muted)',
                    boxShadow: active ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'Switch to Emerald light theme' : 'Switch to Terminal dark theme'
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold apple-subsurface whitespace-nowrap shrink-0 min-h-[34px]"
            style={{ color: 'var(--text-main)' }}
          >
            {isDark ? (
              <>
                <Moon className="w-3.5 h-3.5" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                <span>Terminal</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" style={{ color: 'var(--color-cta)' }} aria-hidden="true" />
                <span>Emerald</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t apple-blur pb-safe"
        style={{
          backgroundColor: 'var(--bg-glass)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="grid grid-cols-5 h-[54px] items-center">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? 'page' : undefined}
                className="flex flex-col items-center justify-center gap-0.5 h-full min-h-[44px] transition-colors"
                style={{
                  color: active ? 'var(--color-cta)' : 'var(--text-muted)',
                }}
              >
                <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                <span className="text-[11px] font-semibold leading-none">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
