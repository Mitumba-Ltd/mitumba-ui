/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SecurityCheckupProps, SecurityRow } from './SecurityCheckup.types'

const { colors, radius, shadows, typography } = tokens
const { heading, body } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '-2px' } as const
const ellipsis = { display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } as const

function Line({ icon, attention, title, text, chevron, h }: { icon: string; attention?: boolean; title: string; text?: string; chevron: React.ReactNode; h: number }) {
  return (
    <>
      <Box component="span" aria-hidden sx={{ width: 44, height: 44, flex: 'none', borderRadius: `${radius.lg}px`, display: 'grid', placeItems: 'center', bgcolor: attention ? colors.warningLight : colors.greenLight, color: attention ? colors.warningDark : colors.greenDark }}><MaterialSymbol name={icon} size={22} /></Box>
      <Box component="span" sx={{ flex: 1, minWidth: 0, textAlign: 'left', minHeight: h - 8, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Box component="span" sx={{ ...ellipsis, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, color: colors.textPrimary }}>{title}</Box>
        {text ? <Box component="span" sx={{ ...ellipsis, fontFamily: body, fontSize: '13.5px', lineHeight: 1.4, color: colors.textSecondary }}>{text}</Box> : null}
      </Box>
      {chevron}
    </>
  )
}

/** The security page ("Security checkup"): a summary card with the account's state and one next step, then a separate list of rows (passkeys, second factor, devices, password) that open. */
export function SecurityCheckup({ summary, nextStep, rows, defaultOpenId, linkComponent }: SecurityCheckupProps) {
  const [open, setOpen] = useState<string | undefined>(defaultOpenId)
  const Link = (linkComponent ?? 'a') as React.ElementType
  const reset = { m: 0, p: '4px 0', border: 0, bgcolor: 'transparent', width: '100%', font: 'inherit', textDecoration: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', boxSizing: 'border-box', '&:focus-visible': ring } as const
  const chev = (name = 'chevron_right') => <Box component="span" sx={{ color: colors.textSecondary, display: 'inline-flex' }}><MaterialSymbol name={name} size={22} /></Box>
  const go = (href?: string, onClick?: () => void) => (href ? { component: Link, href, onClick } : { component: 'button', type: 'button', onClick })
  const row = (r: SecurityRow, last: boolean) => {
    const href = r.href ?? r.action?.href
    const onClick = r.onClick ?? r.action?.onClick
    const line = (c: React.ReactNode) => <Line icon={r.icon ?? 'shield'} attention={r.tone === 'attention'} title={r.title} text={r.state} chevron={c} h={64} />
    const isOpen = open === r.id
    return (
      <Box component="li" key={r.id} sx={{ borderBottom: last ? 0 : `1px solid ${colors.divider}` }}>
        {r.children ? (
          <>
            <Box component="button" type="button" aria-expanded={isOpen} aria-controls={`sec-${r.id}`} onClick={() => setOpen(isOpen ? undefined : r.id)} sx={{ ...reset, minHeight: 64 }}>{line(chev(isOpen ? 'expand_less' : 'expand_more'))}</Box>
            {isOpen ? <Box id={`sec-${r.id}`} sx={{ p: '4px 0 16px 58px', fontSize: typography.fontSizes.base }}>{r.children}</Box> : null}
          </>
        ) : <Box {...go(href, onClick)} sx={{ ...reset, minHeight: 64 }}>{line(chev())}</Box>}
      </Box>
    )
  }
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: '16px', md: '20px' }, fontFamily: body, color: colors.textPrimary }}>
      <Box component="section" aria-label={summary.title} data-tone={summary.tone} sx={{ bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, p: '20px', boxShadow: shadows.card }}>
        <Box sx={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <Box aria-hidden sx={{ width: 56, height: 56, flex: 'none', borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: summary.tone === 'good' ? colors.greenLight : colors.warningLight, color: summary.tone === 'good' ? colors.greenDark : colors.warningDark }}><MaterialSymbol name={summary.icon ?? (summary.tone === 'good' ? 'verified_user' : 'gpp_maybe')} size={30} filled /></Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, letterSpacing: '-0.2px', lineHeight: 1.25 }}>{summary.title}</Box>
            <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{summary.text}</Box>
          </Box>
        </Box>
        {nextStep ? <Box sx={{ mt: '12px' }}><Box {...go(nextStep.href, nextStep.onClick)} sx={{ ...reset, minHeight: 60 }}><Line icon={nextStep.icon ?? 'priority_high'} attention title={nextStep.title} text={nextStep.text} chevron={chev()} h={60} /></Box></Box> : null}
      </Box>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, overflow: 'hidden' }}>
        {rows.map((r, i) => row(r, i === rows.length - 1))}
      </Box>
    </Box>
  )
}
