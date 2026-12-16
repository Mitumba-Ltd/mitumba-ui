import { useState, useCallback } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { groupNationalDigits, maxNationalDigits, nationalPlaceholder, useMitumbaFormat } from '../../../format'
import { LabelledPhoneInput } from './LabelledPhoneInput'
import type { PhoneInputProps } from './PhoneInput.types'

/**
 * Phone number input with the calling code as a fixed prefix.
 * The numbering plan (calling code, length, placeholder) comes from the `phone` prop or the
 * nearest `MitumbaFormatProvider`; the default is +254 with 9 digits, shown as 7XX XXX XXX.
 */
function ClassicPhoneInput({ value, onChange, error, disabled = false, phone }: PhoneInputProps) {
  const context = useMitumbaFormat()
  const plan = phone ?? context.phone
  const maxDigits = maxNationalDigits(plan)
  const [isFocused, setIsFocused] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, '').slice(0, maxDigits)
      onChange(raw)
    },
    [onChange, maxDigits]
  )

  const handleBlur = useCallback(() => {
    setIsFocused(false)
  }, [])

  const handleFocus = useCallback(() => {
    setIsFocused(true)
  }, [])

  const displayValue = isFocused ? value : groupNationalDigits(value)

  // Derived styles for lint compliance
  const baseBorderColor = isFocused ? tokens.colors.green : tokens.colors.border
  const borderColor = error ? tokens.colors.error : baseBorderColor
  
  const baseHoverBorderColor = isFocused ? tokens.colors.green : tokens.colors.textDisabled
  const hoverBorderColor = error ? tokens.colors.error : baseHoverBorderColor

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          border: '1px solid',
          borderColor,
          borderWidth: isFocused ? '2px' : '1px',
          borderRadius: tokens.radius.md,
          backgroundColor: tokens.colors.surface,
          paddingInline: tokens.spacing.base,
          paddingBlock: isFocused ? '11px' : '12px',
          gap: tokens.spacing.sm,
          transition: 'all 200ms ease',
          boxShadow: isFocused && !error ? tokens.shadows.focus : 'none',
          '&:hover': {
            borderColor: hoverBorderColor,
          },
          opacity: disabled ? 0.6 : 1,
        }}
      >
        <Box
          component="span"
          sx={{
            color: tokens.colors.textSecondary,
            fontWeight: tokens.typography.fontWeights.bold,
            fontSize: tokens.typography.fontSizes.base,
            userSelect: 'none',
            borderRight: `1px solid ${tokens.colors.divider}`,
            paddingRight: tokens.spacing.sm,
            marginRight: '2px',
          }}
        >
          {plan.callingCode}
        </Box>
        <Box
          component="input"
          type="tel"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          placeholder={nationalPlaceholder(plan)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'phone-error' : undefined}
          sx={{
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            fontSize: tokens.typography.fontSizes.base,
            color: tokens.colors.textPrimary,
            width: '100%',
            height: '24px',
            '&::placeholder': {
              color: tokens.colors.textDisabled,
              opacity: 1,
            },
          }}
        />
      </Box>
      {error && (
        <Box
          component="p"
          id="phone-error"
          sx={{
            color: tokens.colors.error,
            fontSize: tokens.typography.fontSizes.sm,
            marginLeft: 0,
            marginTop: tokens.spacing.xs,
          }}
        >
          {error}
        </Box>
      )}
    </Box>
  )
}

/**
 * Phone number input with the calling code as a fixed prefix. With `label` it has the labelled look
 * and can show a Verified chip or a Verify button inside the field.
 */
export function PhoneInput(props: PhoneInputProps) {
  const { label } = props
  // eslint-disable-next-line react/jsx-props-no-spreading
  return label ? <LabelledPhoneInput {...props} /> : <ClassicPhoneInput {...props} />
}

export default PhoneInput
