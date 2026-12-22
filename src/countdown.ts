import { daysUntil } from "./date-math";

export function daysRemaining(date: Date): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = daysUntil(start, end);
  if (diff < 0) return "Expired";
  if (diff === 0) return "Today";
  if (diff === 1) return "1 day left";
  return `${diff} days left`;
}

export function hoursRemaining(date: Date): string {
  const now = new Date();
  const diff = Math.ceil((date.getTime() - now.getTime()) / 3600000);
  if (diff <= 0) return "Expired";
  if (diff === 1) return "1 hour left";
  return `${diff} hours left`;
}
