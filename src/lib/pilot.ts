export const pilotSite = {
  beds: "200–400 beds",
  wards: "6+ inpatient wards",
  discharges: "40+ discharges a day",
};

export const primaryMetric =
  "Median time from discharge order to physical bed vacated, for discharges ordered before 2 PM.";

export const secondaryMetrics = [
  "Share of patients out by 2 PM",
  "Vacate-to-bed-ready time",
  "Bed-hours reclaimed, valued at ARPOB and adjusted for demand",
  "ER boarding hours",
  "Nudge acceptance and override rates, with reason codes",
];

export const guardrails = [
  "72-hour readmission rate",
  "Patient complaints",
  "Discharge against medical advice",
  "Billing disputes or errors",
  "Weekly one-question staff workload pulse",
];

export const pilotTimeline = [
  {
    days: "Days 1–14",
    phase: "Setup",
    output: "Contracts, ethics committee notification, six data checkpoints wired up and ward leads trained.",
  },
  {
    days: "Days 15–35",
    phase: "Shadow mode",
    output: "The agent observes and predicts but sends no nudges. Baseline and data quality are validated.",
  },
  {
    days: "Days 36–84",
    phase: "Live · stepped-wedge",
    output: "Wards switch on in three randomized steps at days 36, 52 and 68.",
  },
  {
    days: "Days 85–90",
    phase: "Readout",
    output: "Analysis, hospital review and a go/no-go decision on scale.",
  },
];

export const controlDesign = {
  steppedWedgeDays: [36, 52, 68],
  wardsPerStep: 2,
  holdoutMinPercent: 10,
  holdoutMaxPercent: 15,
  approximateLiveEpisodes: 3000,
  analysis: "Mixed-effects model with ward and week effects",
};

export const successThresholds = [
  {
    outcome: "Pass",
    threshold:
      "Median order-to-vacate reduced by at least 45 minutes or 20%, with the 95% CI excluding zero and every guardrail non-inferior.",
  },
  {
    outcome: "Partial",
    threshold:
      "A 20–45 minute reduction with clean guardrails. Iterate on the interventions and extend the pilot.",
  },
  {
    outcome: "Fail / stop",
    threshold:
      "No effect, or any guardrail breach—for example, a readmission increase beyond the agreed margin.",
  },
];

export const scopeLimits = [
  "The system acts only after the physician has ordered discharge, and coordinates administrative steps.",
  "It never changes clinical decisions, medications or the timing of discharge.",
  "Every nudge is logged and reversible, and a human acts on every recommendation.",
];

export const dataTerms = [
  {
    term: "Ownership",
    detail: "The hospital owns its raw data and can export or delete it on exit.",
  },
  {
    term: "Minimization",
    detail: "Pseudonymized episode IDs and coarse context categories; no diagnoses, names or clinical notes.",
  },
  {
    term: "Licence to Noesyn",
    detail:
      "A proposed perpetual licence to de-identified, aggregated features and outcome rows for model improvement and cross-hospital benchmarking. This clause creates the data moat and requires careful negotiation.",
  },
  {
    term: "Reciprocity",
    detail: "The hospital receives anonymised peer benchmarks and a full results report.",
  },
  {
    term: "Residency & security",
    detail: "Data hosted in India, role-based access and full audit logs.",
  },
  {
    term: "Publication",
    detail:
      "Results may be published after hospital review, with the hospital named only with consent.",
  },
  {
    term: "Role clarity",
    detail: "Define the data fiduciary and processor, and how consent or lawful use is documented.",
  },
  {
    term: "Commercials",
    detail: "A free or low-fee pilot, with a pre-agreed conversion price if the pass threshold is met.",
  },
  {
    term: "Exit",
    detail:
      "On termination, Noesyn deletes identifiable data; the de-identified licence survives only for data already contributed.",
  },
];

export const pilotRisks = [
  {
    risk: "Integration delays",
    mitigation: "Legacy HIS access can slip. Fall back to scheduled exports and QR taps.",
  },
  {
    risk: "Staff taps drop off",
    mitigation: "Keep it to one tap per step and show staff a weekly ‘time you saved’ summary.",
  },
  {
    risk: "TPA delays dominate",
    mitigation: "Measure the hospital-side share of delay up front and claim only what Noesyn can influence.",
  },
  {
    risk: "Hawthorne effect",
    mitigation: "Use the baseline phase and case-level holdout to separate real impact from observation effects.",
  },
  {
    risk: "Single-site result",
    mitigation: "Treat the pilot as proof of method, then replicate at 3–5 more sites to build the pooled dataset.",
  },
];
