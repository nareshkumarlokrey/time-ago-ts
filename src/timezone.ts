type Duration = { hours?: number; minutes?: number };

export function toLocalOrUtc(date: Date): Date {
  // toggle between UTC and local by checking timezoneOffset
  // If offset is zero, assume it's UTC and convert to local
  const offset = date.getTimezoneOffset();
  const localOffset = new Date().getTimezoneOffset();
  if (offset === 0) {
    return new Date(date.getTime() - localOffset * 60000);
  }
  return new Date(date.getTime() + offset * 60000);
}

export function withTimeZoneOffset(date: Date, offset: Duration): Date {
  const hours = offset.hours ?? 0;
  const minutes = offset.minutes ?? 0;
  return new Date(date.getTime() + hours * 3600000 + minutes * 60000);
}

export { Duration };
