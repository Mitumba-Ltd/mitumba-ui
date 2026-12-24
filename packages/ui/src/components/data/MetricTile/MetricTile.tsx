import React, { createContext, useContext, useMemo, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MetricTileGroupProps, MetricTileProps, MetricTone } from './MetricTile.types'

const { colors, radius, shadows, spacing } = tokens
const { body, heading } = tokens.typography.fontFamilies

// Plain dimensions the designs draw and no token covers are listed in each look below:
// paddings, the 10 px corner, the Manrope value sizes 14, 18, 19, 21, 26 px and the 11.5, 12.5 and 13 px text.

interface TabsContext {
  value?: string
  onChange?: (key: string) => void
  panelId?: string
}
const GroupContext = createContext<TabsContext | null>(null)

const NOTE_COLOUR: Record<MetricTone, string> = {
  up: colors.greenDark,
  warn: colors.warningText,
  down: colors.errorDark,
  neutral: colors.textSecondary,
}
const SPARK_COLOUR: Record<MetricTone, string> = {
  up: colors.green,
  neutral: colors.green,
  warn: colors.warning,
  down: colors.error,
}
const VALUE_COLOUR = { default: colors.textPrimary, warn: colors.warningText, error: colors.errorDark } as const

/** The sparkline: drawn from the numbers given, 92 x 30, no axes. Hidden from assistive tech. */
export function Sparkline({ values, color, width = 92, height = 30 }: { values: number[]; color: string; width?: number; height?: number }) {
  if (values.length < 2) return null
  const max = Math.max(...values, 1)
  const min = Math.min(...values, 0)
  const pts = values.map((v, i) => [(i / (values.length - 1)) * (width - 4) + 2, height - 3 - ((v - min) / (max - min || 1)) * (height - 8)])
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const [lx, ly] = pts[pts.length - 1]
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden focusable="false" data-testid="metric-sparkline" style={{ display: 'block', flex: 'none' }}>
      <path d={`${d} L${lx.toFixed(1)} ${height} L2 ${height} Z`} fill={color} opacity={0.12} />
      <path d={d} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lx.toFixed(1)} cy={ly.toFixed(1)} r={3} fill={color} />
    </svg>
  )
}

function f(fontWeight: number, fontSize: number, lineHeight: string, fontFamily: string) {
  return { fontWeight, fontSize, lineHeight, fontFamily }
}

interface LookStyle {
  box: Record<string, string | number>
  label: Record<string, string | number>
  value: Record<string, string | number>
  note: Record<string, string | number>
}

function lookStyle(look: NonNullable<MetricTileProps['look']>, centre: boolean, on: boolean): LookStyle {
  const nowrap = { whiteSpace: 'nowrap' }
  const ellipsis = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }
  switch (look) {
    case 'compact':
      return {
        box: { p: '12px 14px', borderRadius: `${radius.xl}px`, backgroundColor: colors.white, border: `1px solid ${colors.divider}` },
        label: { ...f(600, 12, '1.2', body), color: colors.textSecondary, ...nowrap },
        value: { ...f(800, 19, '1.15', heading), letterSpacing: '-0.02em', mt: '6px', ...nowrap },
        note: { ...f(600, 11.5, '1.3', body), mt: '3px', ...ellipsis },
      }
    case 'flat':
      if (centre) {
        return {
          box: { p: '8px 4px', borderRadius: '10px', backgroundColor: colors.background, textAlign: 'center' },
          // Drawn at 11 px; 12 px keeps the text floor (the request asks to round up).
          label: { ...f(600, 12, 'normal', body), color: colors.textSecondary },
          value: { ...f(800, 14, 'normal', heading) },
          note: { ...f(500, 12, '1.2', body), color: colors.textSecondary },
        }
      }
      return {
        box: { p: '10px 12px', borderRadius: `${radius.lg}px`, backgroundColor: colors.background },
        label: { ...f(600, 11.5, '1.2', body), color: colors.textSecondary, ...nowrap },
        value: { ...f(800, 19, '1', heading), mt: '6px' },
        note: { ...f(500, 11.5, '1.2', body), mt: '5px', ...ellipsis },
      }
    case 'strip':
      return {
        box: {},
        label: { ...f(700, 12, '1.2', body), letterSpacing: '0.02em', textTransform: 'uppercase', color: colors.textSecondary },
        value: { ...f(800, 26, '1.05', heading), letterSpacing: '-0.02em', mt: '6px', ...nowrap },
        note: { ...f(500, 12.5, '1.35', body), mt: '6px' },
      }
    case 'tab':
      return {
        box: {
          p: '14px 18px',
          ...(on ? { backgroundColor: colors.greenLight, boxShadow: `inset 0 -3px 0 ${colors.green}` } : {}),
        },
        label: { ...f(700, 12, '1', body), color: on ? colors.greenDark : colors.textSecondary },
        value: { ...f(800, 21, '1', heading), mt: '8px' },
        note: { ...f(600, 11.5, '1.2', body), mt: '5px' },
      }
    case 'swipe':
      return {
        box: {
          flex: 'none',
          width: 130,
          p: '12px',
          borderRadius: `${radius.control}px`,
          backgroundColor: on ? colors.greenLight : colors.white,
          border: `1px solid ${on ? colors.green : colors.divider}`,
        },
        label: { ...f(700, 11.5, '1', body), color: on ? colors.greenDark : colors.textSecondary },
        value: { ...f(800, 18, '1', heading), mt: '7px' },
        // Drawn at 11 px; 12 px keeps the text floor.
        note: { ...f(600, 12, '1.2', body), mt: '5px' },
      }
    case 'card':
    default:
      return {
        box: {
          p: '16px 18px',
          borderRadius: `${radius.card}px`,
          backgroundColor: colors.white,
          border: `1px solid ${colors.divider}`,
          boxShadow: shadows.hairline,
        },
        label: { ...f(600, 13, '1.2', body), color: colors.textSecondary, ...nowrap },
        value: { ...f(800, 26, '1.05', heading), letterSpacing: '-0.02em', ...nowrap },
        note: { ...f(600, 12.5, '1.3', body), mt: '6px', ...nowrap },
      }
  }
}

function noteColour(look: NonNullable<MetricTileProps['look']>, tone: MetricTone, note: string): string {
  // The switcher deltas: green-dark when the change starts with "+", the secondary text colour otherwise.
  if (look === 'tab') return note.startsWith('+') ? colors.greenDark : colors.textSecondary
  if (look === 'swipe' || look === 'strip') return tone === 'neutral' ? colors.textSecondary : NOTE_COLOUR[tone]
  return NOTE_COLOUR[tone]
}

/**
 * A number with its label and a short note: a card with a sparkline, a compact card, a flat tile, a strip cell,
 * or a selectable tab that drives a chart. Display only, except inside a `MetricTileGroup layout="tabs"`.
 */
export function MetricTile({
  label,
  value,
  note,
  tone = 'neutral',
  icon,
  sparkline,
  look = 'card',
  valueTone = 'default',
  align = 'start',
  valueSize,
  tabKey,
  selected = false,
}: MetricTileProps) {
  const group = useContext(GroupContext)
  const selectable = (look === 'tab' || look === 'swipe') && group !== null && tabKey !== undefined
  const on = selectable ? group.value === tabKey : selected
  const centre = align === 'centre'
  const s = lookStyle(look, centre, on)
  const arrow = look === 'card' && (tone === 'up' || tone === 'down')
  const spark = look === 'card' && sparkline && sparkline.length > 1

  const valueSx = { ...s.value, color: VALUE_COLOUR[valueTone], m: 0, ...(valueSize ? { fontSize: valueSize } : {}) }
  const noteNode = note ? (
    <Box component="dd" sx={{ ...s.note, m: 0, ...(s.note.mt ? { mt: s.note.mt } : {}), color: noteColour(look, tone, note), gridArea: 'note', order: 3 }}>
      {arrow && (
        <Box component="span" sx={{ display: 'inline-block', verticalAlign: '-2px', mr: '2px' }}>
          <MaterialSymbol name={tone === 'up' ? 'arrow_upward' : 'arrow_downward'} size={13} />
        </Box>
      )}
      {note}
    </Box>
  ) : null

  let content: React.ReactNode
  if (look === 'card') {
    content = (
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) auto',
          gridTemplateAreas: '"label label" "value spark" "note spark"',
          columnGap: '10px',
        }}
      >
        <Box component="dt" sx={{ ...s.label, gridArea: 'label', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.md}px`, mb: '10px' }}>
          <span>{label}</span>
          {icon && <MaterialSymbol name={icon} size={18} color={colors.textTertiary} />}
        </Box>
        <Box component="dd" sx={{ ...valueSx, gridArea: 'value' }}>{value}</Box>
        {noteNode}
        {spark && (
          <Box component="dd" aria-hidden sx={{ m: 0, gridArea: 'spark', alignSelf: 'end' }}>
            <Sparkline values={sparkline} color={SPARK_COLOUR[tone]} />
          </Box>
        )}
      </Box>
    )
  } else {
    content = (
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Box component="dt" sx={{ ...s.label, ...(centre ? { order: 2 } : {}) }}>{label}</Box>
        <Box component="dd" sx={{ ...valueSx, ...(centre ? { order: 1, mt: 0 } : {}) }}>{value}</Box>
        {noteNode}
      </Box>
    )
  }

  if (selectable) {
    const pick = () => {
      if (!on) group.onChange?.(tabKey)
    }
    return (
      <Box
        role="tab"
        aria-selected={on}
        aria-controls={group.panelId}
        tabIndex={on ? 0 : -1}
        data-tab-key={tabKey}
        onClick={pick}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            pick()
          }
        }}
        sx={{
          ...s.box,
          boxSizing: 'border-box',
          minHeight: 48,
          cursor: 'pointer',
          textAlign: 'start',
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '-2px' },
        }}
      >
        <Box component="dl" sx={{ m: 0 }}>{content}</Box>
      </Box>
    )
  }

  return (
    <Box component="dl" data-look={look} sx={{ ...s.box, boxSizing: 'border-box', m: 0, minWidth: 0 }}>
      {content}
    </Box>
  )
}

/** Lays metric tiles out as a grid, a strip in one card, or a strip that acts as a tablist driving a chart. */
export function MetricTileGroup({
  children,
  layout = 'grid',
  columns,
  gap = 16,
  cellPadding = '14px 18px',
  value,
  onChange,
  label,
  tabPanelId,
}: MetricTileGroupProps) {
  const ref = useRef<HTMLDivElement>(null)
  const items = React.Children.toArray(children)
  const n = columns ?? items.length
  const allSwipe = items.length > 0 && items.every((c) => React.isValidElement<MetricTileProps>(c) && c.props.look === 'swipe')
  const context = useMemo(() => ({ value, onChange, panelId: tabPanelId }), [value, onChange, tabPanelId])

  if (layout === 'tabs') {
    const onKeyDown = (e: React.KeyboardEvent) => {
      const tabs = Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])
      const at = tabs.indexOf(document.activeElement as HTMLElement)
      if (at < 0) return
      let target = -1
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') target = (at + 1) % tabs.length
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') target = (at - 1 + tabs.length) % tabs.length
      else if (e.key === 'Home') target = 0
      else if (e.key === 'End') target = tabs.length - 1
      if (target < 0) return
      e.preventDefault()
      tabs[target].focus()
      const key = tabs[target].dataset.tabKey
      if (key !== undefined && key !== value) onChange?.(key)
    }
    return (
      <GroupContext.Provider value={context}>
        <Box
          ref={ref}
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          sx={
            allSwipe
              ? { display: 'flex', gap: `${spacing.md}px`, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }
              : { display: 'grid', gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, borderBottom: `1px solid ${colors.divider}` }
          }
        >
          {children}
        </Box>
      </GroupContext.Provider>
    )
  }

  if (layout === 'strip') {
    return (
      <Box
        data-testid="metric-strip"
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
          borderRadius: `${radius.card}px`,
          backgroundColor: colors.white,
          border: `1px solid ${colors.divider}`,
          boxShadow: shadows.hairline,
          overflow: 'hidden',
          '& > dl': { p: cellPadding },
          [`& > dl:not(:nth-of-type(${n}n+1))`]: { borderLeft: `1px solid ${colors.divider}` },
          [`& > dl:nth-of-type(n+${n + 1})`]: { borderTop: `1px solid ${colors.divider}` },
        }}
      >
        {children}
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, gap: `${gap}px` }}>
      {children}
    </Box>
  )
}

export default MetricTile
