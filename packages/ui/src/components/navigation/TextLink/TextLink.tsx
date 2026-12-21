import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { TextLinkProps } from './TextLink.types'

const { colors, radius } = tokens
const { bodyLg, buttonSm } = tokens.typography.textStyles

// The chosen design draws the action link at 15 px, weight 700, line height 1.2 (`bodyLg` is weight 500,
// line height 1.5), so the `md` size is `bodyLg` with those two values as plain dimensions.
const SIZES = {
  md: { fontFamily: bodyLg.fontFamily, fontSize: bodyLg.fontSize, fontWeight: 700, lineHeight: 1.2, letterSpacing: bodyLg.letterSpacing },
  sm: { fontFamily: buttonSm.fontFamily, fontSize: buttonSm.fontSize, fontWeight: buttonSm.fontWeight, lineHeight: buttonSm.lineHeight, letterSpacing: buttonSm.letterSpacing },
} as const

/**
 * An inline text link: a quiet second action beside or under a button. An anchor with `href`, a button
 * otherwise. Underlined, in the brand colour.
 */
export function TextLink({ children, href, onClick, size = 'md', tone = 'default', disabled = false }: TextLinkProps) {
  const onGreen = tone === 'onGreen'
  const color = onGreen ? colors.white : colors.greenDark
  const base = {
    position: 'relative',
    display: 'inline',
    m: 0,
    p: 0,
    border: 0,
    bgcolor: 'transparent',
    cursor: 'pointer',
    textAlign: 'inherit',
    ...SIZES[size],
    color,
    textDecorationLine: 'underline',
    textUnderlineOffset: '3px',
    textDecorationThickness: '1px',
    // A 48 px high hit area that does not change the look.
    '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
    '&:hover': { textDecorationThickness: '2px' },
    '&:focus-visible': { outline: `2px solid ${onGreen ? colors.white : colors.greenDark}`, outlineOffset: '2px', borderRadius: `${radius.xs}px` },
    '&[aria-disabled="true"], &:disabled': { color: colors.textDisabled, cursor: 'default', '&:hover': { textDecorationThickness: '1px' } },
  } as const

  if (href !== undefined) {
    // A disabled anchor has no href, so it is not focusable and cannot be followed.
    return (
      <Box component="a" href={disabled ? undefined : href} aria-disabled={disabled || undefined} onClick={disabled ? undefined : onClick} sx={base}>
        {children}
      </Box>
    )
  }
  return (
    <Box component="button" type="button" disabled={disabled} onClick={onClick} sx={base}>
      {children}
    </Box>
  )
}

export default TextLink
