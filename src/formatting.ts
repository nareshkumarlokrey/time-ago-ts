import { SHORT_MONTHS, FULL_WEEKDAYS, SHORT_WEEKDAYS } from "./constants";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function toDayAndMonth(date: Date): string {
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth() + 1]}`;
}

export function toFullHumanDate(date: Date): string {
  return `${FULL_WEEKDAYS[date.getDay()]}, ${date.getDate()} ${SHORT_MONTHS[date.getMonth() + 1]}, ${date.getFullYear()}`;
}

export function toTime12Hour(date: Date): string {
  let h = date.getHours();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${pad(h)}:${pad(date.getMinutes())} ${ampm}`;
}

export function toShortTimeString(date: Date): string {
  const h = date.getHours();
  return `${h}:${pad(date.getMinutes())} ${h >= 12 ? "PM" : "AM"}`;
}

export function toShortDateString(date: Date): string {
  return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`;
}

export function toIsoDateString(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function toIsoTimeString(date: Date): string {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function toRfc2822String(date: Date): string {
  const dayName = SHORT_WEEKDAYS[date.getDay()];
  const day = pad(date.getDate());
  const month = SHORT_MONTHS[date.getMonth() + 1];
  const year = date.getFullYear();
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  const tz = -date.getTimezoneOffset();
  const sign = tz >= 0 ? "+" : "-";
  const abs = Math.abs(tz);
  const hh = Math.floor(abs / 60)
    .toString()
    .padStart(2, "0");
  const mm = (abs % 60).toString().padStart(2, "0");
  return `${dayName}, ${day} ${month} ${year} ${time} ${sign}${hh}${mm}`;
}
