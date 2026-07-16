# Design QA

## Source visual truth

- Primary source: `public/designs/design-01-witness-mosaic.png`
- Alternate-state source: `public/designs/design-10-declaration-lab.png`
- Presentation behavior: ten full-page concept images, fixed bottom switcher, keyboard navigation, fullscreen control, and donation prototype.

## Implementation evidence

- Desktop implementation screenshot: `/tmp/paris-ten-final.png`
- Switched-state screenshot: `/tmp/paris-ten-design-10.png`
- Mobile implementation screenshot: `/tmp/paris-ten-mobile-final.png`
- Desktop viewport: 1440 × 1024
- Mobile viewport: 390 × 844
- Tested states: design 01, design 10, bottom switcher navigation, donation amount/email submission, and mobile layout.

## Full-view comparison

The source artwork and desktop implementation were inspected together. The viewer displays the original source raster without reconstructing or altering its internal layout. `object-fit: contain` preserves the artwork's aspect ratio and prevents cropping; the surrounding presentation chrome is intentionally outside the source visual.

No P0, P1, or P2 visual mismatches were found. The fixed switcher remains visible without covering the design canvas, all ten thumbnails are readable at desktop width, and the selected state is clear.

## Focused comparison

A separate pixel-region comparison was not required because the displayed design is the source asset itself rather than an HTML recreation. The alternate design-10 state was still checked against its source to verify that switching changes the artwork and metadata together without distortion.

## Functional findings

- All ten bottom-switcher items are reachable by pointer and keyboard.
- Previous/next controls wrap across the collection.
- Number keys `1–0` select designs `01–10`.
- Donation prototype accepts a preset amount and email, then reaches the simulated success state.
- Mobile layout keeps the switcher usable through horizontal scrolling.
- Lint, TypeScript, and production build checks pass.

## Comparison history

1. Initial browser capture exposed stale development CSS from an older server process.
2. The development server was restarted and the implementation was recaptured.
3. Mobile QA exposed horizontal artwork clipping; the mobile canvas was changed to preserve the complete source image.
4. Desktop design 01, desktop design 10, donation completion, and the corrected mobile behavior were rechecked successfully.

## Final result

passed
