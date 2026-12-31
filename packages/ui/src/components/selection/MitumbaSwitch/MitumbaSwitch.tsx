import React, { useId } from 'react'
import Box from '@mui/material/Box'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import { tokens } from '@mitumba/tokens'
import type { SxProps, Theme } from '@mui/material/styles'
import type { MitumbaSwitchProps } from './MitumbaSwitch.types'

/** The knob shadow of the compact switch. No token: plain value from the design. */
const SM_KNOB_SHADOW = '0 1px 2px rgba(0,0,0,.2)'

/** Overrides that turn the 44 x 24 switch into the 40 x 24 compact one (18 px knob, green deep when on). */
const compactSx: SxProps<Theme> = {
  width: 40,
  height: 24,
  transition: 'none',
  '& .MuiSwitch-track': {
    boxSizing: 'border-box',
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.colors.border,
    border: `1px solid ${tokens.colors.controlBorder}`,
    opacity: 1,
    transition: 'background-color 200ms ease',
    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  },
  '& .MuiSwitch-switchBase': {
    padding: '3px',
    transitionDuration: '200ms',
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
    color: tokens.colors.white,
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: tokens.colors.white,
      '& + .MuiSwitch-track': { backgroundColor: tokens.colors.greenDark, opacity: 1, border: 0 },
      '&.Mui-disabled + .MuiSwitch-track': { backgroundColor: tokens.colors.backgroundSunken, opacity: 1 },
    },
    '&.Mui-disabled': { color: tokens.colors.white },
    '&.Mui-disabled .MuiSwitch-thumb': { color: tokens.colors.white },
    '&.Mui-focusVisible .MuiSwitch-thumb': { color: tokens.colors.white, border: 0 },
    '&.Mui-focusVisible + .MuiSwitch-track': {
      outline: `2px solid ${tokens.colors.greenDark}`,
      outlineOffset: 2,
    },
    '&.Mui-disabled + .MuiSwitch-track': { backgroundColor: tokens.colors.backgroundSunken, opacity: 1, borderColor: tokens.colors.backgroundSunken },
  },
  '& .MuiSwitch-thumb': {
    width: 18,
    height: 18,
    boxShadow: SM_KNOB_SHADOW,
    transition: 'none',
  },
  '&:hover .MuiSwitch-track': { backgroundColor: tokens.colors.border },
  '&:hover .Mui-checked + .MuiSwitch-track': { backgroundColor: tokens.colors.greenDark },
  '&:hover .Mui-disabled + .MuiSwitch-track': { backgroundColor: tokens.colors.backgroundSunken },
  '&:active .MuiSwitch-thumb': { width: 18 },
}

/** The 48 x 28 switch the marketplace redesign draws: 22 px knob 3 px in, deep green when on, a disabled switch at half strength. */
const largeSx: SxProps<Theme> = {
  width: 48,
  height: 28,
  transition: 'none',
  '& .MuiSwitch-track': { borderRadius: 14, backgroundColor: tokens.colors.border, opacity: 1, transition: 'background-color 200ms ease' },
  '& .MuiSwitch-switchBase': {
    padding: '3px',
    transitionDuration: '200ms',
    color: tokens.colors.white,
    '&.Mui-checked': {
      transform: 'translateX(20px)',
      color: tokens.colors.white,
      '& + .MuiSwitch-track': { backgroundColor: tokens.colors.greenDark, opacity: 1, border: 0 },
      '&.Mui-disabled + .MuiSwitch-track': { opacity: 0.5 },
    },
    '&.Mui-disabled .MuiSwitch-thumb': { color: tokens.colors.white },
    '&.Mui-disabled + .MuiSwitch-track': { opacity: 0.5 },
    '&.Mui-focusVisible .MuiSwitch-thumb': { color: tokens.colors.white, border: 0 },
    '&.Mui-focusVisible + .MuiSwitch-track': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 },
  },
  '& .MuiSwitch-thumb': { width: 22, height: 22, boxShadow: '0 1px 3px rgba(0,0,0,.3)', transition: 'none' },
  '&:hover .MuiSwitch-track': { backgroundColor: tokens.colors.border },
  '&:hover .Mui-checked + .MuiSwitch-track': { backgroundColor: tokens.colors.greenDark },
  '&:active .MuiSwitch-thumb': { width: 22 },
}

/**
 * Premium "Living" Switch primitive with smooth handle physics.
 * Fulfills the "Selections" design benchmark with custom track and bounce animations.
 * `size="sm"` is the 40 x 24 switch of the seller console, `size="lg"` the 48 x 28 one of the marketplace; `description` and `placement` put it
 * beside a bold title and a line, or at the right of a settings row.
 */
export function MitumbaSwitch({
  on,
  onChange,
  label,
  ariaLabel,
  size = 'md',
  description,
  placement,
  titleVariant = 'row',
  disabled = false,
  sx,
}: MitumbaSwitchProps) {
  const descriptionId = useId()
  const titleId = useId()
  const compact = size === 'sm'
  const large = size === 'lg'
  const sxList = Array.isArray(sx) ? sx : [sx]
  const withText = Boolean(label) && (Boolean(description) || placement !== undefined || compact)

  const handleToggle = (newValue: boolean) => {
    if (disabled) return
    onChange?.(newValue)
  }

  const inputProps: Record<string, string> = {}
  if (!label && ariaLabel) inputProps['aria-label'] = ariaLabel
  if (withText) inputProps['aria-labelledby'] = titleId
  if (withText && description) inputProps['aria-describedby'] = descriptionId

  const toggle = (
    <Switch
      checked={on}
      disabled={disabled}
      onChange={(e) => handleToggle(e.target.checked)}
      slotProps={Object.keys(inputProps).length > 0 ? { input: inputProps } : undefined}
      disableRipple
      sx={[
        {
          width: 44,
          height: 24,
          padding: 0,
          display: 'flex',
          flexShrink: 0,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          
          '& .MuiSwitch-switchBase': {
            padding: 2,
            transitionDuration: '300ms',
            '&.Mui-checked': {
              transform: 'translateX(20px)',
              color: tokens.colors.white,
              '& + .MuiSwitch-track': {
                backgroundColor: tokens.colors.green,
                opacity: 1,
                border: 0,
              },
              '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.5,
              },
            },
            '&.Mui-focusVisible .MuiSwitch-thumb': {
              color: tokens.colors.green,
              border: `6px solid ${tokens.colors.white}`,
            },
            '&.Mui-disabled .MuiSwitch-thumb': {
              color: tokens.colors.divider,
            },
          },
          
          '& .MuiSwitch-thumb': {
            boxSizing: 'border-box',
            width: 20,
            height: 20,
            boxShadow: tokens.shadows.card,
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)', // Bounce effect
          },
          
          '& .MuiSwitch-track': {
            borderRadius: 24 / 2,
            backgroundColor: tokens.colors.divider,
            opacity: 1,
            transition: 'background-color 300ms cubic-bezier(0.4, 0, 0.2, 1)',
          },

          '&:hover': {
            '& .MuiSwitch-track': {
              backgroundColor: tokens.colors.textDisabled,
            }
          },

          '&:active': {
            '& .MuiSwitch-thumb': {
              width: 24, // Handle stretch on active
            },
          }
        },
        ...(compact ? [compactSx] : []),
        ...(large ? [largeSx] : []),
        ...(withText ? [] : sxList),
      ]}
    />
  )

  if (!label) return toggle

  if (withText) {
    const atEnd = placement === 'end'
    return (
      <Box
        component="label"
        sx={[
          {
            display: 'flex',
            alignItems: atEnd ? 'center' : 'flex-start',
            justifyContent: atEnd ? 'space-between' : 'flex-start',
            flexDirection: atEnd ? 'row-reverse' : 'row',
            gap: tokens.spacing.base,
            minHeight: 48,
            boxSizing: 'border-box',
            cursor: disabled ? 'not-allowed' : 'pointer',
            width: atEnd ? '100%' : 'auto',
            userSelect: 'none',
          },
          ...sxList,
        ]}
      >
        <Box sx={{ mt: atEnd ? 0 : '1px', display: 'flex', flexShrink: 0 }}>{toggle}</Box>
        <Box sx={{ minWidth: 0, flex: atEnd ? 1 : undefined }}>
          <Box
            component="span"
            id={titleId}
            sx={{
              display: 'block',
              ...(large
                ? { fontFamily: tokens.typography.fontFamilies.heading, fontSize: titleVariant === 'heading' ? 17 : 15, fontWeight: titleVariant === 'heading' ? 800 : 700, lineHeight: 1.25 }
                : { fontSize: atEnd ? 14 : 13.5, fontWeight: 700, lineHeight: atEnd ? 1.25 : 1.3 }),
              color: disabled ? tokens.colors.disabledText : tokens.colors.textPrimary,
            }}
          >
            {label}
          </Box>
          {description && (
            <Box
              component="span"
              id={descriptionId}
              sx={{
                display: 'block',
                fontSize: large ? 13.5 : 12.5,
                fontWeight: atEnd ? 500 : 400,
                lineHeight: atEnd ? 1.4 : 1.3,
                color: disabled ? tokens.colors.disabledText : tokens.colors.textSecondary,
              }}
            >
              {description}
            </Box>
          )}
        </Box>
      </Box>
    )
  }

  return (
    <FormControlLabel
      control={toggle}
      label={label}
      sx={{
        ml: 0,
        mr: 0,
        gap: tokens.spacing.sm,
        '& .MuiFormControlLabel-label': {
          fontSize: tokens.typography.fontSizes.base,
          fontWeight: 600,
          color: disabled ? tokens.colors.textDisabled : tokens.colors.textPrimary,
          userSelect: 'none',
        },
        '&.Mui-disabled': {
          cursor: 'not-allowed',
        }
      }}
    />
  )
}

export default MitumbaSwitch
