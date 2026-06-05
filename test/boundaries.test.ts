import { describe, it, expect } from "vitest";
import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
} from "../src/boundaries";

describe("boundaries", () => {
  it("start/end day", () => {
    const d = new Date(2026, 4, 29, 12, 34, 56);
    expect(startOfDay(d).getHours()).toBe(0);
    expect(endOfDay(d).getHours()).toBe(23);
  });
  it("week and month/year", () => {
    expect(startOfWeek(new Date()) instanceof Date).toBe(true);
    expect(endOfWeek(new Date()) instanceof Date).toBe(true);
    expect(startOfMonth(new Date()).getDate()).toBe(1);
  });
});
