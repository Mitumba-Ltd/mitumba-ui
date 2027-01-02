/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing } from '../../shell/internal/shared'

const { colors, radius, sizes, typography } = tokens

export interface PillChipProps {
  label: string
  /** A Material Symbol before the label. */
  icon?: string
  selected?: boolean
  large?: boolean
  href?: string
  linkComponent?: React.ElementType
  onClick?: () => void
  role?: string
  id?: string
  'aria-controls'?: string
  tabIndex?: number
}

/** The pill of the chosen search and cart pages: 13 px bold, white with a grey outline, or solid green when selected. Internal. */
export function PillChip({ label, icon, selected, large, href, linkComponent, onClick, ...aria }: PillChipProps) {
  const height = large ? sizes.chipHeightLg : sizes.chipHeight
  const as = href ? { component: linkComponent ?? 'a', href } : { component: 'button', type: 'button' }
  const selectedProps = aria.role === 'tab' ? { 'aria-selected': Boolean(selected) } : {}
  return (
    <Box
      {...as}
      {...aria}
      {...selectedProps}
      onClick={onClick}
      sx={{
        boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', gap: '6px', flex: 'none', height, minHeight: height, px: '14px', m: 0, borderRadius: `${radius.full}px`, cursor: 'pointer', whiteSpace: 'nowrap', textDecoration: 'none',
        fontFamily: typography.fontFamilies.heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus,
        ...(selected ? { bgcolor: colors.greenDark, color: colors.textOnActionPrimary, border: 0 } : { bgcolor: colors.surface, color: colors.textPrimary, border: `1px solid ${colors.border}` }),
        '&:focus-visible': focusRing,
      }}
    >
      {icon ? <MaterialSymbol name={icon} size={18} /> : null}
      {label}
    </Box>
  )
}
