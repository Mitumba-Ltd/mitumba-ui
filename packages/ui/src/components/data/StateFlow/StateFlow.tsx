import React from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import type { FlowState, StateFlowProps } from './StateFlow.types'

const { colors, radius, spacing, shadows } = tokens
const { fontFamilies } = tokens.typography

const DOT: Record<FlowState['tone'], string> = {
  info: colors.info,
  warn: colors.warning,
  done: colors.green,
  error: colors.error,
  muted: colors.border,
}

const AMOUNT: Record<FlowState['tone'], string> = {
  info: colors.textPrimary,
  warn: colors.warningText,
  done: colors.textPrimary,
  error: colors.errorDark,
  muted: colors.textSecondary,
}

const labelColor = (tone: FlowState['tone']) => (tone === 'muted' ? colors.textSecondary : colors.textPrimary)

function Spoken({ state }: { state: FlowState }) {
  return (
    <Box component="span" sx={visuallyHidden}>
      {`${state.label}, ${state.amount}, ${state.count}`}
    </Box>
  )
}

/**
 * The states money moves through, side by side in one card and joined by chevrons, each with a dot and a
 * name, an amount and a count. On a phone the same data is a list with a colour bar per state. Display only
 * on a laptop; phone rows are links when they have an `href`. It never formats amounts.
 */
export function StateFlow({ states, layout, density = 'regular', label, linkComponent, sx }: StateFlowProps) {
  const narrow = useMediaQuery('(max-width:599.95px)')
  const look = layout ?? (narrow ? 'list' : 'flow')
  const compact = density === 'compact'
  const Link = linkComponent ?? 'a'

  if (look === 'list') {
    return (
      <Box
        component="ol"
        aria-label={label}
        sx={[
          {
            m: 0,
            p: 0,
            listStyle: 'none',
            borderRadius: `${radius.card}px`,
            border: `1px solid ${colors.divider}`,
            bgcolor: colors.white,
            overflow: 'hidden',
            fontFamily: fontFamilies.body,
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        {states.map((s, i) => {
          const body = (
            <>
              <Box aria-hidden="true" data-testid="state-bar" sx={{ flex: 'none', width: 4, height: 30, borderRadius: `${radius.xxs}px`, bgcolor: DOT[s.tone] }} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.2, color: labelColor(s.tone) }}>{s.label}</Box>
                <Box sx={{ mt: `${spacing.xs}px`, fontSize: 11.5, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>{s.count}</Box>
              </Box>
              <Box sx={{ flex: 'none', fontFamily: fontFamilies.heading, fontSize: 14.5, fontWeight: 800, lineHeight: 1.1, color: AMOUNT[s.tone] }}>{s.amount}</Box>
              {s.href && (
                <Box aria-hidden="true" sx={{ display: 'inline-flex', color: colors.textTertiary }}>
                  <MaterialSymbol name="chevron_right" size={20} />
                </Box>
              )}
            </>
          )
          const rowSx = {
            display: 'flex',
            alignItems: 'center',
            gap: `${spacing.base}px`,
            boxSizing: 'border-box',
            minHeight: 48,
            p: `${spacing.base}px ${spacing.lg}px`,
            color: 'inherit',
            textDecoration: 'none',
          } as const
          return (
            <Box component="li" key={s.key} sx={{ borderTop: i === 0 ? 'none' : `1px solid ${colors.divider}` }}>
              {s.href ? (
                <Box component={Link as React.ElementType} href={s.href} sx={{ ...rowSx, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -2 } }}>
                  {body}
                </Box>
              ) : (
                <Box sx={rowSx}>{body}</Box>
              )}
            </Box>
          )
        })}
      </Box>
    )
  }

  return (
    <Box
      component="ol"
      aria-label={label}
      sx={[
        {
          m: 0,
          p: 0,
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: `repeat(${states.length}, minmax(0, 1fr))`,
          borderRadius: `${radius.card}px`,
          border: `1px solid ${colors.divider}`,
          boxShadow: shadows.hairline,
          bgcolor: colors.white,
          overflow: 'hidden',
          fontFamily: fontFamilies.body,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {states.map((s, i) => (
        <Box
          component="li"
          key={s.key}
          data-testid="state-cell"
          sx={{
            position: 'relative',
            minWidth: 0,
            p: compact ? `${spacing.base}px` : `${spacing.basePlus}px ${spacing.lg}px`,
            borderLeft: i === 0 ? 'none' : `1px solid ${colors.divider}`,
            bgcolor: s.tone === 'error' ? colors.errorLight : 'transparent',
          }}
        >
          {i > 0 && (
            <Box
              aria-hidden="true"
              data-testid="state-chevron"
              sx={{ position: 'absolute', left: -11, top: '50%', transform: 'translateY(-50%)', zIndex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: '50%', bgcolor: colors.white, border: `1px solid ${colors.divider}`, color: colors.textTertiary }}
            >
              <MaterialSymbol name="chevron_right" size={16} />
            </Box>
          )}
          <Spoken state={s} />
          <Box aria-hidden="true">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.sm}px` }}>
              <Box data-testid="state-dot" sx={{ width: 8, height: 8, borderRadius: '50%', flex: 'none', bgcolor: DOT[s.tone] }} />
              <Box sx={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap', color: labelColor(s.tone) }}>{s.label}</Box>
            </Box>
            <Box sx={{ mt: `${spacing.md}px`, fontFamily: fontFamilies.heading, fontSize: compact ? 15 : 18, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.01em', whiteSpace: 'nowrap', color: AMOUNT[s.tone] }}>{s.amount}</Box>
            <Box sx={{ mt: `${spacing.xs}px`, fontSize: 11.5, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>{s.count}</Box>
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default StateFlow