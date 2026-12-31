import React from 'react'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { MitumbaTabOption, MitumbaTabsProps } from './MitumbaTabs.types'

function tabLabel(tab: MitumbaTabOption, countSx?: Record<string, unknown>) {
  if (tab.count === undefined) return tab.label
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
      {tab.label}
      <Box component="span" aria-hidden className="MitumbaTabs-count" sx={countSx}>
        {tab.count}
      </Box>
    </Box>
  )
}

function accessibleName(tab: MitumbaTabOption): string | undefined {
  return tab.count === undefined ? undefined : `${tab.label}, ${tab.count}`
}

/**
 * The console look: underline tabs with counts over a list or a form.
 * Plain dimensions the design draws and no token covers: the 3 px indicator and its 3 px corners, the 7 px label-to-count gap.
 */
function ConsoleTabs({ value, onChange, tabs, sx, font = 'body' }: MitumbaTabsProps) {
  const { colors, spacing, radius } = tokens
  return (
    <Box sx={[{ width: '100%', borderBottom: `1px solid ${colors.divider}` }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Tabs
        value={value}
        onChange={(_, newValue) => onChange(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          minHeight: 44,
          overflow: 'visible',
          '& .MuiTabs-scroller': { pt: '2px', mt: '-2px', pb: '2px', mb: '-2px' },
          '& .MuiTabs-indicator': { display: 'none' },
          '& .MuiTabs-flexContainer': { gap: `${spacing.xs}px` },
        }}
      >
        {tabs.map((tab) => (
          <Tab
            key={tab.value}
            label={tabLabel(tab, { fontSize: 12, fontWeight: 700, lineHeight: 1, color: colors.textSecondary })}
            aria-label={accessibleName(tab)}
            value={tab.value}
            icon={tab.icon as React.ReactElement}
            iconPosition="start"
            disabled={tab.disabled}
            disableRipple
            sx={{
              position: 'relative',
              minHeight: 44,
              height: 44,
              minWidth: 0,
              px: `${spacing.basePlus}px`,
              py: 0,
              textTransform: 'none',
              fontFamily: font === 'heading' ? tokens.typography.fontFamilies.heading : tokens.typography.fontFamilies.body,
              fontWeight: 600,
              fontSize: font === 'heading' ? 15 : 14,
              lineHeight: 1,
              color: colors.textSecondary,
              overflow: 'visible',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                right: 0,
                top: '-2px',
                bottom: '-2px',
              },
              '&:hover': { color: colors.textPrimary },
              '&.Mui-selected': {
                color: colors.greenDark,
                fontWeight: 700,
                '& .MitumbaTabs-count': { color: colors.greenDark },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  left: `${spacing.mdPlus}px`,
                  right: `${spacing.mdPlus}px`,
                  bottom: '-1px',
                  height: 3,
                  borderRadius: '3px 3px 0 0',
                  backgroundColor: colors.green,
                },
              },
              '&.Mui-focusVisible': {
                outline: `2px solid ${colors.greenDark}`,
                outlineOffset: '-2px',
                borderRadius: `${radius.md}px`,
              },
              '&.Mui-disabled': { opacity: 0.4 },
              '& .MuiTab-iconWrapper': { marginRight: '8px !important', fontSize: 20 },
            }}
          />
        ))}
      </Tabs>
    </Box>
  )
}

/**
 * Premium "Living" Tabs primitive with tactile transitions.
 * Fulfills high-end navigation standards with Primary (Solid) and Secondary (Underline) variants,
 * and a Console variant (underline tabs with counts).
 */
export function MitumbaTabs({
  value,
  onChange,
  tabs,
  variant = 'primary',
  font,
  sx,
}: MitumbaTabsProps) {
  if (variant === 'console') return <ConsoleTabs value={value} onChange={onChange} tabs={tabs} sx={sx} font={font} />
  const isPrimary = variant === 'primary'

  return (
    <Box sx={[{ width: '100%' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Tabs
        value={value}
        onChange={(_, newValue) => onChange(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          minHeight: 44,
          '& .MuiTabs-indicator': {
            display: isPrimary ? 'none' : 'block',
            backgroundColor: tokens.colors.green,
            height: 3,
            borderRadius: '3px 3px 0 0',
          },
          '& .MuiTabs-flexContainer': {
            gap: isPrimary ? 1 : 4,
          }
        }}
      >
        {tabs.map((tab) => (
          <Tab
            key={tab.value}
            label={tabLabel(tab)}
            aria-label={accessibleName(tab)}
            value={tab.value}
            icon={tab.icon as React.ReactElement}
            iconPosition="start"
            disabled={tab.disabled}
            disableRipple
            sx={{
              minHeight: 44,
              textTransform: 'none',
              fontWeight: 700,
              fontSize: tokens.typography.fontSizes.base,
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              borderRadius: isPrimary ? `${tokens.radius.md}px` : 0,
              color: tokens.colors.textSecondary,
              px: isPrimary ? 3 : 1,
              
              '&:hover': {
                color: tokens.colors.textPrimary,
                transform: 'translateY(-1px)',
              },
              
              '&.Mui-selected': {
                color: isPrimary ? tokens.colors.white : tokens.colors.green,
                backgroundColor: isPrimary ? tokens.colors.green : 'transparent',
                boxShadow: isPrimary ? tokens.shadows.card : 'none',
              },

              '&.Mui-disabled': {
                opacity: 0.4,
              },

              // Icon styling
              '& .MuiTab-iconWrapper': {
                marginRight: '8px !important',
                fontSize: 20,
              }
            }}
          />
        ))}
      </Tabs>
    </Box>
  )
}

export default MitumbaTabs
