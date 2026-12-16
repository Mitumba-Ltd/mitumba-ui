import React from 'react'
import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from './MaterialSymbol'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

// The labelled field look of the onboarding designs. Where the design kit's value differs from the
// nearest token, the kit's value is used as a plain dimension: label and help lines 7 px from the
// field, the label at line-height 1, help and error at line-height 1.4, the error line at weight 600.
/** Gap between the label, the field and the help or error line. */
export const FIELD_GAP = 7
/** Height of a single-line field. */
export const FIELD_HEIGHT = 52

export const fieldText = {
  label: { fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 700, lineHeight: 1 },
  input: { fontFamily: fontFamilies.body, fontSize: 15.5, fontWeight: 500, lineHeight: 1 },
  help: { fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.4 },
  error: { fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 600, lineHeight: 1.4 },
} as const

export interface FieldBoxState {
  error?: boolean
  disabled?: boolean
  multiline?: boolean
}

/**
 * The field box: 52 px, padding 0 `basePlus`, gap `mdPlus`, radius `control`, 1px `border`.
 * Focus (inside it) and error draw a 2 px border; the extra pixel comes out of the padding.
 */
export function fieldBoxSx({ error = false, disabled = false, multiline = false }: FieldBoxState): SxProps<Theme> {
  const pad = spacing.basePlus
  const thick = (color: string) => ({ border: `2px solid ${color}`, px: `${pad - 1}px`, ...(multiline && { py: `${pad - 1}px` }) })
  return {
    position: 'relative',
    display: 'flex',
    alignItems: multiline ? 'flex-start' : 'center',
    gap: `${spacing.mdPlus}px`,
    height: multiline ? 'auto' : FIELD_HEIGHT,
    minHeight: FIELD_HEIGHT,
    px: `${pad}px`,
    py: multiline ? `${pad}px` : 0,
    boxSizing: 'border-box',
    borderRadius: `${radius.control}px`,
    border: `1px solid ${colors.border}`,
    bgcolor: disabled ? colors.backgroundSunken : colors.surface,
    color: disabled ? colors.disabledText : colors.textPrimary,
    ...(error ? thick(colors.errorDark) : { '&:focus-within': thick(colors.greenDark) }),
  }
}

/** The text inside a field box: `input`, one line with an ellipsis, `textSecondary` placeholder. */
export const fieldInputSx: SxProps<Theme> = {
  flex: 1,
  minWidth: 0,
  width: '100%',
  height: '100%',
  m: 0,
  p: 0,
  border: 'none',
  outline: 'none',
  bgcolor: 'transparent',
  ...fieldText.input,
  color: 'inherit',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  resize: 'none',
  '&::placeholder': { color: colors.textSecondary, opacity: 1, letterSpacing: 'normal' },
  '&:disabled': { color: colors.disabledText, WebkitTextFillColor: colors.disabledText },
}

export interface LabelledFieldProps {
  /** Id of the control the label is for. */
  htmlFor?: string
  /** Id of the label element (for controls named with `aria-labelledby`). */
  labelId?: string
  label?: React.ReactNode
  help?: React.ReactNode
  error?: React.ReactNode
  helpId: string
  errorId: string
  children: React.ReactNode
}

/** Label above, the field, then the help line or the error line (an `aria-live` region). */
export function LabelledField({ htmlFor, labelId, label, help, error, helpId, errorId, children }: LabelledFieldProps) {
  return (
    <Box sx={{ display: 'grid', gap: `${FIELD_GAP}px`, alignContent: 'start', width: '100%' }}>
      {label && (
        <Box component="label" htmlFor={htmlFor} id={labelId} sx={{ display: 'block', ...fieldText.label, color: colors.textPrimary }}>
          {label}
        </Box>
      )}
      <Box>
        {children}
        {help && !error && (
          <Box id={helpId} sx={{ mt: `${FIELD_GAP}px`, ...fieldText.help, color: colors.textSecondary }}>
            {help}
          </Box>
        )}
        <Box id={errorId} aria-live="polite">
          {error && (
            <Box
              component="span"
              sx={{ mt: `${FIELD_GAP}px`, display: 'flex', gap: `${spacing.sm}px`, alignItems: 'flex-start', ...fieldText.error, color: colors.errorDark }}
            >
              <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
                <MaterialSymbol name="error" size={17} filled />
              </Box>
              <span>{error}</span>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  )
}

/** Ids for `aria-describedby`: the help line (when shown) and the error line (when set). */
export function describedBy(ids: { help?: React.ReactNode; error?: React.ReactNode; helpId: string; errorId: string }, extra?: string) {
  let line = ''
  if (ids.error) line = ids.errorId
  else if (ids.help) line = ids.helpId
  const list = [line, extra ?? ''].filter(Boolean)
  return list.length ? list.join(' ') : undefined
}

/** Grows a small control's hit area to 48 x 48 px without changing how it looks. */
export const hitArea48: SxProps<Theme> = {
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 'max(100%, 48px)',
    height: 'max(100%, 48px)',
    transform: 'translate(-50%, -50%)',
  },
}

/** The 2 px `greenDark` keyboard focus outline at a 2 px offset. */
export const focusRing: SxProps<Theme> = {
  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
}
