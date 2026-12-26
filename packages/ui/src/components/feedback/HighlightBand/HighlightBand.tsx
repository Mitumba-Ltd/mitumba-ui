import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { HighlightBandActionProps, HighlightBandProps } from './HighlightBand.types'

const { colors, radius, spacing } = tokens
const { fontFamilies, textStyles } = tokens.typography
const PHONE = '@media (max-width:599.95px)'

/** The on-green overlays of the design. No token yet: plain values. */
const ON_GREEN_CIRCLE = 'rgba(255,255,255,.08)'
const ON_GREEN_CHIP = 'rgba(255,255,255,.16)'

/**
 * The action of a failed band: a 38 px pill filled with `errorDark`, white text, with a 48 px hit area.
 * A button with `onClick`, or a link with `href`.
 */
export function HighlightBandAction({ children, onClick, href, linkComponent }: HighlightBandActionProps) {
  const Link = linkComponent ?? 'a'
  const sx = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    height: 38,
    px: `${spacing.xl}px`,
    borderRadius: 19,
    border: `1px solid ${colors.errorDark}`,
    bgcolor: colors.errorDark,
    color: colors.white,
    fontFamily: fontFamilies.body,
    fontSize: 14,
    fontWeight: 700,
    lineHeight: 1,
    textDecoration: 'none',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
    '&:focus-visible': { outline: `2px solid ${colors.errorDark}`, outlineOffset: 2 },
  } as const
  if (href) {
    return (
      <Box component={Link as React.ElementType} href={href} sx={sx}>
        {children}
      </Box>
    )
  }
  return (
    <Box component="button" type="button" onClick={onClick} sx={sx}>
      {children}
    </Box>
  )
}

/**
 * The band that leads a money page. `positive` is the next amount, its date and a line in white on
 * `greenDark`, with a chip naming where it goes. `failed` is a light red band with an icon, a title, a
 * line and an action. Display only: the action is the caller's, and money is never formatted here.
 */
export function HighlightBand({ tone, label, amount, note, chip, title, description, action, sx }: HighlightBandProps) {
  const labelId = useId()

  if (tone === 'failed') {
    return (
      <Box
        role="alert"
        sx={[
          {
            display: 'flex',
            alignItems: 'center',
            gap: `${spacing.base}px`,
            flexWrap: 'wrap',
            boxSizing: 'border-box',
            p: `${spacing.xl}px ${spacing.xxl}px`,
            borderRadius: `${radius.cardLg}px`,
            bgcolor: colors.errorLight,
            border: `1px solid ${colors.errorBorder}`,
            fontFamily: fontFamilies.body,
            color: colors.textPrimary,
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        <Box sx={{ display: 'inline-flex', color: colors.errorDark }}>
          <MaterialSymbol name="error" size={22} filled />
        </Box>
        <Box sx={{ flex: 1, minWidth: 200 }}>
          {title && <Box sx={{ fontFamily: fontFamilies.heading, fontSize: 14.5, fontWeight: 800, lineHeight: 1.3, color: colors.textPrimary }}>{title}</Box>}
          {description && <Box sx={{ mt: `${spacing.xs}px`, fontSize: 13, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{description}</Box>}
        </Box>
        {action}
      </Box>
    )
  }

  return (
    <Box
      component="section"
      aria-labelledby={label ? labelId : undefined}
      aria-label={label ? undefined : amount}
      sx={[
        {
          position: 'relative',
          overflow: 'hidden',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: `${spacing.lg}px`,
          p: `${spacing.xl}px ${spacing.xxl}px`,
          borderRadius: `${radius.cardLg}px`,
          bgcolor: colors.greenDark,
          color: colors.white,
          fontFamily: fontFamilies.body,
          [PHONE]: { flexDirection: 'column', alignItems: 'flex-start', p: `${spacing.lg}px` },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box
        aria-hidden="true"
        data-testid="highlight-band-circle"
        sx={{ position: 'absolute', right: -40, top: -40, width: 180, height: 180, borderRadius: '50%', bgcolor: ON_GREEN_CIRCLE, pointerEvents: 'none' }}
      />
      <Box sx={{ position: 'relative', minWidth: 0 }}>
        {label && (
          <Box id={labelId} sx={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.3, opacity: 0.9 }}>
            {label}
          </Box>
        )}
        {amount && (
          <Box
            sx={{
              mt: `${spacing.xs}px`,
              fontFamily: textStyles.display.fontFamily,
              fontSize: textStyles.display.fontSize,
              fontWeight: textStyles.display.fontWeight,
              lineHeight: textStyles.display.lineHeight,
              letterSpacing: textStyles.display.letterSpacing,
              [PHONE]: { fontSize: 30 },
            }}
          >
            {amount}
          </Box>
        )}
        {note && <Box sx={{ mt: `${spacing.sm}px`, fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>{note}</Box>}
      </Box>
      {chip && (
        <Box
          data-testid="highlight-band-chip"
          sx={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            gap: `${spacing.sm}px`,
            flex: 'none',
            height: 34,
            px: `${spacing.base}px`,
            borderRadius: '17px',
            bgcolor: ON_GREEN_CHIP,
            fontSize: 13,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          <MaterialSymbol name={chip.icon} size={18} />
          {chip.text}
        </Box>
      )}
    </Box>
  )
}

export default HighlightBand