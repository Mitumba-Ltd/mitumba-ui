import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { OptionalSectionProps } from './OptionalSection.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

// Values from the design kit where it differs from the nearest token: the title is 14.5 px
// (`textStyles.label` is 14), the description has line-height 1.3 (`textStyles.caption` is 1.4)
// and the two lines are 3 px apart (`xs` is 4).

/** A dashed row that opens a few optional fields. */
export function OptionalSection({ icon, title, description, open: openProp, defaultOpen = false, onOpenChange, children }: OptionalSectionProps) {
  const [inner, setInner] = useState(defaultOpen)
  const open = openProp ?? inner
  const id = useId()
  const regionId = `${id}-region`

  const toggle = () => {
    if (openProp === undefined) setInner(!open)
    onOpenChange?.(!open)
  }

  return (
    <Box
      sx={{
        borderRadius: `${radius.control}px`,
        border: `1px dashed ${colors.border}`,
        bgcolor: colors.surface,
      }}
    >
      <Box
        component="button"
        type="button"
        aria-expanded={open}
        aria-controls={regionId}
        onClick={toggle}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: `${spacing.base}px`,
          width: '100%',
          minHeight: 48,
          m: 0,
          py: `${spacing.basePlus}px`,
          px: `${spacing.lg}px`,
          boxSizing: 'border-box',
          border: 'none',
          borderRadius: `${radius.control}px`,
          bgcolor: 'transparent',
          textAlign: 'left',
          cursor: 'pointer',
          font: 'inherit',
          '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
        }}
      >
        <MaterialSymbol name={icon} size={22} color={colors.greenDark} />
        <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 14.5, fontWeight: 700, lineHeight: 1.2, color: colors.textPrimary }}>
            {title}
          </Box>
          <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, lineHeight: 1.3, color: colors.textSecondary }}>
            {description}
          </Box>
        </Box>
        <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={22} color={colors.textSecondary} />
      </Box>
      <Box
        id={regionId}
        role="region"
        aria-label={title}
        hidden={!open}
        sx={{ display: open ? 'grid' : 'none', gap: `${spacing.lg}px`, p: `${spacing.lg}px` }}
      >
        {children}
      </Box>
    </Box>
  )
}

export default OptionalSection
