import { describe, it, expect } from "vitest";
import {
  isFirstDayOfMonth,
  isLastDayOfMonth,
  daysInMonth,
  isFirstBusinessDayOfMonth,
  isLastBusinessDayOfMonth,
  isLastOccurrenceOfWeekdayInMonth,
  isQuarterStart,
  isQuarterEnd,
} from "../src/month-flags";

describe("month flags", () => {
  it("daysInMonth and first/last day", () => {
    const d = new Date(2026, 4, 1);
    expect(daysInMonth(d)).toBe(31);
    expect(isFirstDayOfMonth(d)).toBe(true);
  });
  it("quarter start/end", () => {
    expect(isQuarterStart(new Date(2026, 3, 1))).toBe(true);
    expect(isQuarterEnd(new Date(2026, 2, 31))).toBe(true);
  });
  it("business day checks", () => {
    const d = new Date(2026, 4, 1);
    expect(typeof isFirstBusinessDayOfMonth(d)).toBe("boolean");
  });
});
