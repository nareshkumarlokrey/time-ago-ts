import { describe, it, expect } from "vitest";
import {
  isToday,
  isYesterday,
  isTomorrow,
  isWeekend,
  isLeapYear,
  isFuture,
  isPast,
} from "../src/calendar-flags";

describe("calendar flags", () => {
  it("identifies today", () => expect(isToday(new Date())).toBe(true));
  it("yesterday and tomorrow", () => {
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const t = new Date();
    t.setDate(t.getDate() + 1);
    expect(isYesterday(y)).toBe(true);
    expect(isTomorrow(t)).toBe(true);
  });
  it("weekend and leap year", () => {
    expect(typeof isWeekend(new Date())).toBe("boolean");
    expect(isLeapYear(new Date(2020, 1, 1))).toBe(true);
  });
  it("future/past", () => {
    expect(isFuture(new Date(Date.now() + 10000))).toBe(true);
    expect(isPast(new Date(Date.now() - 10000))).toBe(true);
  });
});
