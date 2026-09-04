# Design QA

- Source visual truth: `qa/reference-21st-spline.png`
- Implementation screenshot: `qa/implementation-desktop.png`
- Combined comparison: `qa/desktop-comparison.png`
- Mobile implementation: `qa/implementation-mobile.png` and `qa/implementation-mobile-scene.png`
- Desktop viewport: 1280 × 720 CSS px at device scale factor 1
- Source pixels: 1280 × 720
- Implementation pixels: 1280 × 720
- Mobile viewport: 390 × 844 CSS px; browser content capture measured 375 px wide because of scrollbar chrome
- State: dark theme, Spline scene fully loaded, initial hero state

**Full-view comparison evidence**

The combined image shows the source on the left and implementation on the right at equal pixel dimensions. The implementation preserves the source's black two-column composition, thin neutral border, silver gradient hierarchy, left content/right interactive robot relationship, subdued supporting copy, and large areas of negative space. Portfolio navigation, calls to action, and identity copy are intentional additions required by the brief.

**Focused region comparison evidence**

The hero was inspected at full size because all relevant typography, border, CTA, and robot details are legible at 1280 × 720. A separate mobile capture verifies heading wrapping, CTA sizing, scene crop, profile links, and the drag affordance at 390 × 844.

**Required fidelity surfaces**

- Fonts and typography: Inter Variable provides the neutral sans-serif hierarchy; Georgia supplies the restrained editorial italic used only for the closing phrase. Weights, line height, and wrapping remain readable at both tested viewports.
- Spacing and layout rhythm: the hero fits exactly in the 720 px desktop viewport with 32 px side margins. Mobile becomes a vertical narrative with the scene directly after the primary actions.
- Colors and visual tokens: near-black surfaces, low-contrast neutral borders, silver foregrounds, and the soft white spotlight match the source. Lime is reserved for the small availability state.
- Image quality and asset fidelity: the original Spline scene is self-hosted and remains interactive. No visual placeholder, custom SVG, or CSS drawing replaces the robot.
- Copy and content: all generic demo copy was replaced with portfolio-specific identity, capability, and action text based on the current portfolio.

**Comparison history**

1. Initial browser pass found a P2 above-the-fold overflow: the desktop document measured 1000 px high at a 720 px viewport and hid the summary and actions. Reduced display size and vertical spacing. Post-fix evidence measures a 610 px hero from y=78 to y=688, with a 720 px document and all primary actions visible.
2. Initial runtime pass found a P0 WebAssembly asset failure that replaced the page with the development error overlay. Pinned the Spline-compatible runtime and self-hosted `process.wasm`. Post-fix evidence shows the robot rendered, the loading state cleared, the drag interaction completed, and zero browser console errors.

**Findings**

- No actionable P0, P1, or P2 findings remain.
- P3: the exact robot pose changes with scene animation and cursor state, which is expected for the interactive asset.

**Primary interactions tested**

- Spline pointer drag completed successfully.
- GitHub, LinkedIn, résumé, email, and primary navigation targets were verified in the rendered DOM.
- Mobile navigation collapse and desktop navigation visibility were verified.

**Console errors checked**

No application errors were present in the final desktop or mobile browser passes.

**Implementation checklist**

- [x] Responsive desktop and mobile composition
- [x] Self-hosted Spline and WASM assets
- [x] Loading and failure states
- [x] Reduced-motion support
- [x] Keyboard focus treatment
- [x] Metadata, robots, sitemap, and security headers
- [x] Production build

final result: passed
