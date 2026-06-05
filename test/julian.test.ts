import { describe, it, expect } from "vitest";
import { toJulianDay, fromJulianDay } from "../src/julian";

describe("julian", () => {
  it("to/from julian", () => {
    const d = new Date(2026, 4, 29);
    const jd = toJulianDay(d);
    const back = fromJulianDay(jd);
    expect(back instanceof Date).toBe(true);
  });
});
