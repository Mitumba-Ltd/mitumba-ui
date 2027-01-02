import React, { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { StepListItem, StepListProps, StepStatus } from './StepList.types'

const { colors, spacing, radius } = tokens
const { textStyles } = tokens.typography
type TextStyle = (typeof textStyles)[keyof typeof textStyles]
const text = (s: TextStyle) => ({
  fontFamily: s.fontFamily,
  fontSize: s.fontSize,
  fontWeight: s.fontWeight,
  lineHeight: s.lineHeight,
  letterSpacing: s.letterSpacing,
})

/** Material Symbols Rounded, drawn from the font the app loads. */
const SYMBOLS = '"Material Symbols Rounded"'
const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

const STATE_TEXT: Record<StepStatus, string> = { done: 'done', current: 'in progress', todo: 'to do', blocked: 'blocks publishing' }

function SymbolIcon({ name, size, color, filled = false }: { name: string; size: number; color: string; filled?: boolean }) {
  return (
    <Box
      component="span"
      aria-hidden
      data-icon={name}
      sx={{
        flex: 'none',
        display: 'inline-block',
        width: size,
        height: size,
        overflow: 'hidden',
        fontFamily: SYMBOLS,
        fontWeight: 400,
        fontStyle: 'normal',
        fontSize: size,
        lineHeight: 1,
        color,
        userSelect: 'none',
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'opsz' 24`,
      }}
    >
      {name}
    </Box>
  )
}

function Spinner({ size }: { size: number }) {
  return (
    <Box
      component="span"
      aria-hidden
      data-testid="step-spinner"
      sx={{
        flex: 'none',
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        boxSizing: 'border-box',
        border: `3px solid ${colors.greenLight}`,
        borderTopColor: colors.greenDark,
        transform: 'rotate(40deg)',
        animation: 'mitumba-step-spin 0.8s linear infinite',
        '@keyframes mitumba-step-spin': { from: { transform: 'rotate(40deg)' }, to: { transform: 'rotate(400deg)' } },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    />
  )
}

function Mark({ item, index, marks, framed }: { item: StepListItem; index: number; marks: 'icons' | 'numbers'; framed: boolean }) {
  if (item.status === 'blocked') return <SymbolIcon name="error" size={20} color={colors.error} filled />
  if (item.status === 'current' && item.busy) return <Spinner size={19} />
  if (marks === 'numbers') {
    const current = item.status === 'current'
    return (
      <Box
        component="span"
        aria-hidden
        sx={{
          flex: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 28,
          height: 28,
          boxSizing: 'border-box',
          borderRadius: `${radius.full}px`,
          bgcolor: current ? colors.greenDark : colors.white,
          border: current ? 'none' : `2px solid ${colors.border}`,
          color: current ? colors.white : colors.textSecondary,
          ...text(textStyles.caption),
          fontWeight: tokens.typography.fontWeights.extrabold,
          lineHeight: 1,
        }}
      >
        {index + 1}
      </Box>
    )
  }
  if (item.status === 'done') return <SymbolIcon name="check_circle" size={framed ? 21 : 20} color={colors.greenDark} filled />
  if (item.status === 'current') return <SymbolIcon name="radio_button_checked" size={20} color={colors.greenDark} />
  return <SymbolIcon name="radio_button_unchecked" size={20} color={colors.textTertiary} />
}

/** The 20 px mark of the compact checklist. */
function ChecklistMark({ status }: { status: StepStatus }) {
  if (status === 'done') return <SymbolIcon name="check_circle" size={20} color={colors.greenDark} filled />
  if (status === 'blocked') return <SymbolIcon name="error" size={20} color={colors.error} filled />
  if (status === 'current') return <SymbolIcon name="radio_button_checked" size={20} color={colors.greenDark} />
  return <SymbolIcon name="radio_button_unchecked" size={20} color={colors.textTertiary} />
}

/** A short ordered list of steps, each done, current, to do or blocked. Display only. */
export function StepList({ items, marks = 'icons', framed = false, look = 'default', 'aria-label': ariaLabel }: StepListProps) {
  const checklist = look === 'checklist'
  const previous = useRef<Map<string, StepStatus> | null>(null)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    const before = previous.current
    if (before) {
      const finished = items.filter((item) => item.status === 'done' && before.has(item.id) && before.get(item.id) !== 'done')
      if (finished.length > 0) setAnnouncement(finished.map((item) => `${item.label}, done`).join('. '))
    }
    previous.current = new Map(items.map((item) => [item.id, item.status]))
  }, [items])

  return (
    <>
      <Box
        component="ol"
        aria-label={ariaLabel}
        sx={{
          m: 0,
          listStyle: 'none',
          display: 'grid',
          gap: checklist ? 0 : `${framed ? spacing.base : spacing.md}px`,
          ...(framed
            ? {
                p: `${spacing.lg}px ${spacing.lgPlus}px`,
                borderRadius: `${radius.card}px`,
                bgcolor: colors.background,
                border: `1px solid ${colors.divider}`,
              }
            : { p: 0 }),
        }}
      >
        {items.map((item, index) => {
          const current = item.status === 'current'
          const blocked = item.status === 'blocked'
          if (checklist) {
            return (
              <Box
                component="li"
                key={item.id}
                data-status={item.status}
                sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.mdPlus}px`, py: '7px', minWidth: 0 }}
              >
                <ChecklistMark status={item.status} />
                <Box component="span" sx={{ minWidth: 0, flex: 1, display: 'block' }}>
                  <Box
                    component="span"
                    sx={{
                      display: 'block',
                      fontFamily: textStyles.body.fontFamily,
                      fontSize: 13.5,
                      fontWeight: item.status === 'done' ? 600 : 700,
                      lineHeight: 1.3,
                      color: blocked ? colors.errorDark : colors.textPrimary,
                    }}
                  >
                    {item.label}
                    <Box component="span" sx={visuallyHidden}>{`, ${STATE_TEXT[item.status]}`}</Box>
                  </Box>
                  {item.description && (
                    <Box component="span" sx={{ display: 'block', fontFamily: textStyles.body.fontFamily, fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>
                      {item.description}
                    </Box>
                  )}
                </Box>
                {item.detail && (
                  <Box component="span" sx={{ ...text(textStyles.caption), color: colors.textSecondary, textAlign: 'right' }}>
                    {item.detail}
                  </Box>
                )}
              </Box>
            )
          }
          let labelColor: string = item.status === 'todo' && marks === 'icons' ? colors.textSecondary : colors.textPrimary
          if (blocked) labelColor = colors.errorDark
          return (
            <Box
              component="li"
              key={item.id}
              data-status={item.status}
              sx={{ display: 'flex', alignItems: 'center', gap: `${marks === 'numbers' ? spacing.base : spacing.mdPlus}px`, minWidth: 0 }}
            >
              <Mark item={item} index={index} marks={marks} framed={framed} />
              <Box component="span" sx={{ minWidth: 0 }}>
                <Box component="span" sx={{ display: item.description ? 'block' : 'inline', ...text(current || blocked ? textStyles.label : textStyles.body), color: labelColor }}>
                  {item.label}
                  <Box component="span" sx={visuallyHidden}>{`, ${STATE_TEXT[item.status]}`}</Box>
                </Box>
                {item.description && (
                  <Box component="span" sx={{ display: 'block', ...text(textStyles.caption), fontSize: 12, color: colors.textSecondary }}>
                    {item.description}
                  </Box>
                )}
              </Box>
              {item.detail && (
                <Box component="span" sx={{ ml: 'auto', ...text(textStyles.caption), color: colors.textSecondary, textAlign: 'right' }}>
                  {item.detail}
                </Box>
              )}
            </Box>
          )
        })}
      </Box>
      <Box component="span" aria-live="polite" sx={visuallyHidden}>
        {announcement}
      </Box>
    </>
  )
}

export default StepList
