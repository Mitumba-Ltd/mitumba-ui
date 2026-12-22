import React, { useEffect, useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { FIELD_GAP, fieldText } from '../../../internal/LabelledField'
import type { MitumbaCheckboxProps } from './MitumbaCheckbox.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, fontWeights } = tokens.typography

/*
 * Values from the chosen design as plain dimensions: the text is 14 px / 600 / 1.45 (`textStyles.label`
 * is 700 at 1.2) and the box has radius 7 (`radius.sm` is 6).
 */

/** The `card` appearance of `MitumbaCheckbox`: a bordered card with a native checkbox and a paragraph. */
export function CheckboxCard({
  checked = false,
  onChange,
  label,
  disabled = false,
  indeterminate = false,
  error,
  id: idProp,
  sx,
}: MitumbaCheckboxProps) {
  const uid = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])
  const id = idProp ?? `consent-${uid.replace(/:/g, '')}`
  const errorId = `${id}-error`
  let border = `1px solid ${colors.border}`
  if (error) border = `2px solid ${colors.errorDark}`
  else if (checked) border = `2px solid ${colors.greenDark}`
  const ticked = checked || indeterminate

  return (
    <Box sx={[{ display: 'grid', gap: `${FIELD_GAP}px`, alignContent: 'start' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box
        component="label"
        htmlFor={id}
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-start',
          gap: `${spacing.base}px`,
          py: `${spacing.basePlus}px`,
          px: `${spacing.lg}px`,
          borderRadius: `${radius.xl}px`,
          border,
          bgcolor: checked && !error ? colors.greenTint : colors.surface,
          boxSizing: 'border-box',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          '&:has(input:focus-visible)': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
        }}
      >
        <Box
          component="input"
          type="checkbox"
          id={id}
          checked={checked}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          ref={inputRef}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => { if (!disabled) onChange?.(e.target.checked) }}
          sx={{ position: 'absolute', opacity: 0, width: 1, height: 1, m: 0, p: 0, pointerEvents: 'none' }}
        />
        <Box
          component="span"
          aria-hidden
          sx={{
            flex: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 24,
            height: 24,
            mt: '1px',
            borderRadius: '7px',
            boxSizing: 'border-box',
            bgcolor: ticked ? colors.greenDark : colors.surface,
            border: ticked ? 'none' : `2px solid ${colors.controlBorder}`,
            color: colors.white,
          }}
        >
          {ticked && <MaterialSymbol name={indeterminate && !checked ? 'remove' : 'check'} size={18} />}
        </Box>
        <Box
          component="span"
          sx={{
            flex: 1,
            minWidth: 0,
            fontFamily: fontFamilies.body,
            fontSize: 14,
            fontWeight: fontWeights.semibold,
            lineHeight: 1.45,
            color: disabled ? colors.textDisabled : colors.textPrimary,
          }}
        >
          {label}
        </Box>
      </Box>
      <Box id={errorId} aria-live="polite">
        {error && (
          <Box component="span" sx={{ display: 'flex', gap: `${spacing.sm}px`, alignItems: 'flex-start', ...fieldText.error, color: colors.errorDark }}>
            <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
              <MaterialSymbol name="error" size={17} filled />
            </Box>
            <span>{error}</span>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default CheckboxCard
