# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [1.0.0] — 2026-06-04

### Added

#### Relative Time
- `toTimeAgo(date, options?)` — human-readable relative time for past and future dates

#### Calendar Flags
- `isToday`, `isYesterday`, `isTomorrow`, `isThisWeek`
- `isWeekend`, `isLeapYear`, `isFuture`, `isPast`

#### Time of Day
- `isMorning`, `isAfternoon`, `isEvening`, `isNight`

#### Month & Quarter Flags
- `isFirstDayOfMonth`, `isLastDayOfMonth`, `daysInMonth`
- `isFirstBusinessDayOfMonth`, `isLastBusinessDayOfMonth`
- `isLastOccurrenceOfWeekdayInMonth`
- `isQuarterStart`, `isQuarterEnd`

#### Business Days
- `isBusinessDay`, `addBusinessDays`, `subtractBusinessDays`
- `nextBusinessDay`, `previousBusinessDay`, `businessDaysUntil`

#### Boundaries
- `startOfDay`, `endOfDay`
- `startOfWeek`, `endOfWeek`
- `startOfMonth`, `endOfMonth`
- `startOfYear`, `endOfYear`

#### Date Math
- `nextDay`, `previousDay`, `copyWith`
- `daysUntil`, `daysSince`, `monthsBetween`, `yearsBetween`
- `atTime`, `isWithin`, `nthWeekdayOfMonth`
- `weekOfYear`, `quarter`

#### Comparison
- `isSameDay`, `isSameWeek`, `isSameMonth`, `isSameYear`

#### Formatting
- `toDayAndMonth`, `toFullHumanDate`, `toTime12Hour`
- `toShortTimeString`, `toShortDateString`
- `toIsoDateString`, `toIsoTimeString`, `toRfc2822String`

#### Countdown
- `daysRemaining`, `hoursRemaining`

#### Holiday & Fiscal
- `isPublicHoliday(date, holidays[])`, `toFiscalYear(date, options?)`

#### Julian Day
- `toJulianDay`, `fromJulianDay`

#### Timezone
- `toLocalOrUtc`, `withTimeZoneOffset`
