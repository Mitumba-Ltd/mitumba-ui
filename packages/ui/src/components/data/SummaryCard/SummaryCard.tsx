import React, { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SummaryCardProps, SummaryMarkProps, SummaryPhoto, SummaryRow } from './SummaryCard.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, textStyles } = tokens.typography

// Values from the design kit where it differs from the nearest token: the second line has
// line-height 1.3 (`textStyles.bodySm` is 1.45), the icon row's text is 14 px at line-height 1.35
// (`textStyles.body` is 14.5 at 1.45), the edit link has line-height 1.2 (`textStyles.buttonSm` is 1)
// and the title and second line are 4 px apart.
const titleSm = {
  fontFamily: textStyles.titleSm.fontFamily,
  fontSize: textStyles.titleSm.fontSize,
  fontWeight: textStyles.titleSm.fontWeight,
  lineHeight: textStyles.titleSm.lineHeight,
}

/** The 46 px initials square for a summary row. */
export function SummaryMark({ initials }: SummaryMarkProps) {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 46,
        height: 46,
        borderRadius: `${radius.control}px`,
        bgcolor: colors.earthLight,
        color: colors.earthDark,
        ...titleSm,
        lineHeight: 1,
      }}
    >
      {initials}
    </Box>
  )
}

function EditLink({ row, label }: { row: SummaryRow; label: string }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={row.onEdit}
      aria-label={`${label} ${row.title}`}
      sx={{
        position: 'relative',
        flex: 'none',
        m: 0,
        p: 0,
        border: 'none',
        bgcolor: 'transparent',
        cursor: 'pointer',
        fontFamily: fontFamilies.body,
        fontSize: textStyles.buttonSm.fontSize,
        fontWeight: textStyles.buttonSm.fontWeight,
        lineHeight: 1.2,
        color: colors.greenDark,
        textDecoration: 'underline',
        textUnderlineOffset: '3px',
        textDecorationThickness: '1px',
        borderRadius: `${radius.xs}px`,
        '&::before': {
          content: '""',
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 'max(100%, 48px)',
          height: 48,
          transform: 'translate(-50%, -50%)',
        },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
      }}
    >
      {label}
    </Box>
  )
}

/** The photo mark: a rounded square photo, or the fallback icon on `earthLight` when there is none. */
function PhotoMark({ src, size, fallbackIcon = 'image', radiusPx }: SummaryPhoto & { radiusPx: number }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  const box = { flex: 'none', width: size, height: size, borderRadius: `${radiusPx}px`, display: 'block' } as const
  if (!src || failed) {
    return (
      <Box
        component="span"
        aria-hidden
        data-testid="summary-photo-fallback"
        sx={{ ...box, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', bgcolor: colors.earthLight, color: colors.earthDark }}
      >
        <MaterialSymbol name={fallbackIcon} size={Math.round(size / 2)} />
      </Box>
    )
  }
  return (
    <Box
      component="span"
      sx={{
        ...box,
        overflow: 'hidden',
        bgcolor: colors.earthLight,
        '& > img': { display: 'block', width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' },
      }}
    >
      <img src={src} alt="" width={size} height={size} onError={() => setFailed(true)} />
    </Box>
  )
}

// The strip and the card, from the chosen delivery step. Plain values where no token matches: the
// photo radius 10 in the strip, the card title 700 15 px / 1.2, the second line 500 13 px / 1.3 and
// the 3 px (strip) and 4 px (card) gap between the two lines.
const appearances = {
  strip: {
    box: { p: `${spacing.mdPlus}px ${spacing.base}px`, borderRadius: `${radius.control}px`, bgcolor: colors.background },
    photoRadius: 10,
    textGap: '3px',
    title: {
      fontFamily: textStyles.label.fontFamily,
      fontSize: textStyles.label.fontSize,
      fontWeight: textStyles.label.fontWeight,
      lineHeight: textStyles.label.lineHeight,
    },
  },
  card: {
    box: { p: `${spacing.base}px`, borderRadius: `${radius.xl}px`, bgcolor: colors.surface },
    photoRadius: radius.lg,
    textGap: '4px',
    title: { fontFamily: fontFamilies.body, fontSize: 15, fontWeight: 700, lineHeight: 1.2 },
  },
} as const
const compactLine = { fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, lineHeight: 1.3 } as const

/** A grey box that sums up what was entered, one row each, with an optional edit link per row. */
export function SummaryCard({ rows, appearance = 'default', editLabel = '', 'aria-label': ariaLabel }: SummaryCardProps) {
  const look = appearance === 'default' ? null : appearances[appearance]
  return (
    <Box
      component="ul"
      aria-label={ariaLabel}
      data-appearance={appearance}
      sx={{
        listStyle: 'none',
        m: 0,
        display: 'grid',
        gap: `${spacing.base}px`,
        py: `${spacing.lg}px`,
        px: `${spacing.lgPlus}px`,
        borderRadius: `${radius.card}px`,
        bgcolor: colors.background,
        border: `1px solid ${colors.divider}`,
        ...look?.box,
        '& > li + li': { borderTop: `1px solid ${colors.divider}`, pt: `${spacing.base}px` },
      }}
    >
      {rows.map((row) => {
        const isIcon = !row.photo && typeof row.leading === 'string'
        let mark: ReactNode = row.leading
        if (row.photo) {
          const { src, size, fallbackIcon } = row.photo
          mark = <PhotoMark src={src} size={size} fallbackIcon={fallbackIcon} radiusPx={look?.photoRadius ?? radius.lg} />
        } else if (isIcon) mark = <MaterialSymbol name={row.leading as string} size={20} color={colors.textSecondary} />
        let titleSx: object = { ...titleSm, color: colors.textPrimary }
        if (look) titleSx = { ...look.title, color: colors.textPrimary }
        else if (isIcon) titleSx = { fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 500, lineHeight: 1.35, color: colors.textPrimary }
        return (
          <Box component="li" key={row.id} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
            {mark}
            <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: look?.textGap ?? '4px' }}>
              <Box component="span" sx={titleSx}>
                {row.title}
              </Box>
              {row.line && (
                <Box
                  component="span"
                  sx={{
                    ...(look
                      ? compactLine
                      : {
                          fontFamily: fontFamilies.body,
                          fontSize: textStyles.bodySm.fontSize,
                          fontWeight: textStyles.bodySm.fontWeight,
                          lineHeight: 1.3,
                        }),
                    color: colors.textSecondary,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {row.line}
                </Box>
              )}
            </Box>
            {row.onEdit && editLabel && <EditLink row={row} label={editLabel} />}
          </Box>
        )
      })}
    </Box>
  )
}

export default SummaryCard
