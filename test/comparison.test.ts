import { describe, it, expect } from "vitest";
import {
  isSameDay,
  isSameWeek,
  isSameMonth,
  isSameYear,
} from "../src/comparison";

describe("comparison", () => {
  const a = new Date(2026, 4, 29);
  const b = new Date(2026, 4, 29);
  it("same day/week/month/year", () => {
    expect(isSameDay(a, b)).toBe(true);
    expect(isSameMonth(a, b)).toBe(true);
    expect(isSameYear(a, b)).toBe(true);
    expect(isSameWeek(a, b)).toBe(true);
  });
});
