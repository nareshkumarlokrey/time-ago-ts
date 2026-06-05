/**
 * isMorning - 5 <= hour < 12
 * @example
 * isMorning(new Date('2026-05-29T06:00:00')) // true
 */
export function isMorning(date: Date): boolean {
  const h = date.getHours();
  return h >= 5 && h < 12;
}

export function isAfternoon(date: Date): boolean {
  const h = date.getHours();
  return h >= 12 && h < 17;
}

export function isEvening(date: Date): boolean {
  const h = date.getHours();
  return h >= 17 && h < 21;
}

export function isNight(date: Date): boolean {
  const h = date.getHours();
  return h >= 21 || h < 5;
}
