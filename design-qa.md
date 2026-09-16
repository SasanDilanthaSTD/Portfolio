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
