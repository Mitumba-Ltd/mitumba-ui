import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import type { AgendaGroup, AgendaItem, AgendaListProps } from './AgendaList.types'

const { colors, spacing } = tokens
const { fontFamilies, textStyles } = tokens.typography

const RAIL: Record<AgendaItem['kind'], string> = { overdue: colors.error, task: colors.warning, event: colors.divider }
const TIME: Record<AgendaItem['kind'], string> = { overdue: colors.errorDark, task: colors.textPrimary, event: colors.textSecondary }
const KIND_TEXT: Record<AgendaItem['kind'], string> = { overdue: 'overdue', task: 'task', event: 'happens without you' }

function Lead({ lead }: { lead: NonNullable<AgendaItem['lead']> }) {
  if (lead.kind === 'photo') {
    return (
      <Box aria-hidden="true" data-testid="agenda-lead" sx={{ flex: 'none', width: 38, height: 38, borderRadius: '9px', bgcolor: colors.backgroundSunken, overflow: 'hidden' }}>
        {lead.src && <Box component="img" src={lead.src} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
      </Box>
    )
  }
  const money = lead.tone === 'money'
  return (
    <Box
      aria-hidden="true"
      data-testid="agenda-lead"
      sx={{ flex: 'none', width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: money ? colors.greenLight : colors.background, color: money ? colors.greenDark : colors.textSecondary }}
    >
      <MaterialSymbol name={lead.icon} size={20} />
    </Box>
  )
}

interface RowProps {
  item: AgendaItem
  phone: boolean
  linkComponent?: AgendaListProps['linkComponent']
}

function Row({ item, phone, linkComponent }: RowProps) {
  const uid = useId()
  const ids = { when: `${uid}-when`, kind: `${uid}-kind`, title: `${uid}-title` }
  const Link = linkComponent ?? 'a'
  const eventRow = item.kind === 'event'
  const titleSx = {
    display: 'block',
    fontFamily: fontFamilies.body,
    fontSize: 13.5,
    fontWeight: eventRow ? 600 : 700,
    lineHeight: 1.3,
    color: eventRow ? colors.textSecondary : colors.textPrimary,
  } as const
  const title = item.href ? (
    <Box
      component={Link as React.ElementType}
      href={item.href}
      id={ids.title}
      aria-labelledby={`${ids.when} ${ids.kind} ${ids.title}`}
      sx={{
        ...titleSx,
        textDecoration: 'none',
        '&::after': { content: '""', position: 'absolute', inset: 0, zIndex: 1 },
        '&:focus-visible': { outline: 'none' },
        '&:focus-visible::after': { outline: `2px solid ${colors.greenDark}`, outlineOffset: -2 },
      }}
    >
      {item.title}
    </Box>
  ) : (
    <Box id={ids.title} sx={titleSx}>
      {item.title}
    </Box>
  )
  return (
    <Box
      component="li"
      data-kind={item.kind}
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.base}px`,
        minHeight: 48,
        boxSizing: 'border-box',
        p: phone ? `${spacing.md}px ${spacing.basePlus}px` : `${spacing.md}px ${spacing.lgPlus}px`,
      }}
    >
      <Box id={ids.when} sx={{ flex: 'none', width: phone ? 56 : 66, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1.3, color: TIME[item.kind] }}>
        {item.when}
      </Box>
      <Box id={ids.kind} sx={visuallyHidden}>
        {`, ${KIND_TEXT[item.kind]}, `}
      </Box>
      <Box aria-hidden="true" data-testid="agenda-rail" sx={{ flex: 'none', alignSelf: 'stretch', width: 2, m: `-${spacing.md}px 0`, bgcolor: RAIL[item.kind] }} />
      {item.lead && <Lead lead={item.lead} />}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {title}
        {item.detail && (
          <Box sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>{item.detail}</Box>
        )}
      </Box>
      {item.action && !phone && <Box sx={{ position: 'relative', zIndex: 2, flex: 'none', display: 'inline-flex' }}>{item.action}</Box>}
    </Box>
  )
}

function NowLine({ label }: { label: string }) {
  return (
    <Box
      role="separator"
      aria-label={label}
      data-testid="agenda-now"
      sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, p: `${spacing.xs}px ${spacing.lgPlus}px` }}
    >
      <Box aria-hidden="true" sx={{ fontFamily: fontFamilies.heading, fontSize: 11.5, fontWeight: 800, lineHeight: 1, color: colors.error, whiteSpace: 'nowrap' }}>
        {label}
      </Box>
      <Box aria-hidden="true" sx={{ flex: 1, height: 2, bgcolor: colors.error, opacity: 0.8 }} />
    </Box>
  )
}
function Group({ group, phone, linkComponent }: { group: AgendaGroup; phone: boolean; linkComponent?: AgendaListProps['linkComponent'] }) {
  const headingId = useId()
  const overdue = group.tone === 'overdue'
  const nowAt = group.nowBeforeItemId ? group.items.findIndex((i) => i.id === group.nowBeforeItemId) : -1
  const before = nowAt >= 0 ? group.items.slice(0, nowAt) : group.items
  const after = nowAt >= 0 ? group.items.slice(nowAt) : []
  return (
    <Box component="section" aria-labelledby={headingId}>
      <Box
        component="h3"
        id={headingId}
        sx={{
          m: 0,
          p: `${spacing.base}px ${spacing.lgPlus}px ${spacing.xs}px`,
          fontFamily: textStyles.eyebrow.fontFamily,
          fontSize: textStyles.eyebrow.fontSize,
          fontWeight: textStyles.eyebrow.fontWeight,
          lineHeight: textStyles.eyebrow.lineHeight,
          letterSpacing: textStyles.eyebrow.letterSpacing,
          textTransform: 'uppercase',
          color: overdue ? colors.errorDark : colors.textSecondary,
        }}
      >
        {group.label}
      </Box>
      {before.length > 0 && (
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {before.map((item) => (
            <Row key={item.id} item={item} phone={phone} linkComponent={linkComponent} />
          ))}
        </Box>
      )}
      {nowAt >= 0 && <NowLine label={group.nowLabel ?? 'Now'} />}
      {after.length > 0 && (
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {after.map((item) => (
            <Row key={item.id} item={item} phone={phone} linkComponent={linkComponent} />
          ))}
        </Box>
      )}
    </Box>
  )
}

/**
 * The day as a list by time: tasks for the seller and things that happen without them, each with its time, a
 * coloured rail, a picture, a title and a line, grouped by day, with a Now line between past and future. Times
 * and the position of the Now line come from the caller: there is no clock inside.
 */
export function AgendaList({ groups, footer, density = 'laptop', label, linkComponent, sx }: AgendaListProps) {
  const phone = density === 'phone'
  return (
    <Box role="region" aria-label={label} sx={[{ fontFamily: fontFamilies.body }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {groups.map((g) => (
        <Group key={g.id} group={g} phone={phone} linkComponent={linkComponent} />
      ))}
      {footer && (
        <Box sx={{ p: `11px ${spacing.lgPlus}px`, borderTop: `1px solid ${colors.divider}`, fontSize: 12.5, fontWeight: 600, lineHeight: 1.4, color: colors.textSecondary }}>
          {footer}
        </Box>
      )}
    </Box>
  )
}

export default AgendaList