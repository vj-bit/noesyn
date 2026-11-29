import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { deliberate } from "../lib/agents.functions";
import { CoordinatorSim } from "../components/CoordinatorSim";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Live Hospital Operations Agent Demo — Noesyn" },
      { name: "description", content: "Watch AI agents plan, analyse and critique hospital discharge and operational decisions." },
      { property: "og:title", content: "Live Hospital Operations Agent Demo — Noesyn" },
      { property: "og:description", content: "Try a live multi-agent reasoning engine on a hospital discharge decision." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demo,
});

const examples = [
  "How should a 300-bed private hospital cut median discharge-order-to-bed-vacated time by 45 minutes without increasing readmissions?",
  "Which discharge coordination nudges should six inpatient wards receive first?",
  "How should a hospital reduce TPA-related discharge delays while keeping billing disputes flat?",
  "How should a coordinator sequence billing, TPA follow-up and housekeeping after a physician orders discharge?",
];

function Demo() {
  const [question, setQuestion] = useState("");
  const run = useServerFn(deliberate);
  const m = useMutation({ mutationFn: (q: string) => run({ data: { question: q } }) });
  const result = m.data;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">NOESYN<span className="text-primary">.</span></Link>
        <nav className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/pilot" className="hover:text-foreground">Pilot protocol</Link>
          <span className="hidden sm:inline">Live agent mesh</span>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-6 pb-24">
        <h1 className="mt-8 font-display text-4xl font-bold tracking-tight md:text-5xl">Run a discharge as the coordinator.</h1>
        <p className="mt-4 text-muted-foreground">A physician has ordered discharge for a cashless patient. Accept or override each nudge and watch the estimated minutes saved.</p>
        <div className="mt-8"><CoordinatorSim /></div>
        <h2 className="mt-20 font-display text-3xl font-bold tracking-tight">Or give the agents a hospital decision.</h2>
        <p className="mt-4 text-muted-foreground">Five agents — Planner, Analyst, Domain Copilot, Critic and Synthesizer — reason through discharge coordination, staffing and patient flow together.</p>
        <form
          className="mt-8"
          onSubmit={(e) => { e.preventDefault(); if (question.trim().length >= 5) m.mutate(question); }}
        >
          <label htmlFor="q" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Your decision</label>
          <textarea
            id="q"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
            maxLength={1000}
            placeholder="e.g. How can our hospital reduce discharge delays without increasing readmissions?"
            className="mt-2 w-full rounded-md border border-input bg-card p-4 outline-hidden focus:ring-2 focus:ring-ring"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button type="button" key={ex} onClick={() => setQuestion(ex)} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:text-foreground">{ex}</button>
            ))}
          </div>
          <button type="submit" disabled={m.isPending || question.trim().length < 5} className="mt-6 rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground disabled:opacity-50">
            {m.isPending ? "Agents deliberating…" : "Run the agents"}
          </button>
        </form>

        {m.isPending && (
          <p className="mt-10 flex items-center gap-2 font-mono text-sm text-muted-foreground"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Planner is breaking down the problem…</p>
        )}
        {m.isError && <p className="mt-10 text-destructive">Something went wrong. Please try again.</p>}
        {result && !result.ok && <p className="mt-10 text-destructive">{result.error}</p>}
        {result && result.ok && (
          <section className="mt-12 space-y-4">
            {result.steps.map((s, i) => (
              <article key={i} className="rounded-md border border-border bg-card p-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="font-display text-lg font-medium text-accent">{s.agent}</h2>
                  <span className="min-w-0 truncate text-xs text-muted-foreground">{s.role}</span>
                </div>
                <p className="mt-2 text-card-foreground">{s.output}</p>
              </article>
            ))}
            <article className="rounded-md bg-primary p-6 text-primary-foreground">
              <div className="flex justify-between font-mono text-xs uppercase tracking-widest">
                <span>Recommended decision</span>
                <span>confidence {Math.round(result.confidence * 100)}%</span>
              </div>
              <p className="mt-3 text-lg">{result.decision}</p>
              <ul className="mt-4 list-disc pl-5 text-sm">
                {result.risks.map((r) => <li key={r}>{r}</li>)}
              </ul>
              <p className="mt-4 font-mono text-xs">Human sign-off required before action.</p>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}
