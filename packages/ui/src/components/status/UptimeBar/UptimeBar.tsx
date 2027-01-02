import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { useStatusPalette } from '../palette'
import type { UptimeBarProps, UptimeBarSummary, UptimeDay } from './UptimeBar.types'

const { radius, spacing, typography, shadows } = tokens
const PHONE = '@media (max-width:699.95px)'
const HEIGHTS = { short: [20, 20], default: [30, 26], tall: [44, 36] } as const
const STATE_WORD = { operational: 'Operational', degraded: 'Degraded', down: 'Down', maintenance: 'Maintenance' } as const

function formatDate(date: string): string {
  const d = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' })
}

function pct(value: number): string {
  return `${Number(value.toFixed(2))}%`
}

/** The default tooltip text of one day. */
export function defaultDayText(day: UptimeDay | null, date: string | null): string {
  if (!day || day.measuredMinutes <= 0) return `${date ? formatDate(date) : 'No date'}: no data`
  const parts = [`${formatDate(day.date)}: ${STATE_WORD[day.state]}`]
  if (day.uptimePercent !== null) parts.push(`${pct(day.uptimePercent)} uptime`)
  if (day.downMinutes) parts.push(`${day.downMinutes} min down`)
  if (day.degradedMinutes) parts.push(`${day.degradedMinutes} min degraded`)
  if (day.maintenanceMinutes) parts.push(`${day.maintenanceMinutes} min maintenance`)
  if (day.incidentIds?.length) parts.push(`Incidents ${day.incidentIds.join(', ')}`)
  return parts.join(' · ')
}

function shiftDay(date: string, by: number): string {
  const d = new Date(`${date}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + by)
  return d.toISOString().slice(0, 10)
}

function summarise(label: string, days: UptimeDay[]): UptimeBarSummary {
  const measured = days.filter((d) => d.measuredMinutes > 0)
  const weighted = measured.filter((d) => d.uptimePercent !== null)
  const minutes = weighted.reduce((sum, d) => sum + d.measuredMinutes, 0)
  const uptime = minutes > 0 ? weighted.reduce((sum, d) => sum + (d.uptimePercent as number) * d.measuredMinutes, 0) / minutes : null
  return { label, uptimePercent: uptime, days: measured.length, problemDays: measured.filter((d) => d.state !== 'operational').length }
}

function defaultDescribe(s: UptimeBarSummary): string {
  if (s.uptimePercent === null) return `${s.label}, no data`
  return `${s.label}, ${pct(s.uptimePercent)} uptime over ${s.days} days, ${s.problemDays} ${s.problemDays === 1 ? 'day' : 'days'} with problems`
}

/**
 * UptimeBar: a strip of equal cells, one per day, oldest on the left, each coloured by the worst state of that day. One tab stop;
 * the arrow keys (Home, End, Escape) move a tooltip from day to day. Colour is never the only signal: the tooltip and the screen
 * reader text give the state in words.
 */
export function UptimeBar({ days, count = 90, label, renderDay, describe = defaultDescribe, height = 'default', loading = false }: UptimeBarProps) {
  const p = useStatusPalette()
  const [tall, narrow] = HEIGHTS[height]
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState<number | null>(null)
  const [tip, setTip] = React.useState<{ left: number; top: number } | null>(null)

  const shown = days.slice(Math.max(0, days.length - count))
  const pad = count - shown.length
  const cells: (UptimeDay | null)[] = [...Array.from({ length: pad }, () => null), ...shown]
  const dates = cells.map((d, i) => {
    if (d) return d.date
    return shown[0] ? shiftDay(shown[0].date, i - pad) : null
  })
  const summary = summarise(label, shown)

  const tipRef = React.useRef<HTMLDivElement>(null)
  // The tooltip sits centred above the cell and is clamped to the viewport once its width is known.
  React.useLayoutEffect(() => {
    const el = tipRef.current
    if (!el || !tip) return
    const w = el.offsetWidth
    const vw = document.documentElement.clientWidth
    el.style.left = `${Math.min(Math.max(spacing.md, tip.left - w / 2), Math.max(spacing.md, vw - w - spacing.md))}px`
    el.style.transform = 'translateY(-100%)'
  }, [tip, active])

  const place = React.useCallback((index: number) => {
    const cell = rootRef.current?.children[index] as HTMLElement | undefined
    if (!cell) return
    const r = cell.getBoundingClientRect()
    setTip({ left: r.left + r.width / 2, top: r.top })
  }, [])

  const show = React.useCallback((index: number) => {
    setActive(index)
    place(index)
  }, [place])
  const hide = React.useCallback(() => { setActive(null); setTip(null) }, [])

  // Tapping elsewhere hides the tooltip (touch has no pointer leave).
  React.useEffect(() => {
    if (active === null) return undefined
    const onDown = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) hide() }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [active, hide])

  const indexAt = (clientX: number) => {
    const r = rootRef.current?.getBoundingClientRect()
    if (!r || r.width === 0) return cells.length - 1
    return Math.min(cells.length - 1, Math.max(0, Math.floor(((clientX - r.left) / r.width) * cells.length)))
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = cells.length - 1
    const from = active ?? last
    let next = from
    if (e.key === 'ArrowLeft') next = Math.max(0, from - 1)
    else if (e.key === 'ArrowRight') next = Math.min(last, from + 1)
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else if (e.key === 'Escape') { hide(); return }
    else return
    e.preventDefault()
    show(next)
  }

  const heightSx = { height: tall, [PHONE]: { height: narrow } }
  if (loading) {
    return (
      <Box
        role="status"
        aria-label={label}
        aria-busy
        sx={{ ...heightSx, borderRadius: `${radius.sm}px`, background: `linear-gradient(90deg, ${p.sunken}, ${p.divider}, ${p.sunken})`, '@media (prefers-reduced-motion: no-preference)': { animation: 'mitumba-uptime-pulse 1.4s ease-in-out infinite' }, '@keyframes mitumba-uptime-pulse': { '50%': { opacity: 0.55 } } }}
      />
    )
  }

  const tone = (d: UptimeDay | null) => {
    if (!d || d.measuredMinutes <= 0) return p.barNone
    return { operational: p.barOk, degraded: p.barWarn, down: p.barBad, maintenance: p.barInfo }[d.state]
  }
  const text = active === null ? null : (renderDay ?? defaultDayText)(cells[active] ?? null, dates[active] ?? null)

  return (
    <>
      <Box
        ref={rootRef}
        role="group"
        tabIndex={0}
        aria-label={describe(summary)}
        onPointerMove={(e) => { if (e.pointerType !== 'touch') show(indexAt(e.clientX)) }}
        onPointerLeave={(e) => { if (e.pointerType !== 'touch') hide() }}
        onPointerDown={(e) => show(indexAt(e.clientX))}
        onFocus={(e) => { if (e.target === e.currentTarget && active === null) show(cells.length - 1) }}
        onBlur={hide}
        onKeyDown={onKeyDown}
        sx={{
          ...heightSx, display: 'flex', gap: '2px', alignItems: 'stretch', borderRadius: `${radius.xs}px`, cursor: 'default', touchAction: 'pan-y',
          '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 },
          [PHONE]: { gap: '1px', height: narrow },
        }}
      >
        {cells.map((d, i) => (
          <Box
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            aria-hidden
            data-state={!d || d.measuredMinutes <= 0 ? 'none' : d.state}
            sx={{ flex: 1, minWidth: '1px', borderRadius: `${radius.xxs}px`, bgcolor: tone(d), ...(active === i && { outline: `2px solid ${p.text}`, outlineOffset: 1, position: 'relative' }) }}
          />
        ))}
      </Box>
      <Box role="status" aria-live="polite" sx={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>
        {text}
      </Box>
      {text !== null && tip ? (
        <Box
          ref={tipRef}
          aria-hidden
          data-testid="uptime-tooltip"
          sx={{
            position: 'fixed', zIndex: tokens.zIndex.toast, pointerEvents: 'none', boxSizing: 'border-box', maxWidth: 260, px: `${spacing.mdPlus}px`, py: `${spacing.md}px`, borderRadius: `${radius.md}px`,
            bgcolor: p.text, color: p.page, fontFamily: typography.fontFamilies.body, fontSize: typography.fontSizes.sm, lineHeight: 1.45, boxShadow: shadows.deep,
            left: tip.left, top: tip.top - spacing.md, transform: 'translate(-50%, -100%)',
          }}
        >
          {text}
        </Box>
      ) : null}
    </>
  )
}

export default UptimeBar
