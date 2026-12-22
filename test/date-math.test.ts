import { describe, it, expect } from "vitest";
import {
  nextDay,
  previousDay,
  copyWith,
  daysUntil,
  daysSince,
  monthsBetween,
  yearsBetween,
  atTime,
  isWithin,
  nthWeekdayOfMonth,
  weekOfYear,
  quarter,
} from "../src/date-math";

describe("date-math", () => {
  it("next/previous", () => {
    const d = new Date(2026, 4, 29);
    expect(nextDay(d).getDate()).toBe(d.getDate() + 1);
    expect(previousDay(d).getDate()).toBe(d.getDate() - 1);
  });
  it("copyWith and atTime", () => {
    const d = new Date(2026, 4, 29, 5);
    expect(copyWith(d, { hour: 10 }).getHours()).toBe(10);
    expect(atTime(d, 23).getHours()).toBe(23);
  });
  it("differences and week/quarter", () => {
    const a = new Date(2026, 0, 1);
    const b = new Date(2026, 0, 31);
    expect(daysUntil(a, b)).toBe(30);
    expect(monthsBetween(a, b)).toBe(0);
    expect(yearsBetween(a, b)).toBe(0);
    expect(typeof weekOfYear(new Date())).toBe("number");
    expect([1, 2, 3, 4]).toContain(quarter(new Date(2026, 5, 1)));
  });
  it("nthWeekdayOfMonth", () => {
    const d = new Date(2026, 4, 1);
    expect(nthWeekdayOfMonth(d, 5, 1) instanceof Date).toBe(true);
  });
});

it("counts local days across both daylight saving changes", () => {
  const march = new Date(2024, 2, 1);
  const april = new Date(2024, 3, 1);
  expect(daysUntil(march, april)).toBe(31);
  expect(daysSince(april, march)).toBe(31);
  expect(daysSince(new Date(2024, 9, 1), new Date(2024, 10, 15))).toBe(-45);
});
