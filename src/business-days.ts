/**
 * @example
 * isBusinessDay(new Date('2026-05-29')) // true
 */
export function isBusinessDay(date: Date): boolean {
  const d = date.getDay();
  return d !== 0 && d !== 6;
}

export function addBusinessDays(date: Date, days: number): Date {
  const res = new Date(date);
  const step = days >= 0 ? 1 : -1;
  let remaining = Math.abs(days);
  while (remaining > 0) {
    res.setDate(res.getDate() + step);
    if (isBusinessDay(res)) remaining--;
  }
  return res;
}

export function subtractBusinessDays(date: Date, days: number): Date {
  return addBusinessDays(date, -days);
}

export function nextBusinessDay(date: Date): Date {
  const res = new Date(date);
  do {
    res.setDate(res.getDate() + 1);
  } while (!isBusinessDay(res));
  return res;
}

export function previousBusinessDay(date: Date): Date {
  const res = new Date(date);
  do {
    res.setDate(res.getDate() - 1);
  } while (!isBusinessDay(res));
  return res;
}

export function businessDaysUntil(a: Date, b: Date): number {
  const start = new Date(Math.min(a.getTime(), b.getTime()));
  const end = new Date(Math.max(a.getTime(), b.getTime()));
  let count = 0;
  const cur = new Date(start);
  cur.setDate(cur.getDate() + 1);
  while (cur < end) {
    if (isBusinessDay(cur)) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return a < b ? count : -count;
}
