import React, { useMemo, useState } from 'react';
import { STUDIO_TOOLS } from '../data/syllabusCourses';
import type { SubjectDomain, ToolId, ToolLaunchPreset } from '../types';
import { ToolRenderer } from './tools/ToolRenderer';
import { TimboAiPanel } from './TimboAiPanel';
import { TimboLogo } from './TimboLogo';
import {
  Search,
  PanelLeft,
  PanelRight,
  SlidersHorizontal,
  X,
} from 'lucide-react';

interface StudioViewProps {
  activePreset: ToolLaunchPreset;
  onSelectTool: (toolId: ToolId) => void;
}

const DOMAIN_ORDER: SubjectDomain[] = [
  'Mathematics',
  'Physics',
  'Computer Science',
];

export const StudioView: React.FC<StudioViewProps> = ({
  activePreset,
  onSelectTool,
}) => {
  const [toolFilter, setToolFilter] = useState('');
  const [toolStateSummary, setToolStateSummary] = useState('');

  // Desktop collapsible sidebars
  const [desktopToolsOpen, setDesktopToolsOpen] = useState(true);
  const [desktopAiOpen, setDesktopAiOpen] = useState(true);

  // Mobile / tablet collapsed drawers (never stacked vertically!)
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);

  const activeToolMeta = useMemo(
    () =>
      STUDIO_TOOLS.find((t) => t.id === activePreset.toolId) ?? STUDIO_TOOLS[0],
    [activePreset.toolId]
  );

  const filteredTools = useMemo(() => {
    const q = toolFilter.trim().toLowerCase();
    if (!q) return STUDIO_TOOLS;
    return STUDIO_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.domain.toLowerCase().includes(q) ||
        t.library.toLowerCase().includes(q)
    );
  }, [toolFilter]);

  const renderToolListContent = (onPicked?: () => void) => (
    <div className="flex flex-col gap-2.5 h-full">
      <div className="relative">
        <Search
          className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'var(--text-muted)' }}
        />
        <input
          type="search"
          aria-label="Filter studio tools"
          value={toolFilter}
          onChange={(e) => setToolFilter(e.target.value)}
          placeholder="Filter tools..."
          className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-xl border focus:outline-none"
          style={{
            backgroundColor: 'var(--bg-base)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-main)',
          }}
        />
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
        {DOMAIN_ORDER.map((domain) => {
          const toolsInDomain = filteredTools.filter((t) => t.domain === domain);
          if (toolsInDomain.length === 0) return null;

          return (
            <div key={domain} className="space-y-1">
              <div
                className="px-2 text-[11px] font-semibold"
                style={{ color: 'var(--text-muted)' }}
              >
                {domain}
              </div>

              <div className="space-y-0.5">
                {toolsInDomain.map((tool) => {
                  const active = tool.id === activePreset.toolId;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => {
                        onSelectTool(tool.id);
                        onPicked?.();
                      }}
                      aria-current={active ? 'true' : undefined}
                      className="w-full text-left px-2.5 py-2 rounded-xl border transition-all min-h-[42px]"
                      style={{
                        backgroundColor: active
                          ? 'var(--color-cta-soft)'
                          : 'transparent',
                        borderColor: active
                          ? 'var(--color-cta)'
                          : 'transparent',
                      }}
                    >
                      <div
                        className="text-[12.5px] font-semibold truncate"
                        style={{
                          color: active
                            ? 'var(--color-cta)'
                            : 'var(--text-main)',
                        }}
                      >
                        {tool.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <main className="max-w-[1440px] mx-auto px-3 sm:px-5 py-3 sm:py-3.5 pb-20 md:pb-5">
      {/* Mobile / Tablet Collapsible Action Bar */}
      <div className="lg:hidden mb-2.5 px-2.5 py-2 rounded-2xl apple-surface flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileToolsOpen(true)}
          aria-expanded={mobileToolsOpen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border min-h-[38px] whitespace-nowrap shrink-0"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-main)',
          }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Tools</span>
        </button>

        <div className="min-w-0 text-center px-1">
          <div
            className="text-xs font-semibold truncate"
            style={{ color: 'var(--text-main)' }}
          >
            {activeToolMeta.name}
          </div>
          <div
            className="text-[10.5px] truncate"
            style={{ color: 'var(--text-muted)' }}
          >
            {activeToolMeta.domain}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileAiOpen(true)}
          aria-expanded={mobileAiOpen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border min-h-[38px] whitespace-nowrap shrink-0"
          style={{
            backgroundColor: 'var(--color-cta-soft)',
            borderColor: 'var(--color-cta)',
            color: 'var(--color-cta)',
          }}
        >
          <TimboLogo size={18} />
          <span>timbo ai</span>
        </button>
      </div>

      {/* Desktop 3-Panel Apple Flex Workspace (with collapsible frosted sidebars) */}
      <div className="flex flex-col lg:flex-row gap-3.5 items-stretch lg:min-h-[calc(100vh-5rem)]">
        {/* LEFT PANEL: Desktop Tools Sidebar */}
        {desktopToolsOpen && (
          <aside
            aria-label="Studio tools list"
            className="hidden lg:flex w-[228px] shrink-0 rounded-2xl apple-surface p-3 flex-col"
          >
            {renderToolListContent()}
          </aside>
        )}

        {/* MIDDLE MAIN PANEL */}
        <section
          aria-label="Active workbench tool"
          className="flex-1 min-w-0 rounded-2xl apple-surface p-3 sm:p-4 flex flex-col gap-3"
        >
          <div
            className="pb-2.5 border-b flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setDesktopToolsOpen((o) => !o)}
                aria-label={
                  desktopToolsOpen
                    ? 'Collapse tools sidebar'
                    : 'Expand tools sidebar'
                }
                className="hidden lg:inline-flex items-center justify-center p-1.5 rounded-xl border shrink-0 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-base)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                <PanelLeft className="w-4 h-4" />
              </button>

              <div className="min-w-0">
                <h1
                  className="font-display text-base sm:text-lg font-semibold tracking-tight truncate"
                  style={{ color: 'var(--text-main)' }}
                >
                  {activeToolMeta.name}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div
                className="text-[11.5px] max-w-[230px] text-right hidden xl:block"
                style={{ color: 'var(--text-muted)' }}
              >
                {activeToolMeta.shortDesc}
              </div>

              <button
                type="button"
                onClick={() => setDesktopAiOpen((o) => !o)}
                aria-label={
                  desktopAiOpen
                    ? 'Collapse timbo ai sidebar'
                    : 'Expand timbo ai sidebar'
                }
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold shrink-0 transition-colors"
                style={{
                  backgroundColor: desktopAiOpen
                    ? 'var(--bg-base)'
                    : 'var(--color-cta-soft)',
                  borderColor: desktopAiOpen
                    ? 'var(--border-subtle)'
                    : 'var(--color-cta)',
                  color: desktopAiOpen ? 'var(--text-main)' : 'var(--color-cta)',
                }}
              >
                <PanelRight className="w-3.5 h-3.5" />
                <span>{desktopAiOpen ? 'Hide AI' : 'timbo ai'}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-[380px]">
            <ToolRenderer
              preset={activePreset}
              onStateChange={setToolStateSummary}
            />
          </div>
        </section>

        {/* RIGHT PANEL: Desktop timbo ai Sidebar */}
        {desktopAiOpen && (
          <div className="hidden lg:block w-[320px] shrink-0 lg:h-[calc(100vh-5rem)] lg:sticky lg:top-[64px]">
            <TimboAiPanel
              activeToolName={activeToolMeta.name}
              toolStateSummary={toolStateSummary}
            />
          </div>
        )}
      </div>

      {/* MOBILE COLLAPSIBLE TOOLS DRAWER (Apple Translucent Sheet) */}
      {mobileToolsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Studio tools drawer"
          className="lg:hidden fixed inset-0 z-50 flex"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileToolsOpen(false)}
          />
          <div
            className="relative z-10 w-[86%] max-w-[330px] h-full p-3.5 flex flex-col gap-2.5 border-r apple-blur rounded-r-2xl"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sheet)',
            }}
          >
            <div
              className="flex items-center justify-between pb-2.5 border-b"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2">
                <TimboLogo size={24} />
                <span
                  className="font-display text-sm font-semibold"
                  style={{ color: 'var(--text-main)' }}
                >
                  Workbench Tools
                </span>
              </div>
              <button
                type="button"
                aria-label="Close tools drawer"
                onClick={() => setMobileToolsOpen(false)}
                className="p-2 rounded-xl border min-h-[36px] min-w-[36px] flex items-center justify-center"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderToolListContent(() => setMobileToolsOpen(false))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE COLLAPSIBLE TIMBO AI SHEET (Apple Bottom Sheet) */}
      {mobileAiOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="timbo ai sheet"
          className="lg:hidden fixed inset-0 z-50 flex items-end"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileAiOpen(false)}
          />
          <div
            className="relative z-10 w-full h-[82vh] rounded-t-2xl border-t apple-blur flex flex-col overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sheet)',
            }}
          >
            <div className="pt-2 pb-1 flex justify-center">
              <div
                className="w-9 h-1 rounded-full"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              />
            </div>
            <div
              className="px-4 py-2 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2">
                <TimboLogo size={22} />
                <span
                  className="font-display text-sm font-semibold"
                  style={{ color: 'var(--text-main)' }}
                >
                  timbo ai · {activeToolMeta.name}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close timbo ai sheet"
                onClick={() => setMobileAiOpen(false)}
                className="p-2 rounded-xl border min-h-[36px] min-w-[36px] flex items-center justify-center"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 p-2">
              <TimboAiPanel
                activeToolName={activeToolMeta.name}
                toolStateSummary={toolStateSummary}
                compactHeader
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
