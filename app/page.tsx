"use client"

import Image from "next/image"
import { FormEvent, ReactNode, useCallback, useEffect, useState } from "react"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  Building2Icon,
  CalendarDaysIcon,
  CheckIcon,
  Clock3Icon,
  ExpandIcon,
  ExternalLinkIcon,
  FileTextIcon,
  HandHeartIcon,
  HeartHandshakeIcon,
  InfoIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  Mic2Icon,
  MoveRightIcon,
  NewspaperIcon,
  QuoteIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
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

const contextTopics = [
  { title: "Historical background", period: "1947 - present", text: "A concise account of partition, constitutional change and the long struggle for equal citizenship.", icon: BookOpenIcon },
  { title: "Demographic trends", period: "Verified data series", text: "Census change, migration and community distribution presented with sources and methodology.", icon: UsersIcon },
  { title: "Refugees & displacement", period: "1947 - present", text: "Movements across borders, internal displacement and the continuing search for safety and belonging.", icon: WavesIcon },
  { title: "Women & children", period: "Protection lens", text: "Gendered impacts, family safety and child protection, with approved statistics to be added.", icon: HeartHandshakeIcon },
  { title: "Religious freedom", period: "Documented incidents", text: "A sourced record of killings, arson, looting, attacks on places of worship and displacement.", icon: ShieldCheckIcon },
  { title: "Cultural contributions", period: "A living legacy", text: "Education, libraries, healthcare, arts, science, entrepreneurship and nation building.", icon: SparklesIcon },
  { title: "Contemporary challenges", period: "Current situation", text: "The present policy, security and social conditions communities navigate today.", icon: NewspaperIcon },
]

const dayOne = [
  ["08:30", "Tea and registration"], ["09:30", "Opening audiovisual"], ["10:00", "Keynote address"],
  ["11:00", "Panel discussions"], ["13:00", "Networking lunch"], ["16:30", "Closing session for Day 1"],
]

const dayTwo = [
  ["09:00", "Opening audiovisual or presentation"], ["09:30", "Sessions 1 and 2"], ["11:30", "Tea break"],
  ["12:00", "Policy roundtable"], ["14:30", "Sessions 3 and 4"], ["16:00", "Adoption of the Paris Declaration"],
  ["17:00", "Agni Sakshi - Sacred Pledge Ceremony"], ["17:45", "Closing remarks"],
]

const speakers = [
  { name: "Dr Anika Sen", role: "Human-rights lawyer", country: "Bangladesh", image: "/assets/speaker-anika-sen.png", bio: "Works on constitutional equality, minority protection and access to justice." },
  { name: "Prof Arun Bose", role: "Historian and author", country: "France", image: "/assets/speaker-arun-bose.png", bio: "Researches partition, citizenship and the social history of modern Bengal." },
  { name: "Dr Maya Dhar", role: "Demographic researcher", country: "United Kingdom", image: "/assets/speaker-maya-dhar.png", bio: "Studies migration, census change and evidence standards for public policy." },
  { name: "Dev Mitra", role: "Diaspora civic organiser", country: "United States", image: "/assets/speaker-dev-mitra.png", bio: "Builds international coalitions connecting community priorities with institutions." },
]

function DonationDialog({ label = "Donate", className = "" }: { label?: string; className?: string }) {
  const [amount, setAmount] = useState("100")
  const [email, setEmail] = useState("")
  const [method, setMethod] = useState("Card")
  const [processing, setProcessing] = useState(false)
  const [complete, setComplete] = useState(false)

  const finish = () => {
    setProcessing(true)
    window.setTimeout(() => { setProcessing(false); setComplete(true) }, 650)
  }

  return (
    <Dialog onOpenChange={(open) => { if (!open) { setComplete(false); setProcessing(false) } }}>
      <DialogTrigger render={<button className={className} type="button" />}>
        <HandHeartIcon /> {label}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <Badge variant="secondary">Payment-provider ready</Badge>
          <DialogTitle>Support the Paris seminar</DialogTitle>
          <DialogDescription>
            Complete the mock checkout below. No money is collected in this prototype.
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
            <fieldset className="payment-methods">
              <legend>Payment method</legend>
              <div>{["Card", "PayPal", "Bank transfer"].map((item) => <button key={item} type="button" aria-pressed={method === item} onClick={() => setMethod(item)}>{item}</button>)}</div>
            </fieldset>
            {method === "Card" ? <div className="mock-card-fields"><label>Card number<input inputMode="numeric" placeholder="4242 4242 4242 4242" /></label><div><label>Expiry<input placeholder="10/28" /></label><label>CVC<input placeholder="123" /></label></div></div> : <p className="payment-note">A secure {method} handoff will open here when the production provider is connected.</p>}
            <p className="mock-disclaimer"><ShieldCheckIcon /> Demonstration checkout - no real payment is processed.</p>
          </div>
        )}
        <DialogFooter>{!complete && <Button disabled={processing || !email} onClick={finish}>{processing ? "Processing mock payment…" : `Pay €${amount} (mock)`}<ArrowRightIcon data-icon="inline-end" /></Button>}</DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function RegisterDialog({ className = "", label = "Register interest" }: { className?: string; label?: string }) {
  const [step, setStep] = useState(0)
  const [ticket, setTicket] = useState("Delegate pass")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const prices: Record<string, number> = { "Delegate pass": 120, "Student pass": 45, "Online access": 30 }
  const submit = (event: FormEvent) => { event.preventDefault(); setStep(1) }
  return (
    <Dialog onOpenChange={(open) => !open && setStep(0)}>
      <DialogTrigger render={<button className={className} type="button" />}>{label}<MoveRightIcon /></DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><Badge variant="secondary">Step {Math.min(step + 1, 3)} of 3</Badge><DialogTitle>{step === 0 ? "Register for Paris 2026" : step === 1 ? "Mock registration payment" : "Registration confirmed"}</DialogTitle><DialogDescription>{step === 0 ? "Choose attendance and enter delegate details." : step === 1 ? "Review the pass and simulate a secure payment." : "Your mock booking has been recorded."}</DialogDescription></DialogHeader>
        {step === 2 ? <div className="donation-confirmation" role="status"><span><CheckIcon /></span><div><strong>Registration confirmed</strong><p>{name}, your {ticket.toLowerCase()} is reserved. A confirmation would be sent to {email}.</p></div></div> : step === 0 ?
          <form className="register-form" onSubmit={submit}>
            <label>Attendance type<select value={ticket} onChange={(event) => setTicket(event.target.value)}>{Object.entries(prices).map(([item, price]) => <option key={item} value={item}>{item} - €{price}</option>)}</select></label>
            <label>Full name<input required name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label>
            <label>Email<input required type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.org" /></label>
            <label>Organisation<input name="organisation" placeholder="Optional" /></label>
            <Button type="submit">Continue to mock payment<ArrowRightIcon data-icon="inline-end" /></Button>
          </form> : <div className="registration-payment"><div><span>{ticket}</span><strong>€{prices[ticket]}</strong></div><div className="mock-card-fields"><label>Card number<input inputMode="numeric" placeholder="4242 4242 4242 4242" /></label><div><label>Expiry<input placeholder="10/28" /></label><label>CVC<input placeholder="123" /></label></div></div><p className="mock-disclaimer"><ShieldCheckIcon /> Test mode - no card is charged.</p><Button onClick={() => setStep(2)}>Pay €{prices[ticket]} (mock)<ArrowRightIcon data-icon="inline-end" /></Button></div>}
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
        <a href="#full-about" onClick={() => setOpen(false)}>About</a><a href="#context" onClick={() => setOpen(false)}>Context</a><a href="#full-programme" onClick={() => setOpen(false)}>Programme</a><a href="#speakers" onClick={() => setOpen(false)}>Speakers</a><a href="#media-centre" onClick={() => setOpen(false)}>Media</a><a href="#support" onClick={() => setOpen(false)}>Support</a>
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

function EngagementDialog({ kind }: { kind: string }) {
  const [sent, setSent] = useState(false)
  return <Dialog onOpenChange={(open) => !open && setSent(false)}>
    <DialogTrigger render={<button className="engagement-action" type="button" />}>Apply for {kind}<ArrowRightIcon /></DialogTrigger>
    <DialogContent className="sm:max-w-md">
      <DialogHeader><Badge variant="secondary">Engage and support</Badge><DialogTitle>{kind} enquiry</DialogTitle><DialogDescription>Send a prototype enquiry to the organising team.</DialogDescription></DialogHeader>
      {sent ? <div className="donation-confirmation" role="status"><span><CheckIcon /></span><div><strong>Enquiry received</strong><p>The {kind.toLowerCase()} team would follow up by email.</p></div></div> : <form className="register-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}><label>Full name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@example.org" /></label><label>Organisation<input placeholder="Organisation or outlet" /></label><label>Tell us how you would like to help<textarea required placeholder={`Your ${kind.toLowerCase()} enquiry`} /></label><Button type="submit">Send enquiry<ArrowRightIcon data-icon="inline-end" /></Button></form>}
    </DialogContent>
  </Dialog>
}

function Countdown() {
  const [remaining, setRemaining] = useState({ days: "--", hours: "--", minutes: "--" })
  useEffect(() => {
    const update = () => {
      const milliseconds = Math.max(0, new Date("2026-10-19T09:00:00+02:00").getTime() - Date.now())
      setRemaining({ days: String(Math.floor(milliseconds / 86400000)).padStart(2, "0"), hours: String(Math.floor(milliseconds / 3600000) % 24).padStart(2, "0"), minutes: String(Math.floor(milliseconds / 60000) % 60).padStart(2, "0") })
    }
    update()
    const timer = window.setInterval(update, 60000)
    return () => window.clearInterval(timer)
  }, [])
  return <div className="full-countdown" aria-label="Countdown to the seminar"><p>Paris begins in</p><div><span><b>{remaining.days}</b><small>Days</small></span><span><b>{remaining.hours}</b><small>Hours</small></span><span><b>{remaining.minutes}</b><small>Minutes</small></span></div></div>
}

function CompleteSiteContent() {
  const [slide, setSlide] = useState(0)
  const [day, setDay] = useState<1 | 2>(1)
  const [mediaTab, setMediaTab] = useState("Press releases")
  const [contactSent, setContactSent] = useState(false)
  const slides = [
    { title: "The programme framework is now open", text: "Two days move from understanding and evidence to commitment and declaration.", image: "/assets/courtyard.png" },
    { title: "Research desk: building the public record", text: "Researchers are reviewing source standards for the context and evidence sections.", image: "/assets/archive-table.png" },
    { title: "From Bangladesh to Paris", text: "Community, academic and policy voices meet across borders in October 2026.", image: "/assets/river-delta.png" },
  ]
  const mediaItems: Record<string, string[]> = {
    "Press releases": ["Paris seminar announced for October 2026", "Organising committee opens registration"],
    "Event updates": ["Speaker nominations now under review", "Paris Declaration drafting process begins"],
    "Media coverage": ["International desks invited to request accreditation", "Background brief available for editors"],
    "Interviews": ["Why evidence matters: conversation with the research chair", "Building a declaration communities can use"],
  }
  const publications = [
    { type: "Research paper", title: "Citizenship, belonging and the public record", image: "/assets/archive-table.png", href: "https://www.ohchr.org/" },
    { type: "Government report", title: "Freedom of religion or belief: source guide", image: "/assets/courtyard.png", href: "https://www.un.org/" },
    { type: "Video briefing", title: "From displacement to durable protection", image: "/assets/river-delta.png", href: "https://www.youtube.com/" },
  ]

  return <div className="complete-requirements">
    <section className="requirements-home" aria-label="Homepage updates and countdown">
      <div className="home-carousel"><div className="carousel-image"><Image src={slides[slide].image} alt="" fill sizes="55vw" /></div><div className="carousel-copy"><p className="requirement-kicker">Featured update {slide + 1} / {slides.length}</p><h2>{slides[slide].title}</h2><p>{slides[slide].text}</p><div><button type="button" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} aria-label="Previous update"><ArrowLeftIcon /></button><button type="button" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next update"><ArrowRightIcon /></button></div></div></div>
      <Countdown />
      <div className="home-statistics"><article><b>1947 - present</b><span>historical scope</span></article><article><b>07</b><span>context lenses</span></article><article><b>02</b><span>conference days</span></article><article><b>01</b><span>Paris Declaration</span></article></div>
    </section>

    <section className="requirements-section about-complete" id="full-about"><div className="requirements-heading"><p className="requirement-kicker">About the initiative</p><h2>Why “Hindu Lives Matter in Bangladesh”?</h2></div><div className="about-columns"><article><span>Mission</span><h3>Make evidence visible and dignity actionable.</h3><p>Convene communities, researchers, media and decision-makers around verified history, present realities and practical commitments.</p></article><article><span>Vision</span><h3>Equal citizenship without fear or silence.</h3><p>A future where Hindu communities in Bangladesh can live, worship, contribute and belong with full rights and protection.</p></article></div>
      <div className="leadership-grid"><article><Image src="/assets/speaker-anika-sen.png" alt="Illustrative organising chair portrait" width={440} height={520} sizes="240px" /><div><span>Organising team</span><h3>Dr Anika Sen</h3><p>Illustrative chair profile - constitutional lawyer and programme convenor.</p></div></article><article><Image src="/assets/speaker-arun-bose.png" alt="Illustrative advisory council portrait" width={440} height={520} sizes="240px" /><div><span>Advisory Council</span><h3>Prof Arun Bose</h3><p>Illustrative council profile - historian advising the research and heritage programme.</p></div></article></div>
    </section>

    <section className="requirements-section context-complete" id="context"><div className="requirements-heading"><p className="requirement-kicker">Understanding the context</p><h2>History, evidence and the present day.</h2><p>Approved source citations and verified statistics will replace prototype copy before publication.</p></div><div className="context-grid">{contextTopics.map(({ title, period, text, icon: Icon }, index) => <article key={title}><span>0{index + 1}</span><Icon /><small>{period}</small><h3>{title}</h3><p>{text}</p><button type="button">Explore topic<ArrowRightIcon /></button></article>)}</div></section>

    <section className="requirements-section programme-complete" id="full-programme"><div className="requirements-heading"><p className="requirement-kicker">Conference programme</p><h2>Understand. Engage. Inspire.<br />Collaborate. Commit. Conclude.</h2></div><div className="day-switcher" role="tablist" aria-label="Conference days"><button type="button" role="tab" aria-selected={day === 1} onClick={() => setDay(1)}><span>Day one</span><b>Understand - Engage - Inspire</b></button><button type="button" role="tab" aria-selected={day === 2} onClick={() => setDay(2)}><span>Day two</span><b>Collaborate - Commit - Conclude</b></button></div><div className="full-schedule">{(day === 1 ? dayOne : dayTwo).map(([time, title], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><time>{time}</time><h3>{title}</h3><button type="button" aria-label={`Read about ${title}`}><ArrowRightIcon /></button></article>)}</div></section>

    <section className="requirements-section speakers-complete" id="speakers"><div className="requirements-heading"><p className="requirement-kicker">Featured speakers</p><h2>Voices bringing evidence into the room.</h2><p>Illustrative profiles show the required photo, biography, country and optional social link fields.</p></div><div className="speaker-grid">{speakers.map((speaker) => <article key={speaker.name}><div className="speaker-image"><Image src={speaker.image} alt={speaker.name} fill sizes="300px" /></div><div><span>{speaker.country}</span><h3>{speaker.name}</h3><b>{speaker.role}</b><p>{speaker.bio}</p><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label={`${speaker.name} on LinkedIn`}><ExternalLinkIcon /> LinkedIn</a></div></article>)}</div></section>

    <section className="requirements-section publications-complete" id="publications"><div className="requirements-heading"><p className="requirement-kicker">Publications and media</p><h2>Read, watch and examine the record.</h2></div><div className="publication-grid">{publications.map((item) => <a key={item.title} href={item.href} target="_blank" rel="noreferrer"><div><Image src={item.image} alt="" fill sizes="380px" /></div><span>{item.type}</span><h3>{item.title}</h3><small>Open in new tab <ExternalLinkIcon /></small></a>)}</div></section>

    <section className="requirements-section partners-complete"><div className="requirements-heading"><p className="requirement-kicker">Partners and sponsors</p><h2>A coalition built across sectors.</h2><p>Final approved organisation marks will replace these reserved logo positions.</p></div><div className="logo-wall">{["Academic partner", "Rights network", "Research centre", "Community partner", "Media partner", "Civic sponsor"].map((name) => <div key={name}><Building2Icon /><span>{name}</span><small>Logo reserved</small></div>)}</div></section>

    <section className="requirements-section support-complete" id="support"><div className="requirements-heading"><p className="requirement-kicker">Engage and support</p><h2>There is more than one way to take part.</h2></div><div className="support-grid"><article><UsersIcon /><h3>Register</h3><p>Attend in Paris or join online.</p><RegisterDialog className="engagement-action" label="Choose a pass" /></article>{["Volunteer", "Partner", "Sponsor", "Media accreditation"].map((kind) => <article key={kind}><HeartHandshakeIcon /><h3>{kind}</h3><p>Send your details to the relevant organising team.</p><EngagementDialog kind={kind} /></article>)}</div></section>

    <section className="requirements-section media-complete" id="media-centre"><div className="requirements-heading"><p className="requirement-kicker">Media centre</p><h2>Newsroom resources for the seminar.</h2></div><div className="media-layout"><div className="media-tabs" role="tablist" aria-label="Media centre sections">{Object.keys(mediaItems).map((tab) => <button key={tab} type="button" role="tab" aria-selected={mediaTab === tab} onClick={() => setMediaTab(tab)}>{tab}</button>)}</div><div className="media-list">{mediaItems[mediaTab].map((title, index) => <article key={title}><span>{mediaTab} · 0{index + 1}</span><h3>{title}</h3><button type="button">Read item<ArrowRightIcon /></button></article>)}</div></div></section>

    <section className="requirements-section contact-complete" id="contact"><div className="requirements-heading"><p className="requirement-kicker">Let’s join hands</p><h2>Start the right conversation.</h2><div className="contact-routes"><span><MailIcon /> General enquiries</span><span><NewspaperIcon /> Media</span><span><CalendarDaysIcon /> Registration</span><span><HandHeartIcon /> Donate</span></div></div>{contactSent ? <div className="contact-success"><CheckIcon /><h3>Message received</h3><p>The appropriate seminar team would respond by email.</p></div> : <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setContactSent(true) }}><label>Enquiry type<select><option>General enquiry</option><option>Media enquiry</option><option>Registration support</option><option>Donation support</option></select></label><label>Name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@example.org" /></label><label>Message<textarea required placeholder="How can we help?" /></label><button type="submit">Send message<ArrowRightIcon /></button></form>}</section>

    <footer className="requirements-footer"><div><b>HLM Paris 2026</b><span>Human rights · dignity · justice</span></div><EventMeta /><div><a href="#full-about">About</a><a href="#publications">Resources</a><a href="#media-centre">Media</a><a href="#contact">Contact</a></div><DonationDialog className="footer-donate" /></footer>
  </div>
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
      <div className="site-scroll" key={selected.name}><div className={`complete-site theme-${active + 1}`}><LivePage /><CompleteSiteContent /></div></div>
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
