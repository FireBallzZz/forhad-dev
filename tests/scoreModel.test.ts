import { describe, expect, it } from "vitest";
import { BASELINE, FEATURES, predict, type Inputs } from "@/lib/scoreModel";

const defaults = Object.fromEntries(FEATURES.map((f) => [f.key, f.default])) as Inputs;

describe("illustrative score model", () => {
  it("returns the baseline at the feature means", () => {
    const atMean = Object.fromEntries(FEATURES.map((f) => [f.key, f.mean])) as Inputs;
    expect(predict(atMean).score).toBe(BASELINE);
  });

  it("contributions sum to score minus baseline (when not clamped)", () => {
    const { score, contributions } = predict(defaults);
    const sum = contributions.reduce((s, c) => s + c.value, 0);
    expect(score).toBeCloseTo(BASELINE + sum);
  });

  it("more study raises the score, more screen time lowers it", () => {
    expect(predict({ ...defaults, study_hours: 8 }).score).toBeGreaterThan(predict(defaults).score);
    expect(predict({ ...defaults, screen_time: 7 }).score).toBeLessThan(predict(defaults).score);
  });

  it("clamps to 0–100", () => {
    const best = Object.fromEntries(FEATURES.map((f) => [f.key, f.weight > 0 ? f.max : f.min])) as Inputs;
    const worst = Object.fromEntries(FEATURES.map((f) => [f.key, f.weight > 0 ? f.min : f.max])) as Inputs;
    expect(predict(best).score).toBeLessThanOrEqual(100);
    expect(predict(worst).score).toBeGreaterThanOrEqual(0);
  });
});
