import { describe, it, expect } from "vitest";
import { isPublicHoliday, toFiscalYear } from "../src/holiday-fiscal";

describe("holiday fiscal", () => {
  it("isPublicHoliday", () => {
    const h = new Date(2026, 4, 29);
    expect(isPublicHoliday(new Date(2026, 4, 29), [h])).toBe(true);
  });
  it("toFiscalYear default/apr", () => {
    expect(toFiscalYear(new Date(2026, 2, 15))).toBe(2025);
    expect(toFiscalYear(new Date(2026, 4, 15))).toBe(2026);
  });
});
