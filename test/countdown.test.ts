import { describe, it, expect, vi } from "vitest";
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

it("counts tomorrow across a short local day", () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date(2024, 2, 10, 9));
    expect(daysRemaining(new Date(2024, 2, 11))).toBe("1 day left");
    expect(daysRemaining(new Date(2024, 2, 20))).toBe("10 days left");
  } finally {
    vi.useRealTimers();
  }
});
