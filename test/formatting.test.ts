import { describe, it, expect } from "vitest";
import {
  toDayAndMonth,
  toFullHumanDate,
  toTime12Hour,
  toShortTimeString,
  toShortDateString,
  toIsoDateString,
  toIsoTimeString,
  toRfc2822String,
} from "../src/formatting";

describe("formatting", () => {
  const d = new Date(2026, 4, 29, 9, 5, 7);
  it("day and month", () => expect(toDayAndMonth(d)).toContain("29"));
  it("full human date", () => expect(toFullHumanDate(d)).toContain("2026"));
  it("time12 and short", () => {
    expect(toTime12Hour(d)).toContain("AM");
    expect(toShortTimeString(d)).toContain("9:05");
  });
  it("iso and rfc", () => {
    expect(toIsoDateString(d)).toBe("2026-05-29");
    expect(toIsoTimeString(d)).toBe("09:05:07");
    expect(toRfc2822String(d)).toContain("2026");
  });
});
