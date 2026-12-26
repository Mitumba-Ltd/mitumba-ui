import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { BlockerListProps } from './BlockerList.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: rows pad 10 px 12 px, titles are 13 px / 1.2 and hints 12 px at
 * line height 1.45, the gap between a title and its hint is 2 px.
 */

/** What stops an action: each blocker with a title, a hint and, when it can be resolved, a link. */
export function BlockerList({ blockers, heading, linkComponent = 'a' }: BlockerListProps) {
  const headingId = `blockers-${useId().replace(/:/g, '')}`
  return (
    <Box>
      {heading && (
        <Box id={headingId} component="p" sx={{ ...typography.textStyles.eyebrow, m: 0, mb: `${spacing.md}px`, color: colors.textSecondary }}>
          {heading}
        </Box>
      )}
      <Box component="ul" aria-labelledby={heading ? headingId : undefined} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: `${spacing.md}px` }}>
        {blockers.map((blocker) => {
          const linked = blocker.href != null
          const body = (
            <>
              <Box component="span" sx={{ display: 'inline-flex', flex: 'none', color: colors.warningText }}>
                <MaterialSymbol name={blocker.icon ?? 'error'} size={19} />
              </Box>
              <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '2px' }}>
                <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, lineHeight: 1.2, color: colors.textPrimary }}>
                  {blocker.title}
                </Box>
                {blocker.hint && (
                  <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, lineHeight: 1.45, color: colors.textSecondary }}>
                    {blocker.hint}
                  </Box>
                )}
              </Box>
              {linked && (
                <Box component="span" sx={{ display: 'inline-flex', flex: 'none', color: colors.textTertiary }}>
                  <MaterialSymbol name="chevron_right" size={20} />
                </Box>
              )}
            </>
          )
          const rowSx = {
            display: 'flex',
            alignItems: 'center',
            gap: `${spacing.base}px`,
            p: `${spacing.mdPlus}px ${spacing.base}px`,
            minHeight: 48,
            boxSizing: 'border-box',
            borderRadius: `${radius.lg}px`,
            bgcolor: colors.background,
            color: 'inherit',
            textDecoration: 'none',
          } as const
          return (
            <li key={blocker.id}>
              {linked ? (
                <Box
                  component={linkComponent}
                  href={blocker.href}
                  sx={{ ...rowSx, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}
                >
                  {body}
                </Box>
              ) : (
                <Box sx={rowSx}>{body}</Box>
              )}
            </li>
          )
        })}
      </Box>
    </Box>
  )
}

export default BlockerList
