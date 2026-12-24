import React, { Children } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { CountBadge } from '../StatusChip'
import type { BoardCardProps, BoardColumnProps, BoardProps } from './BoardColumn.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { fontFamilies } = typography

const visuallyHidden = { position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 } as const

/** Lanes side by side, one per holder. Scrolls sideways when wider than the page; lanes never wrap. */
export function Board({ label, children }: BoardProps) {
  return (
    <Box
      component="div"
      role="region"
      aria-label={label}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: `${spacing.lg}px`,
        overflowX: 'auto',
        // Page padding of the design: 22 px 28 px 0 (no 22 token).
        p: `22px ${spacing.xxlPlus}px 0`,
        boxSizing: 'border-box',
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '-2px' },
      }}
    >
      {children}
    </Box>
  )
}

/** One lane: a heading with a count and a stack of cards. */
export function BoardColumn({ title, count, countTone = 'soft', width = 228, hideWhenEmpty = true, emptyText, children, headingLevel = 2 }: BoardColumnProps) {
  const headingId = React.useId()
  const cards = Children.toArray(children)
  const empty = count === 0 || cards.length === 0
  if (empty && hideWhenEmpty) return null
  return (
    <Box component="section" aria-labelledby={headingId} sx={{ flex: 'none', width, display: 'grid', gap: `${spacing.mdPlus}px`, alignContent: 'start' }}>
      <Box
        component={`h${headingLevel}` as 'h2'}
        id={headingId}
        sx={{ m: 0, px: `${spacing.xs}px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.md}px`, fontFamily: fontFamilies.heading, fontSize: 14, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}
      >
        <span>{title}</span>
        <span aria-hidden>
          <CountBadge count={count} tone={countTone} showZero />
        </span>
        <Box component="span" sx={visuallyHidden}>{`, ${count}`}</Box>
      </Box>
      {empty ? (
        <Box sx={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', border: `1px dashed ${colors.border}`, borderRadius: `${radius.xl}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, color: colors.textSecondary }}>
          {emptyText}
        </Box>
      ) : (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: `${spacing.mdPlus}px` }}>
          {cards.map((card, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <li key={i}>{card}</li>
          ))}
        </Box>
      )}
    </Box>
  )
}

/** A card on a board: a photo, a title, a line, a status and a deadline. The whole card is one link. */
export function BoardCard({ href, linkComponent = 'a', photo, title, line, status, deadline, overdue = false }: BoardCardProps) {
  return (
    <Box
      component={linkComponent}
      href={href}
      sx={{
        display: 'block',
        boxSizing: 'border-box',
        p: `${spacing.base}px`,
        borderRadius: `${radius.xl}px`,
        backgroundColor: colors.white,
        border: `1px solid ${overdue ? colors.overdueBorder : colors.divider}`,
        boxShadow: shadows.cardSoft,
        color: 'inherit',
        textDecoration: 'none',
        '&:hover': { boxShadow: shadows.raised },
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
      }}
    >
      <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px` }}>
        {/* The 44 px photo with a 10 px radius is drawn as the design has it: 10 has no radius token. */}
        <Box
          component="span"
          aria-hidden={photo?.alt ? undefined : true}
          sx={{ flex: 'none', width: 44, height: 44, borderRadius: '10px', overflow: 'hidden', backgroundColor: colors.backgroundSunken, display: 'block' }}
        >
          {photo?.src && <Box component="img" src={photo.src} alt={photo.alt ?? ''} sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />}
        </Box>
        <Box component="span" sx={{ minWidth: 0, display: 'grid', gap: '3px' }}>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, color: colors.textPrimary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {title}
          </Box>
          {line && (
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {line}
            </Box>
          )}
        </Box>
      </Box>
      {status && <Box component="span" sx={{ display: 'block', mt: `${spacing.mdPlus}px` }}>{status}</Box>}
      {deadline && <Box component="span" sx={{ display: 'block', mt: `${spacing.md}px` }}>{deadline}</Box>}
    </Box>
  )
}

export default BoardColumn
