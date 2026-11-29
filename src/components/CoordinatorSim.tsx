import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";

type Decision = "accepted" | "overridden";
type Nudge = { id: string; time: string; owner: string; title: string; why: string; saves: number; overrideReasons: string[] };

const patient = { id: "EP-4821", ward: "Ward 3B · Medical", payer: "Cashless · TPA (via NHCX)", ordered: "10:20" };

const nudges: Nudge[] = [
  { id: "bill", time: "10:21", owner: "Billing desk", title: "Start interim bill now", why: "Pharmacy returns are already reconciled; waiting for the final round adds ~35 min on this ward.", saves: 35, overrideReasons: ["Pending procedure charges", "Desk understaffed", "Other"] },
  { id: "tpa", time: "10:24", owner: "Cashless / TPA desk", title: "Send final-approval request to TPA via NHCX", why: "This insurer's median final-approval time is 2h 10m; filing before the bill is closed overlaps the wait.", saves: 50, overrideReasons: ["Documents incomplete", "TPA portal down", "Other"] },
  { id: "query", time: "11:05", owner: "Cashless / TPA desk", title: "Escalate open TPA query", why: "Query on room-rent cap is 40 min unanswered. Escalation to the TPA's hospital-relations contact usually clears it.", saves: 25, overrideReasons: ["Patient paying difference", "Already called", "Other"] },
  { id: "hk", time: "11:40", owner: "Housekeeping", title: "Pre-alert housekeeping for Bed 3B-12", why: "Patient likely vacates by ~12:30; pre-alerting avoids the ~20 min dispatch lag.", saves: 20, overrideReasons: ["Patient not ready", "Staff on another ward", "Other"] },
];

export function CoordinatorSim() {
  const [decisions, setDecisions] = useState<Record<string, { d: Decision; reason?: string }>>({});
  const [overriding, setOverriding] = useState<string | null>(null);
  const saved = nudges.reduce((s, n) => s + (decisions[n.id]?.d === "accepted" ? n.saves : 0), 0);
  const done = Object.keys(decisions).length;
  const decide = (id: string, d: Decision, reason?: string) => {
    setDecisions((p) => ({ ...p, [id]: reason ? { d, reason } : { d } }));
    setOverriding(null);
  };

  return (
    <section aria-label="Coordinator simulation" className="rounded-md border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Coordinator console · simulation</p>
          <p className="mt-1 text-sm text-muted-foreground">{patient.id} · {patient.ward} · {patient.payer} · order {patient.ordered}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-display text-2xl font-bold text-primary" data-testid="minutes-saved">{saved} min</p>
            <p className="text-xs text-muted-foreground">est. saved · {done}/{nudges.length} decided</p>
          </div>
          <button type="button" onClick={() => { setDecisions({}); setOverriding(null); }} className="rounded-sm border border-border p-2 text-muted-foreground hover:text-foreground" aria-label="Reset simulation"><RotateCcw className="h-4 w-4" /></button>
        </div>
      </div>
      <ol className="divide-y divide-border">
        {nudges.map((n) => {
          const dec = decisions[n.id];
          return (
            <li key={n.id} className="grid gap-3 p-5 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:items-start">
              <span className="font-mono text-xs text-muted-foreground">{n.time}</span>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{n.owner}</p>
                <p className="mt-1 font-medium">{n.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{n.why}</p>
                {overriding === n.id && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="text-xs text-muted-foreground">Reason code:</span>
                    {n.overrideReasons.map((r) => (
                      <button key={r} type="button" onClick={() => decide(n.id, "overridden", r)} className="rounded-full border border-border px-3 py-1 text-xs hover:border-primary">{r}</button>
                    ))}
                  </div>
                )}
                {dec && (
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    {dec.d === "accepted" ? `Accepted · logged · ~${n.saves} min expected` : `Overridden · reason "${dec.reason}" logged for learning`}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                {dec ? (
                  <span className={`rounded-sm px-3 py-1.5 text-xs font-medium ${dec.d === "accepted" ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"}`}>{dec.d === "accepted" ? "Accepted" : "Overridden"}</span>
                ) : (
                  <>
                    <button type="button" onClick={() => decide(n.id, "accepted")} className="inline-flex items-center gap-1 rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"><Check className="h-3.5 w-3.5" />Accept</button>
                    <button type="button" onClick={() => setOverriding(overriding === n.id ? null : n.id)} className="inline-flex items-center gap-1 rounded-sm border border-border px-3 py-1.5 text-xs font-medium"><X className="h-3.5 w-3.5" />Override</button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="border-t border-border p-5 font-mono text-xs text-muted-foreground">
        {done === nudges.length
          ? `Episode closed. Every decision becomes an outcome row: nudge → action → order-to-vacate time. Overrides teach the model when not to nudge.`
          : "Simulated data. Clinical decisions are never touched; every nudge is logged and reversible."}
      </p>
    </section>
  );
}
