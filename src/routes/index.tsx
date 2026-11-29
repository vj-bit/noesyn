import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noesyn — Built in India, for the world" },
      { name: "description", content: "Autonomous multi-agent systems, vertical AI copilots and reasoning engines built to strengthen India's public systems, then carried to countries worldwide." },
      { property: "og:title", content: "Noesyn — Built in India, for the world" },
      { property: "og:description", content: "Multi-agent systems, vertical copilots and reasoning engines: proven in India, delivered to the world." },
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
  { year: "2026", title: "Copilots in India", body: "Vertical copilots deployed with Indian partners in health, energy and government services." },
  { year: "2028", title: "Agents that cooperate", body: "Multi-agent coordination across Indian states and organisations, with shared protocols and audit trails." },
  { year: "2031", title: "Reasoning at scale", body: "Certified reasoning engines supporting regulated, high-stakes decisions across public systems." },
  { year: "2033", title: "Beyond borders", body: "The India playbook carried to partner countries, adapted to local law, language and budget." },
  { year: "2036", title: "Decision infrastructure", body: "Autonomous intelligence woven into public systems in India and around the world." },
];

const moat = [
  { k: "Outcome ledger", v: "Every recommendation is tracked against what actually happened — wait times, bed turnover, revenue leakage. Competitors start with a model; we start with proof." },
  { k: "Network effect", v: "Each partner hospital adds anonymised, permissioned outcomes. The more hospitals join, the sharper every copilot gets — for all of them." },
  { k: "Built for Indian wards", v: "Works in Hindi, Tamil, Marathi and more, on shift patterns, payer mixes and budgets that global tools ignore." },
  { k: "Pay for results", v: "Pricing tied to measured improvement. If ER waits don't fall, you don't pay the performance fee." },
];

const offers = [
  { who: "Private hospital chains", what: "Cut ER waits and bed idle time; pilot in one facility in 90 days." },
  { who: "Insurers & TPAs", what: "Faster, auditable claim and pre-authorisation decisions." },
  { who: "Diagnostic & clinic networks", what: "Smarter staffing and patient routing across branches." },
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
          <a href="#mission" className="hover:text-foreground">Mission</a>
          <a href="#platform" className="hover:text-foreground">Platform</a>
          <a href="#sectors" className="hover:text-foreground">Sectors</a>
          <a href="#why" className="hover:text-foreground">Why Noesyn</a>
          <a href="#roadmap" className="hover:text-foreground">Roadmap</a>
          <Link to="/demo" className="hover:text-foreground">Live demo</Link>
        </nav>
        <a href="#contact" className="rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Partner with us</a>
      </header>

      <section className="grid-bg relative border-y border-border">
        <div className="mx-auto grid max-w-6xl gap-12 bg-background/80 px-6 py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Mission 2036 · India → the world</p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Intelligence built <span className="text-primary">for India</span>, scaled for the world.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Autonomous multi-agent systems, vertical copilots and reasoning engines that transform how industries and public systems make decisions — starting with India's hospitals, grids, cities and farms, then carried to every country that needs them.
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

      <section id="mission" className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:gap-0">
          <div className="md:pr-12">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Stage 01 — India</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">Built in India, at India's scale.</h2>
            <p className="mt-4 text-muted-foreground">
              We begin where the problem is hardest: a district hospital, a state grid, a city transit network, a farmer's cooperative. Copilots and agents that work in Indian languages, on Indian budgets, for a billion decisions a day.
            </p>
          </div>
          <div className="md:border-l md:border-border md:pl-12">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">Stage 02 — The world</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">Then taken to the world.</h2>
            <p className="mt-4 text-muted-foreground">
              What is proven in India becomes a portable playbook. We carry it to other countries — emerging economies first, then any public system that needs decisions its people can trust.
            </p>
          </div>
        </div>
      </section>

      <section id="why" className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">For private operators</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">Anyone can call a model. Only we can show <span className="text-primary">what worked</span>.</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">Noesyn starts with India's private hospitals: AI agents that recommend staffing and patient-flow changes, then measure the real outcome. That outcome data is the moat — it compounds with every partner and cannot be copied.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
            {moat.map((m) => (
              <article key={m.k} className="bg-background p-8">
                <h3 className="font-display text-2xl font-medium text-accent">{m.k}</h3>
                <p className="mt-3 text-muted-foreground">{m.v}</p>
              </article>
            ))}
          </div>
          <h3 className="mt-16 font-display text-2xl font-bold">Who buys Noesyn</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {offers.map((o) => (
              <div key={o.who} className="rounded-md border border-border bg-card p-6">
                <p className="font-medium">{o.who}</p>
                <p className="mt-2 text-sm text-muted-foreground">{o.what}</p>
              </div>
            ))}
          </div>
          <a href="#contact" className="mt-10 inline-block rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground">Book a 90-day pilot</a>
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
          <p className="mt-3 max-w-2xl text-muted-foreground">Sectors we serve in India today — and the same systems we carry to partner countries next.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {sectors.map((s) => (
              <span key={s} className="rounded-full border border-border px-5 py-2 font-mono text-sm">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl font-bold tracking-tight">From India to the world: the road to 2036.</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-3 lg:grid-cols-5">
          {roadmap.map((r) => (
            <li key={r.year} className="border-t-2 border-primary pt-6">
              <span className="font-display text-2xl font-bold text-primary">{r.year}</span>
              <h3 className="mt-3 font-medium">{r.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-md bg-primary p-12 text-primary-foreground">
          <h2 className="font-display text-4xl font-bold tracking-tight">Shape the next decade of decisions.</h2>
          <p className="mt-4 max-w-xl">Private hospital chains, insurers and operators: start a 90-day outcome-measured pilot in one facility. Let's build it together.</p>
          <a href="mailto:hello@example.com" className="mt-8 inline-block rounded-sm bg-primary-foreground px-6 py-3 font-medium text-primary">hello@example.com</a>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 Noesyn. Built in India, for the world. Responsible autonomy, by design.</footer>
    </div>
  );
}
