/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { PHONE_QUERY, bodyFont, focusRing, heading, linkAttrs } from '../internal/shared'
import type { FooterSection, SectionTabsFooterProps } from './SectionTabsFooter.types'

const { colors, spacing, typography } = tokens

const linkSx = {
  display: 'block', fontSize: typography.fontSizes.base, lineHeight: '30px', color: colors.textPrimary, opacity: 0.85, textDecoration: 'none', whiteSpace: 'nowrap',
  '&:hover': { textDecoration: 'underline' }, '&:focus-visible': focusRing,
} as const

function Links({ section, linkComponent, phone }: { section: FooterSection; linkComponent?: React.ElementType; phone?: boolean }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', ...(phone ? { pb: `${spacing.md}px` } : {}) }}>
      {section.links.map((link) => (
        <Box component="li" key={link.href + link.label}>
          <Box {...linkAttrs(link.href, linkComponent)} sx={{ ...linkSx, ...(phone ? { lineHeight: '44px' } : {}) }}>{link.label}</Box>
        </Box>
      ))}
    </Box>
  )
}

function Row({ section, open, onToggle, linkComponent }: { section: FooterSection; open: boolean; onToggle: () => void; linkComponent?: React.ElementType }) {
  const id = useId()
  return (
    <Box sx={{ borderBottom: `1px solid ${colors.divider}` }}>
      <Box component="h2" sx={{ m: 0 }}>
        <Box
          component="button"
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          sx={{ boxSizing: 'border-box', width: '100%', minHeight: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, color: colors.textPrimary, textAlign: 'start', '&:focus-visible': focusRing }}
        >
          {section.label}
          <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={22} />
        </Box>
      </Box>
      <Box id={id} hidden={!open}>{open ? <Links section={section} linkComponent={linkComponent} phone /> : null}</Box>
    </Box>
  )
}

/**
 * The chosen footer (family F): four light link columns on a laptop, accordion rows on a phone, then the market pill and the legal row.
 * Links are plain anchors. The export keeps the name the request gave it; the sections are columns, not tabs.
 */
export function SectionTabsFooter({ brand, sections, market, legal, defaultOpenIds = [], linkComponent, label }: SectionTabsFooterProps) {
  const phone = useMediaQuery(PHONE_QUERY)
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds)
  const toggle = (id: string) => setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  const legalRow = <Box sx={{ fontSize: typography.fontSizes.smPlus, opacity: 0.8 }}>{legal}</Box>

  if (phone) {
    return (
      <Box component="footer" sx={{ boxSizing: 'border-box', bgcolor: colors.surface, color: colors.textPrimary, fontFamily: bodyFont, borderTop: `1px solid ${colors.divider}`, px: `${spacing.lg}px`, pt: `${spacing.xl}px`, pb: `${spacing.xxl}px` }}>
        {brand}
        <Box component="nav" aria-label={label} sx={{ mt: `${spacing.base}px` }}>
          {sections.map((s) => <Row key={s.id} section={s} open={openIds.includes(s.id)} onToggle={() => toggle(s.id)} linkComponent={linkComponent} />)}
        </Box>
        <Box sx={{ mt: `${spacing.lg}px`, mb: `${spacing.base}px` }}>{market}</Box>
        {legalRow}
      </Box>
    )
  }
  return (
    <Box component="footer" sx={{ boxSizing: 'border-box', bgcolor: colors.surface, color: colors.textPrimary, fontFamily: bodyFont, borderTop: `1px solid ${colors.divider}`, px: `${spacing.xxxlPlus}px`, pt: `${spacing.xxxl + 4}px`, pb: `${spacing.xl}px` }}>
      <Box sx={{ display: 'flex', gap: `${spacing.giant}px` }}>
        {brand}
        <Box component="nav" aria-label={label} sx={{ display: 'flex', flex: 1, columnGap: '72px' }}>
          {sections.map((s) => (
            <Box key={s.id} sx={{ minWidth: 0 }}>
              <Box component="h2" sx={{ m: 0, mb: `${spacing.mdPlus}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{s.label}</Box>
              <Links section={s} linkComponent={linkComponent} />
            </Box>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: `${spacing.xl}px`, pt: `${spacing.lg}px`, borderTop: `1px solid ${colors.divider}` }}>
        {legalRow}
        {market}
      </Box>
    </Box>
  )
}
