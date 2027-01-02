import React from 'react'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MitumbaPrimaryButtonProps } from './MitumbaPrimaryButton.types'

const { colors, spacing, typography } = tokens
const buttonText = typography.textStyles.button

/** The kinds the console added. They always draw the pill look, in the 14 px console type. */
const CONSOLE_KINDS: readonly string[] = ['ghost', 'destructive', 'dangerOutline', 'greenOutline', 'onDark', 'onDarkSubtle']
const NEW_PILL_KINDS: readonly string[] = ['destructive', 'dangerOutline', 'greenOutline', 'onDark', 'onDarkSubtle']

// Plain values the console draws on a dark bar; no token covers them.
const ON_DARK_SUBTLE_FILL = 'rgba(255,255,255,0.14)'
const ON_DARK_SUBTLE_HOVER = 'rgba(255,255,255,0.22)'
const ON_DARK_SUBTLE_BORDER = 'rgba(255,255,255,0.4)'

interface PillLook {
  base: Record<string, string>
  hover: Record<string, string>
  focus: string
  spinnerOnLight: boolean
}

/** The hover fill: sunken while disabled, unchanged while busy, ctive otherwise. */
function hoverBackground(disabled: boolean, blocked: boolean, idle: string, active: string): string {
  if (disabled) return colors.backgroundSunken
  return blocked ? idle : active
}

function pillLook(variant: string, disabled: boolean, loading: boolean): PillLook {
  const blocked = disabled || loading
  const sunken = { backgroundColor: colors.backgroundSunken, color: colors.disabledText, border: '1px solid transparent' }
  switch (variant) {
    case 'greenDark': {
      let hoverFill: string = colors.greenDeep
      if (disabled) hoverFill = colors.backgroundSunken
      else if (loading) hoverFill = colors.greenDark
      return {
        base: { backgroundColor: disabled ? colors.backgroundSunken : colors.greenDark, color: disabled ? colors.disabledText : colors.white, border: 'none' },
        hover: { backgroundColor: hoverFill },
        focus: colors.greenDark,
        spinnerOnLight: false,
      }
    }
    case 'ghost':
      return {
        base: disabled ? sunken : { backgroundColor: 'transparent', color: colors.textPrimary, border: '1px solid transparent' },
        hover: { backgroundColor: hoverBackground(disabled, blocked, 'transparent', colors.background) },
        focus: colors.greenDark,
        spinnerOnLight: true,
      }
    case 'destructive':
      return {
        base: disabled ? sunken : { backgroundColor: colors.error, color: colors.white, border: 'none' },
        hover: { backgroundColor: hoverBackground(disabled, blocked, colors.error, colors.errorDark) },
        focus: colors.greenDark,
        spinnerOnLight: false,
      }
    case 'dangerOutline':
      return {
        base: disabled ? sunken : { backgroundColor: colors.white, color: colors.error, border: `1px solid ${colors.errorBorder}` },
        hover: { backgroundColor: hoverBackground(disabled, blocked, colors.white, colors.errorLight) },
        focus: colors.greenDark,
        spinnerOnLight: true,
      }
    case 'greenOutline':
      return {
        base: disabled ? sunken : { backgroundColor: 'transparent', color: colors.greenDark, border: `1.5px solid ${colors.greenDark}` },
        hover: { backgroundColor: hoverBackground(disabled, blocked, 'transparent', colors.greenLight) },
        focus: colors.greenDark,
        spinnerOnLight: true,
      }
    case 'onDark':
      return {
        base: disabled ? sunken : { backgroundColor: colors.white, color: colors.greenDark, border: 'none' },
        hover: { backgroundColor: hoverBackground(disabled, blocked, colors.white, colors.greenLight) },
        focus: colors.white,
        spinnerOnLight: true,
      }
    case 'onDarkSubtle':
      return {
        base: { backgroundColor: ON_DARK_SUBTLE_FILL, color: colors.white, border: `1px solid ${ON_DARK_SUBTLE_BORDER}`, opacity: disabled ? '0.5' : '1' },
        hover: { backgroundColor: blocked ? ON_DARK_SUBTLE_FILL : ON_DARK_SUBTLE_HOVER },
        focus: colors.white,
        spinnerOnLight: false,
      }
    default:
      // The second pill: white with a border.
      return {
        base: { backgroundColor: colors.white, color: disabled ? colors.disabledText : colors.textPrimary, border: `1px solid ${colors.border}` },
        hover: { backgroundColor: blocked ? colors.white : colors.background },
        focus: colors.greenDark,
        spinnerOnLight: true,
      }
  }
}

/** The 20 px busy ring of the pill look: a 3 px track and one coloured arc. Static under reduced motion. */
function PillSpinner({ onLight }: { onLight: boolean }) {
  return (
    <Box
      component="span"
      aria-hidden
      data-testid="pill-spinner"
      sx={{
        display: 'inline-block',
        flex: 'none',
        width: 20,
        height: 20,
        borderRadius: '50%',
        boxSizing: 'border-box',
        border: `3px solid ${onLight ? colors.greenLight : alpha(colors.white, 0.35)}`,
        borderTopColor: onLight ? colors.greenDark : colors.white,
        transform: 'rotate(40deg)',
        animation: 'mitumba-pill-spin 0.8s linear infinite',
        '@keyframes mitumba-pill-spin': {
          from: { transform: 'rotate(40deg)' },
          to: { transform: 'rotate(400deg)' },
        },
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    />
  )
}

/**
 * Premium "Living" Button primitive with tactile interaction and precision scaling.
 * Fulfills the 32/42/52 height standard and incorporates benchmark spring physics.
 *
 * `variant="greenDark"`, or any `height`, draws the pill look instead: a full pill at 52, 48, 44 or 42 px.
 */
export function MitumbaPrimaryButton({
  label,
  onClick,
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  size = 'medium',
  variant = 'primary',
  height,
  density = 'default',
  startIcon,
  type = 'button',
  href,
  'aria-describedby': ariaDescribedBy,
  sx,
}: MitumbaPrimaryButtonProps) {
  const isDisabled = disabled || loading
  const isIconOnly = !label && !!icon
  const isPill = variant === 'greenDark' || height !== undefined || NEW_PILL_KINDS.includes(variant) || !!startIcon

  if (isPill) {
    const h = height ?? 52
    const blocked = disabled || loading
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (blocked) {
        event.preventDefault()
        return
      }
      onClick?.(event)
    }
    const look = pillLook(variant, disabled, loading)
    const consoleType = density === 'console' || h <= 40 || CONSOLE_KINDS.includes(variant) || !!startIcon
    const small = h <= 38
    const textStyle = consoleType ? { ...buttonText, fontSize: small ? 13 : 14 } : buttonText
    let padding = `0 ${spacing.xxl}px`
    if (consoleType) padding = startIcon ? '0 16px 0 13px' : '0 18px'
    return (
      <Button
        variant="text"
        type={href ? undefined : type}
        href={href}
        onClick={handleClick}
        fullWidth={fullWidth}
        aria-disabled={disabled || undefined}
        aria-describedby={ariaDescribedBy}
        aria-busy={loading || undefined}
        disableRipple
        disableElevation
        sx={[
          {
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: consoleType ? '7px' : `${spacing.mdPlus}px`,
            height: h,
            minWidth: 0,
            padding,
            boxSizing: 'border-box',
            borderRadius: `${h / 2}px`,
            fontFamily: textStyle.fontFamily,
            fontSize: textStyle.fontSize,
            fontWeight: textStyle.fontWeight,
            lineHeight: textStyle.lineHeight,
            letterSpacing: textStyle.letterSpacing,
            textTransform: 'none',
            whiteSpace: 'nowrap',
            overflow: 'visible',
            cursor: blocked ? 'default' : 'pointer',
            transition: 'background-color 0.15s ease',
            ...look.base,
            '&:hover': look.hover,
            '& .MuiSvgIcon-root': { fontSize: 20 },
            '&.Mui-focusVisible, &:focus-visible': {
              outline: `2px solid ${look.focus}`,
              outlineOffset: 2,
            },
            // Keeps a 48 px high hit area under 48 px without changing the look.
            '&::after': {
              content: '""',
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: Math.max(48, h),
              transform: 'translateY(-50%)',
            },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        {loading && <PillSpinner onLight={look.spinnerOnLight} />}
        {startIcon && <MaterialSymbol name={startIcon} size={small ? 17 : 19} />}
        {iconPosition === 'left' && icon}
        {label}
        {iconPosition === 'right' && icon}
      </Button>
    )
  }

  // Scale Mapping (Fulfilling Benchmark)
  const sizeConfig = {
    small: { height: 32, px: 4, fontSize: tokens.typography.fontSizes.sm },
    medium: { height: 42, px: 6, fontSize: tokens.typography.fontSizes.base },
    large: { height: 52, px: 8, fontSize: tokens.typography.fontSizes.md },
  }

  const currentSize = sizeConfig[size]

  // Variant Mapping
  const muiVariantMap: Record<string, 'contained' | 'outlined' | 'text'> = {
    primary: 'contained',
    secondary: 'contained',
    earth: 'contained',
    success: 'contained',
    error: 'contained',
    outline: 'outlined',
    ghost: 'text',
  }

  const actionFill = variant === 'primary' || variant === 'success'

  const muiColorMap: Record<string, 'primary' | 'secondary' | 'success' | 'error' | 'inherit'> = {
    primary: 'primary',
    secondary: 'secondary',
    earth: 'secondary',
    success: 'success',
    error: 'error',
    outline: 'primary',
    ghost: 'inherit',
  }

  return (
    <Button
      variant={muiVariantMap[variant]}
      color={muiColorMap[variant]}
      disabled={isDisabled}
      fullWidth={fullWidth}
      onClick={onClick}
      type={href ? undefined : type}
      href={href}
      aria-busy={loading || undefined}
      aria-describedby={ariaDescribedBy}
      disableElevation
      sx={[
        {
          height: currentSize.height,
          minWidth: isIconOnly ? currentSize.height : 'auto',
          paddingInline: isIconOnly ? 0 : (theme: Theme) => theme.spacing(currentSize.px),
          borderRadius: tokens.radius.md,
          fontSize: currentSize.fontSize,
          fontWeight: 600,
          textTransform: 'none',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', // Inherited from benchmark
          
          '&:hover': {
            transform: 'translateY(-2px) scale(1.02)',
          },
          '&:active': {
            transform: 'translateY(0) scale(0.98)',
          },
        },
        // The default fills are AA (4.5:1) semantic action roles, not the brand green (3.5:1 with white text).
        actionFill
          ? {
              backgroundColor: colors.actionPrimary,
              color: colors.textOnActionPrimary,
              '&:hover': { backgroundColor: colors.actionPrimaryHover, transform: 'translateY(-2px) scale(1.02)' },
              '&:active': { backgroundColor: colors.actionPrimaryActive, transform: 'translateY(0) scale(0.98)' },
              '&.Mui-disabled': { backgroundColor: colors.backgroundSunken, color: colors.disabledText },
            }
          : {},
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Centered Content Wrapper */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: tokens.spacing.sm,
          opacity: loading ? 0 : 1,
          transform: loading ? 'scale(0.9)' : 'scale(1)',
          transition: 'all 0.2s ease',
          width: '100%',
          flexDirection: iconPosition === 'left' ? 'row' : 'row-reverse',
        }}
      >
        {icon}
        {label}
      </Box>

      {/* Absolute Loading Overlay */}
      {loading && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'inherit',
          }}
        >
          <CircularProgress
            size={currentSize.height * 0.4}
            color="inherit"
            aria-label={`${label || 'Button'} loading`}
          />
        </Box>
      )}
    </Button>
  )
}

export default MitumbaPrimaryButton
