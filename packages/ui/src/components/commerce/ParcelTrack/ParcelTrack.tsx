import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ParcelAction, ParcelStop, ParcelTrackProps } from './ParcelTrack.types'

const { colors, radius, typography } = tokens
const { heading, body } = typography.fontFamilies

const TAGS = {
  success: [colors.successLight, colors.successDark, 'check_circle'],
  info: [colors.infoLight, colors.infoDark, 'info'],
  warning: [colors.warningLight, colors.warningDark, 'schedule'],
  neutral: [colors.divider, colors.textSecondary, 'block'],
} as const

const card = { p: '18px', borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, boxSizing: 'border-box' } as const
const helpSx = { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: 44, boxSizing: 'border-box', borderRadius: '22px', border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, textDecoration: 'none', cursor: 'pointer' } as const
const h3 = { m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md, letterSpacing: '-0.2px', lineHeight: 1.25 } as const

function ActionButton({ action, icon, ghost }: { action: ParcelAction; icon: string; ghost?: boolean }) {
  const sx = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', height: 40, px: '14px', borderRadius: '22px', boxSizing: 'border-box', cursor: 'pointer',
    fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, textDecoration: 'none', whiteSpace: 'nowrap',
    ...(ghost ? { bgcolor: colors.surface, color: colors.greenDark, border: `1.5px solid ${colors.greenDark}` } : { bgcolor: colors.background, color: colors.textPrimary, border: 0 }),
  } as const
  const inner = <><MaterialSymbol name={icon} size={20} />{action.label}</>
  return action.href
    ? <Box component="a" href={action.href} onClick={action.onClick} sx={sx}>{inner}</Box>
    : <Box component="button" type="button" onClick={action.onClick} sx={sx}>{inner}</Box>
}

function Route({ stops }: { stops: ParcelStop[] }) {
  return (
    <Box aria-hidden={false} data-testid="route" sx={{ display: 'flex', alignItems: 'flex-start', mt: '10px' }}>
      {stops.map((s, i) => {
        const filled = s.state !== 'upcoming'
        const lineOn = stops[i - 1] && stops[i - 1].state !== 'upcoming' && filled
        return (
          <React.Fragment key={s.id}>
            {i > 0 ? <Box sx={{ flex: 1, minWidth: 12, height: 4, mt: '8px', mx: '-2px', borderRadius: `${radius.full}px`, bgcolor: lineOn ? colors.greenDark : colors.divider }} /> : null}
            <Box aria-current={s.state === 'current' ? 'location' : undefined} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', minWidth: { xs: 72, sm: 110 } }}>
              <Box aria-hidden sx={{ width: 20, height: 20, boxSizing: 'border-box', borderRadius: '50%', border: `3px solid ${colors.greenDark}`, bgcolor: filled ? colors.greenDark : colors.surface }} />
              <Box component="b" sx={{ fontFamily: heading, fontSize: typography.fontSizes.smPlus, whiteSpace: 'nowrap' }}>{s.label}</Box>
              {s.timeLabel ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary, whiteSpace: 'nowrap' }}>{s.timeLabel}</Box> : null}
            </Box>
          </React.Fragment>
        )
      })}
    </Box>
  )
}

/** Parcel tracking ("Route and history"): the piece, a route line with named stops and times, the collect card with the waybill, help, and the history of courier scans. */
export function ParcelTrack({ from, to, item, statusTag, stops, courierLabel, parcelNumber, etaLabel, events, collect, help, stale, labels }: ParcelTrackProps) {
  const latest = [...events].reverse().find((e) => e.current) ?? [...events].reverse().find((e) => e.done)
  const route: ParcelStop[] = stops ?? [
    { id: 'from', label: from, state: 'done' },
    ...(latest ? [{ id: 'now', label: latest.label, timeLabel: latest.atLabel || undefined, state: 'current' as const }] : []),
    { id: 'to', label: to, state: events.length > 0 && events.every((e) => e.done) && !latest?.current ? 'done' as const : 'upcoming' as const },
  ]
  const tag = statusTag ? TAGS[statusTag.tone ?? 'success'] : null
  const sub = item?.subtitle ?? [courierLabel, parcelNumber].filter(Boolean).join(' · ')
  return (
    <Box component="section" sx={{ display: 'grid', gap: { xs: '12px', md: '24px' }, alignItems: 'start', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: collect || help ? 'minmax(0, 1fr) 320px' : 'minmax(0, 1fr)' }, fontFamily: body, color: colors.textPrimary }}>
      <Box sx={{ display: 'grid', gap: { xs: '12px', md: '16px' }, minWidth: 0 }}>
        <Box sx={card}>
          {item || sub ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', mb: '8px' }}>
              {item?.imageUrl ? <Box component="img" src={item.imageUrl} alt="" sx={{ width: 56, height: 56, borderRadius: '10px', objectFit: 'cover', flex: 'none', bgcolor: colors.greenLight }} /> : null}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                {item ? <Box component="b" sx={{ display: 'block', fontFamily: heading, fontSize: typography.fontSizes.basePlus }}>{item.title}</Box> : null}
                {sub ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{sub}</Box> : null}
              </Box>
              {tag ? <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '4px', height: 24, px: '9px', borderRadius: '12px', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm, whiteSpace: 'nowrap', bgcolor: tag[0], color: tag[1], alignSelf: 'flex-start' }}><MaterialSymbol name={tag[2]} size={14} />{statusTag?.label}</Box> : null}
            </Box>
          ) : null}
          <Route stops={route} />
          {etaLabel ? <Box sx={{ mt: '10px', fontSize: typography.fontSizes.base }}><b>{labels.eta}</b> {etaLabel}</Box> : null}
          {stale ? <Box role="status" sx={{ mt: '10px', fontSize: typography.fontSizes.base, color: colors.warningDark }}>{labels.stale} {stale.atLabel}</Box> : null}
        </Box>
        <Box component="section" aria-label={labels.history} sx={card}>
          <Box component="h3" sx={{ ...h3, mb: '12px' }}>{labels.history}</Box>
          {events.length === 0 ? <Box role="status" sx={{ color: colors.textSecondary, fontSize: typography.fontSizes.base }}>{labels.noEvents}</Box> : (
            <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: '14px' }}>
              {[...events].reverse().map((e, i) => {
                const lead = i === 0
                return (
                  <Box component="li" key={e.id} aria-current={e.current ? 'step' : undefined} sx={{ display: 'flex', gap: '12px', opacity: e.done || e.current ? 1 : 0.55 }}>
                    <Box aria-hidden sx={{ flex: 'none', width: 36, height: 36, display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: lead ? colors.greenDark : colors.background, color: lead ? colors.surface : colors.greenDark }}><MaterialSymbol name={e.icon ?? 'check'} size={20} /></Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <Box component="b" sx={{ fontFamily: heading, fontSize: typography.fontSizes.base }}>{e.label}</Box>
                        {e.atLabel ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary, whiteSpace: 'nowrap' }}>{e.atShortLabel ? <><Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{e.atLabel}</Box><Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>{e.atShortLabel}</Box></> : e.atLabel}</Box> : null}
                      </Box>
                      {e.detail || e.place ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, lineHeight: 1.45 }}>{e.detail ?? e.place}</Box> : null}
                    </Box>
                  </Box>
                )
              })}
            </Box>
          )}
        </Box>
      </Box>
      {collect || help ? (
        <Box sx={{ display: 'grid', gap: '12px', minWidth: 0 }}>
          {collect ? (
            <Box component="section" aria-label={labels.collect} sx={card}>
              <Box component="h3" sx={{ ...h3, mb: '8px' }}>{labels.collect}</Box>
              <Box sx={{ fontSize: typography.fontSizes.base, lineHeight: 1.5 }}>
                <Box component="b" sx={{ display: 'block', fontFamily: heading }}>{collect.placeName}</Box>
                <Box>{collect.address}</Box>
                {collect.hoursLabel ? <Box sx={{ color: colors.textSecondary }}>{collect.hoursLabel}</Box> : null}
              </Box>
              {collect.code ? (
                <Box sx={{ mt: '12px', p: '12px', borderRadius: `${radius.lg}px`, bgcolor: colors.greenLight, textAlign: 'center' }}>
                  <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{collect.codeHint ?? labels.code}</Box>
                  <Box component="span" data-testid="collect-code" sx={{ userSelect: 'all', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl, color: colors.greenDark }}>{collect.code}</Box>
                </Box>
              ) : null}
              {collect.directions || collect.call ? (
                <Box sx={{ display: 'flex', gap: '8px', mt: '12px', flexWrap: 'wrap' }}>
                  {collect.directions ? <ActionButton action={collect.directions} icon="directions" ghost /> : null}
                  {collect.call ? <ActionButton action={collect.call} icon="call" /> : null}
                </Box>
              ) : null}
            </Box>
          ) : null}
          {help ? (
            <Box sx={{ ...card, p: '16px' }}>
              <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary, mb: '8px' }}>{help.text}</Box>
              {help.action.href ? <Box component="a" href={help.action.href} onClick={help.action.onClick} sx={helpSx}>{help.action.label}</Box> : <Box component="button" type="button" onClick={help.action.onClick} sx={helpSx}>{help.action.label}</Box>}
            </Box>
          ) : null}
        </Box>
      ) : null}
    </Box>
  )
}
