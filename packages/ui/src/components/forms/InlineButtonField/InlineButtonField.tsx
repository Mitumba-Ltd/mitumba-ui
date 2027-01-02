import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { InlineButtonFieldProps } from './InlineButtonField.types'

const { colors, typography } = tokens

/**
 * A pill-shaped text field with its button inside it, at the right end (the "Notify me" box of an empty market).
 * Enter in the field presses the button.
 */
export function InlineButtonField({ value, onChange, label, buttonLabel, onSubmit, placeholder, type = 'email', loading = false, disabled = false, error, autoComplete }: InlineButtonFieldProps) {
  const errorId = React.useId()
  const off = disabled || loading
  return (
    <Box sx={{ width: '100%' }}>
      <Box
        component="form"
        noValidate
        onSubmit={(event: React.FormEvent) => { event.preventDefault(); if (!off) onSubmit() }}
        sx={{ display: 'flex', alignItems: 'center', gap: `${tokens.spacing.md}px`, height: 48, borderRadius: `${tokens.radius.full}px`, bgcolor: colors.surface, border: `1px solid ${error ? colors.error : colors.border}`, pl: `${tokens.spacing.lg}px`, pr: `${tokens.spacing.md}px`, '&:focus-within': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}
      >
        <Box
          component="input"
          type={type}
          value={value}
          placeholder={placeholder}
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          autoComplete={autoComplete ?? (type === 'email' ? 'email' : undefined)}
          disabled={off}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
          sx={{ flex: 1, minWidth: 0, height: '100%', p: 0, border: 0, outline: 0, bgcolor: 'transparent', fontFamily: typography.fontFamilies.body, fontSize: typography.fontSizes.md, color: colors.textPrimary, '&::placeholder': { color: colors.textSecondary, opacity: 1 } }}
        />
        <Box
          component="button"
          type="submit"
          disabled={off}
          aria-busy={loading || undefined}
          sx={{ flex: 'none', height: 36, px: `${tokens.spacing.lg}px`, border: 0, borderRadius: `${tokens.radius.full}px`, bgcolor: colors.greenDark, color: colors.white, fontFamily: typography.fontFamilies.heading, fontWeight: 700, fontSize: typography.fontSizes.base, cursor: 'pointer', '&:disabled': { opacity: 0.6, cursor: 'default' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } }}
        >
          {buttonLabel}
        </Box>
      </Box>
      {error ? <Box id={errorId} role="alert" sx={{ mt: `${tokens.spacing.xs}px`, px: `${tokens.spacing.lg}px`, fontSize: typography.fontSizes.base, color: colors.error }}>{error}</Box> : null}
    </Box>
  )
}

export default InlineButtonField
