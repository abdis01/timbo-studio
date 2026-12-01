import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Atom,
  ChevronDown,
  Code2,
  Download,
  Github,
  Sigma,
  Sparkles,
} from 'lucide-react';
import type { AppSection, ToolLaunchPreset } from '../types';
import { STUDIO_TOOLS } from '../data/syllabusCourses';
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

const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className, delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

const ToolCard: React.FC<{
  icon: React.FC<{ className?: string }>;
  title: string;
  blurb: string;
  tag: string;
  action: string;
  onClick: () => void;
}> = ({ icon: Icon, title, blurb, tag, action, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group text-left apple-surface rounded-2xl p-5 flex flex-col gap-4 min-h-[168px] transition-transform duration-200 hover:-translate-y-1"
  >
    <span className="flex items-center justify-between gap-3">
      <span
        className="inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0"
        style={{
          backgroundColor: 'var(--color-cta-soft)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--color-cta)',
        }}
        aria-hidden="true"
      >
        <Icon className="w-5 h-5" />
      </span>
      <span
        className="font-mono text-[9.5px] uppercase tracking-[0.2em] font-semibold"
        style={{ color: 'var(--text-muted)' }}
      >
        {tag}
      </span>
    </span>

    <span className="flex-1">
      <span
        className="block font-display text-[16px] font-semibold tracking-tight"
        style={{ color: 'var(--text-main)' }}
      >
        {title}
      </span>
      <span
        className="block mt-1.5 text-[12.5px] leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        {blurb}
      </span>
    </span>

    <span
      className="inline-flex items-center gap-1.5 text-[12px] font-semibold"
      style={{ color: 'var(--color-cta)' }}
    >
      {action}
      <ArrowRight
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </span>
  </button>
);

export const HomeView: React.FC<HomeViewProps> = ({
  isDark,
  onNavigate,
  onLaunchStudioTool,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const toolCount = STUDIO_TOOLS.length;

  return (
    <main className="w-full pb-20 md:pb-12">
      <section
        aria-label="Hero"
        className="relative w-full min-h-[74vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden"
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

        <div className="relative z-10 px-6 py-16 text-center select-none">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.32em] font-semibold"
            style={{ color: 'var(--color-cta)' }}
          >
            Maths · Physics · Code
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
            className="font-display font-bold tracking-tight text-balance mt-4"
            style={{
              fontSize: 'clamp(2.6rem, 6.6vw, 5.4rem)',
              lineHeight: 1.02,
              color: 'var(--text-main)',
            }}
          >
            welcome to timbo studio
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            className="mt-4 text-[15px] sm:text-[17px] font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            Maths, physics and code on one bench.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => onNavigate?.('studio')}
              className="apple-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold min-h-[42px]"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              Open Studio
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('learn')}
              className="apple-subsurface inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold min-h-[42px]"
              style={{ color: 'var(--text-main)' }}
            >
              Explore lessons
            </button>
          </motion.div>
        </div>

        <motion.button
          type="button"
          aria-label="Scroll to overview"
          onClick={() =>
            document
              .getElementById('overview')
              ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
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
        className="marquee relative w-full border-y overflow-hidden select-none"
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

      {/* Overview */}
      <section
        id="overview"
        aria-label="About timbo studio"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 md:pt-20 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <p
              className="font-mono text-[10.5px] uppercase tracking-[0.24em] font-semibold"
              style={{ color: 'var(--color-cta)' }}
            >
              The idea
            </p>
            <h2
              className="font-display font-semibold tracking-tight mt-3 text-balance"
              style={{
                fontSize: 'clamp(1.9rem, 3.4vw, 2.7rem)',
                lineHeight: 1.08,
                color: 'var(--text-main)',
              }}
            >
              A bench you can work at.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <p
              className="text-[15px] leading-relaxed max-w-prose"
              style={{ color: 'var(--text-muted)' }}
            >
              timbo studio turns the Tanzanian TIE and NECTA syllabus into tools
              you can touch. Set the angle of a ramp, solve a 3×3 system, or step
              through Dijkstra, with the notes and worked examples sitting beside
              the simulation.
            </p>
            <p
              className="mt-3 text-[15px] leading-relaxed max-w-prose"
              style={{ color: 'var(--text-muted)' }}
            >
              The Python and C++ editor runs in the browser. timbo ai can explain
              whatever is on screen, or help with something else entirely.
            </p>

            <dl className="mt-7 grid grid-cols-3 gap-3 max-w-md">
              {[
                { value: String(toolCount), label: 'interactive tools' },
                { value: '3', label: 'subject areas' },
                { value: '0', label: 'accounts needed' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border px-3 py-3"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span
                      className="block font-display text-2xl font-semibold leading-none"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {stat.value}
                    </span>
                    <span
                      className="block mt-1.5 text-[10.5px] uppercase tracking-[0.12em] font-semibold leading-tight"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Live canvas showcase */}
      <section
        id="demo"
        aria-label="Interactive showcase"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 md:pt-20 scroll-mt-20"
      >
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <p
                className="font-mono text-[10.5px] uppercase tracking-[0.24em] font-semibold"
                style={{ color: 'var(--color-cta)' }}
              >
                Demo
              </p>
              <h2
                className="font-display font-semibold tracking-tight mt-2"
                style={{
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                  lineHeight: 1.1,
                  color: 'var(--text-main)',
                }}
              >
                The bench in motion.
              </h2>
            </div>
            <p
              className="text-[12.5px] max-w-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              Live canvas simulations, using the same engine that runs in Studio.
            </p>
          </div>

          <div className="apple-surface rounded-3xl p-3 sm:p-5 overflow-hidden">
            <HomeShowcaseVideo kind="overview" isDark={isDark} />
          </div>
        </Reveal>
      </section>

      {/* Tool cards */}
      <section
        id="tools"
        aria-label="Popular tools"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 md:pt-20 scroll-mt-20"
      >
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p
                className="font-mono text-[10.5px] uppercase tracking-[0.24em] font-semibold"
                style={{ color: 'var(--color-cta)' }}
              >
                Start here
              </p>
              <h2
                className="font-display font-semibold tracking-tight mt-2"
                style={{
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                  lineHeight: 1.1,
                  color: 'var(--text-main)',
                }}
              >
                Pick a bench.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.('studio')}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold hover:underline"
              style={{ color: 'var(--color-cta)' }}
            >
              All {toolCount} tools
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ToolCard
              icon={Code2}
              title="Python & C++ Code Lab"
              tag="Code"
              blurb="Write, run and step through a program without leaving the page."
              action="Open code lab"
              onClick={() =>
                onLaunchStudioTool?.({ toolId: 'code-lab', codeLanguage: 'python' })
              }
            />
            <ToolCard
              icon={Atom}
              title="Mechanics & Projectiles"
              tag="Physics"
              blurb="Drag bodies, change gravity, and watch the motion solve itself."
              action="Open physics bench"
              onClick={() =>
                onLaunchStudioTool?.({ toolId: 'physics-2d', physicsPreset: 'sandbox' })
              }
            />
            <ToolCard
              icon={Sigma}
              title="Calculus & Conics"
              tag="Maths"
              blurb="Plot a function, then read its tangents and stationary points."
              action="Open calculus bench"
              onClick={() => onLaunchStudioTool?.({ toolId: 'plot-2d' })}
            />
            <ToolCard
              icon={Sparkles}
              title="timbo ai"
              tag="AI"
              blurb="Ask about the tool in front of you, or about anything else."
              action="Ask timbo ai"
              onClick={() => onNavigate?.('ai')}
            />
          </div>
        </Reveal>
      </section>

      {/* Timbo Note cross-link */}
      <section
        id="note"
        aria-label="Timbo Note for Android"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 md:pt-20 scroll-mt-20"
      >
        <Reveal>
          <div
            className="rounded-3xl border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <span
              className="grid place-items-center rounded-2xl border shrink-0"
              style={{
                width: 56,
                height: 56,
                backgroundColor: '#F7F5F0',
                borderColor: 'var(--border-subtle)',
              }}
              aria-hidden="true"
            >
              <img
                src={resolveAssetUrl('assets/timbo-note-logo.svg')}
                alt=""
                className="w-10 h-10 object-contain"
                draggable={false}
              />
            </span>

            <div className="flex-1 min-w-0">
              <p
                className="font-mono text-[10.5px] uppercase tracking-[0.24em] font-semibold"
                style={{ color: 'var(--text-muted)' }}
              >
                Also from timbo
              </p>
              <h2
                className="font-display font-semibold tracking-tight mt-1.5 text-[20px] sm:text-[22px]"
                style={{ color: 'var(--text-main)' }}
              >
                Timbo Note for Android
              </h2>
              <p
                className="mt-1 text-[13px] leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                A local-first notebook for your phone. No account, no sync.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="https://github.com/abdis01/timbo-note/releases/latest"
                target="_blank"
                rel="noreferrer"
                className="apple-cta inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[12.5px] font-semibold min-h-[40px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download APK
              </a>
              <button
                type="button"
                onClick={() => onNavigate?.('projects')}
                className="apple-subsurface inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[12.5px] font-semibold min-h-[40px]"
                style={{ color: 'var(--text-main)' }}
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Projects
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            <TimboLogo size={16} />
            <span>Built with React, TypeScript and a Cloudflare Worker.</span>
          </div>
        </Reveal>
      </section>
    </main>
  );
};
