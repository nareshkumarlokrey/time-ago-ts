import { describe, it, expect } from "vitest";
import { daysRemaining, hoursRemaining } from "../src/countdown";

describe("countdown", () => {
  it("daysRemaining expired/today", () => {
    expect(daysRemaining(new Date(Date.now() - 86400000))).toBe("Expired");
    expect(daysRemaining(new Date())).toBe("Today");
  });
  it("hoursRemaining", () => {
    expect(hoursRemaining(new Date(Date.now() + 3600000))).toContain("hour");
  });
});
