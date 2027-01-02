import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { useStatusPalette } from '../palette'
import type { StatusBannerProps, StatusBannerState } from './StatusBanner.types'

const { radius, spacing, typography } = tokens

const ICON: Record<StatusBannerState, string> = {
  operational: 'check_circle',
  maintenance: 'check_circle',
  degraded: 'error',
  outage: 'cancel',
  stale: 'schedule',
  failed: 'error',
  loading: 'progress_activity',
}

const PHONE = '@media (max-width:699.95px)'

/**
 * StatusBanner: the one-sentence answer at the top of a status page. A card with a 6 px left border, a 36 px icon, a headline,
 * a line of detail and the time of the last update. The tone follows the state. It is a polite live region, so a change from
 * operational to degraded is announced.
 */
export function StatusBanner({ state, title, description, meta, headingLevel = 1, action }: StatusBannerProps) {
  const p = useStatusPalette()
  const tones = {
    ok: { fill: p.okBg, edge: p.okText, icon: p.okText },
    warn: { fill: p.warnBg, edge: p.warnText, icon: p.warnText },
    bad: { fill: p.badBg, edge: p.badText, icon: p.badText },
    mute: { fill: p.muteBg, edge: p.textSecondary, icon: p.textSecondary },
  }
  const tone = { operational: tones.ok, maintenance: tones.ok, degraded: tones.warn, outage: tones.bad, stale: tones.mute, failed: tones.mute, loading: tones.mute }[state]
  return (
    <Box
      component="section"
      aria-live="polite"
      aria-busy={state === 'loading' ? true : undefined}
      data-state={state}
      sx={{
        display: 'flex', gap: `${spacing.lg}px`, alignItems: 'flex-start', boxSizing: 'border-box', p: `22px ${spacing.xxl}px`, borderRadius: `${radius.xl}px`,
        border: `1px solid ${tone.edge}`, borderLeftWidth: 6, bgcolor: tone.fill, color: p.text, fontFamily: typography.fontFamilies.body,
        [PHONE]: { p: `${spacing.lg}px`, gap: `${spacing.base}px` },
      }}
    >
      <Box
        sx={{
          flex: 'none', display: 'inline-flex', color: tone.icon,
          ...(state === 'loading' && {
            '& > span': { animation: 'mitumba-status-spin 1.2s linear infinite', '@media (prefers-reduced-motion: reduce)': { animation: 'none' } },
            '@keyframes mitumba-status-spin': { to: { transform: 'rotate(360deg)' } },
          }),
          [PHONE]: { '& > span': { width: '30px !important', height: '30px !important' } },
        }}
      >
        <MaterialSymbol name={ICON[state]} size={36} filled />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Box
          component={`h${headingLevel}`}
          tabIndex={-1}
          sx={{
            m: 0, fontFamily: typography.fontFamilies.heading, fontWeight: 800, fontSize: 26, lineHeight: 1.25, letterSpacing: '-0.4px', color: p.text,
            '&:focus': { outline: 'none' }, [PHONE]: { fontSize: 21 },
          }}
        >
          {title}
        </Box>
        {description ? <Box component="p" sx={{ m: 0, color: p.textSecondary, fontSize: typography.fontSizes.basePlus, lineHeight: 1.5 }}>{description}</Box> : null}
        {meta ? <Box component="p" sx={{ m: 0, mt: `${spacing.sm}px`, color: p.textSecondary, fontSize: typography.fontSizes.smPlus, lineHeight: 1.4 }}>{meta}</Box> : null}
        {action ? (
          <Box sx={{ mt: `${spacing.base}px` }}>
            <MitumbaPrimaryButton label={action.label} variant="outline" height={44} onClick={action.onClick} />
          </Box>
        ) : null}
      </Box>
    </Box>
  )
}

export default StatusBanner
