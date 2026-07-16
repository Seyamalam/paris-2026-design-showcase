"use client"

import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ExpandIcon,
  HandHeartIcon,
  InfoIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const designs = [
  { name: "Witness Mosaic", type: "Documentary editorial", file: "/designs/design-01-witness-mosaic.png" },
  { name: "The Red Thread", type: "Institutional narrative", file: "/designs/design-02-red-thread.png" },
  { name: "Light in the Courtyard", type: "Cultural forum", file: "/designs/design-03-courtyard.png" },
  { name: "Evidence Room", type: "Curated archive", file: "/designs/design-04-evidence-room.png" },
  { name: "Conscience in Motion", type: "Kinetic campaign", file: "/designs/design-05-conscience-motion.png" },
  { name: "Paris Assembly", type: "Civic institution", file: "/designs/design-06-paris-assembly.png" },
  { name: "River Ledger", type: "Delta narrative", file: "/designs/design-07-river-ledger.png" },
  { name: "Chorus", type: "Collective voices", file: "/designs/design-08-chorus.png" },
  { name: "Night of Testimony", type: "Cinematic event", file: "/designs/design-09-night-testimony.png" },
  { name: "Declaration Lab", type: "Participatory document", file: "/designs/design-10-declaration-lab.png" },
] as const

function DonationPrototype() {
  const [amount, setAmount] = useState("100")
  const [complete, setComplete] = useState(false)

  return (
    <Dialog onOpenChange={(open) => !open && setComplete(false)}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        <HandHeartIcon data-icon="inline-start" />
        Donation prototype
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Badge variant="secondary">Payment-provider ready</Badge>
          <DialogTitle>Support the seminar</DialogTitle>
          <DialogDescription>
            This flow is ready for Stripe, PayPal, or another provider to be connected later.
          </DialogDescription>
        </DialogHeader>

        {complete ? (
          <div className="donation-confirmation" role="status">
            <span><CheckIcon /></span>
            <div>
              <strong>Donation intent captured</strong>
              <p>€{amount} is ready for the future checkout handoff.</p>
            </div>
          </div>
        ) : (
          <div className="donation-fields">
            <fieldset>
              <legend>Choose an amount</legend>
              <div>
                {["25", "50", "100", "250"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={amount === value}
                    onClick={() => setAmount(value)}
                  >
                    €{value}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              Email for receipt
              <input type="email" placeholder="you@example.org" />
            </label>
          </div>
        )}

        <DialogFooter>
          {!complete && (
            <Button onClick={() => setComplete(true)}>
              Continue with €{amount}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function Page() {
  const [active, setActive] = useState(0)
  const selected = designs[active]

  const move = useCallback((direction: -1 | 1) => {
    setActive((current) => (current + direction + designs.length) % designs.length)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") move(-1)
      if (event.key === "ArrowRight") move(1)
      const key = Number(event.key)
      if (key >= 1 && key <= 9) setActive(key - 1)
      if (event.key === "0") setActive(9)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [move])

  const openFullscreen = () => {
    document.querySelector(".design-stage")?.requestFullscreen?.()
  }

  return (
    <main className="concept-viewer">
      <section className="design-stage" aria-live="polite">
        <div className="viewer-topbar">
          <div>
            <span>HLM Paris 2026 · Design showcase</span>
            <strong>{String(active + 1).padStart(2, "0")} / 10 · {selected.name}</strong>
          </div>
          <div className="viewer-actions">
            <DonationPrototype />
            <Button variant="outline" size="icon-sm" aria-label="Show fullscreen" onClick={openFullscreen}>
              <ExpandIcon />
            </Button>
          </div>
        </div>

        <div className="design-canvas" key={selected.file}>
          <Image
            src={selected.file}
            alt={selected.name + " website design for the Paris 2026 seminar"}
            fill
            priority
            sizes="100vw"
          />
        </div>
      </section>

      <nav className="bottom-switcher" aria-label="Website design concepts">
        <div className="switcher-summary">
          <span>{String(active + 1).padStart(2, "0")}</span>
          <div><strong>{selected.name}</strong><small>{selected.type}</small></div>
        </div>

        <Button variant="outline" size="icon" aria-label="Previous design" onClick={() => move(-1)}>
          <ArrowLeftIcon />
        </Button>

        <div className="design-thumbnails" role="tablist" aria-label="Select a concept">
          {designs.map((design, index) => (
            <button
              key={design.name}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-label={String(index + 1) + ". " + design.name}
              onClick={() => setActive(index)}
            >
              <Image src={design.file} alt="" fill sizes="100px" />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <Button variant="outline" size="icon" aria-label="Next design" onClick={() => move(1)}>
          <ArrowRightIcon />
        </Button>

        <div className="keyboard-hint"><InfoIcon /><span>Arrows or 1–0</span></div>
      </nav>
    </main>
  )
}
