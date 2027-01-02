import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SemanticTitle } from '../../../internal/SemanticTitle'
import { focusRing } from '../../shell/internal/shared'
import { PillChip } from '../internal/PillChip'
import type { SearchDiscoverProps } from './SearchDiscover.types'

const { colors, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies

/**
 * The chosen search page with no query (`search-discover`): a heading, who-for tabs, a shelf of popular pieces under its own
 * heading, and recent searches as chips with Clear. The tabs are a real tab list; the shelf is the selected tab's panel.
 */
export function SearchDiscover({ title, titleLevel = 1, audiences, audience, onAudienceChange, audienceLabel, shelfTitle, children, recent, linkComponent }: SearchDiscoverProps) {
  const base = useId()
  const tabId = (id: string) => `${base}-tab-${id}`
  const panelId = `${base}-panel`
  const move = (event: React.KeyboardEvent, at: number) => {
    const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }
    const step = steps[event.key]
    if (!step) return
    event.preventDefault()
    const next = audiences[(at + step + audiences.length) % audiences.length]
    onAudienceChange(next.id)
    document.getElementById(tabId(next.id))?.focus()
  }
  const sectionTitle = { fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0, color: colors.textPrimary } as const

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.lg}px`, fontFamily: body, color: colors.textPrimary }}>
      <SemanticTitle titleLevel={titleLevel} fallbackComponent="h1" sx={{ fontFamily: heading, fontWeight: 800, fontSize: { xs: typography.fontSizes.xxl, md: typography.fontSizes.xxxl }, letterSpacing: '-0.2px', lineHeight: 1.25, m: 0 }}>{title}</SemanticTitle>
      <Box role="tablist" aria-label={audienceLabel} sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: { md: 'wrap' }, overflowX: { xs: 'auto', md: 'visible' }, mx: { xs: `-${spacing.lg}px`, md: 0 }, px: { xs: `${spacing.lg}px`, md: 0 }, '&:focus-visible': focusRing }}>
        {audiences.map((a, at) => (
          <Box key={a.id} onKeyDown={(event: React.KeyboardEvent) => move(event, at)} sx={{ display: 'contents' }}>
            <PillChip role="tab" id={tabId(a.id)} aria-controls={panelId} tabIndex={a.id === audience ? 0 : -1} label={a.label} selected={a.id === audience} onClick={() => onAudienceChange(a.id)} />
          </Box>
        ))}
      </Box>
      <Box component="section" id={panelId} role="tabpanel" aria-labelledby={tabId(audience)} sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.lg + spacing.basePlus}px` }}>
        <SemanticTitle titleLevel={2} sx={sectionTitle}>{shelfTitle}</SemanticTitle>
        {children}
      </Box>
      {recent && recent.items.length > 0 ? (
        <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: `${spacing.md}px` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px` }}>
            <SemanticTitle titleLevel={2} sx={sectionTitle}>{recent.title}</SemanticTitle>
            <Box component="button" type="button" onClick={recent.onClear} sx={{ border: 0, bgcolor: 'transparent', p: 0, minHeight: 44, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': focusRing }}>{recent.clearLabel}</Box>
          </Box>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
            {recent.items.map((item) => (
              <li key={item.id}><PillChip label={item.label} href={item.href} linkComponent={linkComponent} onClick={item.onSelect} /></li>
            ))}
          </Box>
        </Box>
      ) : null}
    </Box>
  )
}

export default SearchDiscover
