import { describe, it, expect } from "vitest";
import { isMorning, isAfternoon, isEvening, isNight } from "../src/time-of-day";

describe("time of day", () => {
  it("classifies morning", () =>
    expect(isMorning(new Date("2026-05-29T06:00:00"))).toBe(true));
  it("classifies afternoon", () =>
    expect(isAfternoon(new Date("2026-05-29T13:00:00"))).toBe(true));
  it("classifies evening/night", () => {
    expect(isEvening(new Date("2026-05-29T18:00:00"))).toBe(true);
    expect(isNight(new Date("2026-05-29T23:00:00"))).toBe(true);
  });
});
