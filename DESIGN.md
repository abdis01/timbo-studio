---
version: alpha
name: timbo studio
description: A calm, precise Mathematics, Physics, and Computer Science study and simulation workbench grounded in the timbo studio forest-green mark and warm desk-bench hero.
colors:
  ground: "#F4F7F5"          # Cool paper with subtle forest-sage undertone (Light)
  surface: "#FFFFFF"         # Crisp drafting sheet surface (Light)
  elevated: "#E9F0EC"        # Quiet sage recess for inactive tabs and tool wells (Light)
  ink: "#0F241B"             # Deep botanical charcoal ink (15.11:1 on ground)
  muted: "#3D5A4E"           # Secondary technical ink (7.03:1 on ground)
  brand: "#1F6B36"           # Official logo forest green (source of truth; 6.06:1 on ground)
  signal: "#C2410C"          # Warm walnut-amber CTA accent from hero desk lamp/wood (5.18:1 w/ #FFFFFF)
  groundDark: "#111715"      # Acoustic-panel slate charcoal from hero backdrop (Dark)
  surfaceDark: "#17201D"     # Matte workbench card surface (Dark)
  elevatedDark: "#1F2B27"    # Elevated control/drawer surface (Dark)
  inkDark: "#EAF0EC"         # Off-white drafting ink (15.70:1 on groundDark)
  mutedDark: "#96ABA0"       # Secondary slate-sage ink (6.84:1 on surfaceDark)
  brandDark: "#34D399"       # Luminous emerald-sage for dark-mode math/code active lines (8.66:1)
  signalDark: "#FB923C"      # Warm amber signal for dark-mode CTAs & active tab highlights (8.19:1 w/ #0D1512)
typography:
  display:
    fontFamily: "'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif"
    fontSize: "clamp(2.6rem, 6.8vw, 5.6rem)"
    fontWeight: 700
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif"
    fontSize: "15px"
    lineHeight: 1.6
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontVariantNumeric: "tabular-nums"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  unit: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
---

# DESIGN.md — timbo studio Design Specification (Stage 2)

> **Contract Scope:** This specification is the single source of truth for **timbo studio** across `Home`, `Learn`, and `Studio`. It synthesizes the existing brand assets (`TimboLogo` and the `"welcome to bench"` video hero), `PROJECT_AUDIT.md`, the `avoid-ai-design` audit/scanner workflow, and `frontend-design-deslop` craft principles. No source code is modified in Stage 2; Stage 3+ implementation must conform strictly to these tokens and rules.

---

## Reference Audit & Scanner Baseline

Prior to defining this specification, two external anti-slop references were inspected outside production source code:
1. **`funboy322/avoid-ai-design`** (`README.md`, `SKILL.md`, `LICENSE` [MIT], `references/ai-tells-catalog.md`, `references/aesthetic-directions.md`, `references/design-md-template.md`, and `scripts/detect.mjs` v0.5.0): Defines the P0/P1/P2 severity triage, second-order default catalog (`SD1`–`SD9`), design-system drift prevention (`X1`), and `detect` / `rewrite` workflow.
2. **`samber/cc-skills` (`frontend-design-deslop`)**: Reinforces strategy-first commitment, full interactive state matrices, single shadow/edge discipline, designed dark mode (never inverted pure black/white), WCAG 2.2 AA gating, and `prefers-reduced-motion` compliance.

### `avoid-ai-design` Scanner Run Results (`src/` + `index.html`, 37 files)

Running `node scripts/detect.mjs` against the current codebase produced **22 findings (0 P0, 5 P1, 17 P2)**:

| Rule | Sev | Occurrences | Triage & Action for Stage 3+ |
| --- | --- | --- | --- |
| **I3** | P1 | `LearnView.tsx:10` (`ArrowRight`, `Check`, `CheckCircle2`, `Sparkles`) | **True Positive.** Remove `Sparkles` from non-AI UI and drop decorative trailing `ArrowRight` from standard buttons unless indicating directional navigation/stepping. |
| **K3** | P1 | `LearnView.tsx:420`, `src/index.css:124-139` (`backdrop-filter: blur`) | **True Positive.** Restrict `backdrop-filter` blur strictly to layered chrome (`TopNav` header, mobile bottom bar, modal/drawer backdrops) — remove `backdrop-blur` from flat cards and sidebars so content surfaces stay crisp and fast. |
| **SD4** | P1 | `LearnView.tsx` (6 lines: tracked `uppercase tracking-wider`) | **True Positive.** Replace tracked ALL-CAPS eyebrows (`BEGINNER -> HIGHER`, `EXAMPLE`, etc.) with clean sentence-case or title-case labels in the body face. |
| **SD2** | P1 | `src/index.css:1` (`#09100E` + `#22C55E` dark theme) | **True Positive.** Shift dark ground from `#09100E` (near-black hacker cluster) to `#111715` acoustic-panel charcoal with `#17201D` matte surfaces and balanced forest-sage + warm walnut-amber roles. |
| **SD4m** | P2 | `LearnView`, `TimboAiPanel`, `CasCalculatorTool`, `CodeLabTool`, `FunctionPlotter2DTool`, `GraphTheoryTool`, `Surface3DTool` | **Mixed / Selective.** Keep `JetBrains Mono` (`tabular-nums`) for live coordinates, numeric readouts, code, matrix cells, and algorithm step counters; convert prose labels and filter tags back to `Plus Jakarta Sans`. |
| **SD4d** | P2 | `HomeShowcaseVideos.tsx`, `pythonCourse.ts`, `syllabusCourses.ts` (`A · B · C` strings) | **True Positive (in UI chrome).** Avoid decorative dot-joined metadata chains in visible cards; keep card sub-metadata to one concise item (e.g., `12 lessons` or library name), or separate cleanly with spacing. |
| **SD8** | P2 | `CursorReactiveBench.tsx`, `HomeShowcaseVideos.tsx`, `GraphTheoryTool.tsx`, `Physics3DTool.tsx`, `Surface3DTool.tsx`, `src/index.css` | **False Positive (Intentional Brand Exception).** Forest/emerald green is NOT a purple-avoiding fallback here — it comes directly from the user's official logo (`#1F6B36`) and hero character shirt. Keep brand green intentionally and pair it with warm walnut-amber (`#C2410C` / `#FB923C`) so the palette does two clear jobs. |
| **M4** | P2 | `syllabusCourses.ts:355` (text match in course copy, not CSS) | **False Positive.** Scanner matched the word `"elastic"` inside a Physics collision syllabus description (`"elastic and inelastic collisions"`). Ignore. |

---

## 1. Design Philosophy

- **Artifact Identity:** **timbo studio** is a focused Mathematics, Physics, and Computer Science study desk and computational workbench (`Home` showcase, `Learn` structured curriculum, `Studio` live simulation & CAS tools).
- **Aesthetic Essence:** *Drafting-table precision meets an acoustic evening study desk.*
- **Core Principles:**
  1. **Subject-First Restraint:** Equations, plots, 3D fields, physical systems, and executable code are the visual centerpieces — never decorative cards, fake dashboards, or promotional chrome.
  2. **Brand Continuity:** Every surface and token derives from the two locked brand artifacts: the crisp `#1F6B36` forest-green line-art logo and the `"welcome to bench"` studio desk video hero.
  3. **One System Across All Three Modes:** `Home`, `Learn`, and `Studio` share identical spacing rhythm, surface rules, radius scale, type hierarchy, and theme tokens so switching tabs feels like changing rooms in the same studio rather than visiting three different apps.
  4. **60 / 30 / 10 Palette Discipline:** 60% calm paper/acoustic-charcoal neutral grounds, 30% matte elevated surfaces and structural forest-sage ink/borders, 10% warm walnut-amber signal strictly reserved for primary actions and active location.

---

## 2. Colour Tokens (Derived from Existing Logo & Hero)

### Brand Origin
- **Official Logo (`public/assets/aistudio/Code_Generated_Image_1__c6a7a0a8.png`):** Crisp deep forest green (`#1F6B36`) character line-art on clean white. This anchors the primary brand hue and structural green accents.
- **Hero Video (`public/assets/aistudio/Untitled_Scene_11-29_08_14_30_da26b134_t5-8_7f4ae44b.mp4`):** Green shirt + khaki/wood desk + warm tungsten/walnut highlights + charcoal acoustic wall panels + evening slate sky outside the window. This anchors the warm walnut-amber CTA signal (`#C2410C` / `#FB923C`) and the charcoal-slate dark workspace (`#111715` / `#17201D`).

> **Hero & Logo Lock:** Neither the logo file nor `<section aria-label="Hero">` (`"welcome to bench"` + looping MP4) may be replaced or recolored away from the brand source of truth.

### Light Theme — *Drafting Paper & Forest Ink* (Default)

| Token | Value | Role | Contrast Verified |
| --- | --- | --- | --- |
| `--bg-base` | `#F4F7F5` | Primary page canvas (cool drafting paper with slight sage tint) | — |
| `--bg-surface` | `#FFFFFF` | Primary cards, course readers, tool panels (opaque crisp sheet) | — |
| `--bg-elevated` | `#E9F0EC` | Segmented nav tracks, code/diagram wells, recessed controls | — |
| `--bg-glass` | `rgba(244, 247, 245, 0.86)` | Sticky header & mobile bottom bar only (layered over scroll) | — |
| `--text-main` | `#0F241B` | Primary headings, body prose, equations, active labels | **15.11:1** on `--bg-base` / **16.30:1** on `#FFFFFF` |
| `--text-muted` | `#3D5A4E` | Secondary descriptions, lesson counts, axis ticks, helper text | **7.03:1** on `--bg-base` / **7.58:1** on `#FFFFFF` |
| `--color-primary` | `#1F6B36` | Official logo green: structural badges, math/code accents, completion checkmarks | **6.06:1** on `--bg-base` / **6.53:1** on `#FFFFFF` |
| `--color-primary-hover` | `#165329` | Hover/pressed state for secondary forest actions | **9.12:1** on `#FFFFFF` |
| `--color-secondary` | `#DCF0E4` | Soft sage wash for completed lesson markers & domain tags | — |
| `--color-accent` | `#0E9F6E` | Chart curves, graph highlights, secondary telemetry lines (non-text / large UI) | — |
| `--color-cta` | `#C2410C` | **Single Signal Accent:** Primary CTA fill & active nav indicator (replaces low-contrast `#F97316` on white) | **5.18:1** with `#FFFFFF` text (AA Pass) |
| `--color-cta-hover` | `#9A3412` | Hover state for primary CTA buttons | **7.31:1** with `#FFFFFF` text |
| `--color-cta-soft` | `rgba(194, 65, 12, 0.10)` | Active sidebar item / selected tool tint | — |
| `--border-subtle` | `rgba(15, 36, 27, 0.10)` | `1px` crisp structural borders | — |
| `--border-strong` | `rgba(15, 36, 27, 0.18)` | Hover/focused border emphasis | — |

### Dark Theme — *Acoustic Studio & Warm Walnut* (`.dark` / `[data-theme="dark"]`)

Designed intentionally for low-glare evening study (not an inverted light palette and not pure `#000000` or `#09100E` terminal green-on-black):

| Token | Value | Role | Contrast Verified |
| --- | --- | --- | --- |
| `--bg-base` | `#111715` | Acoustic-panel charcoal page ground | — |
| `--bg-surface` | `#17201D` | Workbench cards, editor frames, course panels (stepped lightness) | — |
| `--bg-elevated` | `#1F2B27` | Segmented controls, recessed input wells, hover fills | — |
| `--bg-glass` | `rgba(17, 23, 21, 0.86)` | Sticky header & mobile bottom bar only | — |
| `--text-main` | `#EAF0EC` | Off-white drafting ink (never harsh `#FFFFFF`) | **15.70:1** on `--bg-base` / **14.39:1** on `--bg-surface` |
| `--text-muted` | `#96ABA0` | Secondary metadata, hints, inactive nav labels | **7.62:1** on `--bg-base` / **6.84:1** on `--bg-surface` |
| `--color-primary` | `#34D399` | Desaturated sage-emerald for dark-mode active math curves & checks | **8.66:1** on `--bg-surface` |
| `--color-primary-hover` | `#6EE7B7` | Hover highlight for forest-sage text links | — |
| `--color-secondary` | `#163026` | Muted forest wash for completion states | — |
| `--color-accent` | `#2DD4BF` | Secondary plot series `g(x)` & vector overlays | — |
| `--color-cta` | `#FB923C` | Primary CTA fill (paired with `#0D1512` dark ink) & active indicator text | **8.19:1** (`#0D1512` on `#FB923C`) / **7.35:1** on `--bg-surface` |
| `--color-cta-hover` | `#FDBA74` | Hover state for primary dark CTA | **10.99:1** with `#0D1512` ink |
| `--color-cta-soft` | `rgba(251, 146, 60, 0.14)` | Active tool highlight background | — |
| `--border-subtle` | `rgba(234, 240, 236, 0.10)` | `1px` crisp surface divider | — |
| `--border-strong` | `rgba(234, 240, 236, 0.20)` | Input & hover border emphasis | — |

### Semantic Status & Domain Roles (Never Color-Only; Always Paired with Icon/Text)

| Role | Light Ink / Fill | Dark Ink / Fill | Usage |
| --- | --- | --- | --- |
| **Success** | `#15803D` / `#DCFCE7` (**5.02:1**) | `#4ADE80` / `rgba(74, 222, 128, 0.14)` | Lesson completed, code run succeeded, valid formula |
| **Warning** | `#B45309` / `#FEF3C7` (**5.02:1**) | `#FBBF24` / `rgba(251, 191, 36, 0.14)` | Watch-out blocks, Python subset notices, static-host AI offline notice |
| **Error** | `#B91C1C` / `#FEE2E2` (**6.47:1**) | `#F87171` / `rgba(248, 113, 113, 0.14)` | Transpiler/syntax error, invalid math expression |
| **Domain: Computer Science** | `#1F6B36` (Logo Forest) | `#34D399` | Subtle icon tint on CS row & tools |
| **Domain: Mathematics** | `#0369A1` (Drafting Cobalt, **5.93:1**) | `#38BDF8` (**7.78:1**) | Subtle icon tint on Mathematics row & tools |
| **Domain: Physics** | `#C2410C` (Walnut Amber, **5.18:1**) | `#FB923C` | Subtle icon tint on Physics row & tools |

---

## 3. Typography & Hierarchy

### Font Families (3 Distinct Roles, Preserved)
1. **Display (`--font-display`):** `'Bricolage Grotesque', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif` — reserved strictly for page titles, hero `"welcome to bench"`, section headers, and course card titles.
2. **Body & UI (`--font-body`):** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif` — all prose, navigation, buttons, form labels, and metadata labels.
3. **Technical / Code / Numerals (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` with `font-variant-numeric: tabular-nums` — reserved strictly for code editors, terminal stdout, matrix/coordinate readouts, numeric table columns, and live simulation counters (not decorative UI labels).
4. **Mathematical Notation:** `KaTeX` (`1.03em` inline, `0.65rem 0` block display) inheriting surrounding ink color.

### Type Scale (1.25 Major Third Modular Rhythm)

| Level | Size | Weight | Line Height | Tracking | Role |
| --- | --- | --- | --- | --- | --- |
| **Hero Display** | `clamp(2.6rem, 6.8vw, 5.6rem)` | `700` | `1.03` | `-0.025em` | `"welcome to bench"` only |
| **Page Title (`H1`)** | `28px` (`1.75rem`) / `32px` desktop | `700` | `1.15` | `-0.022em` | Section landing headings (`Learn`) |
| **Row / Section (`H2`)** | `20px` (`1.25rem`) | `600` | `1.25` | `-0.018em` | Subject row headings (`Computer Science`, `Mathematics`, `Physics`) & lesson titles |
| **Card / Panel (`H3`)** | `16px` (`1rem`) | `600` | `1.3` | `-0.012em` | Course card titles, active Studio tool title |
| **Body Prose** | `15px` (`0.9375rem`) | `400` | `1.6` | `-0.008em` | Lesson explanations (constrained to `62ch`–`68ch` max measure) |
| **UI Control / Label** | `13px` (`0.8125rem`) | `500`–`600` | `1.35` | `-0.005em` | Nav tabs, buttons, sidebar tool rows, form labels (sentence case) |
| **Caption / Meta** | `12px` (`0.75rem`) | `500` | `1.35` | `0` | Course counts (`12 lessons`), library names, timestamps |
| **Code / Readout** | `13px` (`0.8125rem`) | `400`–`500` | `1.55` | `0` | Python/C++ blocks, coordinates, stdout (`tabular-nums`) |

### Copy & Hierarchy Rules
- **No decorative uppercase eyebrows:** Replace `text-[11px] uppercase tracking-wider` labels with clear `12px`–`13px` sentence-case metadata.
- **No middle-dot meta chains (`SD4d`):** Each card displays at most two scannable metadata lines or clean inline spacing without `A · B · C` concatenation.
- **Concise editorial discipline:** Every card and panel header answers *what it is* in <= 6 words; lesson explanations stay focused and worked-example driven.

---

## 4. Spacing Scale

Built on a strict **`4px` base unit** with relationship-aware rhythm (tight within a component group, generous between independent regions):

| Token | Value | Usage |
| --- | --- | --- |
| `--space-1` | `4px` | Icon-to-label tight inline gaps, compact stack gaps |
| `--space-2` | `8px` | Related control pairs, input-to-label gap, button bar gaps |
| `--space-3` | `12px` | Inner sidebar item padding, compact Studio toolbar spacing |
| `--space-4` | `16px` | Standard card padding (`Learn` row cards, tool subpanels), grid column gaps |
| `--space-5` | `20px` | Desktop workbench outer padding, modal/drawer padding |
| `--space-6` | `24px` | Standard lesson reader card padding, section vertical gaps |
| `--space-8` | `32px` | Separation between subject rows in `Learn` (`Computer Science` -> `Mathematics` -> `Physics`) |
| `--space-12` | `48px` | Major page top/bottom breathing room on landing views |

### Container Widths
- **Top Navigation & Studio Workbench:** `max-width: 1440px` (`px-4 sm:px-6`).
- **Home Showcase & Learn Catalog:** `max-width: 1280px` (`px-4 sm:px-6`).
- **Lesson Reading Column:** `max-width: 68ch` inside the 3-column desktop reader so mathematical derivations and Python explanations remain comfortably readable.

---

## 5. Border & Surface Rules

To eliminate visual noise, glassmorphism overuse (`K3`), and stacked hairline+shadow clutter:

1. **Two Standardized Radii (+ Pill for Toggle Thumbs Only):**
   - `--radius-control: 8px` — buttons, inputs, tabs, code snippets, compact chips/badges.
   - `--radius-surface: 14px` — course cards, Studio sidebars, workbench panels, drawers, modals. *(Never mix `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-[9px]` randomly, and avoid `>16px` blob-rounding on standard cards).*
2. **Flat-First Elevation (Border OR Elevation, Not Both Stacked):**
   - **Standard Content Cards, Sidebars & Code Wells:** Opaque `--bg-surface` or `--bg-elevated` with a crisp `1px solid var(--border-subtle)` and **zero drop shadow** (`box-shadow: none`). Hover state strengthens border to `--border-strong` and subtly shifts background tone.
   - **Layered Chrome Only (`TopNav`, Mobile Bottom Bar, Slide-Over Drawers, Popovers):** Uses `var(--bg-glass)` with `backdrop-filter: blur(16px)` and `1px solid var(--border-subtle)` — because these sit directly over scrolling content.
   - **Floating Overlays (Drawers / Dialogs):** Uses `var(--shadow-sheet)` (`0 16px 40px rgba(15, 36, 27, 0.14)` light / `0 20px 48px rgba(0, 0, 0, 0.45)` dark) paired with `--bg-surface`.
3. **No Decorative Blobs or Ambient Glows:** Remove arbitrary corner radial glow overlays inside course cards and body background radial washes that serve no informational purpose. Reserve subtle scrims solely for Hero video legibility.

---

## 6. Button & Input Rules

### Button Hierarchy (Ranked by Importance, Not Colored by Meaning)

| Variant | Visual Spec | Usage Rule |
| --- | --- | --- |
| **Primary (`btn-primary`)** | Fill `--color-cta`, text `#FFFFFF` (Light) / `#0D1512` (Dark), `min-height: 40px` (`44px` on primary mobile CTAs), `radius: 8px`, `font-weight: 600`, no shadow bloom | **Max 1 per visible toolbar or card.** Reserved for the main action: `Run Code`, `Start Course`, `Open in Studio`, `Complete & Next`. |
| **Secondary (`btn-secondary`)** | Fill `--bg-surface` or `--bg-elevated`, `1px solid var(--border-subtle)`, text `--text-main`, `min-height: 36px`–`40px`, `radius: 8px` | Supporting controls: `Reset`, `Copy`, `Show Hint`, `Theme Toggle`, sidebar toggles. |
| **Ghost / Nav (`btn-ghost`)** | Transparent fill, hover fill `--bg-elevated`, text `--text-muted` (hover `--text-main`), `min-height: 36px`, `radius: 8px` | Back links, syllabus lesson rows, collapse icons, footer links. |
| **Destructive (`btn-danger`)** | Only shown for explicit delete/clear actions (e.g., `Clear Graph` / `Clear Tape`) using error border + semantic error ink on secondary surface. |

- **No decorative arrows (`CP3`):** Do not append `ArrowRight` to `Start Course` / `Continue` buttons; use directional icons only for explicit pagination (`Previous` / `Next`) or external panel handoff (`Open in Studio`).

### Inputs, Selects & Sliders
- **Height & Padding:** Minimum `36px` height (`40px` on mobile touch contexts), `px-3`, `radius: 8px`, `1px solid var(--border-subtle)` on `--bg-base` / `--bg-surface`.
- **Real Labels:** Every `<input>`, `<select>`, and `<textarea>` must have a visible `<label>` or unambiguous `aria-label` (never rely on `placeholder` alone as the label).
- **Focus Ring:** Crisp `2px solid var(--color-cta)` with `2px` offset on `:focus-visible` across all themes.
- **Range Sliders:** Native `<input type="range">` using `accent-color: var(--color-cta)` paired with right-aligned `tabular-nums` value readout (`font-mono`).

---

## 7. Navigation Design

### Global Shell (`TopNav` + Footer) — Preserved
- **Header (`52px` desktop, `48px` mobile):** Left = `TimboLogo` (`24px`) + `timbo studio` home button; Center = 3-item segmented control (`Home | Learn | Studio`); Right = single Theme Switch (`Emerald` / `Terminal`).
- **Mobile Bottom Bar (`< 768px`):** Fixed `54px` + `safe-area-inset-bottom` 3-tab switcher (`Home`, `Learn`, `Studio`).
- **Footer:** Compact single-row bar (`Home · Learn · Studio` buttons + `timbo studio` caption, no bloated 4-column marketing links).

### `Learn` Navigation Architecture (NotebookLM-Inspired Subject Rows)
Following the user's reference layout (`show_60325843.png`) and Stage 1 audit findings, the `Learn` landing page transitions from a lone card to **three vertically stacked subject sections**, each displaying a clean horizontal row of **near-square matte cards (`~220px–240px` wide, `14px` radius)**:

1. **Row 1 — Computer Science:**
   - Lead card: **Programming with Python** (12-lesson flagship interactive course + live completion progress).
   - Companion cards from `SYLLABUS_COURSES`: **C++ Algorithms & Memory**, **Applied Cryptography & Security**, **Search Algorithms & AI Graphs**, **Relational Data & Complexity**.
2. **Row 2 — Mathematics:**
   - **Calculus: Differentiation & Integrals**, **Vectors, Matrices & 3D Geometry**, **Coordinate Geometry & Conics**, **Probability & Combinatorics**.
3. **Row 3 — Physics:**
   - **Mechanics & Projectile Motion**, **Waves, Sound & Optics**, **Gravitation & Orbital Dynamics**, **Electromagnetism & Circuits**.

- **Card Anatomy (Minimalist, Max 3 Data Points):**
  1. Compact `36px` domain-tinted icon mark (`1.75px` uniform Lucide stroke, no nested glowing circle).
  2. Concise course title (`H3`, max 2 lines).
  3. Subtle single footer line: lesson/topic count (`12 lessons` or `4 sections`) + subtle completion indicator (`3/12` or checkmark) when started.
- **Row Interaction:** Desktop displays crisp horizontal scrolling/grid rows (`overflow-x: auto` with subtle scroll snap on narrow viewports or 4–5 column grid on wide screens) with a concise section header (`Computer Science`, `Mathematics`, `Physics`) and optional course count. Clicking any card opens the dedicated course workspace with a persistent **Back to Courses** breadcrumb in the top sub-header.

### `Studio` Navigation Architecture — Preserved & Refined
- **Desktop (`>= 1024px`):** Collapsible left `Tools` sidebar (`228px`, grouped cleanly under `Mathematics`, `Physics`, `Computer Science`), fluid center computational workbench, collapsible right `timbo ai` drawer (`320px`).
- **Mobile / Tablet (`< 1024px`):** Single compact top bar (`Tools` drawer trigger | active tool title | `timbo ai` drawer trigger) opening slide-over sheets (`max-w-[340px]`), never stacking full sidebars vertically above the canvas.

---

## 8. Component States

Every interactive element must explicitly style and handle all applicable states:

| State | Rule |
| --- | --- |
| **Default** | Clean resting contrast (`>= 4.5:1`), `1px` border on structural surfaces, zero glow. |
| **Hover** | Desktop pointer only (`@media (hover: hover)`): subtle tint shift (`--bg-elevated`), border `--border-strong`, primary button shifts to `--color-cta-hover` (`150ms ease-out`). No dramatic vertical jumps (`>1px`) or card scaling. |
| **Focus-Visible** | `outline: 2px solid var(--color-cta); outline-offset: 2px;` — never removed (`outline-none`) without replacement. |
| **Active / Pressed** | Subtle tone deepen; primary button `transform: scale(0.985)` (`100ms`). |
| **Selected / Current** | `aria-current="page"` or `aria-current="true"`, `--color-cta-soft` background + `1px solid var(--color-cta)` border + `--color-cta` label (paired with bold weight or check icon, never color alone). |
| **Disabled** | `opacity: 0.48`, `cursor: not-allowed`, hover transforms suppressed. |
| **Loading** | Inline spinner/status text inside the active button (`Running...`) or skeleton frame matching the lazy-loaded Studio tool height (prevents layout shift). |
| **Empty** | Clear single-line prompt + direct action (e.g., `"No tools match 'xyz'"` + `Clear filter` button). |
| **Error / Offline** | Semantic error container (`1px solid` + semantic icon + human explanation + recovery action). Specifically for `TimboAiPanel`: probe `/api/health` cleanly and display a calm `"Offline mode — AI chat requires local server with GEMINI_API_KEY"` notice on static hosts like GitHub Pages instead of throwing a JSON error. |

---

## 9. Interaction & Animation Rules

1. **Preserve the Hero Entrance:** Keep `HomeView`'s `<video>` backdrop and subtle single entrance (`opacity: 0 -> 1, y: 10 -> 0`, `500ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
2. **Communicative Motion Only:** Animate only `transform` and `opacity` (never `width`, `height`, `top`, `left`, or `padding`).
3. **Timing Scale:**
   - Micro-feedback (button hover, tab switch, checkbox toggle): `140ms–180ms` `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-out`).
   - Drawer / sheet slide-over: `220ms–260ms` `cubic-bezier(0.16, 1, 0.3, 1)`.
   - Zero bounce / elastic spring overshoots (`M4` banned).
4. **High-Frequency & Canvas Discipline:**
   - Never animate hover/entrance transitions on individual graph nodes, sorting bars, or numeric telemetry ticks during active simulation loops.
   - Preserve `Three.js` software-WebGL throttling (`Physics3DTool`, `Surface3DTool`) and pause offscreen canvas loops (`IntersectionObserver` / tab visibility).
5. **Reduced Motion:** Honor `@media (prefers-reduced-motion: reduce)` globally and via Motion (`useReducedMotion()`), disabling transitions and auto-advancing showcase motion when requested.

---

## 10. Responsive Behaviour

| Breakpoint | Shell & Nav | `Home` | `Learn` | `Studio` |
| --- | --- | --- | --- | --- |
| **Mobile (`< 768px`, e.g. `390px`)** | `48px` header (logo + theme switch) + fixed `54px` bottom tab bar (`Home / Learn / Studio`); `pb-20` on `<main>` | Hero `min-h-[52vh]`, canvas aspect-fitted with zero horizontal overflow | Vertical stack of 3 subject sections; each row scrolls smoothly horizontally (`snap-x`, `210px` cards, peek of next card) | Top utility bar (`Tools` / `Name` / `timbo ai`) + full-width canvas + slide-over sheets; `Course` / `Code` segmented switcher inside Learn player |
| **Tablet (`768px–1023px`)** | Sticky `52px` header with centered 3-tab control; bottom bar hidden | Hero `min-h-[60vh]` | 3 subject rows with horizontal scroll or 3-col wrap | Full-width tool canvas + drawer sheets |
| **Desktop (`>= 1024px`, `1280px–1440px`)** | Sticky `52px` header (`max-w-[1440px]`) | Hero `min-h-[70vh]`, centered `1220px` showcase | 3 subject rows (`max-w-[1280px]`): clean horizontal rows (`grid-cols-4` / horizontal track with scroll controls if >4 items); 3-column Python/Course workspace (`256px` syllabus \| fluid lesson \| `440px–470px` live IDE/tool) | 3-pane workbench (`228px` tools \| fluid tool \| `320px` `timbo ai` drawer), zero page-level horizontal scroll |

---

## 11. Accessibility Requirements (WCAG 2.2 AA Pass/Fail Gate)

1. **Contrast:** Every text/background and interactive UI boundary meets WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text >= 24px / 18.67px bold and UI borders/icons). Light CTA `#C2410C` + `#FFFFFF` (`5.18:1`) and Dark CTA `#FB923C` + `#0D1512` (`8.19:1`) enforce compliance across both themes.
2. **Keyboard Operability:**
   - Full `Tab` / `Shift+Tab` traversal across top nav, course cards, syllabus accordion/lessons, Studio tools, and drawer close buttons.
   - `Escape` closes mobile drawers (`Tools`, `timbo ai`, `Course Outline`).
   - Focus moves cleanly into opened slide-over drawers and returns to the trigger button on close.
3. **Target Sizes:** Minimum `36px × 36px` for desktop toolbar buttons and `44px × 44px` for mobile primary actions and bottom nav tabs.
4. **Semantic Landmarks & Headings:** One `<h1>` per active view, sequential `<h2>`/`<h3>` hierarchy, `<main>`, `<header>`, `<nav aria-label="...">`, `<aside>`, `<section aria-label="...">`.
5. **Canvases, Diagrams & Math:**
   - Every `<canvas>` simulation and `<svg>` schematic carries descriptive `aria-label` or `role="img"` + accessible title (while decorative video/scrims stay `aria-hidden="true"`).
   - Live code execution stdout and error panels use `aria-live="polite"`.
6. **Color Independence:** Completion, error, warning, and active tab states always pair color with iconography, weight, border, or explicit text labels.

---

## 12. Explicit Design Anti-Patterns to Avoid

1. **Generic AI SaaS Templates (`L1`, `L2`, `L3`):** Never build centered-hero + 3-feature-cards + testimonial + pricing + 4-column marketing footer sections.
2. **Purple/Indigo Gradients & Decorative Orbs (`C1`, `C5`):** Never introduce unprompted purple-to-blue gradients, `bg-clip-text` gradient headings, neon blur blobs, or arbitrary ambient glows.
3. **Oversized Inconsistent Cards & Glassmorphism Everywhere (`K2`, `K3`):** Never apply `rounded-3xl`, heavy diffuse `shadow-lg`, and `backdrop-blur` to every card on the page. Keep blur strictly on layered navigation/overlays and keep surface radii unified (`8px` / `14px`).
4. **Template Chrome (`SD4`, `SD4d`, `SD4m`, `SD6`):**
   - No `01 / 02 / 03` decorative numbering on unordered features.
   - No tracked ALL-CAPS eyebrow labels above every heading.
   - No middle-dot metadata strings (`A · B · C`).
   - No monospace chrome on non-technical prose labels.
   - No trailing `→` arrows stapled onto every CTA button (`CP3`).
5. **Worn Iconography & Emoji Navigation (`I3`):** Never use `Sparkles` glyphs for UI polish, never use emojis as navigation or category icons, and stick strictly to one stroke weight (`1.75px` Lucide + custom `PythonEmblem` / `TimboLogo`).
6. **Fake Product Chrome & Generic Illustrations (`SD7`, `IM1`–`IM4`):** Never render macOS traffic-light dots on code boxes or stock/generic AI hero art; the existing hero video and live computational tools *are* the visual artifact.
7. **Marketing Fluff & Filler Components:** Never repeat marketing slogans, add "How it works" filler steps, or build widgets that merely fill grid space.
8. **Inverted Dark Mode (`SD2`):** Never use `#000000` or `#09100E` pure-black/hacker-green contrast inversion; keep dark mode grounded in the `#111715` / `#17201D` acoustic studio palette.
9. **Design-System Drift (`X1`):** Never introduce one-off hex colors, mismatched font stacks (`Inter`/`Roboto`), or custom radii inside individual tools or course views without updating this contract.

---

## Do's and Don'ts Summary

- **Don't change:** Official logo (`Code_Generated_Image_1__c6a7a0a8.png`), Hero (`"welcome to bench"` + looping MP4 + blended `HomeShowcaseVideo`), `Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono` font system, and the 3-tab `Home | Learn | Studio` structure.
- **Do:** Organize `Learn` into three horizontal subject rows (`Computer Science`, `Mathematics`, `Physics`), unify surface radii (`8px` / `14px`), enforce WCAG AA CTA contrast (`#C2410C` light / `#FB923C` dark), strip unnecessary `backdrop-blur` from flat cards, and degrade `TimboAiPanel` gracefully on static hosts.
