import { describe, expect, it } from "vitest";
import { stories } from "./index";

const words = (s: string) => new Set(s.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter((w) => w.length > 3));
const jaccard = (a: Set<string>, b: Set<string>) => {
  let inter = 0;
  a.forEach((w) => b.has(w) && inter++);
  return inter / (a.size + b.size - inter);
};
const text = (s: (typeof stories)[number]) => [s.title, ...s.pages, s.closing].join(" ");

describe("story library", () => {
  it("has the planned numbers", () => {
    const n = (p: string) => stories.filter((s) => s.id.startsWith(p + "-")).length;
    expect(stories.length).toBeGreaterThanOrEqual(54);
    expect(n("dy")).toBe(24);
    expect(n("mo")).toBe(6);
    expect(n("ev")).toBe(6);
    expect(n("ni")).toBe(6);
    expect(n("mn")).toBe(12);
  });

  it("has unique ids and titles, and unique opening and closing lines", () => {
    expect(new Set(stories.map((s) => s.id)).size).toBe(stories.length);
    expect(new Set(stories.map((s) => s.title)).size).toBe(stories.length);
    expect(new Set(stories.map((s) => s.pages[0])).size).toBe(stories.length);
    expect(new Set(stories.map((s) => s.closing)).size).toBe(stories.length);
  });

  it("every story is a real story: 5+ pages (7 for midnight), a closing line, a feeling", () => {
    for (const s of stories) {
      expect(s.feeling.length, s.id).toBeGreaterThan(2);
      expect(s.closing.length, s.id).toBeGreaterThan(8);
      expect(s.pages.length, s.id).toBeGreaterThanOrEqual(s.special ? 7 : 5);
      for (const p of s.pages) expect(p.length, s.id).toBeGreaterThan(10);
    }
  });

  it("only midnight stories are special, and only they are tagged midnight", () => {
    for (const s of stories) {
      const mid = s.id.startsWith("mn-");
      expect(Boolean(s.special), s.id).toBe(mid);
      expect(s.times?.includes("midnight") ?? false, s.id).toBe(mid);
    }
  });

  it("covers a wide range of feelings", () => {
    const feelings = new Set(stories.map((s) => s.feeling));
    expect(feelings.size).toBeGreaterThanOrEqual(25);
  });

  it("no two stories say nearly the same thing", () => {
    const sets = stories.map((s) => words(text(s)));
    let worst = 0;
    let pair = "";
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const v = jaccard(sets[i], sets[j]);
        if (v > worst) {
          worst = v;
          pair = `${stories[i].id} ~ ${stories[j].id}`;
        }
      }
    }
    expect(worst, pair).toBeLessThan(0.4);
  });

  it("avoids what the brief rules out: promises of constant presence, dependence, possessiveness", () => {
    const banned = [
      /can'?t live without/i,
      /always be (there|here|with you|available)/i,
      /never leave/i,
      /\bpromise (you|that|to)\b/i,
      /you(’|')?re mine/i,
      /you belong to me/i,
      /24\/7/i,
      /don'?t talk to (anyone|other)/i,
      /without me you/i,
    ];
    for (const s of stories) for (const b of banned) expect(text(s), s.id).not.toMatch(b);
  });

  it("uses only known tokens", () => {
    for (const s of stories) {
      for (const t of text(s).match(/\{[a-z]+\}/g) ?? []) expect(["{nickname}", "{name}", "{him}", "{signoff}"]).toContain(t);
    }
  });

  it("every part of the day has stories", () => {
    for (const slot of ["morning", "afternoon", "evening", "night", "midnight"] as const) {
      const n = stories.filter((s) => s.times?.includes(slot)).length;
      expect(n, slot).toBeGreaterThanOrEqual(slot === "night" ? 6 : 12);
    }
  });
});
