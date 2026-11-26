---
name: Obsidian Lumina
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363941'
  surface-container-lowest: '#0b0e15'
  surface-container-low: '#191b23'
  surface-container: '#1d1f27'
  surface-container-high: '#272a32'
  surface-container-highest: '#32353d'
  on-surface: '#e1e2ec'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e1e2ec'
  inverse-on-surface: '#2d3038'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#a078ff'
  on-tertiary-container: '#340080'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#10131a'
  on-background: '#e1e2ec'
  surface-variant: '#32353d'
typography:
  display-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
  display-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 46px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2rem
  margin-sm: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies the polished precision of world-class software engineering paired with the elevated aesthetic of a high-end creative portfolio. Designed for senior engineers, tech leads, and technical founders, it bridges mathematical rigor with ambient digital craftsmanship.

The visual direction synthesizes deep-canvas **Dark Mode Minimalism** with luminous **Glassmorphism** and subtle kinetic accents:
- **Atmospheric Depth:** Deep obsidian and slate-navy base layers ground the experience, evoking developer IDEs, terminals, and midnight focus states.
- **Electric Accents:** Luminous violet, indigo, and cyan gradients punctuate achievements, active states, and focal metrics without cluttering viewports.
- **Architectural Rigor:** Ultra-fine frosted containers, hairline borders, and monospaced data callouts evoke high-precision developer tools.
- **Emotional Response:** Inspires technical trust, calm authority, modern mastery, and effortless technical refinement.

## Colors

The palette establishes an ultra-deep visual field where luminous accents perform purposeful visual work rather than decorative noise.

- **Primary (`#6366f1` - Indigo/Violet):** Core actions, primary buttons, active link states, and ambient glow anchors.
- **Secondary (`#38bdf8` - Electric Cyan):** Interactive feedback, metrics highlights, tech stack iconography, and secondary gradients.
- **Tertiary (`#8b5cf6` - Vivid Purple):** Gradient transitions, decorative tags, and featured project badges.
- **Base Surfaces:**
  - Background Canvas: `#0a0d14` (Deep Obsidian)
  - Surface Raised / Nav / Card Base: `#0f172a` (Obsidian Navy)
  - Translucent Surface Fill: `rgba(15, 23, 42, 0.65)` to `rgba(255, 255, 255, 0.03)`
- **Borders & Dividers:** `rgba(255, 255, 255, 0.08)` for container perimeters, transitioning to `rgba(99, 102, 241, 0.3)` on hover states.
- **Text Palette:**
  - High Contrast (Headings, titles): `#f8fafc`
  - Medium Contrast (Body, descriptions): `#94a3b8`
  - Muted (Metadata, line numbers, subtle captions): `#64748b`

## Typography

The typography architecture uses a disciplined three-family tier:

1. **Headlines (`Plus Jakarta Sans`):** Contemporary, geometric, and crisp. Offers high-impact distinction in display sizes without sacrificing readability.
2. **Body (`Inter`):** Utilitarian, neutral, and readable at all density levels. Powers essays, project case studies, and documentation paragraphs.
3. **Labels & Metadata (`JetBrains Mono`):** Dedicated to technical data—code snippets, git commit hashes, architecture tags, deployment statuses, and stat callouts.

Maintain tight tracking (`-0.02em` to `-0.01em`) on large display headlines to ensure visual solidity, and use normal tracking (`0em` to `+0.04em`) on mono labels for rapid parsing.

## Layout & Spacing

The layout employs a responsive 12-column fluid grid bounded by a max container width of `1200px` to maintain optimal viewing lines on ultra-wide screens.

- **Desktop (>= 1024px):** 12 columns, `1.5rem` gutters, `2rem` outer margins. Content utilizes asymmetric 7/5 or 8/4 splits for showcase items vs. technical sidecars.
- **Tablet (768px - 1023px):** 8 columns, `1.25rem` gutters, `1.5rem` margins. Two-up project grids reflow gracefully.
- **Mobile (< 768px):** 4 columns, `1rem` gutters, `1rem` margins. Sidebars collapse to inline sections; hero sections transition from multi-column metrics into vertically stacked cards.
- **Vertical Rhythm:** Standardize section spacing to `5rem` to `7rem` on desktop and `3rem` to `4rem` on mobile to create breathing room around dense architectural breakdowns.

## Elevation & Depth

Visual hierarchy is maintained through subtle translucent layering, backdrop blur, ultra-fine hairline outlines, and radiant ambient glows rather than dense, heavy drop shadows:

- **Surface Level 0 (Base Canvas):** `#0a0d14` matte background with optional ultra-subtle radial gradient illumination (`rgba(99, 102, 241, 0.08)` diffused across `600px`).
- **Surface Level 1 (Glass Panels & Cards):** Background `rgba(15, 23, 42, 0.65)`, backdrop blur of `16px` to `20px`, enclosed with a continuous `1px` border of `rgba(255, 255, 255, 0.08)`.
- **Surface Level 2 (Floating Popovers, Dialogs & Dropdowns):** Background `rgba(15, 23, 42, 0.85)`, backdrop blur of `24px`, border `rgba(255, 255, 255, 0.12)`, paired with an ambient shadow: `0 16px 40px -10px rgba(0, 0, 0, 0.6)`.
- **Luminescent Accent Glows:** Active elements and hover targets emit a localized, low-opacity colored halo: `box-shadow: 0 0 24px -4px rgba(99, 102, 241, 0.25)` or `0 0 24px -4px rgba(56, 189, 248, 0.25)`.

## Shapes

The geometric signature balances architectural discipline with sleek modernity:

- **Cards & Primary Modules:** Use `rounded-lg` (`1rem` / `16px`) to soften structural blocks.
- **Inner Modals & Nested Containers:** Use standard base roundedness (`0.5rem` / `8px`) for tight structural nesting.
- **Status Badges, Tech Pills & Buttons:** Employ full pill contours (`rounded-full` / `9999px`) to create an intentional contrast against rectangular project frames.
- **Code Blocks & Syntax Windows:** Use `0.75rem` (`12px`) with seamless top status bars.

## Components

### Buttons
- **Primary:** Gradient fill transitioning from `#6366f1` to `#8b5cf6`, crisp white text, pill-shaped or `rounded-md`, subtle `0 0 16px rgba(99, 102, 241, 0.35)` outer glow. On hover, increase glow opacity and shift brightness by 5%.
- **Secondary / Ghost Glass:** Fill `rgba(255, 255, 255, 0.04)`, `1px` border `rgba(255, 255, 255, 0.1)`, text `#f8fafc`. Hover triggers `rgba(255, 255, 255, 0.08)` and border transition to `rgba(56, 189, 248, 0.4)`.

### Chips & Tech Badges
- **Pill Badges:** Pill-shaped (`9999px`), `JetBrains Mono` label-sm text, padding `4px 10px`.
- **Styling:** Fill `rgba(99, 102, 241, 0.08)`, border `rgba(99, 102, 241, 0.25)`, text `#818cf8`. Include small live pulse indicators (`6px` circular status dots) for live system deployments or availability metrics.

### Project & Case Study Cards
- **Container:** Frosted glass backing (`rgba(15, 23, 42, 0.6)`), border `rgba(255, 255, 255, 0.08)`.
- **Interactive State:** On hover, the border shifts to a gradient-like glow (`rgba(99, 102, 241, 0.4)`), translating `-2px` on the Y-axis with a gentle ambient shadow.

### Code Snippets & Terminal Windows
- **Header:** Terminal bar with macOS-style window controls (soft grey/slate dots, non-skeuomorphic) or monospaced filepath (`src/lib/engine.ts`).
- **Surface:** `#070a10` background with `1px` border `rgba(255, 255, 255, 0.06)`. Syntax highlighting leans heavily on cyan, violet, and muted emerald accents.

### Input Fields & Contact Elements
- **Input Surface:** `rgba(255, 255, 255, 0.03)` background, `1px` border `rgba(255, 255, 255, 0.1)`. Focus shifts border to `#38bdf8` with a soft cyan ambient ring (`0 0 0 2px rgba(56, 189, 248, 0.2)`).
- **Checkboxes & Radios:** Sharp minimal controls with `#6366f1` active check fills and subtle dark borders.