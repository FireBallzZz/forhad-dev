import { describe, expect, it } from "vitest";
import { experience, projects, socials } from "@/lib/content";
import { getProject, liveLinks, neighbours } from "@/lib/projects";

describe("content integrity", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });

  it("has exactly one featured project", () => {
    expect(projects.filter((p) => p.featured)).toHaveLength(1);
  });

  it("gives every case study the full structure", () => {
    for (const p of projects) {
      expect(p.study.problem.length, p.slug).toBeGreaterThan(20);
      expect(p.study.approach.length, p.slug).toBeGreaterThan(0);
      expect(p.study.architecture.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.study.challenges.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("only uses absolute http(s) or mailto links", () => {
    const hrefs = [...projects.flatMap((p) => p.links), ...socials].map((l) => l.href);
    for (const h of hrefs) expect(h).toMatch(/^(https?:\/\/|mailto:)\S+$/);
  });

  it("lists experience with a stack", () => {
    for (const e of experience) expect(e.stack.length).toBeGreaterThan(0);
  });
});

describe("project helpers", () => {
  it("finds projects by slug", () => {
    expect(getProject("voice-bridge")?.title).toBe("Voice Bridge");
    expect(getProject("nope")).toBeUndefined();
  });

  it("wraps around for previous/next", () => {
    const first = projects[0].slug;
    const last = projects[projects.length - 1].slug;
    expect(neighbours(first)?.prev.slug).toBe(last);
    expect(neighbours(last)?.next.slug).toBe(first);
    expect(neighbours("nope")).toBeNull();
  });

  it("filters out non-http links", () => {
    expect(liveLinks({ ...projects[1], links: [{ label: "x", href: "#" }, { label: "y", href: "https://a.b" }] })).toHaveLength(1);
  });
});
