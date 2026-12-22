import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { formatMoney } from '../../../format/format'
import { useMitumbaFormat } from '../../../format/provider'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton/MitumbaPrimaryButton'
import type { HeldMoneyNoticeProps } from './HeldMoneyNotice.types'

const { colors, spacing, radius } = tokens
const { bodyLg, bodySm } = tokens.typography.textStyles

/*
 * Values from the chosen design (round2 `waiting`, option A Steps) as plain dimensions, because no token has
 * them: the heading's line height is 1.35 (`bodyLg` is 1.5) and the description's is 1.4 (`bodySm` is 1.45).
 */
const HEADING_LINE_HEIGHT = 1.35
const DESCRIPTION_LINE_HEIGHT = 1.4
const AMOUNT_MARKER = '{amount}'

const phone = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignItems: 'stretch' } as const
const laptop = { display: 'flex', alignItems: 'center' } as const

/**
 * A notice that money is being held until something is done: the amount, one line on why, and the action
 * that releases it. A polite `role="status"` card; it is not dismissable.
 */
export function HeldMoneyNotice({ amount, heading, description, actionLabel, onAction, compact }: HeldMoneyNoticeProps) {
  const { money } = useMitumbaFormat()
  const formatted = formatMoney(amount, money)
  const [before, ...rest] = heading.split(AMOUNT_MARKER)
  const after = rest.join(AMOUNT_MARKER)
  const hasAmount = rest.length > 0
  let layout: Record<string, unknown> = compact ? phone : laptop
  if (compact === undefined) layout = { ...laptop, [`@media (max-width:${tokens.breakpoints.md - 0.05}px)`]: phone }

  return (
    <Box
      role="status"
      sx={{
        ...layout,
        gap: `${spacing.basePlus}px`,
        p: `${spacing.lg}px ${spacing.lgPlus}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.warningLight,
        border: `1px solid ${colors.warningBorder}`,
        boxSizing: 'border-box',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px`, flex: 1, minWidth: 0 }}>
        <Box sx={{ flex: 'none', display: 'inline-flex', color: colors.warningText }}>
          <MaterialSymbol name="account_balance_wallet" size={24} />
        </Box>
        <Box sx={{ display: 'grid', gap: `${spacing.xs}px`, minWidth: 0 }}>
          <Box
            component="p"
            sx={{
              m: 0,
              ...bodyLg,
              fontWeight: tokens.typography.fontWeights.bold,
              lineHeight: HEADING_LINE_HEIGHT,
              color: colors.textPrimary,
            }}
          >
            {hasAmount ? (
              <>
                {before}
                <Box component="b" sx={{ fontWeight: tokens.typography.fontWeights.extrabold }}>
                  {formatted}
                </Box>
                {after}
              </>
            ) : (
              heading
            )}
          </Box>
          <Box component="p" sx={{ m: 0, ...bodySm, lineHeight: DESCRIPTION_LINE_HEIGHT, color: colors.warningText }}>
            {description}
          </Box>
        </Box>
      </Box>
      <MitumbaPrimaryButton variant="greenDark" height={44} label={actionLabel} onClick={onAction} sx={{ flex: 'none' }} />
    </Box>
  )
}

export default HeldMoneyNotice
