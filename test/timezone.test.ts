import { describe, it, expect } from "vitest";
import { toLocalOrUtc, withTimeZoneOffset } from "../src/timezone";

describe("timezone", () => {
  it("toLocalOrUtc returns Date", () => {
    expect(toLocalOrUtc(new Date()) instanceof Date).toBe(true);
  });
  it("withTimeZoneOffset shifts time", () => {
    const d = new Date(2026, 4, 29, 12, 0);
    const shifted = withTimeZoneOffset(d, { hours: 2 });
    expect(shifted.getTime()).toBe(d.getTime() + 2 * 3600000);
  });
});
