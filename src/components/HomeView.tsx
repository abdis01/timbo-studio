import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { AppSection, ToolLaunchPreset } from '../types';
import { HomeShowcaseVideo } from './HomeShowcaseVideos';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HomeViewProps {
  isDark: boolean;
  onNavigate?: (section: AppSection) => void;
  onLaunchStudioTool?: (preset: ToolLaunchPreset) => void;
  onOpenCourse?: (courseId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ isDark }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="w-full pb-20 md:pb-12">
      {/* Preserved Hero Section */}
      <section
        aria-label="Hero"
        className="relative w-full min-h-[58vh] md:min-h-[68vh] flex items-center justify-center overflow-hidden"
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
              ? 'radial-gradient(circle at 50% 45%, rgba(9, 16, 14, 0.30) 0%, rgba(9, 16, 14, 0.78) 100%)'
              : 'radial-gradient(circle at 50% 45%, rgba(244, 247, 245, 0.32) 0%, rgba(244, 247, 245, 0.80) 100%)',
          }}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 px-6 text-center select-none pointer-events-none"
        >
          <h1
            className="font-display font-bold tracking-tight text-balance"
            style={{
              fontSize: 'clamp(2.6rem, 6.8vw, 5.6rem)',
              lineHeight: 1.02,
              color: 'var(--text-main)',
            }}
          >
            welcome to bench
          </h1>
        </motion.div>
      </section>

      {/* Minimalist Blended Showcase */}
      <section
        aria-label="Interactive showcase"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-8"
      >
        <HomeShowcaseVideo kind="overview" isDark={isDark} />
      </section>
    </main>
  );
};
