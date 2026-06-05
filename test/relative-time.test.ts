import { describe, it, expect } from "vitest";
import { toTimeAgo } from "../src/relative-time";

describe("toTimeAgo", () => {
  it("shows minutes ago (short)", () => {
    const then = new Date(Date.now() - 1000 * 60 * 12);
    expect(toTimeAgo(then)).toContain("12");
  });

  it("shows future with in", () => {
    const later = new Date(Date.now() + 1000 * 60 * 60 * 3);
    expect(toTimeAgo(later)).toContain("in");
  });

  it("respects long form", () => {
    const then = new Date(Date.now() - 1000 * 60 * 2);
    expect(toTimeAgo(then, { short: false })).toContain("minute");
  });
});
