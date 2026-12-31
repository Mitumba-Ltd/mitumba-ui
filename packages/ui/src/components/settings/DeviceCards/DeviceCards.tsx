import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { DeviceCardProps, LinkedAccountRowProps } from './DeviceCards.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const pill = (filled: boolean) => ({ minHeight: 44, px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:disabled': { opacity: 0.5, cursor: 'progress' }, '&:focus-visible': ring, ...(filled ? { border: 0, bgcolor: colors.greenDark, color: colors.surface } : { border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark }) }) as const

/** A signed-in device: name, place, last active, a "this device" marker, and Sign out. */
export function DeviceCard({ name, placeLabel, lastActiveLabel, current, icon = 'devices', onSignOut, busy, labels, appearance = 'default' }: DeviceCardProps) {
  if (appearance === 'marketplace') {
    return (
      <Box component="article" aria-label={name} sx={{ display: 'flex', alignItems: 'center', gap: '14px', minHeight: 60, p: '12px 14px', boxSizing: 'border-box', borderRadius: '14px', border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        <Box aria-hidden sx={{ flex: 'none', width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: '12px', bgcolor: current ? colors.greenLight : colors.background, color: current ? colors.greenDark : colors.textSecondary }}><MaterialSymbol name={icon} size={22} /></Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: 15 }}>{name}</Box>
            {current ? <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', height: 22, px: '9px', borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontSize: 12, fontWeight: 700 }}>{labels.thisDevice}</Box> : null}
          </Box>
          <Box sx={{ fontSize: 13.5, lineHeight: 1.4, color: colors.textSecondary }}>{[placeLabel, lastActiveLabel].filter(Boolean).join(' · ')}</Box>
        </Box>
        {!current && onSignOut ? <Box component="button" type="button" disabled={busy} aria-busy={busy || undefined} aria-label={`${labels.signOut}: ${name}`} onClick={onSignOut} sx={{ ...pill(false), minHeight: 36, px: '14px', fontSize: 14 }}>{labels.signOut}</Box> : null}
      </Box>
    )
  }
  return (
    <Box component="article" aria-label={name} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `${current ? 2 : 1}px solid ${current ? colors.greenDark : colors.divider}`, bgcolor: current ? colors.greenLight : colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box aria-hidden sx={{ flex: 'none', width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: colors.surface, color: colors.greenDark }}><MaterialSymbol name={icon} size={24} /></Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
          <Box component="span" sx={{ fontFamily: heading, fontWeight: 800 }}>{name}</Box>
          {current ? <Box component="span" sx={{ px: `${spacing.md}px`, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{labels.thisDevice}</Box> : null}
        </Box>
        <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{[placeLabel, lastActiveLabel].filter(Boolean).join(' · ')}</Box>
      </Box>
      {!current && onSignOut ? <Box component="button" type="button" disabled={busy} aria-busy={busy || undefined} aria-label={`${labels.signOut}: ${name}`} onClick={onSignOut} sx={pill(false)}>{labels.signOut}</Box> : null}
    </Box>
  )
}

/** A linked account in the list: the provider, its state as text, Connect or Disconnect, and a dimmed "Soon" row. */
export function LinkedAccountRow({ provider, markUrl, state, detail, onConnect, onDisconnect, blockedReason, busy, labels, mark, appearance = 'default' }: LinkedAccountRowProps) {
  const mp = appearance === 'marketplace'
  const fallback = mp && mark ? <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: 15 }}>{mark}</Box> : <MaterialSymbol name="link" size={22} />
  const soon = state === 'soon'
  let subtitle = detail
  if (state === 'connected') subtitle = detail ? `${labels.connected} · ${detail}` : labels.connected
  else if (soon) subtitle = mp ? detail : labels.soon
  return (
    <Box component="li" sx={mp
      ? { display: 'flex', alignItems: 'center', gap: '14px', minHeight: 56, p: '10px 14px', bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary, listStyle: 'none', '&:not(:first-of-type)': { borderTop: `1px solid ${colors.divider}` } }
      : { display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, opacity: soon ? 0.6 : 1, fontFamily: typography.fontFamilies.body, color: colors.textPrimary, listStyle: 'none' }}>
      <Box aria-hidden sx={{ flex: 'none', width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: `${radius.md}px`, overflow: 'hidden', bgcolor: colors.background }}>{markUrl ? <Box component="img" src={markUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : fallback}</Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ fontFamily: heading, fontWeight: 700, ...(mp ? { fontSize: 15 } : {}) }}>{provider}</Box>
        <Box sx={{ fontSize: mp ? 13.5 : typography.fontSizes.base, color: state === 'connected' && !mp ? colors.greenDark : colors.textSecondary }}>{subtitle}</Box>
        {state === 'connected' && !onDisconnect && blockedReason ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{blockedReason}</Box> : null}
      </Box>
      {state === 'available' && onConnect ? <Box component="button" type="button" disabled={busy} aria-busy={busy || undefined} aria-label={`${labels.connect}: ${provider}`} onClick={onConnect} sx={pill(true)}>{labels.connect}</Box> : null}
      {state === 'connected' && onDisconnect ? <Box component="button" type="button" disabled={busy} aria-busy={busy || undefined} aria-label={`${labels.disconnect}: ${provider}`} onClick={onDisconnect} sx={mp ? { ...pill(false), minHeight: 36, px: '14px', fontSize: 14, border: `1.5px solid ${colors.error}`, color: colors.errorDark } : pill(false)}>{labels.disconnect}</Box> : null}
      {mp && soon ? <Box component="span" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', height: 24, px: '9px', borderRadius: `${radius.full}px`, bgcolor: colors.divider, color: colors.textSecondary, fontFamily: heading, fontSize: 12, fontWeight: 700 }}>{labels.soon}</Box> : null}
    </Box>
  )
}
