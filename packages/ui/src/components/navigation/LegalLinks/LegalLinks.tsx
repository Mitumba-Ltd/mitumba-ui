import React from 'react'
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import type { AgreeLineProps, LegalLinksProps } from './LegalLinks.types'

const { colors, spacing } = tokens
const bodySm = tokens.typography.textStyles.bodySm
const textStyle = {
  fontFamily: bodySm.fontFamily,
  fontSize: bodySm.fontSize,
  fontWeight: bodySm.fontWeight,
  lineHeight: bodySm.lineHeight,
  letterSpacing: bodySm.letterSpacing,
}
const focusRing = {
  '&:focus-visible': {
    outline: `2px solid ${colors.greenDark}`,
    outlineOffset: 2,
    borderRadius: `${tokens.radius.xxs}px`,
  },
}

/** A row of legal links under a card: a `nav` of plain anchors, in the order given. */
export function LegalLinks({ links, 'aria-label': ariaLabel, center = true, tone = 'default' }: LegalLinksProps) {
  const color = tone === 'onGreen' ? colors.white : colors.textSecondary
  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        rowGap: `${spacing.sm}px`,
        columnGap: `${spacing.lgPlus}px`,
        justifyContent: center ? 'center' : 'flex-start',
        ...textStyle,
      }}
    >
      {links.map((link) => (
        <Box
          component="a"
          key={`${link.label}-${link.href}`}
          href={link.href}
          sx={{
            position: 'relative',
            color,
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
            textDecorationColor: alpha(color, 0.45),
            // A 48 px high hit area that does not change the look.
            '&::after': {
              content: '""',
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: 48,
              transform: 'translateY(-50%)',
            },
            ...focusRing,
          }}
        >
          {link.label}
        </Box>
      ))}
    </Box>
  )
}

/** The one-line "by continuing you agree" sentence with links in it. No checkbox, no consent state. */
export function AgreeLine({ segments, center = true }: AgreeLineProps) {
  return (
    <Box
      component="p"
      sx={{ m: 0, color: colors.textSecondary, textAlign: center ? 'center' : 'left', ...textStyle }}
    >
      {segments.map((segment, index) =>
        typeof segment === 'string' ? (
          // eslint-disable-next-line react/no-array-index-key
          <React.Fragment key={index}>{segment}</React.Fragment>
        ) : (
          <Box
            component="a"
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            href={segment.href}
            sx={{
              color: colors.textPrimary,
              fontWeight: tokens.typography.fontWeights.bold,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              ...focusRing,
            }}
          >
            {segment.label}
          </Box>
        ),
      )}
    </Box>
  )
}

export default LegalLinks
