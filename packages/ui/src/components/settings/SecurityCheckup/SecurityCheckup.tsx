/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SecurityCheckupProps } from './SecurityCheckup.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const STATE = { good: colors.greenDark, attention: colors.warningDark, neutral: colors.textSecondary } as const

/** The security page: a summary of how protected the account is and rows that open, each with its state as text and its action. */
export function SecurityCheckup({ summary, rows, defaultOpenId, linkComponent }: SecurityCheckupProps) {
  const [openId, setOpenId] = useState<string | undefined>(defaultOpenId)
  const Link = (linkComponent ?? 'a') as React.ElementType
  const good = summary.tone === 'good'
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.lg}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box role="status" data-tone={summary.tone} sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start', p: `${spacing.lg}px`, borderRadius: `${radius.xl}px`, bgcolor: good ? colors.successLight : colors.warningLight }}>
        <MaterialSymbol name={good ? 'verified_user' : 'gpp_maybe'} size={28} color={good ? colors.greenDark : colors.warningDark} filled />
        <Box><Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{summary.title}</Box><Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{summary.text}</Box></Box>
      </Box>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
        {rows.map((r) => {
          const open = openId === r.id
          const actionSx = { display: 'inline-flex', alignItems: 'center', minHeight: 44, px: `${spacing.base}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', textDecoration: 'none', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring } as const
          return (
            <Box component="li" key={r.id} sx={{ borderRadius: `${radius.xl}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.xs}px ${spacing.base}px ${spacing.xs}px ${spacing.lg}px` }}>
                <Box component="h3" sx={{ m: 0, flex: 1, minWidth: 0 }}>
                  <Box component="button" type="button" aria-expanded={open} aria-controls={`sec-${r.id}`} onClick={() => setOpenId(open ? undefined : r.id)} sx={{ boxSizing: 'border-box', width: '100%', minHeight: 56, display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', textAlign: 'start', color: 'inherit', font: 'inherit', '&:focus-visible': ring }}>
                    <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                      <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md }}>{r.title}</Box>
                      <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.base, color: STATE[r.tone ?? 'neutral'], fontWeight: r.tone === 'attention' ? 700 : 400 }}>{r.state}</Box>
                    </Box>
                    <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={24} />
                  </Box>
                </Box>
                {r.action.href ? <Box component={Link} href={r.action.href} onClick={r.action.onClick} sx={actionSx}>{r.action.label}</Box> : <Box component="button" type="button" onClick={r.action.onClick} sx={actionSx}>{r.action.label}</Box>}
              </Box>
              {open ? <Box id={`sec-${r.id}`} sx={{ p: `${spacing.base}px ${spacing.lg}px ${spacing.lg}px`, borderTop: `1px solid ${colors.divider}` }}>{r.children}</Box> : null}
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}
