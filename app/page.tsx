"use client"

import Image from "next/image"
import { FormEvent, ReactNode, useCallback, useEffect, useState } from "react"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarDaysIcon,
  CheckIcon,
  Clock3Icon,
  ExpandIcon,
  FileTextIcon,
  HandHeartIcon,
  InfoIcon,
  MapPinIcon,
  MenuIcon,
  Mic2Icon,
  MoveRightIcon,
  QuoteIcon,
  SearchIcon,
  UsersIcon,
  WavesIcon,
  XIcon,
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

const programme = [
  ["09:30", "Rights, citizenship and equal belonging"],
  ["11:15", "Evidence from communities and institutions"],
  ["14:00", "Women, children and displacement"],
  ["16:15", "Building the Paris Declaration"],
]

function DonationDialog({ label = "Donate", className = "" }: { label?: string; className?: string }) {
  const [amount, setAmount] = useState("100")
  const [email, setEmail] = useState("")
  const [complete, setComplete] = useState(false)

  return (
    <Dialog onOpenChange={(open) => !open && setComplete(false)}>
      <DialogTrigger render={<button className={className} type="button" />}>
        <HandHeartIcon /> {label}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Badge variant="secondary">Payment-provider ready</Badge>
          <DialogTitle>Support the Paris seminar</DialogTitle>
          <DialogDescription>
            Choose a contribution. The final provider will be connected before launch.
          </DialogDescription>
        </DialogHeader>
        {complete ? (
          <div className="donation-confirmation" role="status">
            <span><CheckIcon /></span>
            <div><strong>Donation intent captured</strong><p>€{amount} is ready for checkout for {email || "your email"}.</p></div>
          </div>
        ) : (
          <div className="donation-fields">
            <fieldset>
              <legend>Choose an amount</legend>
              <div>{["25", "50", "100", "250"].map((value) => (
                <button key={value} type="button" aria-pressed={amount === value} onClick={() => setAmount(value)}>€{value}</button>
              ))}</div>
            </fieldset>
            <label>Email for receipt<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.org" /></label>
          </div>
        )}
        <DialogFooter>{!complete && <Button onClick={() => setComplete(true)}>Continue with €{amount}<ArrowRightIcon data-icon="inline-end" /></Button>}</DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function RegisterDialog({ className = "", label = "Register interest" }: { className?: string; label?: string }) {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent) => { event.preventDefault(); setSent(true) }
  return (
    <Dialog onOpenChange={(open) => !open && setSent(false)}>
      <DialogTrigger render={<button className={className} type="button" />}>{label}<MoveRightIcon /></DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Register your interest</DialogTitle><DialogDescription>Receive programme, venue and speaker announcements for Paris 2026.</DialogDescription></DialogHeader>
        {sent ? <div className="donation-confirmation" role="status"><span><CheckIcon /></span><div><strong>You are on the list</strong><p>We will send updates as the programme is confirmed.</p></div></div> :
          <form className="register-form" onSubmit={submit}>
            <label>Full name<input required name="name" placeholder="Your name" /></label>
            <label>Email<input required type="email" name="email" placeholder="you@example.org" /></label>
            <label>Organisation<input name="organisation" placeholder="Optional" /></label>
            <Button type="submit">Register interest<ArrowRightIcon data-icon="inline-end" /></Button>
          </form>}
      </DialogContent>
    </Dialog>
  )
}

function LiveNav({ brand, compact = false }: { brand: ReactNode; compact?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <header className={compact ? "live-nav compact" : "live-nav"}>
      <a className="live-brand" href="#top" aria-label="Back to top">{brand}</a>
      <button className="mobile-menu" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <XIcon /> : <MenuIcon />}</button>
      <nav className={open ? "site-links open" : "site-links"} aria-label="Seminar navigation">
        <a href="#about" onClick={() => setOpen(false)}>About</a><a href="#programme" onClick={() => setOpen(false)}>Programme</a><a href="#voices" onClick={() => setOpen(false)}>Voices</a><a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        <DonationDialog className="nav-donate" />
      </nav>
    </header>
  )
}

function EventMeta() {
  return <div className="event-meta"><span><CalendarDaysIcon />19–20 October 2026</span><span><MapPinIcon />Paris, France</span></div>
}

function ProgrammeRows() {
  return <div className="programme-rows">{programme.map(([time, title]) => <article key={time}><time>{time}</time><h3>{title}</h3><ArrowRightIcon /></article>)}</div>
}

function WitnessMosaic() {
  return <article className="live-site witness" id="top">
    <LiveNav brand={<><b>WHF</b><span>World Hindu Foundation</span></>} />
    <section className="witness-hero">
      <div className="witness-copy"><p className="eyebrow">Global seminar · Paris 2026</p><h1>Echoes of<br />Anguish</h1><h2>Standing with Hindus in Bangladesh</h2><p>Voices, evidence and partnerships brought together for dignity, equal citizenship and lasting action.</p><EventMeta /><div className="hero-actions"><RegisterDialog className="solid-action" /><DonationDialog className="line-action" /></div></div>
      <div className="witness-photo"><Image src="/assets/community-portrait.png" alt="Four members of the Bangladeshi Hindu community" fill sizes="55vw" priority /></div>
    </section>
    <section className="witness-strip"><span>Policy dialogue</span><span>Academic research</span><span>Community voices</span><span>Media & storytelling</span></section>
    <section className="editorial-section" id="about"><p className="section-index">Why now / 01</p><h2>A forum where lived realities become public action.</h2><div><p>Across borders, communities are asking the same urgent questions: how can rights be protected, evidence preserved and institutions held accountable?</p><p>Paris brings researchers, advocates and decision-makers into one room to build a shared agenda.</p></div></section>
    <section className="programme-section" id="programme"><p className="section-index">Programme / 02</p><ProgrammeRows /></section>
  </article>
}

function RedThread() {
  return <article className="live-site red-thread" id="top">
    <LiveNav brand={<><b>RIGHTS / 26</b><span>Paris forum</span></>} />
    <section className="thread-hero"><div className="thread-kicker">A global seminar on the future of equal citizenship</div><h1>Breaking<br />the silence.</h1><div className="thread-aside"><EventMeta /><p>One continuous story—from memory, to evidence, to accountability.</p><RegisterDialog className="thread-button" label="Join the forum" /></div></section>
    <div className="moving-line" aria-hidden="true"><span>Witness</span><span>Document</span><span>Convene</span><span>Act</span></div>
    <section className="thread-story" id="about"><div className="thread-rule"><span /></div><p className="eyebrow">The red thread</p><h2>What happens to one community belongs in the world’s record.</h2><div className="thread-columns"><p>Testimony holds memory. Research gives it public weight. Dialogue turns evidence into commitments that can be measured.</p><blockquote>“Dignity is not a request. It is the foundation of citizenship.”</blockquote></div></section>
    <section className="thread-agenda" id="programme"><div><p className="eyebrow">19 October</p><h2>Evidence</h2></div><div><p className="eyebrow">20 October</p><h2>Action</h2></div><ProgrammeRows /></section>
  </article>
}

function Courtyard() {
  return <article className="live-site courtyard" id="top">
    <LiveNav brand={<><b>THE COURTYARD</b><span>Paris · 2026</span></>} compact />
    <section className="courtyard-hero"><Image src="/assets/courtyard.png" alt="Bengali terracotta temple courtyard prepared for conversation" fill sizes="100vw" priority /><div className="courtyard-card"><p className="eyebrow">A place to gather</p><h1>Light in the Courtyard</h1><p>Culture, belonging and the future of Hindu communities in Bangladesh.</p><EventMeta /><RegisterDialog className="clay-action" /></div></section>
    <section className="courtyard-intro" id="about"><span>একসাথে · together</span><h2>Hard conversations need a humane room.</h2><p>This seminar is designed as a courtyard: open to many disciplines, grounded in cultural memory, and arranged so every voice can be heard.</p></section>
    <section className="courtyard-grid" id="programme"><article><span>Morning</span><h3>Memory & belonging</h3><p>Heritage, place and the stories families carry.</p></article><article><span>Midday</span><h3>Rights & realities</h3><p>Evidence, institutions and equal protection.</p></article><article><span>Evening</span><h3>A shared table</h3><p>From dialogue toward a Paris declaration.</p></article></section>
  </article>
}

function EvidenceRoom() {
  const [filter, setFilter] = useState("All evidence")
  return <article className="live-site evidence" id="top">
    <LiveNav brand={<><SearchIcon /><b>EVIDENCE ROOM</b><span>Archive 26</span></>} />
    <section className="evidence-hero"><div className="evidence-image"><Image src="/assets/archive-table.png" alt="Historical documents, maps and photographs arranged on an archive table" fill sizes="60vw" priority /></div><div className="evidence-panel"><Badge>Open dossier</Badge><h1>The record is still speaking.</h1><p>A research seminar connecting historic evidence with contemporary testimony and policy.</p><EventMeta /><RegisterDialog className="evidence-action" label="Enter the archive" /></div></section>
    <section className="evidence-index" id="about"><div className="evidence-heading"><p className="eyebrow">Browse the record</p><h2>Four lenses. One public history.</h2></div><div className="filter-row" role="group" aria-label="Evidence filter">{["All evidence", "Testimony", "Policy", "Heritage"].map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="dossier-grid">{["Citizenship & law", "Displacement records", "Women & children", "Cultural heritage"].map((title, index) => <article key={title}><span>File 0{index + 1}</span><FileTextIcon /><h3>{title}</h3><p>{filter === "All evidence" ? "Documents, testimony and expert analysis" : `${filter} materials and seminar notes`}</p><button type="button">Open file <ArrowRightIcon /></button></article>)}</div></section>
  </article>
}

function ConscienceMotion() {
  return <article className="live-site motion" id="top">
    <LiveNav brand={<><b>CONSCIENCE!</b><span>Paris 2026</span></>} />
    <div className="motion-ticker"><span>19—20 OCTOBER · PARIS · RIGHTS NEED A ROOM · </span><span>19—20 OCTOBER · PARIS · RIGHTS NEED A ROOM · </span></div>
    <section className="motion-hero"><div className="motion-word"><span>MAKE THE</span><h1>WORLD</h1><span>LISTEN.</span></div><div className="motion-card blue"><p>Global seminar</p><h2>Voice is a public force.</h2></div><div className="motion-card red"><EventMeta /><RegisterDialog className="motion-action" label="I’m listening" /></div><div className="motion-arrow"><ArrowDownIcon /></div></section>
    <section className="motion-manifesto" id="about"><p>Not another quiet conference.</p><h2>Two days to turn witness into pressure, pressure into policy, and policy into protection.</h2></section>
    <section className="motion-programme" id="programme"><div className="motion-label">LIVE / PARIS</div>{programme.map(([time, title], index) => <article key={time}><b>0{index + 1}</b><time>{time}</time><h3>{title}</h3><ArrowRightIcon /></article>)}</section>
  </article>
}

function ParisAssembly() {
  return <article className="live-site assembly" id="top">
    <LiveNav brand={<><b>PARIS ASSEMBLY</b><span>for dignity & rights</span></>} />
    <section className="assembly-hero"><div className="assembly-title"><p className="eyebrow">Global seminar · October 2026</p><h1>We assemble<br />for equality.</h1><p>Leaders, researchers and communities building a practical agenda for the rights and future of Hindus in Bangladesh.</p><div className="hero-actions"><RegisterDialog className="assembly-action" /><DonationDialog className="assembly-donate" /></div></div><div className="assembly-date"><span>19</span><i>→</i><span>20</span><small>OCT / PARIS</small></div></section>
    <section className="assembly-banner"><strong>PARIS</strong><span>One room. Many institutions. A shared commitment.</span></section>
    <section className="assembly-agenda" id="programme"><div><p className="eyebrow">Assembly agenda</p><h2>From plenary to pledge.</h2></div><ProgrammeRows /></section>
    <section className="assembly-pledge" id="about"><h2>A declaration built to travel beyond the room.</h2><RegisterDialog className="assembly-action" label="Take a seat" /></section>
  </article>
}

function RiverLedger() {
  const [fact, setFact] = useState(0)
  const facts = ["Rights must reach every district.", "Evidence must cross every border.", "Policy must follow lived reality."]
  return <article className="live-site river" id="top">
    <LiveNav brand={<><WavesIcon /><b>RIVER LEDGER</b><span>Bangladesh → Paris</span></>} />
    <section className="river-hero"><Image src="/assets/river-delta.png" alt="Aerial view of the Bangladesh river delta" fill sizes="100vw" priority /><div className="river-copy"><p className="eyebrow">A seminar shaped by place</p><h1>Rights flow<br />across borders.</h1><p>{facts[fact]}</p><button type="button" onClick={() => setFact((value) => (value + 1) % facts.length)}>Next current <ArrowRightIcon /></button></div><div className="river-date"><b>19—20</b><span>October 2026<br />Paris, France</span></div></section>
    <section className="river-stats" id="about"><article><b>08</b><span>policy currents</span></article><article><b>24</b><span>invited voices</span></article><article><b>02</b><span>days in Paris</span></article><article><b>01</b><span>shared declaration</span></article></section>
    <section className="river-programme" id="programme"><div><p className="eyebrow">The confluence</p><h2>Where research, testimony and policy meet.</h2><RegisterDialog className="river-action" label="Join the confluence" /></div><ProgrammeRows /></section>
  </article>
}

function Chorus() {
  const [voice, setVoice] = useState(0)
  const voices = ["Belonging should never depend on silence.", "A protected future begins with a public record.", "We speak together so no story stands alone."]
  return <article className="live-site chorus" id="top">
    <LiveNav brand={<><b>CHORUS</b><span>Many voices · one future</span></>} />
    <section className="chorus-hero"><div className="chorus-photo"><Image src="/assets/community-portrait.png" alt="Four community members standing together" fill sizes="52vw" priority /></div><div className="chorus-copy"><p className="eyebrow">Global seminar · Paris</p><h1>Many voices.<br />One shared future.</h1><blockquote><QuoteIcon />{voices[voice]}</blockquote><div className="voice-controls"><button type="button" onClick={() => setVoice((voice + voices.length - 1) % voices.length)} aria-label="Previous voice"><ArrowLeftIcon /></button><span>{voice + 1} / {voices.length}</span><button type="button" onClick={() => setVoice((voice + 1) % voices.length)} aria-label="Next voice"><ArrowRightIcon /></button></div><RegisterDialog className="chorus-action" label="Add your voice" /></div></section>
    <section className="chorus-voices" id="voices"><p className="eyebrow">Who is in the room</p><div><article><Mic2Icon /><h3>Community leaders</h3><p>Grounding the agenda in lived experience.</p></article><article><UsersIcon /><h3>Researchers</h3><p>Connecting evidence across disciplines.</p></article><article><FileTextIcon /><h3>Policy makers</h3><p>Turning commitments into public action.</p></article></div></section>
    <section className="chorus-programme" id="programme"><h2>The programme is a conversation.</h2><ProgrammeRows /></section>
  </article>
}

function NightTestimony() {
  return <article className="live-site night" id="top">
    <LiveNav brand={<><b>NIGHT OF TESTIMONY</b><span>Paris · 19 October</span></>} compact />
    <section className="night-hero"><Image src="/assets/paris-night.png" alt="The Seine and Paris at night" fill sizes="100vw" priority /><div className="night-shade" /><div className="night-copy"><p className="eyebrow">When testimony enters the room</p><h1>Silence<br />changes shape.</h1><p>An evening of first-person testimony, documentary evidence and collective witness.</p><EventMeta /><RegisterDialog className="night-action" label="Reserve a seat" /></div><div className="night-time"><Clock3Icon /><b>19:30</b><span>Doors at 18:45</span></div></section>
    <section className="night-stories" id="about"><div><p className="eyebrow">Three movements</p><h2>Memory. Witness. Resolve.</h2></div><ol><li><span>01</span><h3>The stories carried</h3><p>Families and communities speak in their own words.</p></li><li><span>02</span><h3>The record examined</h3><p>Researchers connect testimony with documented patterns.</p></li><li><span>03</span><h3>The room responds</h3><p>Delegates commit to the work beyond Paris.</p></li></ol></section>
  </article>
}

function DeclarationLab() {
  const [name, setName] = useState("")
  const [signed, setSigned] = useState(false)
  return <article className="live-site declaration" id="top">
    <LiveNav brand={<><b>Declaration Lab</b><span>PARIS 2026</span></>} />
    <section className="declaration-hero"><div className="declaration-note">A declaration is a promise we build in public.</div><div className="declaration-main"><p className="eyebrow">Global seminar</p><EventMeta /><h1>Dignity is a <u>declaration</u> we make together.</h1><p>Toward the <b>Paris Declaration</b> on the rights and future of Hindus in Bangladesh.</p></div><aside><p className="eyebrow">Add your voice</p><p>Delegates, researchers, donors, civil society and diaspora communities—your voice shapes the Declaration.</p><DonationDialog className="declaration-donate" /></aside></section>
    <section className="signature-band" id="about"><div><p>Paris Declaration</p><span>on the rights and future of Hindus in Bangladesh</span></div><form onSubmit={(event) => { event.preventDefault(); if (name.trim()) setSigned(true) }}>{signed ? <strong><CheckIcon /> {name}, your voice has been added.</strong> : <><label htmlFor="signature">Sign to shape the declaration</label><div><input id="signature" value={name} onChange={(event) => setName(event.target.value)} placeholder="Add your name" /><button type="submit">Sign <ArrowRightIcon /></button></div></>}</form></section>
    <section className="declaration-pledges" id="voices"><p className="eyebrow">Recent pledges</p><div><span>Aarhus University</span><span>Centre for Policy Dialogue</span><span>Human Rights Watch</span><span>University of Oslo</span><span>CIVICUS</span><span>Global Hindu Diaspora Forum</span></div></section>
  </article>
}

const livePages = [WitnessMosaic, RedThread, Courtyard, EvidenceRoom, ConscienceMotion, ParisAssembly, RiverLedger, Chorus, NightTestimony, DeclarationLab]

export default function Page() {
  const [active, setActive] = useState(0)
  const selected = designs[active]
  const LivePage = livePages[active]
  const move = useCallback((direction: -1 | 1) => setActive((current) => (current + direction + designs.length) % designs.length), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      if (event.key === "ArrowLeft") move(-1)
      if (event.key === "ArrowRight") move(1)
      const key = Number(event.key)
      if (key >= 1 && key <= 9) setActive(key - 1)
      if (event.key === "0") setActive(9)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [move])

  useEffect(() => { document.querySelector(".site-scroll")?.scrollTo({ top: 0 }) }, [active])

  return <main className="concept-viewer">
    <section className="design-stage">
      <div className="preview-bar"><span><i /> Live concept</span><strong>{String(active + 1).padStart(2, "0")} / 10 · {selected.name}</strong><button type="button" aria-label="Show fullscreen" onClick={() => document.querySelector(".design-stage")?.requestFullscreen?.()}><ExpandIcon /></button></div>
      <div className="site-scroll" key={selected.name}><LivePage /></div>
    </section>
    <nav className="bottom-switcher" aria-label="Website design concepts">
      <div className="switcher-summary"><span>{String(active + 1).padStart(2, "0")}</span><div><strong>{selected.name}</strong><small>{selected.type}</small></div></div>
      <Button variant="outline" size="icon" aria-label="Previous design" onClick={() => move(-1)}><ArrowLeftIcon /></Button>
      <div className="design-thumbnails" role="tablist" aria-label="Select a concept">{designs.map((design, index) => <button key={design.name} type="button" role="tab" aria-selected={active === index} aria-label={`${index + 1}. ${design.name}`} onClick={() => setActive(index)}><Image src={design.file} alt="" fill sizes="100px" /><span>{String(index + 1).padStart(2, "0")}</span></button>)}</div>
      <Button variant="outline" size="icon" aria-label="Next design" onClick={() => move(1)}><ArrowRightIcon /></Button>
      <div className="keyboard-hint"><InfoIcon /><span>Arrows or 1–0</span></div>
    </nav>
  </main>
}
