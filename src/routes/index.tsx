import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noesyn — Autonomous Intelligence for 2036" },
      { name: "description", content: "Multi-agent systems, vertical AI copilots, reasoning engines and intelligent automation that transform decisions across industries and public systems." },
      { property: "og:title", content: "Noesyn — Autonomous Intelligence for 2036" },
      { property: "og:description", content: "Multi-agent systems, vertical copilots and reasoning engines for industry and public systems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  { code: "01", title: "Autonomous multi-agent systems", body: "Swarms of specialised agents that plan, negotiate and act together — with every hand-off logged and every action reversible." },
  { code: "02", title: "Vertical AI copilots", body: "Domain-native copilots for clinicians, engineers, regulators and planners, trained on the rules and language of their field." },
  { code: "03", title: "Reasoning engines", body: "Verifiable chains of thought that combine models, knowledge graphs and formal checks, so every recommendation can be audited." },
  { code: "04", title: "Intelligent automation", body: "From paperwork to power grids: workflows that sense, decide and execute within human-set guardrails." },
];

const sectors = ["Healthcare", "Energy & Climate", "Finance", "Manufacturing", "Logistics", "Cities & Transit", "Justice", "Education", "Agriculture", "Public Health"];

const roadmap = [
  { year: "2026", title: "Copilots in the field", body: "Vertical copilots deployed with first partners in health, energy and government services." },
  { year: "2028", title: "Agents that cooperate", body: "Multi-agent coordination across organisations with shared protocols and audit trails." },
  { year: "2031", title: "Reasoning at scale", body: "Certified reasoning engines supporting regulated, high-stakes decisions." },
  { year: "2036", title: "Decision infrastructure", body: "Autonomous intelligence woven into the public systems people rely on every day." },
];

const agents = [
  { name: "Planner", line: "Decomposing goal: reduce ER wait times 30%" },
  { name: "Analyst", line: "Modelling 14 months of admission data…" },
  { name: "Critic", line: "Flagged bias risk in triage proposal B" },
  { name: "Executor", line: "Staff rota v3 drafted — awaiting human sign-off" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-xl font-bold tracking-tight">NOESYN<span className="text-primary">.</span></span>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-muted-foreground sm:flex">
          <a href="#platform" className="hover:text-foreground">Platform</a>
          <a href="#sectors" className="hover:text-foreground">Sectors</a>
          <a href="#roadmap" className="hover:text-foreground">Roadmap</a>
          <Link to="/demo" className="hover:text-foreground">Live demo</Link>
        </nav>
        <a href="#contact" className="rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Partner with us</a>
      </header>

      <section className="grid-bg relative border-y border-border">
        <div className="mx-auto grid max-w-6xl gap-12 bg-background/80 px-6 py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Mission 2036</p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Intelligence that decides <span className="text-primary">with</span> us.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Autonomous multi-agent systems, vertical copilots and reasoning engines that transform how industries and public systems make decisions.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#platform" className="rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground">Explore the platform</a>
              <Link to="/demo" className="rounded-sm border border-border px-6 py-3 font-medium">Try the live agents</Link>
            </div>
          </div>
          <div className="self-center rounded-md border border-border bg-card p-5 font-mono text-sm shadow-2xl">
            <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>agent-mesh / city-hospital-07</span>
              <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />live</span>
            </div>
            <ul className="space-y-3">
              {agents.map((a) => (
                <li key={a.name} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3">
                  <span className="text-accent">{a.name}</span>
                  <span className="text-card-foreground">{a.line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">confidence 0.91 · 3 sources verified · human-in-the-loop ✓</div>
          </div>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl font-bold tracking-tight">One platform, four layers.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
          {pillars.map((p) => (
            <article key={p.code} className="bg-background p-8">
              <span className="font-mono text-xs text-primary">{p.code}</span>
              <h3 className="mt-4 font-display text-2xl font-medium">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sectors" className="border-y border-border bg-card py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl font-bold tracking-tight">Built for systems that matter.</h2>
          <div className="mt-10 flex flex-wrap gap-3">
            {sectors.map((s) => (
              <span key={s} className="rounded-full border border-border px-5 py-2 font-mono text-sm">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl font-bold tracking-tight">The road to 2036.</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {roadmap.map((r) => (
            <li key={r.year} className="border-t-2 border-primary pt-6">
              <span className="font-display text-3xl font-bold text-primary">{r.year}</span>
              <h3 className="mt-3 font-medium">{r.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-md bg-primary p-12 text-primary-foreground">
          <h2 className="font-display text-4xl font-bold tracking-tight">Shape the next decade of decisions.</h2>
          <p className="mt-4 max-w-xl">We're partnering with governments, hospitals and industry leaders. Let's build it together.</p>
          <a href="mailto:hello@example.com" className="mt-8 inline-block rounded-sm bg-primary-foreground px-6 py-3 font-medium text-primary">hello@example.com</a>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 Noesyn. Responsible autonomy, by design.</footer>
    </div>
  );
}
