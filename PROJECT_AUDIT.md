# PROJECT_AUDIT.md — timbo studio Repository Audit (Stage 1)

**Audit Date:** 2026-11-29  
**Audit Scope:** Full read-only inspection of the repository prior to any redesign work. No application source files were modified during this audit.

---

## 1. Repository Architecture

### Framework, Build System & Package Manager
- **UI Framework:** React `19.3.1` (`^19.0.1` in `package.json`) with TypeScript `7.0.2`.
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` `4.3.5` + `tailwindcss` `4.3.5`) with CSS custom properties in `src/index.css` supporting two themes: **Emerald & Sage** (light default) and **Terminal & Cyber** (`.dark` / `[data-theme="dark"]`).
- **Build Tool:** Vite `8.4.0` (`@vitejs/plugin-react` `6.3.0`) configured in `vite.config.ts`.
- **Server Runtime (Dev & Production):** Express `4.22.3` (`server.ts`) executed via `tsx` (`4.23.15`) in development (`npm run dev`) and `node server.ts` in production (`npm start`).
- **Package Manager:** `bun.lock` is present alongside npm scripts in `package.json` (`dev`, `start`, `build`, `preview`, `clean`, `lint`).

### Entry Points, Routes & Page Structure
- **HTML Entry:** `index.html` mounts `<div id="root"></div>` and loads `/src/main.tsx` (imports `katex/dist/katex.min.css` and `src/index.css`).
- **Routing Architecture:** Single-page state-driven navigation in `src/App.tsx` (`section: 'home' | 'learn' | 'studio'`) with no URL router library. Initial section can be selected via query string (`?section=home|learn|studio` or `?autostart=1`).
- **Top-Level Views:**
  1. **Home (`src/components/HomeView.tsx`):** Preserved hero section (`"welcome to bench"`) + blended `HomeShowcaseVideo` (`src/components/HomeShowcaseVideos.tsx`).
  2. **Learn (`src/components/LearnView.tsx`):** Course catalog landing square + interactive course player for **Programming with Python** (`src/data/pythonCourse.ts`).
  3. **Studio (`src/components/StudioView.tsx`):** 3-pane computational workbench (tools sidebar, active tool canvas/IDE, collapsible `TimboAiPanel` assistant).
- **Navigation & Shell (`src/components/TopNav.tsx`, `src/App.tsx`):**
  - Sticky translucent top header (`52px` desktop) with `TimboLogo`, segmented 3-way nav (`Home | Learn | Studio`), and light/dark theme toggle (`Emerald` / `Terminal`).
  - Fixed mobile bottom tab bar (`54px`) for `Home`, `Learn`, `Studio`.
  - Global footer in `src/App.tsx` with secondary navigation buttons.

### Directory Map
- `src/components/` — Top-level views, navigation, logo, math renderer, showcase canvas, AI panel.
- `src/components/tools/` — 9 interactive STEM tools + `ToolRenderer.tsx` dispatcher.
- `src/data/` — `pythonCourse.ts` (active), `pythonCourse.test.ts`, and `syllabusCourses.ts` (tool metadata active; `SYLLABUS_COURSES` array currently unmounted).
- `src/utils/` — Pure algorithmic/math engines (`mathEngine.ts`, `graphAlgorithms.ts`, `sortingAlgorithms.ts`, `codeRunner.ts`, `threeHelpers.ts`) and Node unit test suites (`*.test.ts`).
- `public/assets/aistudio/` — Brand logo PNG, hero background MP4, and user reference PNG.
- `src/assets/images/` — 8 JPG assets (currently unreferenced by active components, copied into `dist/src/assets` by Vite plugin).

---

## 2. Existing Features

### Active Features
1. **Home Showcase (`HomeView.tsx` + `HomeShowcaseVideos.tsx`):**
   - Full-bleed looping video hero with `"welcome to bench"` display headline.
   - Multi-chapter 2D HTML5 Canvas showcase cycling through double pendulum phase space, 3D scalar field contours, Dijkstra shortest-path tracing, and wave interference + equation steps.
2. **Learn — Programming with Python (`LearnView.tsx` + `pythonCourse.ts`):**
   - Minimal single-square landing launcher with completion progress indicator (`localStorage` key `timbo_python_course_completed_v1`).
   - 3-column desktop / segmented mobile course player featuring 4 modules and 12 lessons (`Beginner`, `Core`, `Intermediate`, `Higher`), inline syntax examples, `Watch Out` mistake notes, `How It Runs` walkthroughs, practice challenges with hints/solutions, and a docked live **Python 3 Runner** (`CodeLabTool` with variable capture strip).
3. **Studio Workbench (`StudioView.tsx` + `src/components/tools/*`):**
   - **Mathematics:**
     - `CasCalculatorTool.tsx`: Symbolic derivative, simplify, matrix/complex evaluation (`mathjs`), KaTeX display, calculation tape.
     - `FunctionPlotter2DTool.tsx`: D3 2D curve plotter, secondary comparison curve `g(x)`, draggable tangent point + slope, Simpson definite integral shading.
     - `Surface3DTool.tsx`: Three.js WebGL `z = f(x, y)` height-colored surface mesh with wireframe toggle, OrbitControls, and collapsible dock.
   - **Physics:**
     - `Physics2DLabTool.tsx`: Matter.js rigid-body sandbox (`Sandbox`, `Projectile`, `Cradle`, `Ramp`, `Zero-G`), drag/drop shape spawning, pin pivots, distance links, gravity/restitution/speed sliders.
     - `WaveOpticsTool.tsx`: Pixel-buffer HTML5 Canvas wave interference simulator (`Double-Slit`, `Point Ripple`, `Standing Wave`).
     - `Physics3DTool.tsx`: Three.js 3D double pendulum apparatus and Keplerian orbital orrery with live RK4-style sub-stepped physics and software-WebGL throttling.
   - **Computer Science:**
     - `GraphTheoryTool.tsx`: Cytoscape.js interactive Tanzania city network with step-by-step Dijkstra, BFS, DFS, Prim's MST, plus custom node/edge creation.
     - `SortingVisualizerTool.tsx`: D3 bar-chart visualizer for QuickSort, MergeSort, InsertionSort, and BubbleSort with step delay and comparison/swap telemetry.
     - `CodeLabTool.tsx`: CodeMirror 6 IDE supporting Python 3 and C++ transpiled execution (`codeRunner.ts`) with loop step guards (`MAX_STEPS = 5000`), stdout, and variable state readout.
4. **AI Tutor Panel (`TimboAiPanel.tsx` + `server.ts`):**
   - Context-aware chat sidebar inside Studio posting workspace context to `POST /api/chat` (Gemini `gemini-4-hydrogen` or `gemini-3.1-flash-lite`), rendering LaTeX replies via `RichMathText` (`MathText.tsx`).

---

## 3. Files & Components Worth Preserving

### Explicitly Preserved Hero & Brand Assets (Must Not Be Replaced)
- **Existing Hero (`src/components/HomeView.tsx`, lines 17–59):**
  - **Markup:** `<section aria-label="Hero" ...>` containing `<video>`, radial theme-aware gradient scrim, `motion.div` (`motion/react`), and `<h1>` (`"welcome to bench"`).
  - **Hero Dependencies:**
    - `public/assets/aistudio/Untitled_Scene_11-29_08_14_30_da26b134_t5-8_7f4ae44b.mp4` (`2.3 MB` background video).
    - `motion` (`motion/react` `^12.23.24`) for entrance animation.
    - `src/index.css` typography (`font-display`, `--text-main`, `--border-subtle`, light/dark theme variables).
- **Official Logo (`src/components/TimboLogo.tsx` & `index.html`):**
  - `OFFICIAL_LOGO_URL = '/assets/aistudio/Code_Generated_Image_1__c6a7a0a8.png'` (`35 KB`).

### Core Computational & Course Assets to Preserve
- `src/utils/mathEngine.ts`, `src/utils/graphAlgorithms.ts`, `src/utils/sortingAlgorithms.ts`, `src/utils/codeRunner.ts`, `src/utils/threeHelpers.ts` (all verified by 17/17 passing unit tests).
- `src/components/tools/*` (all 9 interactive Studio tools and `ToolRenderer.tsx`).
- `src/components/MathText.tsx` (KaTeX + safe React markdown/math renderer).
- `src/data/pythonCourse.ts` (12-lesson Python curriculum) and `src/data/syllabusCourses.ts` (`STUDIO_TOOLS` and the rich `SYLLABUS_COURSES` catalog across CS, Mathematics, and Physics).
- `src/components/TopNav.tsx` and `src/index.css` theme tokens.

---

## 4. Design & Usability Problems

1. **Disconnection Between Learn and Subject Domains:** `LearnView.tsx` currently shows only a single square (`Programming with Python`), leaving **Mathematics** and **Physics** completely absent from the Learn catalog despite extensive syllabus courses (`SYLLABUS_COURSES`) and interactive Studio tools already existing in the repository.
2. **No Subject Grouping / Row Hierarchy in Learn:** As highlighted by the user's NotebookLM-style reference, courses need clean horizontal subject rows (**Computer Science** row, **Mathematics** row, **Physics** row) so learners can scan domains at a glance without clutter.
3. **CodeLab IDE State Sync Edge Case (`CodeLabTool.tsx`):** When switching languages (`Python 3` <-> `C++`) in Studio's standalone Code Lab (`switchLanguage`), the `useEffect` on `[language, isDark, compact]` recreates the CodeMirror `EditorView` with `code`, which works, whereas `initialCode` syncing (`[initialCode, language, syncNonce]`) will override `switchLanguage` if `initialCode` is passed as a fixed prop (e.g., when launched from a course preset with `codeSnippet`).
4. **Python Subset Limitations Not Surfaced to Learners (`codeRunner.ts`):** `transpilePythonSubset` does not support f-strings (`f"..."`), multi-line dictionary literals, tuple unpacking (`a, b = b, a`), or string membership (`ch in "aeiou"`), which can surprise learners experimenting freely in the Python 3 Runner without guidance or helpful transpiler messages.
5. **No Course-Level Filtering or Search in Studio/Learn:** `LearnView` lacks quick access to all domain courses, and the `Home` view offers no navigation link/CTA into `Learn` or `Studio` besides the top navbar.

---

## 5. Duplicated or Unnecessary Components

| Item | Status | Notes |
| --- | --- | --- |
| `src/components/CursorReactiveBench.tsx` | **Orphaned / Unused** | 297-line kinetic hero canvas from an earlier hero design; no longer imported anywhere. |
| `src/components/CourseDiagram.tsx` | **Orphaned / Unused** | 137-line SVG schematic diagram component built for `SYLLABUS_COURSES`; currently unimported. |
| `SYLLABUS_COURSES` in `src/data/syllabusCourses.ts` | **Unmounted Data** | 530 lines of structured CS, Physics, and Math courses with worked examples and Studio presets; not currently rendered anywhere in the UI. |
| `src/assets/images/*` (8 JPG files) | **Unused Assets** | Legacy hero/notebook/project JPGs no longer referenced in `src/`, yet copied verbatim into `dist/src/assets/` during production builds. |
| `public/assets/aistudio/show_60325843.png` | **Reference Image** | 808 KB user-uploaded screenshot stored in `public/assets/aistudio/`, shipped in `dist/` even though it is a design reference rather than an app asset. |
| `CourseConceptBlock` vs `CourseSection` | **Parallel Schemas** | `pythonCourse.ts` (`PythonLesson`) and `syllabusCourses.ts` (`SyllabusCourse`) define separate lesson data structures; unifying or supporting both cleanly in `LearnView` avoids rewriting existing content. |

---

## 6. Broken or Incomplete Features

1. **Mathematics & Physics Courses Unreachable in `Learn`:** `SYLLABUS_COURSES` contains 13 courses (5 CS, 4 Physics, 4 Math) with `studioPreset` launch configurations, `equations`, `workedExample`, and `diagramType`, plus `CourseDiagram.tsx`, none of which are wired into `LearnView.tsx` or `App.tsx` (`selectedCourseId` in `App.tsx` is only checked against `PYTHON_COURSE.id`).
2. **Broken `Home -> Course` / `Home -> Tool` Wiring:** `HomeViewProps` defines `onNavigate`, `onLaunchStudioTool`, and `onOpenCourse`, and `App.tsx` passes all three callbacks, yet `HomeView.tsx` ignores all of them (`({ isDark })`).
3. **AI Chat Silently Fails Without Backend (`TimboAiPanel.tsx`):** `TimboAiPanel` always renders in Studio and posts to `/api/chat`. Without Express running (e.g., static hosting / GitHub Pages) or without `GEMINI_API_KEY`, requests fail with a generic error or 404/HTML parse failure (`res.json()` throws `Unexpected token '<'` if an SPA fallback returns `index.html`).
4. **C++ Function Parsing Edge Case (`codeRunner.ts`):** `transpileCppSubset` matches single-line function headers and simple `vector`/`cout` patterns, but strips `//` comments globally (including inside string literals such as URLs) and lacks `std::` container method support beyond basic indexing.

---

## 7. Dependencies & Licenses

All direct `dependencies` and `devDependencies` verified from `package.json` and `node_modules/*/package.json`:

| Package | Installed Version | License | Role |
| --- | --- | --- | --- |
| `react` / `react-dom` | `19.3.1` | MIT | Core UI framework |
| `vite` | `8.4.0` | MIT | Dev bundler & production build |
| `@vitejs/plugin-react` | `6.3.0` | MIT | React JSX transform |
| `tailwindcss` / `@tailwindcss/vite` | `4.3.5` | MIT | Utility CSS engine |
| `autoprefixer` | `10.7.1` | MIT | CSS vendor prefixing |
| `typescript` | `7.0.2` | Apache-2.0 | Static type checking (`tsc --noEmit`) |
| `tsx` | `4.23.15` | MIT | TypeScript execution (`server.ts` & tests) |
| `esbuild` | `0.25.12` | MIT | JS/TS bundling & transpilation |
| `express` | `4.22.3` | MIT | HTTP server (`server.ts`) |
| `dotenv` | `17.4.2` | BSD-2-Clause | `.env` loader (`server.ts`) |
| `@google/genai` | `3.6.1` | Apache-2.0 | Server-side Gemini API SDK |
| `codemirror` | `6.0.2` | MIT | Code editor in `CodeLabTool` |
| `@codemirror/lang-python` | `6.2.1` | MIT | Python syntax highlighting |
| `@codemirror/lang-cpp` | `6.0.3` | MIT | C++ syntax highlighting |
| `@codemirror/theme-one-dark` | `6.1.3` | MIT | Dark editor theme |
| `cytoscape` | `3.35.0` | MIT | Graph theory network canvas |
| `d3` | `7.9.2` | ISC | 2D function plotting & sorting bar charts |
| `katex` | `0.19.1` | MIT | LaTeX math typesetting |
| `lucide-react` | `0.546.0` | ISC | UI icons |
| `mathjs` | `15.3.0` | Apache-2.0 | Symbolic CAS, derivatives, matrices |
| `matter-js` | `0.20.0` | MIT | 2D rigid-body physics engine |
| `motion` | `12.43.0` | MIT | Hero entrance animation (`motion/react`) |
| `three` | `0.187.0` | MIT | WebGL 3D surfaces, pendulum & orrery |
| `@types/*` (`cytoscape`, `d3`, `express`, `katex`, `matter-js`, `node`, `react`, `react-dom`, `three`) | current | MIT | TypeScript type definitions |

---

## 8. Server-Side Code, External APIs & Build/Deployment Risks

### Server & External API Inventory
- **`server.ts`:** Runs Express on `PORT || 3000`. Exposes:
  - `GET /api/health` -> `{ ok, hasGeminiKey }`
  - `POST /api/chat` -> Calls `@google/genai` using `process.env.GEMINI_API_KEY`.
- **Database / Auth:** None. Course completion state is stored locally in `localStorage`.
- **External Network Requests:**
  - Google Fonts `<link>` in `index.html` (`fonts.googleapis.com` / `fonts.gstatic.com`).
  - `/api/chat` calls from `TimboAiPanel.tsx` to Express backend -> Gemini API.

### Build Verification Results (Executed 2026-11-29)
- **`npm run build` (`vite build`):** **SUCCEEDED** in `2.31s` (`3212` modules transformed, `dist/` produced).
  - **Warning 1:** Vite warns about `__dirname` in `vite.config.ts:22` under future native configLoader (`use import.meta.dirname`).
  - **Warning 2:** Single large JS chunk `dist/assets/index-Btbo6Iyl.js` (`3,395.37 kB` raw / `1,003.32 kB` gzipped) because `three`, `mathjs`, `d3`, `cytoscape`, `matter-js`, `codemirror`, and `katex` are all eagerly bundled rather than code-split.
- **`npm run lint` (`tsc --noEmit`):** **SUCCEEDED** with 0 errors.
- **Unit Tests (`npx --yes tsx --test src/utils/*.test.ts src/data/*.test.ts`):** **17/17 PASSED**.

### GitHub Pages Compatibility Risks
1. **Absolute Root Asset Paths (`base` not set):** `vite.config.ts` does not configure `base`, and components reference `/assets/aistudio/...` directly. On a GitHub Pages project URL (`https://<user>.github.io/<repo>/`), root-leading `/` paths 404. Fix later with relative `base: './'` (or configurable `VITE_BASE_PATH`) and `import.meta.env.BASE_URL`-prefixed asset URLs.
2. **Backend Dependency for `timbo ai` (`POST /api/chat`):** GitHub Pages serves static files only and cannot run `server.ts` or inject `GEMINI_API_KEY`. On GitHub Pages, `TimboAiPanel.tsx` must detect unavailable `/api/health` (or non-JSON 404 response) cleanly without throwing uncaught JSON parse errors and keep the rest of the static STEM workbench 100% functional.
3. **Production Server Script vs Static Output (`start`):** Keep `"build": "vite build"` producing a self-contained static `dist/` folder, and avoid introducing any hard requirement on `server.ts` for core `Home`, `Learn`, or `Studio` workflows.
4. **Bundle & Static Payload Size:** `dist/assets/index-*.js` is `3.4 MB`, plus `dist/src/assets/` duplicates unused JPGs (`copy-unbundled-src-assets`) and `dist/assets/aistudio/show_60325843.png` (`808 KB` design reference) is included in `public/`. Lazy-loading heavy Studio tools (`React.lazy`) and removing unused reference/legacy images later will significantly shrink GitHub Pages load times.

---

## 9. Recommendation for the Redesign

1. **Preserve the Identity & Hero Intact:** Keep `TimboLogo` (`Code_Generated_Image_1__c6a7a0a8.png`), the `Emerald & Sage` / `Terminal & Cyber` dual theme palette, `TopNav`, and the exact `<section aria-label="Hero">` (`"welcome to bench"` + looping MP4 + `HomeShowcaseVideo`) in `HomeView.tsx`.
2. **Reorganize `Learn` into Subject-Specific Horizontal Rows (per Reference Screenshot):**
   - Structure the `Learn` landing page into three clean, scannable rows stacked vertically with crisp section headers and square/near-square rounded course cards:
     1. **Computer Science** row (featuring the 12-lesson **Programming with Python** interactive course plus C++, Cybersecurity & Applied Cryptography, AI & Graph Search, and Database/Algorithm Complexity from `SYLLABUS_COURSES`).
     2. **Mathematics** row (Calculus: Differentiation & Integrals, Vectors/Matrices & 3D Geometry, Coordinate Geometry & Conics, Probability & Combinatorics).
     3. **Physics** row (Mechanics & Projectiles, Waves/Optics & Interference, Gravitation & 3D Orbital Dynamics, Electromagnetism & Circuit Analysis).
   - Keep each course card minimalist like the reference (clean domain icon, concise title, subtle module/lesson metadata, optional completion indicator), opening into a dedicated interactive lesson reader paired with its live embedded workbench tool (`CodeLabTool`, `FunctionPlotter2DTool`, `Surface3DTool`, `Physics2DLabTool`, `WaveOpticsTool`, `Physics3DTool`, `GraphTheoryTool`, `SortingVisualizerTool`, `CasCalculatorTool`, and `CourseDiagram`).
3. **Ensure 100% Static / GitHub Pages Compatibility:**
   - Replace hardcoded `/assets/...` lookups with `import.meta.env.BASE_URL`-aware helpers and configure Vite `base` cleanly.
   - Make `TimboAiPanel` probe `/api/health` safely and degrade gracefully when hosted statically on GitHub Pages without a backend.
   - Code-split heavy Studio modules (`React.lazy` + `Suspense`) and prune orphaned files (`CursorReactiveBench.tsx`, unused `src/assets/images/*`, and reference-only `show_60325843.png`) in the cleanup stage.
