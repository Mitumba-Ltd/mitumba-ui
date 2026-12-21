import React from 'react'
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { AccountChipProps } from './AccountChip.types'

const { colors, spacing } = tokens
const { buttonSm } = tokens.typography.textStyles

// Plain dimensions from the chosen design: the chip is 40 px high with a 20 px radius (half the height),
// the avatar is 32 px with its initial at 42% of that, the gap is 9 px and the chevron is 19 px.
const HEIGHT = 40
const AVATAR = 32
const INITIAL_SIZE = AVATAR * 0.42
const GAP = 9
const CHEVRON = 19
const NAME_MAX = 180
const PHONE = '@media (max-width:479.95px)'

/** The signed-in person's chip at the top of a page: avatar, name and chevron. A button that opens the app's account menu. */
export function AccountChip({ name, initial, imageUrl, tone = 'default', onClick, expanded, ariaLabel }: AccountChipProps) {
  const onGreen = tone === 'onGreen'
  const fill = onGreen ? alpha(colors.white, 0.14) : colors.surface
  const hoverFill = onGreen ? alpha(colors.white, 0.22) : colors.background
  const pressedFill = onGreen ? alpha(colors.white, 0.3) : colors.backgroundSunken
  const textColor = onGreen ? colors.white : colors.textPrimary
  return (
    <Box
      component="button"
      type="button"
      aria-label={ariaLabel}
      aria-haspopup="menu"
      aria-expanded={expanded}
      onClick={onClick}
      sx={{
        position: 'relative',
        boxSizing: 'border-box',
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${GAP}px`,
        height: HEIGHT,
        m: 0,
        pl: `${spacing.xs}px`,
        pr: `${spacing.base}px`,
        borderRadius: `${HEIGHT / 2}px`,
        border: `1px solid ${onGreen ? alpha(colors.white, 0.3) : colors.divider}`,
        bgcolor: fill,
        color: textColor,
        cursor: 'pointer',
        font: 'inherit',
        '&:hover': { bgcolor: hoverFill },
        '&:active': { bgcolor: pressedFill },
        '&:focus-visible': { outline: `2px solid ${onGreen ? colors.white : colors.greenDark}`, outlineOffset: '2px' },
        // A 48 px high hit area that does not change the look.
        '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
        // Under 480 px the avatar stands alone.
        [PHONE]: { pl: '3px', pr: '3px' },
      }}
    >
      <Box
        component="span"
        aria-hidden
        data-testid="account-avatar"
        sx={{
          flex: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: AVATAR,
          height: AVATAR,
          borderRadius: '50%',
          overflow: 'hidden',
          bgcolor: colors.greenDark,
          color: colors.white,
          fontFamily: buttonSm.fontFamily,
          fontWeight: buttonSm.fontWeight,
          lineHeight: buttonSm.lineHeight,
          fontSize: INITIAL_SIZE,
        }}
      >
        {imageUrl ? <Box component="img" src={imageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : initial}
      </Box>
      <Box
        component="span"
        data-testid="account-name"
        sx={{
          maxWidth: NAME_MAX,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontFamily: buttonSm.fontFamily,
          fontSize: buttonSm.fontSize,
          fontWeight: tokens.typography.fontWeights.semibold,
          lineHeight: buttonSm.lineHeight,
          color: textColor,
          [PHONE]: { display: 'none' },
        }}
      >
        {name}
      </Box>
      <Box component="span" data-testid="account-chevron" aria-hidden sx={{ display: 'inline-flex', color: onGreen ? colors.white : colors.textSecondary, [PHONE]: { display: 'none' } }}>
        <MaterialSymbol name="expand_more" size={CHEVRON} />
      </Box>
    </Box>
  )
}

export default AccountChip
