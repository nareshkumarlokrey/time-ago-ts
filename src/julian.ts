/**
 * Convert to Julian Day Number (integer)
 * Algorithm adapted from Dart source
 */
export function toJulianDay(date: Date): number {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  let year = date.getFullYear();
  let y = year;
  let m = month;
  if (month <= 2) {
    y = year - 1;
    m = month + 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    b -
    1524;
  return jd;
}

export function fromJulianDay(jd: number): Date {
  // reverse algorithm (proleptic Gregorian)
  let J = jd;
  let f =
    J + 1401 + Math.floor((Math.floor((4 * J + 274277) / 146097) * 3) / 4) - 38;
  const e = 4 * f + 3;
  const g = Math.floor((e % 1461) / 4);
  const h = 5 * g + 2;
  const day = Math.floor((h % 153) / 5) + 1;
  const month = (Math.floor(h / 153) + 2) % 12;
  const year = Math.floor(e / 1461) - 4716 + Math.floor((12 + 2 - month) / 12);
  return new Date(year, month, day);
}
