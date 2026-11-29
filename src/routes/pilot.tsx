import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShieldAlert, ShieldCheck, StopCircle } from "lucide-react";

import {
  controlDesign,
  dataTerms,
  guardrails,
  pilotRisks,
  pilotSite,
  pilotTimeline,
  primaryMetric,
  scopeLimits,
  secondaryMetrics,
  successThresholds,
} from "@/lib/pilot";

export const Route = createFileRoute("/pilot")({
  head: () => ({
    meta: [
      { title: "The 90-Day Hospital Discharge Pilot — Noesyn" },
      {
        name: "description",
        content:
          "Review Noesyn’s discharge-coordination pilot: study design, primary metric, safety guardrails, success thresholds and proposed data terms.",
      },
      { property: "og:title", content: "The 90-Day Hospital Discharge Pilot — Noesyn" },
      {
        property: "og:description",
        content:
          "A stepped-wedge private-hospital pilot designed to measure faster discharge without compromising patient or staff guardrails.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pilot,
});

function SectionTitle({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {body && <p className="mt-4 leading-relaxed text-muted-foreground">{body}</p>}
    </div>
  );
}

function Pilot() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          NOESYN<span className="text-primary">.</span>
        </Link>
        <nav className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/demo" className="hidden hover:text-foreground sm:inline">Live demo</Link>
          <Link to="/" className="inline-flex items-center gap-2 hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </nav>
      </header>

      <main>
        <section className="grid-bg border-y border-border">
          <div className="mx-auto max-w-6xl bg-background/80 px-6 py-20">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Pilot protocol · Version for hospital discussion</p>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Ninety days to prove the discharge wedge. <span className="text-primary">Or stop.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Give discharge coordinators step-level nudges—start billing early, escalate the TPA query, pre-alert housekeeping—to cut median discharge-order-to-bed-vacated time, with no increase in readmissions or complaints.
            </p>
            <div className="mt-10 grid max-w-3xl gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
              {Object.values(pilotSite).map((requirement) => (
                <div key={requirement} className="bg-card p-5 font-display text-xl font-medium">{requirement}</div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Proposed site: one private hospital in India meeting all three requirements.</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionTitle eyebrow="01 · Measurement" title="One primary metric. Five guardrails." />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <article className="rounded-md border border-primary bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Primary outcome</p>
              <p className="mt-4 font-display text-2xl font-medium leading-snug">{primaryMetric}</p>
              <div className="mt-8 border-t border-border pt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Secondary outcomes</p>
                <ul className="mt-4 space-y-3">
                  {secondaryMetrics.map((metric) => (
                    <li key={metric} className="flex gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {metric}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            <article className="rounded-md border border-border bg-card p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <h3 className="font-display text-xl font-medium">Non-inferiority required</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">A faster discharge does not pass if these measures worsen beyond the agreed margins.</p>
              <ul className="mt-6 space-y-4">
                {guardrails.map((guardrail) => (
                  <li key={guardrail} className="flex items-center gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {guardrail}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionTitle
              eyebrow="02 · Timeline"
              title="Shadow first. Go live ward by ward."
              body="If the shadow-mode baseline is under about 3 hours, the problem is smaller than assumed and the pilot should pivot or stop. Establishing that is the point of the shadow phase."
            />
            <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">
              {pilotTimeline.map((phase) => (
                <li key={phase.days} className="bg-background p-6">
                  <p className="font-mono text-xs text-primary">{phase.days}</p>
                  <h3 className="mt-4 font-display text-xl font-medium">{phase.phase}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{phase.output}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionTitle eyebrow="03 · Control design" title="Build the counterfactual into the pilot." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-md border border-border bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Primary · stepped-wedge by ward</p>
              <h3 className="mt-4 font-display text-2xl font-medium">Every ward acts as its own control.</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Randomize the order in which six wards go live, two per step at days 36, 52 and 68. Compare before versus after against wards still waiting to absorb seasonality and hospital-wide changes.
              </p>
            </article>
            <article className="rounded-md border border-border bg-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Secondary · case-level holdout</p>
              <h3 className="mt-4 font-display text-2xl font-medium">Withhold nudges on 10–15% of eligible cases.</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                In live wards, random withholding creates clean counterfactual rows for the outcome dataset. Staff are not told which cases are held out.
              </p>
            </article>
          </div>
          <div className="mt-6 rounded-md border border-border p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Pre-registration & statistics</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Pre-register the primary metric, {controlDesign.analysis.toLowerCase()} and success threshold before day 36, and keep the timestamped document. A rough check suggests about 3,000 live episodes gives adequate power for a 30–45 minute difference; a biostatistician should confirm this after shadow data reveals the real variance.
            </p>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionTitle eyebrow="04 · Decision rules" title="Agree what counts as success before day 36." />
            <div className="mt-10 overflow-hidden rounded-md border border-border">
              {successThresholds.map((item) => (
                <div key={item.outcome} className="grid gap-3 border-b border-border bg-background p-6 last:border-0 md:grid-cols-[10rem_1fr]">
                  <h3 className="font-display text-xl font-medium text-primary">{item.outcome}</h3>
                  <p className="text-muted-foreground">{item.threshold}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-4 rounded-md border border-border bg-background p-6">
              <StopCircle className="h-6 w-6 shrink-0 text-primary" />
              <div>
                <h3 className="font-display text-xl font-medium">Kill switch</h3>
                <p className="mt-2 text-muted-foreground">The hospital’s medical superintendent can pause the system at any time. Any serious safety event triggers an automatic review.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionTitle eyebrow="05 · Scope limits" title="Administrative coordination only." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {scopeLimits.map((limit, index) => (
              <article key={limit} className="rounded-md border border-border bg-card p-6">
                <span className="font-mono text-xs text-primary">0{index + 1}</span>
                <p className="mt-5 leading-relaxed">{limit}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionTitle
              eyebrow="06 · Proposed data-sharing terms"
              title="The hospital keeps its raw data. Both sides learn from outcomes."
              body="These are term-sheet-level proposals, not legal advice. They require review by a lawyer familiar with India’s DPDP Act, 2023 and the hospital’s own policies."
            />
            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
              {dataTerms.map((item) => (
                <article key={item.term} className="bg-background p-6">
                  <h3 className="font-display text-xl font-medium text-accent">{item.term}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionTitle eyebrow="07 · Risks" title="Plan for the ways this pilot can fail." />
          <div className="mt-10 space-y-px overflow-hidden rounded-md border border-border bg-border">
            {pilotRisks.map((item) => (
              <article key={item.risk} className="grid gap-3 bg-background p-6 md:grid-cols-[14rem_1fr]">
                <h3 className="flex items-center gap-3 font-display text-lg font-medium">
                  <ShieldAlert className="h-4 w-4 text-primary" /> {item.risk}
                </h3>
                <p className="text-muted-foreground">{item.mitigation}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="rounded-md bg-primary p-8 text-primary-foreground md:p-12">
            <p className="font-mono text-xs uppercase tracking-widest">Next step</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight">Find the champion. Tailor the protocol. Measure the baseline.</h2>
            <p className="mt-4 max-w-2xl">
              Shortlist 5–10 target hospitals and secure a COO, CMO or head-of-operations champion at two or three. Take this protocol, tailored to each hospital, into the first meeting.
            </p>
            <a href="mailto:hello@example.com" className="mt-8 inline-flex items-center gap-2 rounded-sm bg-primary-foreground px-6 py-3 font-medium text-primary">
              Discuss a hospital pilot <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        © 2026 Noesyn. Pilot targets are hypotheses, not achieved results.
      </footer>
    </div>
  );
}
