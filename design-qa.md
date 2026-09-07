# Design QA

## Visual baseline

- Original component reference: `qa/reference-21st-spline.png`
- Original mobile reference: `qa/reference-21st-spline-mobile.png`
- Baseline implementation comparison: `qa/desktop-comparison.png`
- Baseline implementation captures: `qa/implementation-desktop.png`, `qa/implementation-mobile.png`, and `qa/implementation-mobile-scene.png`
- Current implementation inspected in the Codex in-app browser at 1280 × 720 and 390 × 844 CSS pixels.

The reference and the current landing page were compared at the same 1280 × 720 viewport. The refreshed page keeps the selected visual language: a near-black split canvas, thin neutral frame, oversized white and silver editorial type, restrained lime signal color, cursor-responsive Spline robot, and generous negative space. The new journey cards and Odin dialogue use the same border, radius, contrast, and spacing system, so the new choice step reads as part of the original composition.

## Flow coverage

- Landing route chooser: verified Odin welcome, General experience, TechStory journey, navigation links, focus states, and loaded 3D scene.
- General route: verified hero, Odin guide, statistics, About, Experience, Projects, Skills, Contact, external project links, social links, and résumé download target.
- TechStory route: verified boot log, oh-my-posh-inspired prompt ribbon, route map, typed command execution, `travel projects`, changing destination content, Odin guidance, and Odin moving from the left to the right layout.
- Mobile: verified the General and TechStory routes at 390 × 844. Both keep readable type, usable controls, single-column cards, and no horizontal overflow.
- Reduced motion: animation loops and transitions collapse through `prefers-reduced-motion`.

## Findings and fixes

1. P1 — The TechStory grid initially allowed its implicit row to expand beyond the viewport, which pushed Odin’s guidance below the visible canvas. The stage now uses `minmax(0, 1fr)` and the destination panel owns scrolling. Odin remains visible beside the command deck.
2. P2 — The landing scene hint and route identifier initially occupied the same bottom-right area. The scene hint now sits above the route identifier.
3. P2 — A stale development server mixed build and development assets, delaying client animation hydration during the first browser pass. The server was restarted from the current source and all routes were rechecked.
4. P3 — Next.js reported the documented smooth-scroll annotation warning. The root HTML element now declares `data-scroll-behavior="smooth"`.

## Content integrity

- Graduate wording replaces the old undergraduate description throughout metadata and visible content.
- Education, GPA, honours result, experience, projects, skills, certifications, awards, and leadership were reconciled from the provided CV variants, LinkedIn, and both GitHub profiles.
- Home address, phone numbers, and referee contact details are excluded from the public site.
- The downloadable résumé is a current graduate CV copied to `public/Sasan_Dilantha_CV.pdf`.

## Verification

- `npm run check`: passed.
- `npm run build`: passed with static routes for `/`, `/portfolio`, `/story`, `/robots.txt`, and `/sitemap.xml`.
- HTTP checks: `/`, `/portfolio`, `/story`, and `/Sasan_Dilantha_CV.pdf` returned 200; the CV returned `application/pdf`.
- Browser console: no application errors. The Spline runtime emits a harmless internal version synchronization warning while loading the self-hosted scene.
- Current mobile document width stayed within the viewport and exposed all six destination controls.

final result: passed
