import { isSameDay } from "./comparison";

export function isPublicHoliday(date: Date, holidays: Date[]): boolean {
  return holidays.some((h) => isSameDay(date, h));
}

export function toFiscalYear(
  date: Date,
  options?: { fiscalYearStartMonth?: number },
): number {
  const start = options?.fiscalYearStartMonth ?? 4;
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  return month < start ? year - 1 : year;
}
