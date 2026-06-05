import { describe, it, expect } from "vitest";
import {
  isBusinessDay,
  addBusinessDays,
  subtractBusinessDays,
  nextBusinessDay,
  previousBusinessDay,
  businessDaysUntil,
} from "../src/business-days";

describe("business days", () => {
  it("isBusinessDay", () => {
    expect(isBusinessDay(new Date("2026-05-29"))).toBe(true);
  });
  it("add/subtract business days", () => {
    const d = new Date(2026, 4, 28);
    expect(addBusinessDays(d, 1).getDate()).toBeGreaterThan(d.getDate());
    expect(subtractBusinessDays(d, 1).getDate()).toBeLessThan(d.getDate());
  });
  it("next/previous/businessDaysUntil", () => {
    const d = new Date(2026, 4, 28);
    expect(nextBusinessDay(d) instanceof Date).toBe(true);
    expect(previousBusinessDay(d) instanceof Date).toBe(true);
    const a = new Date(2026, 4, 25);
    const b = new Date(2026, 4, 29);
    expect(typeof businessDaysUntil(a, b)).toBe("number");
  });
});
