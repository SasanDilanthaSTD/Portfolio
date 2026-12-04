# Design QA — TechStory terminal retouch

## Comparison target

- Source visual truth:
  - `D:\Portfolio\qa\terminal-reference-powerline.png` (326 × 209 px)
  - `D:\Portfolio\qa\terminal-reference-xfce.png` (587 × 360 px)
- Rendered implementation: `http://localhost:3000/story`, captured and inspected in the Codex in-app Browser.
- Desktop viewport: 1280 × 720 CSS px at device scale 1.
- Mobile viewport: 390 × 844 CSS px at device scale 1.
- State: TechStory route map after an executed `travel projects` command and a `help` command.
- Density normalization: the two references were judged at native size; the implementation was captured at CSS-pixel scale 1. Because the references show terminal windows rather than this portfolio's complete page, comparison focused on the terminal region and its interaction state.

## Full-view comparison evidence

The implementation now carries the same visual hierarchy as the source windows: a thin neutral title bar, centered shell path, conventional window controls, a nearly black terminal surface, compact monospaced output, restrained cyan/green success color, and a shell prompt anchored near the bottom. The portfolio robot and route content remain outside the terminal surface, so the console reads as a real application window inside the larger TechStory composition.

The desktop capture confirmed that the terminal remains the dominant functional region without overwhelming Odin. The mobile capture confirmed that the title truncates safely, the window controls remain visible, the log becomes independently scrollable, and the prompt stays usable without horizontal overflow.

## Focused region comparison evidence

The terminal chrome, output buffer, prompt, input line, and status bar were inspected at both viewports. These details needed focused review because the supplied references depend on small typography, tight vertical rhythm, and convincing OS-window proportions.

## Required fidelity surfaces

- **Fonts and typography:** Uses a terminal-first stack (Cascadia Code, JetBrains Mono, Fira Code, Consolas, monospace), with 10–11 px output and UI labels, compact line height, and restrained weight. The desktop text was increased after the first comparison so it remains legible at the wider layout.
- **Spacing and layout rhythm:** 32 px title bar, 26 px session strip, 208 px minimum terminal screen, and 22 px status bar reproduce the compact vertical density of the references. Borders and corners stay square and controlled.
- **Colors and visual tokens:** Near-black terminal surface, charcoal window chrome, cool gray copy, muted teal success text, desaturated blue path/branch segments, and red reserved for command errors. No glossy gradients, neon bloom, or toy-like traffic-light dots remain in the terminal.
- **Image quality and asset fidelity:** No raster asset was needed inside the terminal. Window actions and status symbols use Lucide icons; no custom SVG, emoji, or decorative placeholder asset is used.
- **Copy and content:** Output is portfolio-specific but follows real shell phrasing: mounted route table, tty/session data, command echo, route feedback, and shell/status metadata.

## Findings and comparison history

### Iteration 1

- **[P2] Terminal type was too small at desktop width.**
  - Location: terminal output, prompt, title, and status bar.
  - Evidence: the first 1280 × 720 capture made command output materially less readable than both references.
  - Impact: reduced realism and made the console feel decorative.
  - Fix: increased title/app labels to 11 px, session metadata to 9 px, output to 10 px, prompt/input to 10–11 px, and status text to 9 px; increased terminal screen height to preserve spacing.
  - Post-fix evidence: the second desktop capture shows readable command output and prompt hierarchy while retaining the dense terminal character.

### Final pass

- No actionable P0, P1, or P2 differences remain.
- The references contain different operating-system chrome and standalone-window proportions; the implementation intentionally adapts those cues to the existing split TechStory layout.
- The only console warning observed was a Next.js hot-module update message during CSS refresh; no application errors were present.

## Primary interactions tested

- Entered `travel projects`; the console echoed the command, printed success output, moved the destination to Build archive, and updated Odin's guidance.
- Entered `help`; the console restored the route map and current path.
- Confirmed responsive title truncation, internal log scrolling, and command input visibility at 390 × 844.
- Confirmed desktop composition at 1280 × 720.

## Implementation checklist

- [x] Replace decorative traffic-light chrome with restrained desktop terminal controls.
- [x] Replace oversized rainbow ribbon with a compact shell context prompt.
- [x] Present command history as a real terminal buffer.
- [x] Keep keyboard execution, Tab completion, and previous-command recall.
- [x] Add realistic session and status metadata.
- [x] Verify desktop and mobile behavior.
- [x] Run lint, TypeScript, and production build.

final result: passed

---

# Portfolio studio redesign — 2026-09-23

This redesign supersedes the visual treatment described in the earlier terminal-only review while retaining the two-route concept, Odin, and all profile/project content.

## Delivered

- Editorial landing page with route selection and selected-work previews.
- Graphite/muted teal dark theme and ivory/sage light theme across all three routes.
- System theme on first visit, saved preference thereafter, and early theme initialization.
- Existing Spline robot reused with matching scene backgrounds, pause/resume, reduced-motion support, offscreen/hidden-tab suspension, and retry fallback.
- Responsive navigation, project category filters, meaningful secondary project-link labels, and direct project anchors.
- Stable TechStory workspace, visible Run control, corrected `download cv` parsing, and keyboard completion that permits focus to leave the input. Command keyboard events are isolated from the Spline runtime.

## Verification

- `npm run check`: passed (ESLint and TypeScript).
- `npm run build`: passed; all portfolio routes statically generated.
- Browser review in Codex in-app Browser at desktop (1440 × 1000), tablet (900 × 900), and phone (390 × 844) viewports.
- Inspected both themes; verified saved theme after reload and route navigation.
- Verified navigation into Portfolio and TechStory, mobile menu open/close and route selection, Odin pause/resume state, connected-systems project filtering (two matching projects), terminal execution, résumé command, and focus advancing from a complete command to Run.
- No horizontal page overflow in measured phone and tablet states.
- Corrected mobile robot framing and tablet panel sizing; confirmed the tablet content viewport is scrollable (393px viewport / 692px content).
- Final CSS-only tablet sizing adjustment verified in browser after the successful production build.
- Reduced-motion and scene failure handling were reviewed in code; OS-level reduced-motion emulation and forced WebGL failure were not exercised.
- During development, an HMR-only inline-script warning and a rejected Spline transparent color appeared. The scene now receives a supported opaque theme color; reload/navigation produced no new application errors.

No deployment was performed. The existing local development server remains available at http://localhost:3000.

---

# Blue playground rebuild — 2026-09-23

This revision supersedes the studio treatment above following the request to keep only the core concept, remove the robot enclosure, and use blue in both themes.

## Delivered

- New full-width typographic landing, two experience entrances, and keyboard-operable featured project selector.
- Rebuilt portfolio with expandable project ledger, category filters, career chronology, toolkit, and blue contact section.
- Rebuilt TechStory as an explorer with chapter navigation, reading area, command composer, and session log.
- Midnight/navy and ice/cobalt themes; no green palette.
- One shared transparent Spline companion across all routes. Drag, pet, follow, fetch with score, dance, park, hide, and recall controls. Escape parks Odin. Hiding pauses the existing scene rather than recreating it.
- Compact mobile companion, bounded movement, automatic clearance when typing, and a stable fixed-size scene camera scaled with CSS to avoid camera resets during viewport changes.
- Reduced-motion handling, hidden-tab suspension, lazy scene import, loading timeout, and retry fallback.

## Verification

- Browser review at desktop 1265 × 712, tablet 900 × 900, and phone 390 × 844.
- Verified transparent robot rendering in light and dark themes; dragging; follow behavior; fetch counter increment; dance; park; hide and recall; persistent companion across navigation.
- Verified mobile navigation and theme switch; no horizontal page overflow in measured phone/tablet states.
- Verified project filtering (Connected systems yields two), project disclosure, and keyboard selection of featured projects.
- Verified command autocomplete, execution, help, résumé chapter, and Tab advancing from a completed command to Run.
- Fixed a companion collision with Run: focusing a text input now clears its working area, and the playground dock sits above the console.
- Fixed camera framing across breakpoints by keeping the WebGL scene dimensions constant and scaling the mobile canvas.
- Production build, ESLint, and TypeScript checks passed during this revision; final checks repeated after the camera change.
- Browser error log was empty. The existing Spline asset/runtime emits conversion and alpha-parser warnings; visual alpha transparency was verified in both themes.
- OS reduced-motion and forced WebGL failure were reviewed in code, not browser-emulated.

No deployment was performed. Preview: http://localhost:3000.
