import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ConditionScaleProps, FlawNoteProps } from './ConditionScale.types'

const { colors, radius, spacing, typography } = tokens
const {heading} = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

const barColour = (current: boolean, passed: boolean) => {
  if (current) return colors.greenDark
  return passed ? colors.green : colors.divider
}

/** A scale of condition steps with the piece's step marked, in text as well as colour, and one line on what it means. */
export function ConditionScale({ steps, value, description, labels, look = 'default' }: ConditionScaleProps) {
  const mp = look === 'marketplace'
  const labelWeight = mp ? 600 : 500
  const at = Math.max(0, steps.findIndex((s) => s.id === value))
  return (
    <Box component="section" aria-label={labels?.title} sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {labels?.title ? <Box component="h3" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{labels.title}</Box> : null}
      <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', gap: `${spacing.xs}px` }}>
        {steps.map((step, i) => {
          const current = i === at
          return (
            <Box component="li" key={step.id} aria-current={current ? 'step' : undefined} sx={{ flex: 1, minWidth: 0 }}>
              <Box aria-hidden sx={mp ? { height: current ? 10 : 6, mt: current ? '-2px' : 0, borderRadius: 5, bgcolor: i <= at ? colors.greenDark : colors.divider } : { height: 8, borderRadius: `${radius.full}px`, bgcolor: barColour(current, i < at) }} />
              <Box sx={{ mt: `${spacing.sm}px`, textAlign: 'center', fontSize: mp ? typography.fontSizes.xs : typography.fontSizes.sm, fontFamily: mp ? heading : undefined, fontWeight: current ? 800 : labelWeight, color: current || mp ? colors.textPrimary : colors.textSecondary }}>
                {step.label}
              </Box>
            </Box>
          )
        })}
      </Box>
      {description ? <Box sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{description}</Box> : null}
    </Box>
  )
}

/** The flaw note: the shop's words next to the flaw photo, with a way to open the photo in the gallery. */
export function FlawNote({ text, photoUrl, onOpenPhoto, labels, look = 'default', summary }: FlawNoteProps) {
  const none = !text.trim()
  if (look === 'marketplace') {
    return (
      <Box component="section" aria-label={labels.title} sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'center', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: none ? colors.greenLight : colors.warningLight, fontFamily: typography.fontFamilies.body, fontSize: typography.fontSizes.base, lineHeight: 1.45 }}>
        {photoUrl && !none ? (
          <Box component="button" type="button" onClick={onOpenPhoto} aria-label={labels.viewPhoto} sx={{ flex: 'none', width: 72, height: 72, p: 0, border: 0, borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', '&:focus-visible': ring }}>
            <Box component="img" src={photoUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </Box>
        ) : null}
        <Box sx={{ flex: 1, minWidth: 0 }}>{none ? (labels.none ?? 'No flaws noted') : <>{summary ? <b>{summary} </b> : null}{text}</>}</Box>
      </Box>
    )
  }
  return (
    <Box component="section" aria-label={labels.title} sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: none ? colors.greenLight : colors.warningLight, border: `1px solid ${colors.divider}`, fontFamily: typography.fontFamilies.body }}>
      <MaterialSymbol name={none ? 'check_circle' : 'info'} size={22} color={none ? colors.greenDark : colors.warningDark} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{labels.title}</Box>
        <Box sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.base, lineHeight: 1.5 }}>{none ? (labels.none ?? 'No flaws noted') : text}</Box>
        {photoUrl && !none ? (
          <Box component="button" type="button" onClick={onOpenPhoto} aria-label={labels.viewPhoto} sx={{ mt: `${spacing.md}px`, display: 'block', width: 96, height: 72, p: 0, border: 0, borderRadius: `${radius.md}px`, overflow: 'hidden', cursor: 'pointer', '&:focus-visible': ring }}>
            <Box component="img" src={photoUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </Box>
        ) : null}
      </Box>
    </Box>
  )
}
