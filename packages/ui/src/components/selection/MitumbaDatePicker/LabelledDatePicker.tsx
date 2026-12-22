import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Popover from '@mui/material/Popover'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { LabelledField, describedBy, fieldBoxSx, fieldInputSx, focusRing, hitArea48 } from '../../../internal/LabelledField'
import { useMitumbaFormat } from '../../../format'
import type { MitumbaDatePickerProps } from './MitumbaDatePicker.types'
import {
  addDays,
  addMonths,
  cleanDigits,
  dateToDigits,
  digitsToText,
  firstDayOfWeek,
  inRange,
  parseDigits,
  placeholderOf,
  sameDay,
  startOfDay,
} from './dateFieldModel'

const { colors, spacing, radius, shadows } = tokens
const { fontFamilies } = tokens.typography

const dayText = { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 1 } as const

const navButtonSx = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 48,
  height: 48,
  p: 0,
  border: 'none',
  bgcolor: 'transparent',
  borderRadius: `${radius.control}px`,
  color: colors.textPrimary,
  cursor: 'pointer',
  '&:disabled': { color: colors.textDisabled, cursor: 'default' },
  ...focusRing,
} as const

/**
 * The labelled date field: a typeable "dd / mm / yyyy" input (order and separator from the locale) with a
 * calendar button. The calendar is a labelled dialog with arrow-key navigation; it opens from the button
 * and from Alt+Down.
 */
export function LabelledDatePicker({
  value,
  onChange,
  label,
  help,
  error,
  disabled = false,
  minDate,
  maxDate,
  id: idProp,
  placeholder,
  chooseLabel = 'Choose date',
  previousMonthLabel = 'Previous month',
  nextMonthLabel = 'Next month',
  previousYearLabel = 'Previous year',
  nextYearLabel = 'Next year',
  sx,
}: MitumbaDatePickerProps) {
  const { money } = useMitumbaFormat()
  const { locale } = money
  const generated = useId().replace(/:/g, '')
  const id = idProp ?? `date-${generated}`
  const helpId = `${id}-help`
  const errorId = `${id}-error`
  const titleId = `${id}-title`
  const boxRef = useRef<HTMLDivElement>(null)
  const [digits, setDigits] = useState(() => (value ? dateToDigits(value, locale) : ''))
  const [open, setOpen] = useState(false)
  const [focusDay, setFocusDay] = useState<Date>(() => startOfDay(value ?? new Date()))
  const wantFocus = useRef(false)

  // Follow the value when the screen changes it; keep what is typed while it is only partly typed or invalid.
  useEffect(() => {
    if (value) {
      const next = dateToDigits(value, locale)
      setDigits((cur) => (cur === next ? cur : next))
    } else {
      setDigits((cur) => (parseDigits(cur, locale, minDate, maxDate) ? '' : cur))
    }
  }, [value, locale, minDate, maxDate])

  const firstDay = useMemo(() => firstDayOfWeek(locale), [locale])
  const dayFormat = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: 'full' }), [locale])
  const monthFormat = useMemo(() => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }), [locale])
  const weekdayShort = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: 'short' }), [locale])
  const weekdayLong = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: 'long' }), [locale])

  const text = digitsToText(digits, locale)
  const today = startOfDay(new Date())

  const handleType = (raw: string) => {
    const next = cleanDigits(raw)
    setDigits(next)
    const date = parseDigits(next, locale, minDate, maxDate)
    if (date) onChange(date)
    else if (value) onChange(null)
  }

  const openCalendar = () => {
    if (disabled) return
    const start = startOfDay(value ?? parseDigits(digits, locale) ?? new Date())
    let clamped = start
    if (minDate && start < startOfDay(minDate)) clamped = startOfDay(minDate)
    if (maxDate && clamped > startOfDay(maxDate)) clamped = startOfDay(maxDate)
    setFocusDay(clamped)
    wantFocus.current = true
    setOpen(true)
  }

  const close = () => setOpen(false)

  const choose = (day: Date) => {
    if (!inRange(day, minDate, maxDate)) return
    onChange(day)
    setDigits(dateToDigits(day, locale))
    close()
  }

  const moveTo = (day: Date, focus = true) => {
    let target = startOfDay(day)
    if (minDate && target < startOfDay(minDate)) target = startOfDay(minDate)
    if (maxDate && target > startOfDay(maxDate)) target = startOfDay(maxDate)
    wantFocus.current = focus
    setFocusDay(target)
  }

  const onGridKeyDown = (e: React.KeyboardEvent) => {
    const col = (focusDay.getDay() - firstDay + 7) % 7
    let next: Date | null = null
    switch (e.key) {
      case 'ArrowLeft': next = addDays(focusDay, -1); break
      case 'ArrowRight': next = addDays(focusDay, 1); break
      case 'ArrowUp': next = addDays(focusDay, -7); break
      case 'ArrowDown': next = addDays(focusDay, 7); break
      case 'Home': next = addDays(focusDay, -col); break
      case 'End': next = addDays(focusDay, 6 - col); break
      case 'PageUp': next = addMonths(focusDay, e.shiftKey ? -12 : -1); break
      case 'PageDown': next = addMonths(focusDay, e.shiftKey ? 12 : 1); break
      default: break
    }
    if (next) {
      e.preventDefault()
      moveTo(next)
    }
  }

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault()
      openCalendar()
    }
  }

  // The month shown is the month of the focused day.
  const monthStart = new Date(focusDay.getFullYear(), focusDay.getMonth(), 1)
  const lead = (monthStart.getDay() - firstDay + 7) % 7
  const count = new Date(focusDay.getFullYear(), focusDay.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: count }, (_, i) => new Date(focusDay.getFullYear(), focusDay.getMonth(), i + 1)),
  ]
  while (cells.length % 7 !== 0) cells.push(null)
  const rows = Array.from({ length: cells.length / 7 }, (_, r) => cells.slice(r * 7, r * 7 + 7))
  const weekdays = Array.from({ length: 7 }, (_, i) => {
    // 2001-01-07 was a Sunday.
    const d = new Date(2001, 0, 7 + ((firstDay + i) % 7))
    return { short: weekdayShort.format(d), long: weekdayLong.format(d) }
  })

  const canPrevMonth = !minDate || addDays(monthStart, -1) >= startOfDay(minDate)
  const canNextMonth = !maxDate || new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 1) <= startOfDay(maxDate)
  const canPrevYear = !minDate || new Date(focusDay.getFullYear() - 1, 11, 31) >= startOfDay(minDate)
  const canNextYear = !maxDate || new Date(focusDay.getFullYear() + 1, 0, 1) <= startOfDay(maxDate)

  return (
    <Box sx={[{ width: '100%' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <LabelledField htmlFor={id} label={label} help={help} error={error} helpId={helpId} errorId={errorId}>
        <Box ref={boxRef} sx={fieldBoxSx({ error: Boolean(error), disabled })}>
          <Box
            component="input"
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="bday"
            value={text}
            placeholder={placeholder ?? placeholderOf(locale)}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy({ help, error, helpId, errorId })}
            aria-keyshortcuts="Alt+ArrowDown"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleType(e.target.value)}
            onKeyDown={onInputKeyDown}
            sx={fieldInputSx}
          />
          <Box
            component="button"
            type="button"
            aria-label={chooseLabel}
            aria-haspopup="dialog"
            aria-expanded={open}
            disabled={disabled}
            onClick={openCalendar}
            sx={{
              flex: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 0,
              border: 'none',
              bgcolor: 'transparent',
              cursor: disabled ? 'default' : 'pointer',
              color: colors.textSecondary,
              ...hitArea48,
              ...focusRing,
            }}
          >
            <MaterialSymbol name="calendar_month" size={21} />
          </Box>
        </Box>
      </LabelledField>

      <Popover
        open={open}
        anchorEl={boxRef.current}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        marginThreshold={8}
        slotProps={{
          paper: {
            role: 'dialog',
            'aria-label': chooseLabel,
            'aria-modal': true,
            sx: {
              mt: `${spacing.xs}px`,
              p: `${spacing.md}px`,
              width: 'min(364px, calc(100vw - 16px))',
              boxSizing: 'border-box',
              borderRadius: `${radius.control}px`,
              bgcolor: colors.surface,
              boxShadow: shadows.deep,
              border: `1px solid ${colors.divider}`,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex' }}>
            <Box component="button" type="button" aria-label={previousYearLabel} disabled={!canPrevYear} onClick={() => moveTo(addMonths(focusDay, -12), false)} sx={navButtonSx}>
              <MaterialSymbol name="keyboard_double_arrow_left" size={22} />
            </Box>
            <Box component="button" type="button" aria-label={previousMonthLabel} disabled={!canPrevMonth} onClick={() => moveTo(addMonths(focusDay, -1), false)} sx={navButtonSx}>
              <MaterialSymbol name="chevron_left" size={22} />
            </Box>
          </Box>
          <Box id={titleId} aria-live="polite" sx={{ ...dayText, fontWeight: 800, color: colors.textPrimary, textAlign: 'center' }}>
            {monthFormat.format(focusDay)}
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Box component="button" type="button" aria-label={nextMonthLabel} disabled={!canNextMonth} onClick={() => moveTo(addMonths(focusDay, 1), false)} sx={navButtonSx}>
              <MaterialSymbol name="chevron_right" size={22} />
            </Box>
            <Box component="button" type="button" aria-label={nextYearLabel} disabled={!canNextYear} onClick={() => moveTo(addMonths(focusDay, 12), false)} sx={navButtonSx}>
              <MaterialSymbol name="keyboard_double_arrow_right" size={22} />
            </Box>
          </Box>
        </Box>

        <Box role="grid" aria-labelledby={titleId} onKeyDown={onGridKeyDown}>
          <Box role="row" sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center' }}>
            {weekdays.map((w) => (
              <Box
                key={w.long}
                role="columnheader"
                aria-label={w.long}
                sx={{ py: `${spacing.md}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 700, lineHeight: 1, color: colors.textSecondary }}
              >
                {w.short}
              </Box>
            ))}
          </Box>
          {rows.map((row) => (
            <Box key={`${focusDay.getFullYear()}-${focusDay.getMonth()}-${row.find(Boolean)?.getDate() ?? 0}`} role="row" sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
              {row.map((day, i) => {
                if (!day) return <Box key={`blank-${i * 1}`} sx={{ height: 48 }} />
                const selected = Boolean(value) && sameDay(day, value as Date)
                const isToday = sameDay(day, today)
                const allowed = inRange(day, minDate, maxDate)
                const current = sameDay(day, focusDay)
                return (
                  <Box key={day.getDate()} role="gridcell" aria-selected={selected} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box
                      component="button"
                      type="button"
                      aria-label={dayFormat.format(day)}
                      aria-current={isToday ? 'date' : undefined}
                      disabled={!allowed}
                      tabIndex={current ? 0 : -1}
                      ref={(el: HTMLButtonElement | null) => {
                        if (el && current && wantFocus.current) {
                          wantFocus.current = false
                          el.focus()
                        }
                      }}
                      onClick={() => choose(day)}
                      sx={{
                        width: '100%',
                        height: 48,
                        p: 0,
                        border: isToday && !selected ? `1px solid ${colors.greenDark}` : '1px solid transparent',
                        borderRadius: `${radius.control}px`,
                        boxSizing: 'border-box',
                        cursor: allowed ? 'pointer' : 'default',
                        ...dayText,
                        fontWeight: selected || isToday ? 800 : 500,
                        color: (() => {
                          if (selected) return colors.white
                          return allowed ? colors.textPrimary : colors.textDisabled
                        })(),
                        bgcolor: selected ? colors.greenDark : 'transparent',
                        '&:hover:not(:disabled)': { bgcolor: selected ? colors.greenDark : colors.background },
                        ...focusRing,
                      }}
                    >
                      {day.getDate()}
                    </Box>
                  </Box>
                )
              })}
            </Box>
          ))}
        </Box>
      </Popover>
    </Box>
  )
}

export default LabelledDatePicker
