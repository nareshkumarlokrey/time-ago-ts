/**
 * toTimeAgo - human readable relative time
 * @example
 * const then = new Date(Date.now() - 1000 * 60 * 12)
 * toTimeAgo(then) // '12m ago'
 */
export function toTimeAgo(date: Date, options?: { short?: boolean }): string {
  const short = options?.short ?? true;
  const now = new Date();
  const diff = Math.floor((date.getTime() - now.getTime()) / 1000);
  const past = diff < 0;
  const abs = Math.abs(diff);

  const seconds = abs;
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const fmt = (n: number, s: string, l: string) =>
    short ? `${n}${s}` : `${n} ${l}`;

  let out = "";
  if (seconds < 60) out = fmt(seconds, "s", "second");
  else if (minutes < 60) out = fmt(minutes, "m", "minute");
  else if (hours < 24) out = fmt(hours, "h", "hour");
  else if (days < 7) out = fmt(days, "d", "day");
  else if (weeks < 4) out = fmt(weeks, "w", "week");
  else if (days < 365) out = fmt(months, "mo", "month");
  else out = fmt(years, "y", "year");

  if (past) return short ? `${out} ago` : `${out} ago`;
  return short ? `in ${out}` : `in ${out}`;
}
