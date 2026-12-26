import React from 'react';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import type { MitumbaSliderProps } from './MitumbaSlider.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

/*
 * Plain values from the chosen design (seller restock, B family) with no token: the 44 px container, the 14 px track
 * offset, the 2 x 24 reference marker, the 4 px white ring and the thumb shadow 0 2px 6px rgba(0,0,0,.2). The
 * reference label is 11 px as drawn, under the 12 px floor.
 */
const THUMB_SHADOW = '0 2px 6px rgba(0, 0, 0, 0.2)';

interface MeterSliderProps extends Pick<MitumbaSliderProps, 'onChange' | 'min' | 'max' | 'step' | 'disabled' | 'reference' | 'zones' | 'valueText' | 'aria-label'> {
  value: number;
}

/** The `meter` look of MitumbaSlider: a thick track coloured around a reference, a reference marker and a ring thumb. */
export function MeterSlider({ value, onChange, min = 0, max = 100, step = 1, disabled = false, reference, zones = false, valueText, 'aria-label': ariaLabel }: MeterSliderProps) {
  const labelId = React.useId();
  const span = max - min || 1;
  const refPct = reference ? Math.max(0, Math.min(100, ((reference.value - min) / span) * 100)) : null;
  let rail: string = colors.backgroundSunken;
  if (!disabled && zones && refPct !== null) {
    rail = `linear-gradient(to right, ${colors.successBorder} 0%, ${colors.greenLight} ${refPct}%, ${colors.warningLight} ${refPct}%, ${colors.warningLight} 100%)`;
  } else if (!disabled) {
    rail = `linear-gradient(to right, ${colors.successBorder}, ${colors.greenLight})`;
  }
  return (
    <Box sx={{ position: 'relative', height: 44, m: `${spacing.xs}px 6px 0` }}>
      <Slider
        value={value}
        onChange={(_, v) => onChange(v as number)}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        track={false}
        valueLabelDisplay="off"
        aria-label={ariaLabel}
        slotProps={{ input: reference ? { 'aria-describedby': labelId } : {} }}
        onKeyDownCapture={(e: React.KeyboardEvent) => {
          // Page Up and Page Down move by 10 steps (MUI moves by a tenth of the range).
          if (disabled || (e.key !== 'PageUp' && e.key !== 'PageDown')) return;
          e.preventDefault();
          e.stopPropagation();
          const next = value + (e.key === 'PageUp' ? 10 : -10) * step;
          onChange(Math.max(min, Math.min(max, next)));
        }}
        getAriaValueText={valueText ? (v) => valueText(v) : undefined}
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 14,
          height: 8,
          p: '0 !important',
          color: colors.greenDark,
          '& .MuiSlider-rail': { height: 8, borderRadius: `${radius.xs}px`, opacity: 1, background: rail },
          '& .MuiSlider-thumb': {
            width: 20,
            height: 20,
            bgcolor: disabled ? colors.textTertiary : colors.greenDark,
            boxShadow: `0 0 0 4px ${colors.white}, ${THUMB_SHADOW}`,
            transition: 'none',
            '&::before': { display: 'none' },
            '&::after': { width: 48, height: 48, borderRadius: '50%' },
            '&:hover, &.Mui-focusVisible, &.Mui-active': { boxShadow: `0 0 0 4px ${colors.white}, ${THUMB_SHADOW}` },
            '&.Mui-focusVisible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 6 },
          },
        }}
      />
      {reference && refPct !== null && (
        <>
          <Box aria-hidden sx={{ position: 'absolute', left: `${refPct}%`, top: 6, width: 2, height: 24, ml: '-1px', bgcolor: colors.textPrimary, pointerEvents: 'none' }} />
          <Box id={labelId} component="span" sx={{ position: 'absolute', left: `${refPct}%`, top: 32, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontFamily: fontFamilies.body, fontSize: 11, fontWeight: 700, lineHeight: 1.2, color: colors.textPrimary, pointerEvents: 'none' }}>{reference.label}</Box>
        </>
      )}
    </Box>
  );
}

export default MeterSlider;
