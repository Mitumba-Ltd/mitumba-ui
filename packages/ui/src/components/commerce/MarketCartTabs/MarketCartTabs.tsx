import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MarketCartTabsProps } from './MarketCartTabs.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/**
 * The multi-market cart: a tab for each market with its count and subtotal; the market in view shows its lines, its summary and its one
 * checkout button. The tabs follow the ARIA tabs pattern (arrow keys, Home and End). The component never adds across markets.
 */
export function MarketCartTabs({ markets, activeCode, onChange, note, children, summary, label }: MarketCartTabsProps) {
  const base = useId()
  const at = Math.max(0, markets.findIndex((m) => m.code === activeCode))
  const noteId = `${base}-note`
  const move = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: (at + 1) % markets.length, ArrowLeft: (at - 1 + markets.length) % markets.length, Home: 0, End: markets.length - 1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = markets[keys[event.key]]
    onChange(next.code)
    document.getElementById(`${base}-tab-${next.code}`)?.focus()
  }
  const active = markets[at]
  return (
    <Box sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box role="tablist" aria-label={label} onKeyDown={move} sx={{ display: 'flex', gap: `${spacing.md}px`, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' }, pb: `${spacing.xs}px` }}>
        {markets.map((m) => {
          const on = m.code === active?.code
          return (
            <Box
              key={m.code}
              id={`${base}-tab-${m.code}`}
              component="button"
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(m.code)}
              sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, minHeight: 56, px: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface, color: colors.textPrimary, cursor: 'pointer', textAlign: 'start', '&:focus-visible': ring }}
            >
              <Box component="span" sx={{ display: 'grid' }}>
                <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{m.label} ({m.count})</Box>
                <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{m.subtotalLabel}</Box>
              </Box>
              {m.issueLabel ? <Box component="span" role="img" aria-label={m.issueLabel} sx={{ display: 'inline-flex', color: colors.warningDark }}><MaterialSymbol name="error" size={20} filled /></Box> : null}
            </Box>
          )
        })}
      </Box>
      {note ? <Box id={noteId} sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{note}</Box> : null}
      <Box id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active?.code}`} aria-describedby={note ? noteId : undefined} tabIndex={0} sx={{ mt: `${spacing.base}px`, display: 'grid', gap: `${spacing.base}px`, '&:focus-visible': ring }}>
        {children}
        <Box>{summary}</Box>
      </Box>
    </Box>
  )
}
