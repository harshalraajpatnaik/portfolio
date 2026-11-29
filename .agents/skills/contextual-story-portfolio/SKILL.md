---
name: contextual-story-portfolio
description: >-
  Architectural and visual playbook for building interactive, story-driven developer
  and executive portfolios. Captures hard-won lessons on avoiding hidden desktop visuals,
  static placeholder images, off-context neon HUDs, character drift, and factual hallucinations.
---

# Contextual 3D Story Portfolio Craft (`/contextual-story-portfolio`)

Derived directly from real iterative failures and fixes during interactive story portfolio construction.

## Non-Negotiable Visual & Narrative Guardrails (Lessons Learned)

### 1. Never Hide Hero Images on Laptop / Desktop (`lg:hidden` Trap)
- **Failure Pattern:** Placing hero `.webp` artwork inside `lg:hidden` expecting a low-detail dark Three.js primitive canvas (`BoxGeometry` racks/avatar in dark fog) to suffice on laptop screens (`>= 1024px`). Result: laptop users see dark abstract shapes and *no rich visual image*.
- **Fix:** Always render the dedicated chapter cinema frame **across ALL viewports (`320px` to `1440px+`)**. Use ambient WebGL geometry strictly as supporting depth/backdrop, or pair real high-detail `.glb` models with bright key lighting.

### 2. Static Images Are Not a Movie — Animate Every Scene Layer Purposefully
- **Failure Pattern:** Rendering static `<img>` thumbnails inside plain bordered cards.
- **Fix:** Give every chapter frame living motion (GPU-composited only, zero layout thrashing, honoring `prefers-reduced-motion` and a user Motion toggle):
  - Smooth Ken Burns dolly/pan camera feel (`scale` + `translate3d`).
  - Interactive pointer 3D perspective tilt (`rotateX`/`rotateY` within `±7deg`).
  - Subtle atmospheric light sweep across the scene.
  - Interactive scene-synced overlays tied to the story (e.g., live `~18 min → ~80 sec` speed comparison bar, clickable centered laptop preview).
  - Begin the film **from the loader itself** (emerging pathway / prologue silhouette) with an instant non-blocking `Skip Intro` and `Explore Profile` path.

### 3. Context Over Ornamentation ("Why Do We Need a 3D Command Rig?")
- **Failure Pattern:** Adding floating neon cubes, `"3D COMMAND RIG"` overlays, HUD cages, or purple-blue gradients that contradict the candidate's real-world story.
- **Fix:** Match the actual environments of the subject's journey (university campus, modern cloud engineering bay, centered minimalist workshop desk, terraced business school amphitheater, architectural bridge, open horizon). Every object on screen must teach *what changed*, *what was learned*, *the challenge*, *capabilities developed*, and *verified evidence*.

### 4. Character Consistency Requires a Reference Sheet First
- **Failure Pattern:** Generating standalone chapter images independently -> drifting faces, changing facial hair, garbled text (`HM KDZHIKGDE`).
- **Fix:** Generate ONE **Character Reference Sheet** first locking proportions, hairstyle, facial hair, palette, and wardrobe evolution (`student -> engineer -> strategist`), then pass it into every scene generation prompt with explicit "zero garbled text" constraints.

### 5. Verify Binary Assets & Reconcile Repo Facts Before Coding
- **Failure Pattern:** Blindly downloading a GitHub webpage saved as `story-avatar.glb` (HTML text instead of GLB binary), or displaying conflicting unverified claims across files (e.g., conflicting project summaries, invented team sizes, unconfirmed optimization specifics).
- **Fix:** Always run `file <asset>` after fetching binaries; audit all resume/data files first; strip unverified claims; separate **Production Experience**, **Academic Capstones**, and **Independent Projects** transparently.

### 6. Always Check Rendered Desktop & Mobile Screenshots Before Claiming Done
- Audit `1440px` (laptop/desktop), `768px`, `390px`, and `320px` in a real headless browser.
- Inspect captured screenshots visually (`read_file`) to catch hidden laptop images, clipped right-edge navbar buttons, bottom scrubber overlaps, and `NG0100` lifecycle errors.
- **Dev-Server Watch Sanity Check:** Multi-file TypeScript/HTML edits can trigger intermediate compile errors that stall `ng serve` HMR while Browser QA silently tests an older bundle. Always check dev-server logs (`manage_task`) when expected DOM/layout changes don't appear, and restart `ng serve` cleanly when stalled.

### 7. Seamless `.mp4` Cinema Stage Over Primitive 3D Figurines & Harsh Swaps
- **Failure Pattern 1 (Split Competing Visuals):** Stacking a procedural Three.js `SphereGeometry`/`CapsuleGeometry` figurine alongside a separate chapter thumbnail splits user attention and makes procedural meshes look toy-like.
- **Failure Pattern 2 (Hard Video Cut Flash):** Updating `[src]` on a single `<video>` element during chapter scroll causes black-frame flicker and harsh audio cuts.
- **Fix:**
  - When real chapter `.mp4` videos (with or without sound) are available, make them the **single hero visual stage** across desktop backdrop (`fixed inset-0` with left-biased contrast scrim so editorial cards stay readable while the right half displays the unobstructed character action) and mobile responsive player (`aspect-video` crisp cinema card).
  - Use a **dual-buffer `<video>` cross-fade** (`Layer A` / `Layer B` toggling `opacity` over `~700ms` with `object-cover` and static poster underneath) so chapter changes cross-dissolve like film editing with zero black frames.
  - **Audio Hygiene:** Respect browser autoplay policy — start muted cleanly (`[muted]="!audioEnabled"`), show an interactive unmute/sound badge (`Sound On/Off` synced with HUD), and gently fade `video.volume` in/out across chapter switches while pausing inactive layers cleanly.
