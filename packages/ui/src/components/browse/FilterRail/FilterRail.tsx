import React, { useEffect, useId, useState } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { FilterRailGroup, FilterRailProps, FilterRailValue } from './FilterRail.types'

const { colors, radius, shadows, spacing, typography } = tokens
const {heading} = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

const selected = (value: FilterRailValue, id: string): string[] => (Array.isArray(value[id]) && typeof (value[id] as unknown[])[0] === 'string' ? (value[id] as string[]) : [])

function Group({ group, value, onChange, labels }: { group: FilterRailGroup; value: FilterRailValue; onChange: (next: FilterRailValue) => void; labels: FilterRailProps['labels'] }) {
  const [expanded, setExpanded] = useState(false)
  const chosen = selected(value, group.id)
  const toggle = (v: string) => onChange({ ...value, [group.id]: chosen.includes(v) ? chosen.filter((x) => x !== v) : [...chosen, v] })
  const options = group.options ?? []
  const limit = group.collapsedAfter
  const shown = limit && !expanded ? options.slice(0, limit) : options
  const disabled = (o: { value: string; count?: number }) => o.count === 0 && !chosen.includes(o.value)
  let body: React.ReactNode
  if (group.type === 'range' && group.range) {
    const { min, max, step = 1, format } = group.range
    const cur = (Array.isArray(value[group.id]) && typeof (value[group.id] as unknown[])[0] === 'number' ? value[group.id] : [min, max]) as [number, number]
    const set = (next: [number, number]) => onChange({ ...value, [group.id]: next })
    body = (
      <Box>
        <Box data-testid={`range-${group.id}-text`} sx={{ mb: `${spacing.md}px`, fontSize: typography.fontSizes.base, fontWeight: 600 }}>{format(cur[0])} – {format(cur[1])}</Box>
        {([['min', labels.min, 0], ['max', labels.max, 1]] as const).map(([key, text, i]) => (
          <Box key={key} component="input" type="range" min={min} max={max} step={step} value={cur[i]} aria-label={`${group.label}, ${text}`} aria-valuetext={format(cur[i])}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const n = Number(e.target.value)
              set(i === 0 ? [Math.min(n, cur[1]), cur[1]] : [cur[0], Math.max(n, cur[0])])
            }}
            sx={{ display: 'block', width: '100%', m: 0, height: 44, accentColor: colors.greenDark, '&:focus-visible': ring }} />
        ))}
      </Box>
    )
  } else if (group.type === 'size' || group.type === 'swatch') {
    body = (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
        {shown.map((o) => {
          const on = chosen.includes(o.value)
          return (
            <Box key={o.value} component="label" sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, minHeight: 36, px: `${spacing.base}px`, borderRadius: `${radius.full}px`, cursor: disabled(o) ? 'default' : 'pointer', opacity: disabled(o) ? 0.4 : 1, fontSize: typography.fontSizes.base, fontWeight: 600, border: `1px solid ${on ? colors.greenDark : colors.border}`, bgcolor: on ? colors.greenLight : colors.surface, color: on ? colors.greenDark : colors.textPrimary, '&:has(input:focus-visible)': ring }}>
              <Box component="input" type="checkbox" checked={on} disabled={disabled(o)} onChange={() => toggle(o.value)} sx={{ position: 'absolute', inset: 0, opacity: 0, m: 0, cursor: 'inherit' }} />
              {group.type === 'swatch' && o.swatch ? <Box component="span" aria-hidden sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: o.swatch, border: `1px solid ${colors.border}` }} /> : null}
              {o.label}
              {o.count !== undefined ? <Box component="span" sx={{ color: colors.textSecondary, fontWeight: 400 }}>{o.count}</Box> : null}
            </Box>
          )
        })}
      </Box>
    )
  } else {
    body = (
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {shown.map((o) => (
          <Box component="li" key={o.value}>
            <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 44, cursor: disabled(o) ? 'default' : 'pointer', opacity: disabled(o) ? 0.4 : 1, fontSize: typography.fontSizes.base }}>
              <Box component="input" type="checkbox" checked={chosen.includes(o.value)} disabled={disabled(o)} onChange={() => toggle(o.value)} sx={{ width: 20, height: 20, m: 0, accentColor: colors.greenDark, '&:focus-visible': ring }} />
              {o.swatch ? <Box component="span" aria-hidden data-testid="grade-dot" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: o.swatch }} /> : null}
              <Box component="span" sx={{ flex: 1 }}>{o.label}</Box>
              {o.count !== undefined ? <Box component="span" sx={{ color: colors.textSecondary }}>{o.count}</Box> : null}
            </Box>
          </Box>
        ))}
      </Box>
    )
  }
  return (
    <Box component="fieldset" sx={{ m: 0, mb: `${spacing.lg}px`, p: 0, border: 0, minWidth: 0 }}>
      <Box component="legend" sx={{ p: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{group.label}</Box>
      {body}
      {limit && options.length > limit ? (
        <Box component="button" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} sx={{ minHeight: 44, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>
          {expanded ? labels.showLess : labels.showMore}
        </Box>
      ) : null}
    </Box>
  )
}

function Skeleton() {
  return (
    <Box aria-hidden data-testid="filter-rail-skeleton">
      {[0, 1, 2].map((i) => (
        <Box key={i} sx={{ mb: `${spacing.xl}px` }}>
          <Box sx={{ width: '40%', height: 14, mb: `${spacing.base}px`, borderRadius: `${radius.sm}px`, bgcolor: colors.backgroundSunken }} />
          {[0, 1, 2].map((j) => <Box key={j} sx={{ height: 14, mb: `${spacing.base}px`, width: `${90 - j * 15}%`, borderRadius: `${radius.sm}px`, bgcolor: colors.shimmer }} />)}
        </Box>
      ))}
    </Box>
  )
}

/**
 * The filter layout for categories and search: a facet rail on a laptop (every change reaches `onChange` at once), a bottom sheet on a phone
 * (changes wait for Apply, which shows the result count). Controlled. Each group is a `fieldset` with a legend. Money in ranges is formatted by the app.
 */
export function FilterRail({ groups, value, onChange, resultCount, onClearAll, loading, presentation, open, onClose, labels }: FilterRailProps) {
  const phone = useMediaQuery('(max-width:767.95px)')
  const sheet = (presentation ?? (phone ? 'sheet' : 'rail')) === 'sheet'
  const [draft, setDraft] = useState<FilterRailValue>(value)
  const titleId = useId()
  useEffect(() => { if (!sheet || open) setDraft(value) }, [value, sheet, open])
  const current = sheet ? draft : value
  const change = (next: FilterRailValue) => { if (sheet) setDraft(next); else onChange(next) }

  const content = loading ? <Skeleton /> : groups.map((g) => <Group key={g.id} group={g} value={current} onChange={change} labels={labels} />)
  const head = (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: `${spacing.lg}px` }}>
      <Box id={titleId} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{labels.title}</Box>
      <Box component="button" type="button" onClick={() => { if (sheet) setDraft({}); onClearAll() }} sx={{ minHeight: 44, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>{labels.clearAll}</Box>
    </Box>
  )

  if (!sheet) {
    return <Box component="aside" aria-labelledby={titleId} sx={{ boxSizing: 'border-box', width: 260, flex: 'none', fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>{head}{content}</Box>
  }
  return (
    <Drawer anchor="bottom" open={Boolean(open)} onClose={onClose} slotProps={{ paper: { role: 'dialog', 'aria-label': labels.filters, sx: { maxHeight: '92%', borderRadius: `${radius.cardLg}px ${radius.cardLg}px 0 0`, boxShadow: shadows.bottomSheet } } }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: `${spacing.lg}px ${spacing.lg}px 0` }}>
          {head}
          {content}
        </Box>
        <Box sx={{ flex: 'none', p: `${spacing.base}px ${spacing.lg}px ${spacing.lg}px`, borderTop: `1px solid ${colors.divider}`, display: 'flex', gap: `${spacing.base}px` }}>
          {onClose ? (
            <Box component="button" type="button" aria-label={labels.close ?? 'Close'} onClick={onClose} sx={{ width: 48, height: 48, flex: 'none', display: 'grid', placeItems: 'center', p: 0, border: `1px solid ${colors.border}`, borderRadius: '50%', bgcolor: colors.surface, cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="close" size={22} /></Box>
          ) : null}
          <Box component="button" type="button" onClick={() => { onChange(draft); onClose?.() }} sx={{ flex: 1, height: 48, p: 0, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:focus-visible': ring }}>
            {labels.apply(resultCount ?? 0)}
          </Box>
        </Box>
      </Box>
    </Drawer>
  )
}
