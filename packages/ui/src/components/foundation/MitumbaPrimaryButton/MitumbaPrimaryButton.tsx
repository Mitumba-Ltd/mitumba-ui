import React from 'react'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import type { MitumbaPrimaryButtonProps } from './MitumbaPrimaryButton.types'

const { colors, spacing, typography } = tokens
const buttonText = typography.textStyles.button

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
  type = 'button',
  href,
  'aria-describedby': ariaDescribedBy,
  sx,
}: MitumbaPrimaryButtonProps) {
  const isDisabled = disabled || loading
  const isIconOnly = !label && !!icon

  if (variant === 'greenDark' || height !== undefined) {
    const h = height ?? 52
    const second = variant !== 'greenDark'
    const blocked = disabled || loading
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (blocked) {
        event.preventDefault()
        return
      }
      onClick?.(event)
    }
    let hoverFill: string = colors.greenDeep
    if (disabled) hoverFill = colors.backgroundSunken
    else if (loading) hoverFill = colors.greenDark
    const look = second
      ? {
          backgroundColor: colors.white,
          color: disabled ? colors.disabledText : colors.textPrimary,
          border: `1px solid ${colors.border}`,
          '&:hover': { backgroundColor: blocked ? colors.white : colors.background },
        }
      : {
          backgroundColor: disabled ? colors.backgroundSunken : colors.greenDark,
          color: disabled ? colors.disabledText : colors.white,
          border: 'none',
          '&:hover': { backgroundColor: hoverFill },
        }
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
            gap: `${spacing.mdPlus}px`,
            height: h,
            minWidth: 0,
            padding: `0 ${spacing.xxl}px`,
            boxSizing: 'border-box',
            borderRadius: `${h / 2}px`,
            fontFamily: buttonText.fontFamily,
            fontSize: buttonText.fontSize,
            fontWeight: buttonText.fontWeight,
            lineHeight: buttonText.lineHeight,
            letterSpacing: buttonText.letterSpacing,
            textTransform: 'none',
            whiteSpace: 'nowrap',
            overflow: 'visible',
            cursor: blocked ? 'default' : 'pointer',
            transition: 'background-color 0.15s ease',
            ...look,
            '& .MuiSvgIcon-root': { fontSize: 20 },
            '&.Mui-focusVisible, &:focus-visible': {
              outline: `2px solid ${colors.greenDark}`,
              outlineOffset: 2,
            },
            // Keeps a 48 px high hit area at 44 px without changing the look.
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
        {loading && <PillSpinner onLight={second} />}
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
