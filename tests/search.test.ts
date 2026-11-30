import { describe, expect, it } from "vitest";
import { fuzzyScore, rank } from "@/lib/search";

describe("fuzzyScore", () => {
  it("matches everything for an empty query", () => {
    expect(fuzzyScore("", "Voice Bridge")).toBeGreaterThan(0);
  });

  it("requires characters in order", () => {
    expect(fuzzyScore("vb", "Voice Bridge")).toBeGreaterThan(0);
    expect(fuzzyScore("bv", "Voice Bridge")).toBe(0);
  });

  it("is case-insensitive", () => {
    expect(fuzzyScore("VOICE", "voice bridge")).toBeGreaterThan(0);
  });

  it("ranks prefix > substring > scattered", () => {
    const prefix = fuzzyScore("task", "TaskFlow");
    const sub = fuzzyScore("flow", "TaskFlow");
    const scattered = fuzzyScore("tfw", "TaskFlow");
    expect(prefix).toBeGreaterThan(sub);
    expect(sub).toBeGreaterThan(scattered);
  });
});

describe("rank", () => {
  const items = ["Contact", "Copy email address", "CognitivEdge", "Voice Bridge"];

  it("drops non-matches; shorter prefix matches rank first", () => {
    expect(rank(items, "co", (s) => s)).toEqual(["Contact", "CognitivEdge", "Copy email address"]);
  });

  it("keeps original order for ties", () => {
    expect(rank(items, "", (s) => s)).toEqual(items);
  });
});
