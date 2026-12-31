import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ContactCardProps } from './ContactCard.types'

const { colors, spacing, radius, shadows, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: the title is 16 px in the heading font (no style; `titleSm` is
 * 17 px), the avatars are 38 px (a person) and 40 px (a business) with their own initial sizes, the name is 14 px at
 * line height 1.2 and the lines 12.5 px (`caption` is 13 px), and the Message pill is 34 px high with a 48 px hit area.
 */

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

/** The person on the other side of an order (avatar, name, a line, a Message control) and, when there is one, where the parcel goes. */
export function ContactCard({ title, name, line, initials = '', avatar, message, place, titleLevel = 2, look = 'contact', lines }: ContactCardProps) {
  const titleId = `contact-card-${useId().replace(/:/g, '')}-title`
  if (look === 'details') {
    return (
      <Box component="section" aria-labelledby={titleId} sx={{ boxSizing: 'border-box', borderRadius: '16px', bgcolor: colors.white, border: `1px solid ${colors.divider}`, p: '16px', fontFamily: fontFamilies.body, color: colors.textPrimary }}>
        <Box component={`h${titleLevel}` as 'h2'} id={titleId} sx={{ m: 0, mb: '8px', fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>{title}</Box>
        <Box sx={{ fontSize: 14, lineHeight: 1.5 }}>
          <Box component="b" sx={{ display: 'block', fontFamily: fontFamilies.heading, fontWeight: 700 }}>{name}</Box>
          {(lines ?? []).map((l, i, all) => <Box key={l} sx={{ color: i === all.length - 1 && all.length > 1 ? colors.textSecondary : colors.textPrimary }}>{l}</Box>)}
        </Box>
      </Box>
    )
  }
  const square = avatar?.shape === 'square'
  const info = avatar?.tone === 'info'
  const messageLabel = message?.label ?? 'Message'

  const messageSx = {
    position: 'relative',
    flex: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: `${spacing.sm}px`,
    height: 34,
    px: `${spacing.base}px`,
    m: 0,
    boxSizing: 'border-box',
    borderRadius: `${radius.full}px`,
    border: `1px solid ${colors.border}`,
    bgcolor: colors.white,
    color: colors.greenDark,
    fontFamily: fontFamilies.body,
    fontSize: 12.5,
    fontWeight: 700,
    lineHeight: 1,
    textDecoration: 'none',
    cursor: 'pointer',
    // The pill is 34 px high; the hit area reaches 48 px.
    '&::after': { content: '""', position: 'absolute', top: -7, bottom: -7, left: 0, right: 0 },
    '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
  } as const

  const messageContent = (
    <>
      <MaterialSymbol name="chat_bubble" size={16} />
      <span>{messageLabel}</span>
      <Box component="span" sx={visuallyHidden}>{` ${name}`}</Box>
    </>
  )

  return (
    <Box
      component="section"
      aria-labelledby={titleId}
      sx={{ boxSizing: 'border-box', borderRadius: `${radius.card}px`, bgcolor: colors.white, border: `1px solid ${colors.divider}`, boxShadow: shadows.hairline }}
    >
      <Box
        component={`h${titleLevel}` as 'h2'}
        id={titleId}
        sx={{ m: 0, p: `${spacing.lg}px ${spacing.lgPlus}px ${spacing.base}px`, fontFamily: fontFamilies.heading, fontSize: 16, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}
      >
        {title}
      </Box>
      <Box sx={{ px: `${spacing.lgPlus}px`, pb: `${spacing.lg}px`, display: 'grid', gap: `${spacing.base}px` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
          <Box
            component="span"
            aria-hidden
            sx={{
              flex: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: square ? 40 : 38,
              height: square ? 40 : 38,
              borderRadius: square ? `${radius.lg}px` : `${radius.full}px`,
              bgcolor: info ? colors.infoLight : colors.backgroundSunken,
              color: info ? colors.infoDark : colors.textPrimary,
              fontFamily: square ? fontFamilies.heading : fontFamilies.body,
              fontSize: square ? 14 : 15,
              fontWeight: square ? 800 : 700,
              lineHeight: 1,
            }}
          >
            {initials}
          </Box>
          <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 700, lineHeight: 1.2, color: colors.textPrimary }}>
              {name}
            </Box>
            {line && (
              <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary }}>
                {line}
              </Box>
            )}
          </Box>
          {message && message.href != null && (
            <Box component="a" href={message.href} onClick={message.onClick} sx={messageSx}>
              {messageContent}
            </Box>
          )}
          {message && message.href == null && (
            <Box component="button" type="button" onClick={message.onClick} sx={messageSx}>
              {messageContent}
            </Box>
          )}
        </Box>
        {place && (
          <Box sx={{ display: 'flex', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background }}>
            <Box component="span" sx={{ display: 'inline-flex', color: colors.greenDark }}>
              <MaterialSymbol name={place.icon} size={20} />
            </Box>
            <Box component="span" sx={{ display: 'grid', gap: '3px', minWidth: 0 }}>
              <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.2, color: colors.textPrimary }}>
                {place.name}
              </Box>
              {place.address && (
                <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary }}>
                  {place.address}
                </Box>
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default ContactCard
