/**
 * Simple helpers implemented inline
 */
export function daysInMonth(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth();
  return new Date(y, m + 1, 0).getDate();
}

export function isFirstDayOfMonth(date: Date): boolean {
  return date.getDate() === 1;
}

export function isLastDayOfMonth(date: Date): boolean {
  return date.getDate() === daysInMonth(date);
}

export function isFirstBusinessDayOfMonth(date: Date): boolean {
  if (isWeekend(date)) return false;
  const d = new Date(date.getFullYear(), date.getMonth(), 1);
  while (isWeekend(d)) d.setDate(d.getDate() + 1);
  return date.getDate() === d.getDate();
}

export function isLastBusinessDayOfMonth(date: Date): boolean {
  if (isWeekend(date)) return false;
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const d = new Date(last);
  while (isWeekend(d)) d.setDate(d.getDate() - 1);
  return date.getDate() === d.getDate();
}

export function isLastOccurrenceOfWeekdayInMonth(date: Date): boolean {
  const d = new Date(date);
  d.setDate(d.getDate() + 7);
  return d.getMonth() !== date.getMonth();
}

export function isQuarterStart(date: Date): boolean {
  const m = date.getMonth() + 1;
  return (m === 1 || m === 4 || m === 7 || m === 10) && date.getDate() === 1;
}

export function isQuarterEnd(date: Date): boolean {
  const m = date.getMonth() + 1;
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return (m === 3 || m === 6 || m === 9 || m === 12) && date.getDate() === last;
}

function isWeekend(date: Date) {
  const d = date.getDay();
  return d === 0 || d === 6;
}
