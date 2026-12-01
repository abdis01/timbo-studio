import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download, Github, Globe, Search } from 'lucide-react';
import { PROJECTS, type Project, type ProjectLink } from '../data/projects';

const KIND_LABEL: Record<Project['kind'], string> = {
  app: 'Android app',
  web: 'Website',
};

const STATUS_COLOR: Record<Project['status'], string> = {
  Live: 'var(--color-primary)',
  'Open source': 'var(--color-cta)',
  'In progress': 'var(--text-muted)',
};

const LINK_ICON: Record<ProjectLink['kind'], React.FC<{ className?: string }>> = {
  apk: Download,
  website: Globe,
  github: Github,
};

const ArtifactLink: React.FC<{ link: ProjectLink }> = ({ link }) => {
  const Icon = LINK_ICON[link.kind];
  const external = link.url.startsWith('http');

  return (
    <a
      href={link.url}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-colors ${
        link.kind === 'apk' ? 'apple-cta' : 'apple-subsurface'
      }`}
      style={link.kind === 'apk' ? undefined : { color: 'var(--text-main)' }}
    >
      <span className="flex items-center gap-3 min-w-0">
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold leading-tight">
            {link.label}
          </span>
          {link.note && (
            <span
              className="block text-[11px] leading-tight mt-0.5 truncate"
              style={
                link.kind === 'apk'
                  ? { color: 'rgba(255, 255, 255, 0.82)' }
                  : { color: 'var(--text-muted)' }
              }
            >
              {link.note}
            </span>
          )}
        </span>
      </span>
      <span className="text-[11px] font-semibold opacity-70 shrink-0" aria-hidden="true">
        {link.kind === 'apk' ? '↓' : '↗'}
      </span>
    </a>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="apple-surface rounded-3xl overflow-hidden"
    >
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div
            className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>{KIND_LABEL[project.kind]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <div className="flex items-center gap-3 mt-3">
            {project.icon && (
              <span
                className="shrink-0 grid place-items-center rounded-2xl border"
                style={{
                  width: 56,
                  height: 56,
                  backgroundColor: '#F7F5F0',
                  borderColor: 'var(--border-subtle)',
                }}
                aria-hidden="true"
              >
                <img
                  src={project.icon}
                  alt=""
                  className="w-10 h-10 object-contain"
                  draggable={false}
                />
              </span>
            )}

            <h2
              className="font-display font-semibold tracking-tight"
              style={{
                fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)',
                lineHeight: 1.05,
                color: 'var(--text-main)',
              }}
            >
              {project.name}
            </h2>
          </div>

          <p
            className="mt-2 text-[15px] font-medium"
            style={{ color: 'var(--color-cta)' }}
          >
            {project.tagline}
          </p>

          <p
            className="mt-4 text-sm leading-relaxed max-w-prose"
            style={{ color: 'var(--text-muted)' }}
          >
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full border text-[11px] font-semibold"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div
          className="lg:col-span-5 lg:border-l lg:pl-8"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p
            className="text-[11px] uppercase tracking-[0.18em] font-semibold"
            style={{ color: 'var(--text-muted)' }}
          >
            Artifacts
          </p>

          <div className="mt-3 flex flex-col gap-2.5">
            {project.links.map((link) => (
              <ArtifactLink key={`${project.id}-${link.kind}`} link={link} />
            ))}
          </div>

          <div
            className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: STATUS_COLOR[project.status] }}
              aria-hidden="true"
            />
            {project.status}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const ProjectsView: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter((project) =>
      [project.name, project.tagline, project.description, ...project.tech]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <main className="w-full pb-20 md:pb-12">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 md:pt-12">
        <p
          className="text-[11px] uppercase tracking-[0.22em] font-semibold"
          style={{ color: 'var(--text-muted)' }}
        >
          Projects
        </p>

        <div role="search" className="relative mt-4 max-w-xl">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
            style={{ color: 'var(--text-muted)' }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className="w-full rounded-full border pl-11 pr-4 py-2.5 text-sm apple-subsurface focus:outline-none focus:ring-2"
            style={{
              color: 'var(--text-main)',
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          />
        </div>

        <div className="mt-5 max-h-[calc(100vh-260px)] min-h-[160px] overflow-y-auto pr-1 flex flex-col gap-4">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {filtered.length === 0 && (
            <div
              className="apple-surface rounded-2xl px-6 py-10 text-center text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              No projects match “{query.trim()}”.
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
