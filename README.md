# HLM Paris 2026 — Ten Website Design Directions

A client-ready Next.js presentation containing ten distinct visual directions for the October 2026 Paris seminar on the rights and future of Hindus in Bangladesh.

The presentation keeps the concept switcher fixed at the bottom, supports keyboard navigation, and includes a payment-provider-agnostic donation prototype. The selected production website is planned to go live by August 2026.

## The ten designs

### 01 — Witness Mosaic

An editorial, human-centered direction built around testimony and documentary imagery.

![Witness Mosaic website design](public/designs/design-01-witness-mosaic.png)

### 02 — Red Thread

A bold advocacy concept using a continuous red line as its narrative device.

![Red Thread website design](public/designs/design-02-red-thread.png)

### 03 — Courtyard

A warm, dignified gathering space inspired by cultural architecture and quiet hospitality.

![Courtyard website design](public/designs/design-03-courtyard.png)

### 04 — Evidence Room

A research-led visual system that presents the seminar as a living archive of evidence.

![Evidence Room website design](public/designs/design-04-evidence-room.png)

### 05 — Conscience in Motion

The most animated and deliberately unconventional direction: kinetic type, intense contrast, and expressive movement.

![Conscience in Motion website design](public/designs/design-05-conscience-motion.png)

### 06 — Paris Assembly

A civic and diplomatic concept with a confident institutional rhythm.

![Paris Assembly website design](public/designs/design-06-paris-assembly.png)

### 07 — River Ledger

A data-rich direction shaped by Bangladesh's rivers, maps, and historical records.

![River Ledger website design](public/designs/design-07-river-ledger.png)

### 08 — Chorus

A vibrant collective-voice concept that places speakers and community at the center.

![Chorus website design](public/designs/design-08-chorus.png)

### 09 — Night Testimony

A cinematic, high-contrast direction for stories that demand focused attention.

![Night Testimony website design](public/designs/design-09-night-testimony.png)

### 10 — Declaration Lab

A contemporary policy workshop aesthetic that turns ideas into an actionable declaration.

![Declaration Lab website design](public/designs/design-10-declaration-lab.png)

## Presentation controls

- Select any of the ten thumbnails in the fixed bottom switcher.
- Use the previous and next arrow buttons.
- Press the left/right arrow keys or number keys `1–0`.
- Open the selected design in fullscreen.
- Use **Donation prototype** to test amount selection, donor email, and simulated provider handoff.

## Donation integration

The current donation flow intentionally stops at a simulated success state. A payment provider can be connected later by replacing that handoff with a server-created checkout session, validating the donation amount server-side, and adding success/cancel routes plus payment webhooks.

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

- `app/page.tsx` — presentation viewer, concept switcher, keyboard controls, fullscreen, and donation flow
- `app/globals.css` — viewer layout, responsive behavior, and motion
- `app/layout.tsx` — fonts and metadata
- `public/designs/` — the ten approved concept visuals shown above
- `components/ui/` — shadcn/ui primitives
- `design-qa.md` — final visual and functional QA record
