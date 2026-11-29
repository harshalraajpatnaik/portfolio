# Harshal — The Story of a Builder: Design System

## 1. Creative Direction
- **Identity:** *Architectural Humanist Cinema* — an interactive short film chronicling Harshal Raaj Patnaik's progression from Computer Science foundations in Chennai to enterprise cloud engineering and executive business strategy at IIM Kozhikode.
- **Core Narrative Anchor:** *"From understanding how technology works to understanding how technology creates business value."*
- **Visual Discipline:** Grounded architectural spaces, warm atmospheric key lighting, natural materials (sandstone, steel, timber, red laterite stone), one cohesive stylized protagonist, and accessible semantic HTML panels. Avoid neon HUD cages, pitch-black voids, purple-blue gradients, and excessive glassmorphism.

## 2. Color Palette
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#090B10` | Primary editorial obsidian backdrop |
| `--bg-surface` | `#111520` | Elevated architectural panels and cards |
| `--bg-surface-warm` | `#171614` | Warm study/campus accents (SRM, Workshop, IIMK) |
| `--bg-surface-muted` | `#0E111A` | Nested metric cells and expandable accordions |
| `--text-primary` | `#F4F2ED` | Primary warm ivory copy (`>13:1` contrast) |
| `--text-secondary` | `#B6BCCB` | Narrative prose (`>7.5:1` contrast) |
| `--text-muted` | `#848B9D` | Metadata labels and timestamps |
| `--border-hairline` | `rgba(244, 242, 237, 0.12)` | Subtle structural panel borders |
| `--accent-amber` | `#F59E0B` | Disciplined single primary interactive accent |
| `--accent-amber-soft` | `rgba(245, 158, 11, 0.14)` | Active milestone highlights and chapter tags |
| `--semantic-verified` | `#10B981` | Confirmed optimization outcomes (`~80s`, `~92.59%`) |
| `--semantic-infra` | `#38BDF8` | Cloud gateway/network flow indicators |
| `--semantic-alert` | `#EF4444` | Bottleneck queue state (`~18m`) before optimization |

## 3. Typography
- **Display / Headings:** `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif`, `700–800`, `-0.025em` tracking, fluid sizing via `clamp(1.75rem, 3.4vw, 3.25rem)`.
- **Narrative Body:** `'Inter', system-ui, sans-serif`, `400–500`, `clamp(0.9375rem, 1.05vw, 1.0625rem)`, `1.65` line-height, `max-width: 64ch` reading column.
- **Technical Specs / Metrics / Timeline:** `'JetBrains Mono', monospace`, uppercase tracking for chapter labels (`0.08em`).

## 4. Spacing, Radius & Chrome
- **Grid & Max Width:** `max-width: 80rem` (`1280px`), `4px / 8px` spatial scale.
- **Border Radius:** `8px` chips/buttons, `14px` cards, `20px` drawers/modals.
- **Quiet Chrome:** Top persistent HUD stays `<=56px` height on desktop; mobile (`<=768px`) uses a compact header + bottom chapter scrubber + slide-over navigation sheet.

## 5. Character Consistency Spec
- **Protagonist:** Stylized `~7.5`-head Indian builder with warm medium-brown skin (`#A66E4E`), neat dark swept hair (`#181A20`), clean subtle stubble, charcoal trousers (`#1E232E`), and minimalist slate-white sneakers.
- **Wardrobe Progression:**
  - *Ch 00–01 (SRM Chennai):* Sage-teal casual overshirt + canvas backpack.
  - *Ch 02–03 (Tata Comm / Novamesh Cloud):* Charcoal utility polo/overshirt + badge lanyard.
  - *Ch 04–07 (Workshop, IIMK, Convergence, Horizon):* Tailored slate-navy structured blazer/overshirt over ivory crew tee.

## 6. Motion, Camera & Accessibility
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (`0.22s–0.65s` transitions, GPU transform/opacity only).
- **WebGL Budget:** Single shared renderer, `devicePixelRatio <= 2`, `<40` draw calls per active chapter, `IntersectionObserver` render pause offscreen.
- **Accessibility & States:**
  - `prefers-reduced-motion: reduce` + user-facing Motion Toggle (`hrp_story_motion`).
  - WebGL unavailability / low-power fallback swaps seamlessly to WebP environmental plates + semantic HTML panels.
  - All modals/drawers support `Escape` close, ARIA roles (`dialog`, `aria-expanded`, `aria-current`), focus restoration, and zero horizontal overflow across `1440px`, `768px`, `390px`, and `320px`.
