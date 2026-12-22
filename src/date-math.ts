/**
 * nextDay - add exactly 1 day
 */
export function nextDay(date: Date): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + 1);
  return d;
}

export function previousDay(date: Date): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - 1);
  return d;
}

export function copyWith(
  date: Date,
  fields: Partial<{
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    millisecond: number;
  }>,
): Date {
  const y = fields.year ?? date.getFullYear();
  const m = fields.month ?? date.getMonth();
  const d = fields.day ?? date.getDate();
  const hr = fields.hour ?? date.getHours();
  const min = fields.minute ?? date.getMinutes();
  const sec = fields.second ?? date.getSeconds();
  const ms = fields.millisecond ?? date.getMilliseconds();
  return new Date(y, m, d, hr, min, sec, ms);
}

export function daysUntil(a: Date, b: Date): number {
  // Compare local wall times across changes in UTC offset.
  const offsetChange = (b.getTimezoneOffset() - a.getTimezoneOffset()) * 60000;
  return Math.floor((b.getTime() - a.getTime() - offsetChange) / 86400000);
}

export function daysSince(a: Date, b: Date): number {
  return daysUntil(b, a);
}

export function monthsBetween(a: Date, b: Date): number {
  return (
    (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth())
  );
}

export function yearsBetween(a: Date, b: Date): number {
  return b.getFullYear() - a.getFullYear();
}

export function atTime(
  date: Date,
  hour: number,
  minute = 0,
  second = 0,
  ms = 0,
): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    hour,
    minute,
    second,
    ms,
  );
}

export function isWithin(date: Date, start: Date, end: Date): boolean {
  return date.getTime() >= start.getTime() && date.getTime() <= end.getTime();
}

export function nthWeekdayOfMonth(
  date: Date,
  weekday: number,
  n: number,
): Date {
  const y = date.getFullYear();
  const m = date.getMonth();
  const first = new Date(y, m, 1);
  let count = 0;
  for (let d = 1; d <= 31; d++) {
    const cur = new Date(y, m, d);
    if (cur.getMonth() !== m) break;
    if (cur.getDay() === weekday) {
      count++;
      if (count === n) return cur;
    }
  }
  throw new RangeError("Not enough occurrences in month");
}

export function weekOfYear(date: Date): number {
  // ISO week number
  const d = new Date(date.getTime());
  d.setHours(0, 0, 0, 0);
  // Thursday in current week decides the year
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const week1 = new Date(d.getFullYear(), 0, 4);
  return (
    1 +
    Math.round(
      ((d.getTime() - week1.getTime()) / 86400000 -
        3 +
        ((week1.getDay() + 6) % 7)) /
        7,
    )
  );
}

export function quarter(date: Date): number {
  return Math.floor(date.getMonth() / 3) + 1;
}
