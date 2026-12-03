import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Github } from 'lucide-react';
import type { AppSection, ToolLaunchPreset } from '../types';
import { HomeShowcaseVideo } from './HomeShowcaseVideos';
import { TimboLogo } from './TimboLogo';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HomeViewProps {
  isDark: boolean;
  onNavigate?: (section: AppSection) => void;
  onLaunchStudioTool?: (preset: ToolLaunchPreset) => void;
  onOpenCourse?: (courseId: string) => void;
}

const MARQUEE_ITEMS = [
  'Derivatives',
  '3×3 matrices',
  'Projectiles',
  'Young’s double slit',
  'Metre bridge',
  'Venn diagrams',
  'SQL and 3NF',
  'Dijkstra',
  'QuickSort',
  'Python 3',
  'C++',
  'Vernier calipers',
  'Logic gates',
  'Satellite orbits',
  'Simpson’s rule',
  'Definite integrals',
  'Ohm’s law',
  'Half adders',
  'Stationary points',
  'Vectors',
];

export const HomeView: React.FC<HomeViewProps> = ({ isDark, onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="w-full pb-20 md:pb-12">
      <section
        aria-label="Hero"
        className="relative w-full min-h-[62vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden"
      >
        <video
          src={resolveAssetUrl(
            'assets/aistudio/Untitled_Scene_11-29_08_14_30_da26b134_t5-8_7f4ae44b.mp4'
          )}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none opacity-65 dark:opacity-55"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 42%, rgba(9, 16, 14, 0.22) 0%, rgba(9, 16, 14, 0.82) 100%)'
              : 'radial-gradient(circle at 50% 42%, rgba(244, 247, 245, 0.24) 0%, rgba(244, 247, 245, 0.84) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, transparent, var(--bg-base))`,
          }}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 px-6 py-16 text-center select-none"
        >
          <h1
            className="font-display font-bold tracking-tight text-balance"
            style={{
              fontSize: 'clamp(2.6rem, 6.8vw, 5.6rem)',
              lineHeight: 1.02,
              color: 'var(--text-main)',
            }}
          >
            welcome to the bench
          </h1>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate?.('studio')}
              className="apple-cta inline-flex items-center px-5 py-2.5 rounded-full text-[13px] font-semibold min-h-[42px]"
            >
              Open Studio
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('learn')}
              className="apple-subsurface inline-flex items-center px-5 py-2.5 rounded-full text-[13px] font-semibold min-h-[42px]"
              style={{ color: 'var(--text-main)' }}
            >
              Explore lessons
            </button>
          </div>
        </motion.div>

        <motion.button
          type="button"
          aria-label="Scroll to topics"
          onClick={() =>
            document
              .getElementById('topics')
              ?.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
              })
          }
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.22em] font-semibold"
          style={{ color: 'var(--text-muted)' }}
        >
          Scroll
          <ChevronDown
            className={`w-4 h-4 ${prefersReducedMotion ? '' : 'animate-bounce'}`}
            aria-hidden="true"
          />
        </motion.button>
      </section>

      {/* Infinite subject marquee */}
      <div
        id="topics"
        className="marquee relative w-full border-y overflow-hidden select-none scroll-mt-20"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
        }}
        aria-hidden="true"
      >
        <div className="marquee-track py-3">
          {[0, 1, 2].map((copy) => (
            <div key={copy} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="inline-flex items-center gap-4 px-4 font-mono text-[11px] uppercase tracking-[0.16em] font-medium whitespace-nowrap"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item}
                  <span
                    className="w-1 h-1 rounded-full"
                    style={{ backgroundColor: 'var(--color-cta)' }}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Minimalist Blended Showcase */}
      <section
        aria-label="Interactive showcase"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-8"
      >
        <HomeShowcaseVideo kind="overview" isDark={isDark} />
      </section>

      <footer
        id="about"
        className="border-t scroll-mt-20"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <TimboLogo size={22} />
            <span
              className="font-display text-[14px] font-semibold tracking-tight"
              style={{ color: 'var(--text-main)' }}
            >
              timbo studio
            </span>
          </div>

          {/* About and portfolio links will sit here. */}
          <div
            className="flex items-center gap-5 text-[12px]"
            style={{ color: 'var(--text-muted)' }}
          >
            <a
              href="https://github.com/abdis01/timbo-studio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              GitHub
            </a>
            <span>© 2026</span>
          </div>
        </div>
      </footer>
    </main>
  );
};
