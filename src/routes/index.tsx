import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  Globe2,
  Network,
  ShieldCheck,
} from "lucide-react";

import { pilotSite, pilotTimeline } from "@/lib/pilot";
import { CONTACT_HREF, CONTACT_IS_PLACEHOLDER, pilotStatus } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noesyn — Turn delayed discharges into available beds" },
      {
        name: "description",
        content:
          "Noesyn coordinates administrative discharge steps for private hospitals, then proves the time saved through a 90-day outcome-measured pilot.",
      },
      { property: "og:title", content: "Noesyn — Turn delayed discharges into available beds" },
      {
        property: "og:description",
        content:
          "Step-level discharge nudges, human-controlled and measured against real hospital outcomes. Built in India, designed to scale globally.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const workflow = [
  { time: "10:20", label: "Physician orders discharge", note: "Clinical decision unchanged" },
  { time: "10:20", label: "Noesyn starts the coordination plan", note: "Administrative steps only" },
  { time: "10:21", label: "Billing nudged to start early", note: "Coordinator accepts or overrides" },
  { time: "10:24", label: "TPA query escalated", note: "Delay reason captured" },
  { time: "10:26", label: "Housekeeping pre-alerted", note: "One tap to acknowledge" },
];

const steps = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Observe before acting",
    body: "For 21 days, Noesyn learns the hospital’s discharge patterns in shadow mode. No nudges are sent; baseline speed and data quality come first.",
  },
  {
    icon: Clock3,
    number: "02",
    title: "Nudge the next step",
    body: "After the physician’s order, coordinators receive timely prompts: start billing, escalate a TPA query or pre-alert housekeeping.",
  },
  {
    icon: FileCheck2,
    number: "03",
    title: "Prove what changed",
    body: "A stepped-wedge rollout and case-level holdout measure time saved against credible controls—not a before-and-after marketing story.",
  },
];

const moat = [
  {
    icon: ClipboardCheck,
    title: "Override learning",
    body: "Every override carries a one-tap reason code. The system learns when not to nudge—per ward, per shift, per payer—knowledge that only exists inside live deployments.",
  },
  {
    icon: FileCheck2,
    title: "Recommendation → outcome rows",
    body: "Each accepted or overridden nudge is linked to what happened next: order-to-vacate time, bed-ready time, complaints and billing exceptions.",
  },
  {
    icon: Network,
    title: "Pilot design as evidence",
    body: "Randomized ward rollout and a 10–15% case holdout create permissioned comparison rows that ordinary workflow vendors do not capture.",
  },
  {
    icon: BedDouble,
    title: "Benchmarks that compound",
    body: "Subject to contract and law, de-identified aggregated outcomes can power peer benchmarks and better recommendations across partner hospitals.",
  },
];

// Placeholder team until the owner supplies real names.
const team = [
  { initials: "VJ", name: "VJ", role: "Founder & CEO", bio: "Leads product, hospital partnerships and the India-first go-to-market." },
  { initials: "CA", name: "Clinical advisor (joining)", role: "Medical operations", bio: "Hospital operations background; owns the safety guardrails and ethics committee process." },
  { initials: "ML", name: "Engineering lead (hiring)", role: "AI & integrations", bio: "Builds the coordination agent, HIS integrations and NHCX claim messaging." },
];

const buyers = [
  {
    role: "COO & operations",
    value: "Release bed-hours without adding beds",
    detail: "See which administrative steps delay each ward and where coordinator action can help.",
  },
  {
    role: "Medical leadership",
    value: "Keep clinical authority untouched",
    detail: "Noesyn starts only after the discharge order. Every action remains human-controlled and reversible.",
  },
  {
    role: "CFO & commercial",
    value: "Pay against a pre-agreed result",
    detail: "Value reclaimed bed-hours using ARPOB adjusted for demand, with conversion terms agreed before the pilot.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          NOESYN<span className="text-primary">.</span>
        </Link>
        <nav className="hidden items-center gap-6 font-mono text-xs uppercase tracking-widest text-muted-foreground md:flex">
          <a href="#how" className="hover:text-foreground">How it works</a>
          <Link to="/pilot" className="hover:text-foreground">90-day pilot</Link>
          <a href="#moat" className="hover:text-foreground">Why defensible</a>
          <a href="#team" className="hover:text-foreground">Team</a>
          <a href="#mission" className="hover:text-foreground">Mission</a>
          <Link to="/demo" className="hover:text-foreground">Live demo</Link>
        </nav>
        <a href="#contact" className="shrink-0 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Discuss a pilot
        </a>
      </header>

      <main>
        <section className="grid-bg border-y border-border">
          <div className="mx-auto grid max-w-6xl gap-12 bg-background/80 px-6 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
            <div className="self-center">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Hospital discharge coordination · India → the world
              </p>
              <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Hospital beds that turn over hours faster. <span className="text-primary">Every recommendation tracked to its real-world result.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Noesyn coordinates the administrative steps after a physician orders discharge—nudging billing, the cashless/TPA desk and housekeeping—so patients leave sooner and beds return to service faster.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/pilot" className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground">
                  See the 90-day pilot <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/demo" className="rounded-sm border border-border px-6 py-3 font-medium hover:bg-card">
                  Try the coordinator simulation
                </Link>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                No clinical recommendations. No autonomous discharge decisions.
              </p>
            </div>

            <div className="self-center rounded-md border border-border bg-card p-5 shadow-2xl">
              <div className="mb-5 flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
                <span>Illustrative discharge workflow</span>
                <span className="flex items-center gap-2 text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" /> human-controlled
                </span>
              </div>
              <ol className="space-y-1">
                {workflow.map((item, index) => (
                  <li key={item.label} className="relative grid grid-cols-[3.25rem_1fr] gap-3 pb-5 last:pb-0">
                    {index < workflow.length - 1 && (
                      <span className="absolute bottom-0 left-[3.95rem] top-7 w-px bg-border" />
                    )}
                    <span className="pt-0.5 font-mono text-xs text-muted-foreground">{item.time}</span>
                    <span className="relative rounded-sm border border-border bg-background p-3">
                      <span className="absolute -left-[1.2rem] top-4 h-2 w-2 rounded-full bg-primary" />
                      <span className="block text-sm font-medium text-card-foreground">{item.label}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{item.note}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                Outcome tracked: discharge order → bed vacated → bed ready
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-7 sm:pr-8">
              <p className="font-display text-3xl font-bold text-primary">≥45 min</p>
              <p className="mt-1 text-sm text-muted-foreground">Target median reduction, or 20%</p>
            </div>
            <div className="py-7 sm:px-8">
              <p className="font-display text-3xl font-bold text-primary">90 days</p>
              <p className="mt-1 text-sm text-muted-foreground">From setup to go/no-go readout</p>
            </div>
            <div className="py-7 sm:pl-8">
              <p className="font-display text-3xl font-bold text-primary">0</p>
              <p className="mt-1 text-sm text-muted-foreground">Clinical decisions changed by Noesyn</p>
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">The discharge wedge</p>
          <div className="mt-4 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              Coordinate the hand-offs. Measure the minutes.
            </h2>
            <p className="max-w-xl text-muted-foreground md:justify-self-end">
              Discharge delays often sit between departments. Noesyn focuses on that narrow, measurable workflow before expanding anywhere else.
            </p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="bg-background p-7">
                <div className="flex items-center justify-between">
                  <step.icon className="h-5 w-5 text-primary" />
                  <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-medium">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 rounded-md border border-border bg-card p-5 font-mono text-xs text-muted-foreground">
            <span className="text-accent">Six checkpoints</span>
            {['Discharge ordered', 'Billing', 'TPA query', 'Patient vacated', 'Housekeeping', 'Bed ready'].map((checkpoint) => (
              <span key={checkpoint} className="rounded-full border border-border px-3 py-1.5">{checkpoint}</span>
            ))}
          </div>
        </section>

        <section id="pilot" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-primary">One hospital. One falsifiable hypothesis.</p>
                <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl">
                  A pilot designed to prove the value—or stop.
                </h2>
              </div>
              <Link to="/pilot" className="inline-flex shrink-0 items-center gap-2 font-medium text-primary">
                Read the full protocol <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">
              {pilotTimeline.map((phase) => (
                <article key={phase.days} className="bg-background p-6">
                  <p className="font-mono text-xs text-primary">{phase.days}</p>
                  <h3 className="mt-4 font-display text-xl font-medium">{phase.phase}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{phase.output}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-md border border-border bg-background p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Pilot status</span>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${pilotStatus.inProgress ? "bg-primary text-primary-foreground" : "border border-border"}`}>{pilotStatus.inProgress ? "In progress" : pilotStatus.state}</span>
              <span className="text-sm text-muted-foreground">The protocol summary moves here under “In progress” once a hospital signs on.</span>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-md border border-border bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">Early stop rule</p>
                <p className="mt-3 text-lg">If the shadow-mode baseline is under about 3 hours, the problem is smaller than assumed. Pivot or stop.</p>
              </div>
              <div className="rounded-md border border-border bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">Pass threshold</p>
                <p className="mt-3 text-lg">At least 45 minutes or 20% faster, with statistical uncertainty excluding zero and every safety guardrail non-inferior.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="tpa" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Indian payer reality</p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">The TPA settlement cycle is where discharges stall.</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                In Indian private hospitals, cashless patients often wait hours for Third-Party Administrator final approval after the physician has signed off. Noesyn is designed around the cashless desk: filing final-approval requests early, escalating open queries, and capturing every delay reason.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The integration path targets the National Health Claims Exchange (NHCX) for standardised claim messaging, with scheduled exports and desk taps as the fallback for legacy systems.
              </p>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border">
              {[
                ["Pre-authorisation status", "Visible to the coordinator before discharge is ordered"],
                ["Final-approval request", "Nudged to file while the bill is still closing"],
                ["Open TPA queries", "Timed and escalated, with the insurer’s typical response time"],
                ["Delay attribution", "Hospital-side vs payer-side minutes, measured separately"],
              ].map(([t, d]) => (
                <li key={t} className="bg-background p-5">
                  <p className="font-medium">{t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sample" className="mx-auto max-w-6xl px-6 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Sample output</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight">What a coordinator sees after a discharge order.</h2>
            </div>
            <Link to="/demo" className="inline-flex shrink-0 items-center gap-2 font-medium text-primary">
              Try the interactive console <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <figure className="mt-10 overflow-hidden rounded-md border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-muted" /><span className="h-2.5 w-2.5 rounded-full bg-muted" /><span className="h-2.5 w-2.5 rounded-full bg-muted" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">noesyn · coordinator console · EP-4821 · Ward 3B</span>
            </div>
            <div className="grid gap-px bg-border md:grid-cols-[1.4fr_1fr]">
              <ol className="space-y-3 bg-background p-6 text-sm">
                {[
                  ["10:21", "Billing desk", "Start interim bill now", "Accepted"],
                  ["10:24", "Cashless / TPA desk", "File final approval via NHCX", "Accepted"],
                  ["11:05", "Cashless / TPA desk", "Escalate room-rent query", "Overridden · already called"],
                  ["11:40", "Housekeeping", "Pre-alert Bed 3B-12", "Accepted"],
                ].map(([t, o, a, st]) => (
                  <li key={t} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-start gap-3 rounded-sm border border-border p-3">
                    <span className="font-mono text-xs text-muted-foreground">{t}</span>
                    <span className="min-w-0"><span className="block font-mono text-[10px] uppercase tracking-widest text-accent">{o}</span>{a}</span>
                    <span className={`rounded-sm px-2 py-1 text-xs ${st === "Accepted" ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"}`}>{(st ?? "").split(" ·")[0]}</span>
                  </li>
                ))}
              </ol>
              <div className="bg-background p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Episode outcome row</p>
                <dl className="mt-4 space-y-3 text-sm">
                  {[["Order → vacated", "2h 05m"], ["Ward baseline (shadow)", "3h 40m"], ["Nudges accepted", "3 of 4"], ["Override reason", "Already called TPA"], ["Payer-side delay", "48 min"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-border pb-2"><dt className="text-muted-foreground">{k}</dt><dd className="font-mono">{v}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
            <figcaption className="border-t border-border px-6 py-3 text-xs text-muted-foreground">Illustrative screen with simulated data—not a measured result.</figcaption>
          </figure>
        </section>

        <section id="moat" className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Why we’re defensible</p>
          <h2 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight md:text-5xl">
            Not another workflow. A growing record of <span className="text-primary">what actually worked.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Foundation models are available to everyone. Noesyn’s defensible asset is intended to be permissioned, outcome-verified discharge data with credible comparisons.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {moat.map((item) => (
              <article key={item.title} className="rounded-md border border-border bg-card p-7">
                <item.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-6 font-display text-2xl font-medium">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            These are pilot design commitments, not claims of achieved outcomes. Data use remains subject to hospital contract, applicable law and patient protections.
          </p>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Built for private hospital operators</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">One operational problem. Three clear buyers.</h2>
            <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
              {buyers.map((buyer) => (
                <article key={buyer.role} className="bg-background p-7">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">{buyer.role}</p>
                  <h3 className="mt-5 font-display text-2xl font-medium">{buyer.value}</h3>
                  <p className="mt-3 text-muted-foreground">{buyer.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="mission" className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Stage 01 — Prove it in India</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">Start where every bed and every minute matters.</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Begin with one private Indian hospital, in the language and shift reality of its wards. Replicate across 3–5 more sites only if the measured outcomes and safety guardrails hold.
              </p>
            </div>
            <div className="md:border-l md:border-border md:pl-12">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Stage 02 — Take the playbook global</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">Export evidence, not assumptions.</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Carry the proven discharge playbook to hospitals in other countries, adapted to local law, language, payer rules and budgets. India is the proving ground, not the boundary.
              </p>
              <p className="mt-6 text-sm text-muted-foreground"><span className="font-mono text-xs uppercase tracking-widest text-accent">Later:</span> other hospital operations, insurers and TPAs, then public health systems, energy grids, transit and agriculture—only after the discharge wedge is proven.</p>
              <Globe2 className="mt-8 h-8 w-8 text-primary" />
            </div>
          </div>
        </section>

        <section id="team" className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Team</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">Operators, clinicians and engineers.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {team.map((m) => (
                <article key={m.role} className="rounded-md border border-border bg-background p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">{m.initials}</div>
                  <h3 className="mt-5 font-display text-xl font-medium">{m.name}</h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">{m.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
          <div className="rounded-md bg-primary p-8 text-primary-foreground md:p-12">
            <p className="font-mono text-xs uppercase tracking-widest">For COOs, CMOs and heads of operations</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight">Bring one hospital. We’ll bring a protocol built to be judged.</h2>
            <p className="mt-4 max-w-2xl">
              Built for a {pilotSite.beds.replace(" beds", "")} bed facility, at least six inpatient wards and 40 or more discharges a day—smaller nursing homes lack the discharge volume to measure a result. Agree the baseline, success threshold and conversion price before go-live.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={CONTACT_HREF} className="inline-flex items-center gap-2 rounded-sm bg-primary-foreground px-6 py-3 font-medium text-primary">
                Book a pilot conversation <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/pilot" className="rounded-sm border border-primary-foreground/40 px-6 py-3 font-medium">
                Review the protocol
              </Link>
            </div>
            {CONTACT_IS_PLACEHOLDER && <p className="mt-4 font-mono text-xs opacity-70">Contact address coming soon.</p>}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        © 2026 Noesyn. Built in India, for the world. Human judgment, always in the loop.
      </footer>
    </div>
  );
}
