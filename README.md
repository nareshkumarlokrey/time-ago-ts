# time-ago-ts

Zero-dependency TypeScript library with 50+ Date helpers — toTimeAgo, business days, formatting, countdown, and more.

<!-- badges -->
[![npm version](https://img.shields.io/npm/v/time-ago-ts.svg)](https://www.npmjs.com/package/time-ago-ts) [![npm downloads](https://img.shields.io/npm/dm/time-ago-ts.svg)](https://www.npmjs.com/package/time-ago-ts) [![bundle size](https://img.shields.io/bundlephobia/minzip/time-ago-ts.svg)](https://bundlephobia.com) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](#) [![TypeScript](https://img.shields.io/badge/TypeScript-blue.svg)](#) [![zero deps](https://img.shields.io/badge/deps-zero-brightgreen.svg)](#)

Built with ❤️ by Naresh Kumar Lokrey

## Why time-ago-ts?

Raw JS:

```js
const diff = Date.now() - new Date('2026-05-29').getTime()
// messy
```

With time-ago-ts:

```ts
import { toTimeAgo, daysRemaining } from 'time-ago-ts'
toTimeAgo(new Date(Date.now() - 1000 * 60 * 12)) // '12m ago'
daysRemaining(new Date('2026-06-10')) // 'N days left'
```

## Installation

npm install time-ago-ts

yarn add time-ago-ts

pnpm add time-ago-ts

## Quick Start

import { toTimeAgo, isBusinessDay, toIsoDateString, daysRemaining, toJulianDay } from 'time-ago-ts'

```ts
toTimeAgo(new Date())
isBusinessDay(new Date())
toIsoDateString(new Date())
daysRemaining(new Date(Date.now() + 86400000))
toJulianDay(new Date())
```

## Usage (Node & React)

- Node (CommonJS):

```js
const ds = require('time-ago-ts')
console.log(ds.toTimeAgo(new Date()))
```

- ESM / React (recommended for bundlers and tree-shaking):

```js
import { toTimeAgo, toIsoDateString } from 'time-ago-ts'
console.log(toTimeAgo(new Date()))
console.log(toIsoDateString(new Date()))
```

Your package ships both ESM (`dist/index.mjs`) and CJS (`dist/index.js`) entries so it works in Node and browser bundlers (Create React App, Vite, Webpack) without extra config.
## API Reference

### Relative Time

```ts
toTimeAgo(date: Date, options?: { short?: boolean }) // '12m ago'
```

### Calendar Flags

```ts
isToday(date: Date) // boolean
isYesterday(date: Date)
isTomorrow(date: Date)
isThisWeek(date: Date)
```

### Time of Day

```ts
isMorning(date: Date)
isAfternoon(date: Date)
isEvening(date: Date)
isNight(date: Date)
```

### Month & Quarter Flags

```ts
isFirstDayOfMonth(date: Date)
isLastDayOfMonth(date: Date)
daysInMonth(date: Date)
```

### Business Days

```ts
isBusinessDay(date: Date)
addBusinessDays(date: Date, days: number)
```

### Boundaries

```ts
startOfDay(date)
endOfDay(date)
startOfWeek(date)
endOfWeek(date)
```

### Date Math

```ts
nextDay(date)
previousDay(date)
copyWith(date, fields)
```

### Comparison

```ts
isSameDay(a,b)
isSameWeek(a,b)
```

### Formatting

```ts
toDayAndMonth(date)
toFullHumanDate(date)
toTime12Hour(date)
```

### Countdown

```ts
daysRemaining(date)
hoursRemaining(date)
```

### Holiday & Fiscal

```ts
isPublicHoliday(date, holidays[])
toFiscalYear(date, { fiscalYearStartMonth?: number })
```

### Julian Day

```ts
toJulianDay(date)
fromJulianDay(jd)
```

## Zero Dependencies

time-ago-ts is implemented with pure TypeScript and uses no runtime dependencies, making it small and easy to include.

## Inspired By

Inspired by the Flutter package [date_formatter_codespark](https://pub.dev/packages/date_formatter_codespark) by [Katayath Sai Kiran](https://ksaikiran.dev)

## License

MIT
