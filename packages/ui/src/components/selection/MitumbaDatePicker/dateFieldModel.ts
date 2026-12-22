/*
 * Date logic of the labelled date field: the order and separator of the parts come from the locale, the text is
 * typed as digits, and a date is valid only when it is a real calendar date inside the allowed range.
 */

export type DatePart = 'day' | 'month' | 'year'

const LENGTH: Record<DatePart, number> = { day: 2, month: 2, year: 4 }

/** Day, month and year in the order the locale writes them (day, month, year when it cannot tell). */
export function partOrder(locale: string): DatePart[] {
  try {
    const parts = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(new Date(2001, 10, 22))
    const order = parts.map((p) => p.type).filter((t): t is DatePart => t === 'day' || t === 'month' || t === 'year')
    return order.length === 3 ? order : ['day', 'month', 'year']
  } catch {
    return ['day', 'month', 'year']
  }
}

/** The separator between the parts in the locale ("/" when it cannot tell). */
export function separatorOf(locale: string): string {
  try {
    const parts = new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(new Date(2001, 10, 22))
    const literal = parts.find((p) => p.type === 'literal')?.value.trim()
    return literal || '/'
  } catch {
    return '/'
  }
}

/** The placeholder, for example "dd / mm / yyyy". */
export function placeholderOf(locale: string): string {
  const word: Record<DatePart, string> = { day: 'dd', month: 'mm', year: 'yyyy' }
  return partOrder(locale)
    .map((p) => word[p])
    .join(` ${separatorOf(locale)} `)
}

/** Digits only, at most 8. */
export function cleanDigits(text: string): string {
  return text.replace(/\D/g, '').slice(0, 8)
}

/** Digits as text: "14", "14 / 3", "14 / 03 / 1994". A separator appears only once a digit follows it. */
export function digitsToText(digits: string, locale: string): string {
  const order = partOrder(locale)
  const sep = ` ${separatorOf(locale)} `
  const groups: string[] = []
  let at = 0
  order.forEach((part) => {
    const chunk = digits.slice(at, at + LENGTH[part])
    at += LENGTH[part]
    if (chunk) groups.push(chunk)
  })
  return groups.join(sep)
}

/** A date at local midnight, or null when it is not a real date. */
export function makeDate(year: number, month: number, day: number): Date | null {
  const d = new Date(year, month - 1, day)
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null
  return d
}

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function sameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

/** Whether the day is inside `minDate` and `maxDate` (inclusive, by calendar day). */
export function inRange(d: Date, minDate?: Date, maxDate?: Date): boolean {
  const day = startOfDay(d).getTime()
  if (minDate && day < startOfDay(minDate).getTime()) return false
  if (maxDate && day > startOfDay(maxDate).getTime()) return false
  return true
}

/** The date typed as 8 digits, or null when it is incomplete, not a real date or out of range. */
export function parseDigits(digits: string, locale: string, minDate?: Date, maxDate?: Date): Date | null {
  if (digits.length !== 8) return null
  const order = partOrder(locale)
  const found: Record<DatePart, number> = { day: 0, month: 0, year: 0 }
  let at = 0
  order.forEach((part) => {
    found[part] = Number(digits.slice(at, at + LENGTH[part]))
    at += LENGTH[part]
  })
  if (found.year < 1000) return null
  const d = makeDate(found.year, found.month, found.day)
  return d && inRange(d, minDate, maxDate) ? d : null
}

/** A date as the 8 digits the field holds. */
export function dateToDigits(d: Date, locale: string): string {
  const pad = (n: number, len: number) => String(n).padStart(len, '0')
  const value: Record<DatePart, string> = { day: pad(d.getDate(), 2), month: pad(d.getMonth() + 1, 2), year: pad(d.getFullYear(), 4) }
  return partOrder(locale)
    .map((p) => value[p])
    .join('')
}

interface WeekInfoLocale extends Intl.Locale {
  getWeekInfo?: () => { firstDay: number }
  weekInfo?: { firstDay: number }
}

/** The first day of the week in the locale, 0 (Sunday) to 6 (Saturday). Monday when it cannot tell. */
export function firstDayOfWeek(locale: string): number {
  try {
    const loc = new Intl.Locale(locale) as WeekInfoLocale
    const info = loc.getWeekInfo?.() ?? loc.weekInfo
    if (info) return info.firstDay % 7
  } catch {
    // fall through
  }
  return 1
}

export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
}

/** Moves by whole months, keeping the day of the month where the target month has it. */
export function addMonths(d: Date, n: number): Date {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1)
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last))
}
