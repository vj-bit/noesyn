import { describe, expect, it } from "vitest";

import {
  controlDesign,
  pilotTimeline,
  primaryMetric,
  scopeLimits,
  successThresholds,
} from "@/lib/pilot";

describe("Pilot protocol", () => {
  it("keeps the primary metric tied to discharge order, physical bed vacation and the 2 PM cutoff", () => {
    expect(primaryMetric).toBe(
      "Median time from discharge order to physical bed vacated, for discharges ordered before 2 PM.",
    );
  });

  it("keeps the pilot within 90 days and the live phase within days 36–84", () => {
    expect(pilotTimeline.map((phase) => phase.days)).toEqual([
      "Days 1–14",
      "Days 15–35",
      "Days 36–84",
      "Days 85–90",
    ]);
  });

  it("randomizes six wards into two-ward go-live steps on days 36, 52 and 68", () => {
    expect(controlDesign.steppedWedgeDays).toEqual([36, 52, 68]);
    expect(controlDesign.wardsPerStep).toBe(2);
  });

  it("withholds nudges from 10–15% of eligible live-ward discharges", () => {
    expect(controlDesign.holdoutMinPercent).toBe(10);
    expect(controlDesign.holdoutMaxPercent).toBe(15);
  });

  it("requires a 45-minute or 20% reduction, a CI excluding zero and clean guardrails to pass", () => {
    expect(successThresholds[0]?.outcome).toBe("Pass");
    expect(successThresholds[0]?.threshold).toContain("45 minutes or 20%");
    expect(successThresholds[0]?.threshold).toContain("95% CI excluding zero");
    expect(successThresholds[0]?.threshold).toContain("every guardrail non-inferior");
  });

  it("never permits the system to change clinical decisions, medications or discharge timing", () => {
    expect(scopeLimits).toContain(
      "It never changes clinical decisions, medications or the timing of discharge.",
    );
  });
});
