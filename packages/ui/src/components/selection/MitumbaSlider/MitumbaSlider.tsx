import React from 'react'
import Slider from '@mui/material/Slider'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { tokens } from '@mitumba/tokens'
import { MeterSlider } from './MeterSlider'
import type { MitumbaSliderProps } from './MitumbaSlider.types'

/**
 * Premium "Living" Slider primitive with drag-compression physics.
 * Fulfills the "Selections" design benchmark with custom handles and high-contrast focus.
 */
export function MitumbaSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  disabled = false,
  showTooltip = true,
  reference,
  zones = false,
  look = 'default',
  valueText,
  'aria-label': ariaLabel,
  sx,
}: MitumbaSliderProps) {
  if (look === 'meter' && typeof value === 'number') {
    return <MeterSlider value={value} onChange={onChange} min={min} max={max} step={step} disabled={disabled} reference={reference} zones={zones} valueText={valueText} aria-label={ariaLabel ?? label} />
  }
  const filterLook = look === 'filter'
  return (
    <Box sx={{ width: '100%', pt: label ? 1 : 0 }}>
      {label && (
        <Typography
          variant="caption"
          sx={{
            mb: 1.5,
            display: 'block',
            fontWeight: 700,
            color: tokens.colors.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {label}
        </Typography>
      )}
      
      <Slider
        value={value}
        onChange={(_, newValue) => onChange(newValue as number | number[])}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        valueLabelDisplay={showTooltip && !filterLook ? 'auto' : 'off'}
        aria-label={ariaLabel}
        getAriaValueText={valueText ? (v) => valueText(v) : undefined}
        sx={[
          {
            height: 6,
            color: tokens.colors.green,
            padding: '13px 0',
            
            '& .MuiSlider-thumb': {
              height: 20,
              width: 20,
              backgroundColor: tokens.colors.white,
              border: `2px solid ${tokens.colors.green}`,
              boxShadow: tokens.shadows.card,
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)', // Spring transition
              
              '&:hover, &.Mui-focusVisible': {
                boxShadow: tokens.shadows.focus,
                transform: 'scale(1.2) translateY(-2px)',
              },
              
              '&.Mui-active': {
                width: 24, // Compression/Stretch effect
                boxShadow: tokens.shadows.deep,
                transform: 'scale(1.1)',
              },
            },
            
            '& .MuiSlider-track': {
              height: 6,
              borderRadius: 3,
            },
            
            '& .MuiSlider-rail': {
              height: 6,
              borderRadius: 3,
              opacity: 0.2,
              backgroundColor: tokens.colors.divider,
            },
            
            '& .MuiSlider-valueLabel': {
              lineHeight: 1.2,
              fontSize: 10,
              fontWeight: 800,
              background: 'unset',
              padding: 0,
              width: 28,
              height: 28,
              borderRadius: '50% 50% 50% 0',
              backgroundColor: tokens.colors.green,
              transformOrigin: 'bottom left',
              transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
              '&::before': { display: 'none' },
              '&.MuiSlider-valueLabelOpen': {
                transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
              },
              '& > *': {
                transform: 'rotate(45deg)',
              },
            },

            '&.Mui-disabled': {
              color: tokens.colors.divider,
              '& .MuiSlider-thumb': {
                borderColor: tokens.colors.divider,
              },
            },
          },
          filterLook && {
            height: 4,
            color: tokens.colors.greenDark,
            padding: '12px 0',
            '& .MuiSlider-thumb': { height: 24, width: 24, boxShadow: 'none', transition: 'none', '&:hover, &.Mui-focusVisible, &.Mui-active': { boxShadow: 'none', transform: 'none', width: 24 }, '&.Mui-focusVisible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px' } },
            '& .MuiSlider-thumb::before': { display: 'none' },
            '& .MuiSlider-track': { height: 4, border: 'none', borderRadius: 2 },
            // The design's rail, #EAEAE7: no token covers it.
            '& .MuiSlider-rail': { height: 4, borderRadius: 2, opacity: 1, backgroundColor: '#EAEAE7' },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      />
    </Box>
  )
}

export default MitumbaSlider
