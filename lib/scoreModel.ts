/** A small, hand-tuned linear model used only for the interactive demo on
 *  the CognitivEdge case study. It shows how the real app explains a
 *  prediction; the coefficients are illustrative, not the trained model's. */

export const FEATURES = [
  { key: "study_hours", label: "Study hours / day", min: 0, max: 10, step: 0.5, default: 4, unit: "h", mean: 4, weight: 3.2 },
  { key: "sleep", label: "Sleep / night", min: 4, max: 10, step: 0.5, default: 7, unit: "h", mean: 7, weight: 2.1 },
  { key: "attendance", label: "Attendance", min: 50, max: 100, step: 5, default: 85, unit: "%", mean: 85, weight: 0.35 },
  { key: "screen_time", label: "Screen time / day", min: 0, max: 8, step: 0.5, default: 3, unit: "h", mean: 3, weight: -1.6 },
  { key: "stress", label: "Stress (1–10)", min: 1, max: 10, step: 1, default: 5, unit: "", mean: 5, weight: -1.2 },
] as const;

export type FeatureKey = (typeof FEATURES)[number]["key"];
export type Inputs = Record<FeatureKey, number>;

export const BASELINE = 68;

/** Score = baseline + Σ weight · (value − mean), clamped to 0–100.
 *  Each term is that feature's contribution, like a SHAP value for a
 *  linear model. */
export function predict(inputs: Inputs) {
  const contributions = FEATURES.map((f) => ({
    key: f.key,
    value: f.weight * (inputs[f.key] - f.mean),
  }));
  const raw = BASELINE + contributions.reduce((s, c) => s + c.value, 0);
  return { score: Math.max(0, Math.min(100, raw)), contributions };
}
