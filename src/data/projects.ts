import { resolveAssetUrl } from '../utils/assetUrl';

export type ProjectKind = 'app' | 'web';

export interface ProjectLink {
  kind: 'apk' | 'website' | 'github';
  label: string;
  url: string;
  note?: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  year: string;
  status: 'Live' | 'Open source' | 'In progress';
  kind: ProjectKind;
  icon?: string;
  tech: string[];
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: 'timbo-note',
    name: 'Timbo Note',
    tagline: 'A calm, local-first notebook for Android.',
    description:
      'Block-based notes with headings, callouts, quotes, code and checklists, plus photos and reminders. Timbo AI can create and edit pages for you, and notes export to Markdown. No account and no cloud sync, so every page stays on the phone.',
    year: '2026',
    status: 'Open source',
    kind: 'app',
    icon: resolveAssetUrl('assets/timbo-note-logo.svg'),
    tech: ['Kotlin', 'Jetpack Compose', 'Room', 'Cloudflare Workers'],    links: [
      {
        kind: 'apk',
        label: 'Download APK',
        url: 'https://github.com/abdis01/timbo-note/releases/download/latest/timbo-note-debug.apk',
        note: 'Android 8.0+ · debug build · 23 MB',
      },
      {
        kind: 'github',
        label: 'View source',
        url: 'https://github.com/abdis01/timbo-note',
        note: 'github.com/abdis01/timbo-note',
      },
    ],
  },
];
