import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SetupChecklistItem, SetupChecklistLabels } from './SetupChecklist.types'

const { colors, spacing, radius, shadows } = tokens
const { fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design (seller-home, family D) as plain dimensions, because no token has them:
 * the 13 px row padding, the 30 px marker, the 13 px action text, the 140 x 8 meter with 4 px corners,
 * and the strike colour (textSecondary at 50%).
 */
const MARKER = 30
const ROW_PAD_Y = 13
const STRIKE = 'rgba(107, 107, 101, 0.5)'
const METER = { width: 140, height: 8 }

const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

const fill = (template: string, values: Record<string, string>) => template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m)

function spoken(item: SetupChecklistItem, labels: SetupChecklistLabels) {
  const words = { done: labels.statusDone ?? 'done', locked: labels.statusLocked ?? 'locked', waiting: labels.waitingChip.toLowerCase(), todo: labels.statusTodo ?? 'to do' }
  return words[item.status]
}

function Marker({ item, n }: { item: SetupChecklistItem; n: number }) {
  const base = { flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: MARKER, height: MARKER, borderRadius: `${radius.full}px`, boxSizing: 'border-box' } as const
  if (item.status === 'done') {
    return (
      <Box aria-hidden="true" component="span" sx={{ ...base, bgcolor: colors.green, color: colors.white }}>
        <MaterialSymbol name="check" size={19} />
      </Box>
    )
  }
  if (item.status === 'locked') {
    return (
      <Box aria-hidden="true" component="span" sx={{ ...base, bgcolor: colors.background, border: `1px solid ${colors.divider}`, color: colors.textSecondary }}>
        <MaterialSymbol name="lock" size={16} />
      </Box>
    )
  }
  return (
    <Box
      aria-hidden="true"
      component="span"
      sx={{ ...base, bgcolor: colors.white, border: `2px solid ${item.main ? colors.green : colors.border}`, color: item.main ? colors.greenDark : colors.textSecondary, fontFamily: fontFamilies.heading, fontSize: 13, fontWeight: fontWeights.extrabold, lineHeight: 1 }}
    >
      {n}
    </Box>
  )
}

function Action({ label, solid, height, onClick }: { label: string; solid: boolean; height: number; onClick: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        position: 'relative',
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height,
        p: `0 ${spacing.lgPlus}px`,
        m: 0,
        boxSizing: 'border-box',
        borderRadius: `${radius.full}px`,
        border: `1px solid ${solid ? colors.greenDark : colors.border}`,
        bgcolor: solid ? colors.greenDark : colors.white,
        color: solid ? colors.white : colors.greenDark,
        fontFamily: fontFamilies.body,
        fontSize: 13,
        fontWeight: fontWeights.bold,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
      }}
    >
      {label}
    </Box>
  )
}

interface NumberedProps {
  items: SetupChecklistItem[]
  labels: SetupChecklistLabels
  compact: boolean
  readOnly: boolean
  meter: { done: number; total: number; text: string }
  onAction: (id: string) => void
}

/** The `numbered` look of SetupChecklist: a head with a meter, then numbered rows. */
export function Numbered({ items, labels, compact, readOnly, meter, onAction }: NumberedProps) {
  const ratio = meter.total > 0 ? Math.min(1, meter.done / meter.total) : 0
  const stepLabel = labels.step ?? 'Step {n}'
  return (
    <Box sx={{ overflow: 'hidden', borderRadius: `${radius.card}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, boxShadow: shadows.hairline }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: `${spacing.md}px`, p: `${spacing.lg}px ${spacing.lgPlus}px ${spacing.md}px` }}>
        <Box component="h2" sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: fontWeights.extrabold, lineHeight: 1.2, color: colors.textPrimary }}>
          {labels.title}
        </Box>
        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: fontWeights.bold, lineHeight: 1, color: colors.textSecondary }}>
          <Box
            component="span"
            role="progressbar"
            aria-label={labels.title}
            aria-valuemin={0}
            aria-valuemax={meter.total}
            aria-valuenow={meter.done}
            aria-valuetext={meter.text}
            sx={{ position: 'relative', display: 'inline-block', width: METER.width, maxWidth: '100%', height: METER.height, borderRadius: `${radius.xs}px`, bgcolor: colors.backgroundSunken, overflow: 'hidden' }}
          >
            <Box component="span" sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${ratio * 100}%`, borderRadius: `${radius.xs}px`, bgcolor: colors.green }} />
          </Box>
          <span aria-hidden="true">{meter.text}</span>
        </Box>
      </Box>
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {items.map((item, index) => {
          const n = index + 1
          const solid = Boolean(item.main)
          const showAction = !readOnly && item.status !== 'done' && item.status !== 'locked' && item.actionLabel
          return (
            <Box
              component="li"
              key={item.id}
              data-status={item.status}
              data-main={solid || undefined}
              sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: `${spacing.basePlus}px`, p: compact ? `11px ${spacing.basePlus}px` : `${ROW_PAD_Y}px ${spacing.lgPlus}px`, borderTop: `1px solid ${colors.divider}`, bgcolor: solid ? colors.greenLight : 'transparent' }}
            >
              <Marker item={item} n={n} />
              <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
                <Box
                  component="span"
                  sx={{ fontFamily: fontFamilies.body, fontSize: 14, fontWeight: fontWeights.bold, lineHeight: 1.25, color: item.status === 'done' || item.status === 'locked' ? colors.textSecondary : colors.textPrimary, ...(item.status === 'done' ? { textDecorationLine: 'line-through', textDecorationColor: STRIKE } : {}) }}
                >
                  <Box component="span" sx={visuallyHidden}>{`${fill(stepLabel, { n: String(n) })}, `}</Box>
                  {item.title}
                </Box>
                <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: fontWeights.medium, lineHeight: 1.4, color: colors.textSecondary }}>
                  {item.status === 'done' && item.doneSummary ? item.doneSummary : item.description}
                  <Box component="span" sx={visuallyHidden}>{`, ${spoken(item, labels)}`}</Box>
                </Box>
              </Box>
              {item.status === 'done' && (
                <Box component="span" aria-hidden="true" sx={{ flex: 'none', fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: fontWeights.bold, lineHeight: 1, color: colors.greenDark }}>
                  {labels.doneLabel ?? 'Done'}
                </Box>
              )}
              {item.status === 'locked' && item.lockedReason && (
                <Box component="span" sx={{ flex: 'none', maxWidth: '40%', textAlign: 'right', fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: fontWeights.medium, lineHeight: 1.3, color: colors.textSecondary }}>
                  {item.lockedReason}
                </Box>
              )}
              {showAction && <Action label={item.actionLabel as string} solid={solid} height={compact ? 32 : 36} onClick={() => onAction(item.id)} />}
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}
