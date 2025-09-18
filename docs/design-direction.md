# Design Direction (Harion Labs)

## Brand Pillars
- Pragmatic engineering studio
- Iterative innovation (prototype → production)
- Calm confidence + subtle energy accents

## Visual Language
- Base: Cool neutrals and deep gray surfaces in dark mode.
- Accent Gradient: Indigo (Primary) → Violet → Electric Pink (sparingly for emphasis).
- Support: Semantic greens (success), amber (warn), red (error), cyan (info).

## Core Tokens (Draft Values)
Colors (light):
- --color-bg: #FFFFFF
- --color-bg-alt: #F8FAFC
- --color-surface: #FFFFFF
- --color-surface-alt: #F1F5F9
- --color-border: #E2E8F0
- --color-text: #0F172A
- --color-text-secondary: #475569
- --color-primary: #4F46E5
- --color-primary-accent: #7C3AED
- --color-accent-hot: #EC4899

Colors (dark):
- --color-bg: #0B0F19
- --color-bg-alt: #111827
- --color-surface: #1E2532
- --color-surface-alt: #273142
- --color-border: #2F3A4A
- --color-text: #F1F5F9
- --color-text-secondary: #94A3B8
- --color-primary: #6366F1
- --color-primary-accent: #8B5CF6
- --color-accent-hot: #F472B6

Gradients:
- --grad-primary: linear-gradient(90deg,#4F46E5,#7C3AED,#EC4899)
- --grad-surface: linear-gradient(145deg,rgba(79,70,229,0.08),rgba(124,58,237,0.08))

Radii:
- --radius-xs: 4px
- --radius-sm: 6px
- --radius-md: 8px
- --radius-lg: 12px
- --radius-xl: 16px
- --radius-2xl: 20px
- --radius-full: 999px

Spacing (4px scale): --space-1..10 (4px → 40px)

Shadows:
- --shadow-sm: 0 1px 2px -1px rgba(0,0,0,0.08),0 1px 3px rgba(0,0,0,0.04)
- --shadow-md: 0 4px 12px -2px rgba(0,0,0,0.08),0 2px 4px rgba(0,0,0,0.06)
- --shadow-lg: 0 10px 24px -4px rgba(0,0,0,0.15),0 4px 8px rgba(0,0,0,0.08)
- --shadow-focus: 0 0 0 3px rgba(99,102,241,0.45)

Typography Scale (Fluid examples):
- --font-size-display: clamp(2.75rem,2.4rem+1.5vw,3.5rem)
- --font-size-h1: clamp(2.25rem,2rem+1vw,3rem)
- --font-size-h2: clamp(1.875rem,1.65rem+0.8vw,2.25rem)
- --font-size-h3: clamp(1.5rem,1.3rem+0.6vw,1.875rem)
- --font-size-body: 1rem
- --font-size-small: 0.875rem

Motion
- Durations: 120ms (fast), 180ms (base), 240ms (complex)
- Easing: cubic-bezier(0.4,0,0.2,1)
- Reduced motion: disable large transforms / parallax

Usage Principles
1. Apply gradient only once per major fold to preserve impact.
2. Use accent pink strictly for CTAs / interactive highlight.
3. Maintain >= 4.5:1 contrast; verify adaptive text tokens.
4. Surfaces: differentiate layers by subtle lightness shifts + borders.
5. Motion supports comprehension; avoid decorative only sequences.

Next Steps
1. Implement tokens in `globals.css`.
2. Map Tailwind config to CSS variables (extend colors, radii, boxShadow).
3. Create layout primitives (Container, Section, Card, Heading, Stack).
4. Refactor hero and stats using primitives + tokens.
5. Introduce motion variants file.
