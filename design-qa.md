# Design QA

## Source visual truth

- `public/designs/design-01-witness-mosaic.png`
- `public/designs/design-02-red-thread.png`
- `public/designs/design-03-courtyard.png`
- `public/designs/design-04-evidence-room.png`
- `public/designs/design-05-conscience-motion.png`
- `public/designs/design-06-paris-assembly.png`
- `public/designs/design-07-river-ledger.png`
- `public/designs/design-08-chorus.png`
- `public/designs/design-09-night-testimony.png`
- `public/designs/design-10-declaration-lab.png`

The source boards define each concept's visual language. The implementation intentionally translates those boards into responsive, scrollable React pages instead of displaying the boards as full-page images.

## Implementation evidence

- Desktop screenshots: `public/screenshots/live-design-01.png` through `public/screenshots/live-design-10.png`
- Mobile screenshots: `/tmp/paris-live-mobile-01.png`, `/tmp/paris-live-mobile-05.png`, `/tmp/paris-live-mobile-10.png`
- Desktop viewport: 1440 × 1024
- Mobile viewport: 390 × 844
- State: first viewport of each live concept with the persistent presentation switcher visible.

## Full-view comparison evidence

All ten source/implementation pairs were opened together and compared in the same visual inputs. The live versions preserve the defining design signatures:

- Witness Mosaic: cream/indigo editorial split, monumental condensed headline, documentary people imagery.
- Red Thread: deep navy field, oversized pale serif title, red narrative line and red action system.
- Courtyard: warm cultural setting, deep green, clay accents, serif gathering-card composition.
- Evidence Room: archive photography, dossier palette, research-led hierarchy and evidence controls.
- Conscience in Motion: maximal primary color blocking, oversized compressed type, ticker and kinetic motion.
- Paris Assembly: civic blue/red system, uppercase institutional typography, bold date block.
- River Ledger: aerial delta imagery, dark teal field, large serif title and ledger statistics.
- Chorus: community portrait, collective-voice framing, strong color field and interactive testimony.
- Night of Testimony: cinematic dark image, pale serif headline, amber event action and time card.
- Declaration Lab: paper-white field, blue editorial underlines, yellow note, red signature band.

The presentation chrome is intentionally outside the source boards. It provides concept identity, fullscreen, arrows and ten-item switching without becoming part of any client design.

## Focused comparison evidence

Focused checks were made on typography, CTA placement, hero asset crop and event metadata in concepts 01, 05 and 10. Concept 10 initially had headline/body overlap at desktop width; its grid, type scale and hero height were corrected and recaptured in `public/screenshots/live-design-10.png`. The corrected capture has clear separation between headline, supporting copy and signature band.

## Required fidelity surfaces

- Fonts and typography: Inter, Playfair Display and Geist Mono provide the distinct display, editorial and utility roles. Headline wrapping, optical weight and mobile scaling were checked in every desktop capture and representative mobile captures.
- Spacing and layout rhythm: each concept has an independent grid, section cadence and hero proportion. The fixed bottom switcher does not cover live-page controls; each page scrolls in its own viewport.
- Colors and visual tokens: all ten palettes were carried from their source board into concept-scoped CSS. There is no shared theme swap masquerading as ten layouts.
- Image quality and asset fidelity: five high-resolution generated documentary/location assets are stored in `public/assets/`. They are placed with intentional crops and are not placeholders. Source boards remain only as small switcher thumbnails.
- Copy and content: all concepts use event-specific October 2026 Paris seminar content, realistic programme topics, registration language and donation language.

## Interaction and accessibility findings

- Bottom thumbnails, previous/next buttons, arrow keys and number keys `1–0` switch between all ten live React pages.
- Internal anchor navigation scrolls within the active website viewport.
- Mobile navigation exposes a real open/close menu.
- Registration accepts name, email and organisation, then reaches a success state.
- Donation accepts a preset amount and email, then reaches a simulated provider-handoff success state.
- Evidence filters, rotating chorus testimony, river statements and declaration signing update live state.
- Focusable controls use semantic buttons/links; dialogs include accessible titles and descriptions.
- Reduced-motion preferences disable the ticker and page-entry animation.
- Browser console and page-error checks were clear.

## Comparison history

1. The original implementation displayed each source board as one full-page image. This failed the requested live-website requirement and was replaced with ten independent React page structures.
2. Desktop captures of concepts 01–10 confirmed the distinct layouts and persistent switcher.
3. Concept 10 exposed headline/body overlap. The type scale, grid gap and hero height were adjusted; `public/screenshots/live-design-10.png` is the passing recapture.
4. Mobile captures at 390 × 844 confirmed concepts 01, 05 and 10 fit without horizontal page overflow and keep the switcher accessible.
5. Registration, donation, concept switching and page-specific interactions were exercised in-browser. No console or page errors remained.

## Findings

No actionable P0, P1 or P2 findings remain. The live implementations deliberately simplify some non-essential decorative collage details from the source boards so that typography, content and controls remain responsive and usable.

## Follow-up polish

- P3: once the client selects a direction, expand that concept's secondary pages and tune its source fidelity at additional breakpoints.

## Final result

passed
