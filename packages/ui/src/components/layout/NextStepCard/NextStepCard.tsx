import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { NextStepCardProps, NextStepTone } from './NextStepCard.types'

const { colors, spacing, radius, shadows, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: the icon tile is 34 px with an 11 px radius (11 has no
 * radius token), the laptop title is 19 px (`titleSm` is 17 px, used on a phone), the card pads 22 px at the
 * sides on a laptop (no 22 token) and the description is 13 px at line height 1.45 (`caption` is 1.4).
 */

const TONES: Record<NextStepTone, { bg: string; fg: string }> = {
  warn: { bg: colors.warningLight, fg: colors.warningText },
  info: { bg: colors.infoLight, fg: colors.infoDark },
  earth: { bg: colors.earthLight, fg: colors.earthDark },
  done: { bg: colors.greenLight, fg: colors.greenDark },
  muted: { bg: colors.backgroundSunken, fg: colors.textSecondary },
  error: { bg: colors.errorLight, fg: colors.errorDark },
}

/** The card for the one step a seller acts on now: a tinted icon tile, the step's name and deadline, one line that explains it, a body and the actions. */
export function NextStepCard({
  icon,
  tone = 'warn',
  title,
  deadline,
  description,
  children,
  info,
  actions,
  elevation = 'flat',
  density = 'laptop',
  titleLevel = 2,
  look = 'card',
  foot,
}: NextStepCardProps) {
  const uid = useId().replace(/:/g, '')
  const titleId = `next-step-${uid}-title`
  const deadlineId = `next-step-${uid}-deadline`
  const phone = density === 'phone'
  const { bg, fg } = TONES[tone]
  const hasBody = description != null || children != null || info != null
  if (look === 'panel') {
    return (
      <Box component="section" aria-labelledby={titleId} sx={{ boxSizing: 'border-box', borderRadius: '14px', bgcolor: bg, p: '14px 16px' }}>
        <Box sx={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <Box component="span" aria-hidden sx={{ display: 'inline-flex', color: fg }}><MaterialSymbol name={icon} size={24} filled /></Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box component={`h${titleLevel}` as 'h2'} id={titleId} sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: 15, fontWeight: 800, color: colors.textPrimary }}>{title}</Box>
            {description != null ? <Box sx={{ mt: '2px', fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 1.5, color: colors.textPrimary }}>{description}</Box> : null}
            {children != null ? <Box sx={{ mt: '6px', fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 13, color: fg }}>{children}</Box> : null}
          </Box>
        </Box>
        {actions != null ? <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px', mt: '12px', '& > *': { minHeight: 44 } }}>{actions}</Box> : null}
        {foot != null ? <Box sx={{ mt: '8px', fontFamily: fontFamilies.body, fontSize: 12, lineHeight: 1.45, color: colors.textSecondary }}>{foot}</Box> : null}
      </Box>
    )
  }

  return (
    <Box
      component="section"
      aria-labelledby={deadline != null ? `${titleId} ${deadlineId}` : titleId}
      sx={{
        boxSizing: 'border-box',
        borderRadius: `${radius.card}px`,
        bgcolor: colors.white,
        border: `1px solid ${colors.divider}`,
        boxShadow: elevation === 'raised' ? shadows.currentStep : shadows.hairline,
        p: phone ? `${spacing.lg}px` : `${spacing.xl}px 22px`,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: `${spacing.mdPlus}px` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px`, minWidth: 0 }}>
          <Box
            component="span"
            aria-hidden
            sx={{ flex: 'none', display: 'inline-flex', width: 34, height: 34, borderRadius: '11px', alignItems: 'center', justifyContent: 'center', bgcolor: bg, color: fg }}
          >
            <MaterialSymbol name={icon} size={20} />
          </Box>
          <Box
            component={`h${titleLevel}` as 'h2'}
            id={titleId}
            sx={{ m: 0, fontFamily: fontFamilies.heading, fontSize: phone ? typography.textStyles.titleSm.fontSize : 19, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}
          >
            {title}
          </Box>
        </Box>
        {deadline != null && (
          <Box component="span" id={deadlineId} sx={{ display: 'inline-flex' }}>
            {deadline}
          </Box>
        )}
      </Box>
      {hasBody && (
        <Box sx={{ mt: `${spacing.base}px` }}>
          {description != null && (
            <Box sx={{ fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary }}>{description}</Box>
          )}
          {children != null && <Box sx={{ mt: description != null ? `${spacing.basePlus}px` : 0 }}>{children}</Box>}
          {info && (
            <Box
              sx={{
                mt: `${spacing.basePlus}px`,
                display: 'flex',
                alignItems: 'center',
                gap: `${spacing.mdPlus}px`,
                p: `${spacing.base}px ${spacing.basePlus}px`,
                borderRadius: `${radius.lg}px`,
                bgcolor: colors.background,
                fontFamily: fontFamilies.body,
                fontSize: 13,
                fontWeight: 600,
                lineHeight: 1.4,
                color: colors.textPrimary,
              }}
            >
              <Box component="span" sx={{ display: 'inline-flex', color: colors.greenDark }}>
                <MaterialSymbol name={info.icon} size={20} />
              </Box>
              <Box component="span" sx={{ flex: 1, minWidth: 0 }}>{info.text}</Box>
              {info.action != null && <Box component="span" sx={{ flex: 'none', fontWeight: 700, color: colors.greenDark }}>{info.action}</Box>}
            </Box>
          )}
        </Box>
      )}
      {actions != null && (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: `${spacing.mdPlus}px`,
            mt: `${spacing.lg}px`,
            '& > *': phone ? { flex: 1, minHeight: 48 } : { minHeight: 44 },
          }}
        >
          {actions}
        </Box>
      )}
    </Box>
  )
}

export default NextStepCard
