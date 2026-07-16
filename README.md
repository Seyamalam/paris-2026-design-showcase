# HLM Paris 2026 — Ten Website Design Directions

A client-ready Next.js presentation containing ten distinct, live website demos for the October 2026 Paris seminar on the rights and future of Hindus in Bangladesh.

These are responsive React interfaces, not full-page image mockups. Every concept has real HTML content, every section requested in `Paris Website.pdf`, working navigation, hover/focus states, registration and donation checkouts, and concept-specific interactions. The presentation keeps the switcher fixed at the bottom and supports keyboard navigation. The selected production website is planned to go live by August 2026.

## Complete brief coverage in every concept

Each of the ten live directions includes the same complete, production-shaped information architecture:

- Homepage update carousel, theme, Paris date/venue, registration, donation, countdown, seminar rationale, headline statistics, speakers, partners and sponsors
- About section with rationale, mission, vision, organising team and advisory council profiles
- Context coverage for history, demographics, refugees and displacement, women and children, religious freedom, cultural contribution and contemporary challenges
- Interactive Day 1 and Day 2 programme matching the supplied programme outline
- Speaker cards with image, biography, country and optional social link
- Publications, research, reports, video and media resources with external links
- Register, volunteer, partner, sponsor and media-accreditation journeys
- Media centre with releases, updates, coverage and interviews
- Routed contact form for general, media, registration and donation enquiries
- Mock registration payment and donation checkout ready for a real provider integration

![Complete context section in Witness Mosaic](public/screenshots/complete-context-01.png)

![Complete speaker section in Conscience in Motion](public/screenshots/complete-speakers-05.png)

## The ten designs

### 01 — Witness Mosaic

An editorial, human-centered direction built around testimony and documentary imagery.

![Live Witness Mosaic website demo](public/screenshots/live-design-01.png)

### 02 — Red Thread

A bold advocacy concept using a continuous red line as its narrative device.

![Live Red Thread website demo](public/screenshots/live-design-02.png)

### 03 — Courtyard

A warm, dignified gathering space inspired by cultural architecture and quiet hospitality.

![Live Courtyard website demo](public/screenshots/live-design-03.png)

### 04 — Evidence Room

A research-led visual system that presents the seminar as a living archive of evidence.

![Live Evidence Room website demo](public/screenshots/live-design-04.png)

### 05 — Conscience in Motion

The most animated and deliberately unconventional direction: kinetic type, intense contrast, and expressive movement.

![Live Conscience in Motion website demo](public/screenshots/live-design-05.png)

### 06 — Paris Assembly

A civic and diplomatic concept with a confident institutional rhythm.

![Live Paris Assembly website demo](public/screenshots/live-design-06.png)

### 07 — River Ledger

A data-rich direction shaped by Bangladesh's rivers, maps, and historical records.

![Live River Ledger website demo](public/screenshots/live-design-07.png)

### 08 — Chorus

A vibrant collective-voice concept that places speakers and community at the center.

![Live Chorus website demo](public/screenshots/live-design-08.png)

### 09 — Night Testimony

A cinematic, high-contrast direction for stories that demand focused attention.

![Live Night Testimony website demo](public/screenshots/live-design-09.png)

### 10 — Declaration Lab

A contemporary policy workshop aesthetic that turns ideas into an actionable declaration.

![Live Declaration Lab website demo](public/screenshots/live-design-10.png)

## Presentation controls

- Select any of the ten thumbnails in the fixed bottom switcher.
- Use the previous and next arrow buttons.
- Press the left/right arrow keys or number keys `1–0`.
- Open the selected design in fullscreen.
- Scroll independently inside every concept to explore its real page sections.
- Open any **Register interest** action to select a pass, enter delegate details, complete a mock card payment, and reach confirmation.
- Open any **Donate** action to select an amount, enter a receipt email, choose Card, PayPal or Bank transfer, and complete the mock checkout.
- Try concept-specific interactions such as evidence filtering, rotating testimony, the river statement, and declaration signing.

## Payment integration

The current registration and donation flows intentionally stop at simulated success states. A payment provider can be connected later by replacing each mock handoff with a server-created checkout session, validating amounts server-side, and adding success/cancel routes plus payment webhooks.

No payment credentials or provider SDKs are included.

## Delivery target

- **July 2026:** approve one visual direction, final event name, date, venue, content, and brand assets.
- **Early August 2026:** turn the selected direction into the full production website and connect forms, registration, and donations.
- **Mid-August 2026:** complete content loading, accessibility, performance, device, legal, and payment QA.
- **Late August 2026:** stakeholder acceptance, analytics/SEO, deployment, and launch.

## Run locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
bun run typecheck
bun run lint
bun run build
```

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- shadcn/ui
- Lucide icons

## Project map

- `app/page.tsx` — all ten live website demos, presentation viewer, forms, interactions, switcher, keyboard controls, and fullscreen
- `app/globals.css` — ten distinct design systems, responsive layouts, viewer UI, and motion
- `app/layout.tsx` — fonts and metadata
- `public/designs/` — source concept visuals used as the switcher thumbnails and design references
- `public/assets/` — generated documentary, location and speaker photography used by the live demos
- `public/screenshots/` — current browser captures of all ten live demos shown above
- `components/ui/` — shadcn/ui primitives
- `design-qa.md` — final visual and functional QA record
