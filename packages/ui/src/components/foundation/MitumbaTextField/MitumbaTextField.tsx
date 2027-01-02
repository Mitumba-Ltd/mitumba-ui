import React, { useId, useState } from 'react'
import TextField from '@mui/material/TextField'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import WarningIcon from '@mui/icons-material/Warning'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { LabelledField, describedBy, fieldBoxSx, fieldInputFor, focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { FieldDensity } from '../../../internal/LabelledField'
import { useCounter, affixSx, visuallyHidden } from './fieldCounter'
import type { MitumbaTextFieldProps } from './MitumbaTextField.types'

/**
 * Premium "Living" Text Field primitive with precision scaling and tactile states.
 * Fulfills the 32/42/52 height standard and supports seamless integrated buttons.
 */
export function MitumbaTextField({
  label,
  hint,
  value,
  onChange,
  helperText,
  error,
  size = 'medium',
  rounding = 'rounded',
  status,
  prefix,
  suffix,
  endButton,
  type = 'text',
  disabled = false,
  multiline = false,
  rows,
  readOnly = false,
  sx,
  labelPlacement = 'inside',
  id: idProp,
  autoComplete,
  inputMode,
  minHeight,
  minRows,
  counter,
  'aria-label': ariaLabel,
}: MitumbaTextFieldProps) {
  const generatedId = useId()
  const id = idProp ?? generatedId
  const [showPassword, setShowPassword] = useState(false)
  const currentStatus = error ? 'error' : status
  const density: FieldDensity = size === 'compact' || size === 'cell' || size === 'form' ? size : 'default'
  const consoleField = density !== 'default'
  const counterState = useCounter(counter, value)

  // Scale Mapping (Fulfilling Button/Select standard)
  const sizeConfig = {
    small: { height: 32, fontSize: tokens.typography.fontSizes.sm, iconSize: 18 },
    medium: { height: 42, fontSize: tokens.typography.fontSizes.base, iconSize: 20 },
    large: { height: 52, fontSize: tokens.typography.fontSizes.md, iconSize: 24 },
  }

  const radiusMap = {
    pill: tokens.radius.full,
    rounded: tokens.radius.md,
  }

  const currentSize = sizeConfig[consoleField ? 'medium' : (size as 'small' | 'medium' | 'large')]
  const borderRadius = radiusMap[rounding]

  // Status Color & Icon Mapping
  const statusConfig = {
    success: { color: tokens.colors.success, icon: <CheckCircleIcon /> },
    error: { color: tokens.colors.error, icon: <ErrorIcon /> },
    warning: { color: tokens.colors.warning, icon: <WarningIcon /> },
  }

  const activeStatus = currentStatus ? statusConfig[currentStatus] : null

  // Handle password toggle (Fix: non-nested logic for lint)
  let inputType = type
  if (type === 'password') {
    inputType = showPassword ? 'text' : 'password'
  }

  const handleTogglePassword = () => setShowPassword((prev) => !prev)

  const renderEndAdornment = () => {
    if (!suffix && !activeStatus && type !== 'password') return null

    return (
      <InputAdornment position="end">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {suffix && (
            <Box sx={{ color: tokens.colors.textSecondary, display: 'flex' }}>
              {React.isValidElement(suffix) ? React.cloneElement(suffix as React.ReactElement, { sx: { fontSize: currentSize.iconSize } }) : suffix}
            </Box>
          )}
          
          {type === 'password' && (
            <IconButton
              aria-label="Toggle password visibility"
              onClick={handleTogglePassword}
              edge="end"
              size="small"
              sx={{ color: tokens.colors.textSecondary, p: 0.5 }}
            >
              {showPassword ? <VisibilityOffIcon sx={{ fontSize: currentSize.iconSize }} /> : <VisibilityIcon sx={{ fontSize: currentSize.iconSize }} />}
            </IconButton>
          )}

          {activeStatus && (
            <Box sx={{ color: activeStatus.color, display: 'flex' }}>
              {React.cloneElement(activeStatus.icon as React.ReactElement, { sx: { fontSize: currentSize.iconSize } })}
            </Box>
          )}
        </Box>
      </InputAdornment>
    )
  }

  const rowCount = rows ?? minRows ?? 4
  if (labelPlacement === 'above' || consoleField) {
    const helpId = `${id}-help`
    const errorId = `${id}-error`
    const isError = Boolean(error) || status === 'error'
    const masked = type === 'password' && !showPassword
    return (
      <Box sx={[{ width: '100%' }, ...(Array.isArray(sx) ? sx : [sx])]}>
        <LabelledField htmlFor={id} label={label} help={helperText} error={error} helpId={helpId} errorId={errorId} density={density}>
          <Box sx={fieldBoxSx({ error: isError, disabled, multiline, density, minHeight })}>
            {prefix && (
              <Box component="span" sx={[{ display: 'inline-flex', alignItems: 'center', flex: 'none' }, consoleField && affixSx]}>
                {prefix}
              </Box>
            )}
            <Box
              component={(multiline ? 'textarea' : 'input') as React.ElementType}
              id={id}
              type={multiline ? undefined : inputType}
              rows={multiline ? rowCount : undefined}
              placeholder={hint}
              value={value}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
              disabled={disabled}
              readOnly={readOnly}
              autoComplete={autoComplete}
              inputMode={inputMode}
              aria-label={label ? undefined : ariaLabel}
              aria-invalid={isError || undefined}
              aria-describedby={describedBy({ help: helperText, error, helpId, errorId })}
              sx={[
                fieldInputFor(density, multiline),
                masked && Boolean(value) && { letterSpacing: '0.18em' },
                multiline && { whiteSpace: 'pre-wrap', height: 'auto', lineHeight: consoleField ? 1.5 : 1.45 },
              ]}
            />
            {suffix && (
              <Box component="span" sx={[{ display: 'inline-flex', alignItems: 'center', flex: 'none' }, consoleField && affixSx]}>
                {suffix}
              </Box>
            )}
            {counterState && counterState.placement === 'suffix' && (
              <Box component="span" data-testid="field-counter" sx={[{ display: 'inline-flex', alignItems: 'center', flex: 'none' }, affixSx, { color: counterState.color }]}>
                {counterState.text}
              </Box>
            )}
            {type === 'password' && (
              <Box
                component="button"
                type="button"
                aria-label="Toggle password visibility"
                aria-pressed={showPassword}
                aria-controls={id}
                onClick={handleTogglePassword}
                disabled={disabled}
                sx={[
                  {
                    display: 'inline-flex',
                    flex: 'none',
                    p: 0,
                    m: 0,
                    border: 'none',
                    bgcolor: 'transparent',
                    color: tokens.colors.textSecondary,
                    cursor: 'pointer',
                    borderRadius: `${tokens.radius.xs}px`,
                  },
                  hitArea48,
                  focusRing,
                ]}
              >
                <MaterialSymbol name={showPassword ? 'visibility_off' : 'visibility'} size={21} />
              </Box>
            )}
            {endButton && <Box sx={{ display: 'inline-flex', flex: 'none' }}>{endButton}</Box>}
          </Box>
        </LabelledField>
        {counterState && counterState.placement === 'below' && (
          <Box data-testid="field-counter" sx={{ mt: '6px', fontFamily: tokens.typography.fontFamilies.body, fontSize: 12, fontWeight: 500, lineHeight: 1.4, color: counterState.color }}>
            {counterState.text}
          </Box>
        )}
        {counterState && <Box role="status" aria-live="polite" data-testid="field-counter-live" sx={visuallyHidden}>{counterState.announcement}</Box>}
      </Box>
    )
  }

  const fieldStyles = [
    {
      '& .MuiOutlinedInput-root': {
        height: multiline ? 'auto' : currentSize.height,
        borderRadius: `${borderRadius}px`,
        bgcolor: tokens.colors.surface,
        fontSize: currentSize.fontSize,
        fontWeight: 600,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        
        // Issue Fix: Square corners if integrated button is present
        ...(endButton && {
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
        }),

        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: currentStatus ? statusConfig[currentStatus].color : tokens.colors.divider,
          borderWidth: currentStatus ? '2px' : '1px',
          transition: 'inherit',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: currentStatus ? statusConfig[currentStatus].color : tokens.colors.textDisabled,
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: currentStatus ? statusConfig[currentStatus].color : tokens.colors.green,
          borderWidth: '2px',
        },
        '&.Mui-focused': {
          boxShadow: currentStatus ? 'none' : tokens.shadows.focus,
        },
        '&.Mui-disabled': {
          bgcolor: tokens.colors.background,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: tokens.colors.divider,
          },
        },
      },
      '& .MuiInputBase-input': {
        py: 0,
        height: '100%',
        '&::placeholder': {
          color: tokens.colors.textDisabled,
          opacity: 1,
        },
      },
      '& .MuiInputBase-inputMultiline': {
        py: 1.5,
      },
    },
    ...(Array.isArray(sx) ? sx : [sx]),
  ]

  return (
    <Box sx={{ width: '100%' }}>
      {label && (
        <Typography
          variant="caption"
          component="label"
          htmlFor={id}
          sx={{
            mb: 0.5,
            display: 'block',
            fontWeight: 700,
            color: currentStatus ? statusConfig[currentStatus].color : tokens.colors.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            ml: rounding === 'pill' ? 2 : 1,
          }}
        >
          {label}
        </Typography>
      )}

      <Box sx={{ display: 'flex', width: '100%', alignItems: 'flex-start' }}>
        <TextField
          id={id}
          placeholder={hint}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type={inputType}
          disabled={disabled}
          multiline={multiline}
          rows={multiline ? rowCount : undefined}
          fullWidth
          error={currentStatus === 'error'}
          slotProps={{
            htmlInput: { autoComplete, inputMode },
            input: {
              readOnly,
              startAdornment: prefix && (
                <InputAdornment position="start" sx={{ color: tokens.colors.textSecondary, ml: rounding === 'pill' ? 1 : 0 }}>
                  {React.isValidElement(prefix) ? React.cloneElement(prefix as React.ReactElement, { sx: { fontSize: currentSize.iconSize } }) : prefix}
                </InputAdornment>
              ),
              endAdornment: renderEndAdornment(),
            },
          }}
          sx={fieldStyles}
        />

        {endButton && (
          <Box 
            sx={{ 
              height: currentSize.height, 
              display: 'flex',
              // Inject styles to the button to make it integrated
              '& > button': {
                height: '100% !important',
                borderTopLeftRadius: '0 !important',
                borderBottomLeftRadius: '0 !important',
                borderLeft: 'none !important',
                // If the input has a 2px focused border, we might need a small overlap or adjustment
                ml: '-1px', 
                borderRadius: rounding === 'pill' ? `0 ${tokens.radius.full}px ${tokens.radius.full}px 0` : `0 ${tokens.radius.md}px ${tokens.radius.md}px 0`,
              }
            }}
          >
            {endButton}
          </Box>
        )}
      </Box>

      {(helperText || error) && (
        <Typography
          variant="caption"
          sx={{
            mt: 0.5,
            ml: rounding === 'pill' ? 2 : 1,
            display: 'block',
            fontWeight: 600,
            color: currentStatus ? statusConfig[currentStatus].color : tokens.colors.textSecondary,
          }}
        >
          {error || helperText}
        </Typography>
      )}
    </Box>
  )
}

export default MitumbaTextField
