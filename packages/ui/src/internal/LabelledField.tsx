import React from 'react'
import Box from '@mui/material/Box'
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

/** `default` is the 52 px onboarding field; `compact` the 44 px console field; `cell` the 36 px field inside a table; `form` the 48 px form field (label 14 px, help 13 px). */
export type FieldDensity = 'default' | 'compact' | 'cell' | 'form'

interface DensityMetrics {
  height: number
  radius: string
  pad: number
  gap: number
  fontSize: number
  fontWeight: number
}

// The console draws a 44 px field at radius 12 and a 36 px table cell at radius 10 (no token for 10: a plain dimension).
const METRICS: Record<FieldDensity, DensityMetrics> = {
  default: { height: FIELD_HEIGHT, radius: `${radius.control}px`, pad: spacing.basePlus, gap: spacing.mdPlus, fontSize: 15.5, fontWeight: 500 },
  compact: { height: 44, radius: `${radius.lg}px`, pad: spacing.basePlus, gap: spacing.mdPlus, fontSize: 14, fontWeight: 500 },
  form: { height: 48, radius: `${radius.lg}px`, pad: spacing.basePlus, gap: spacing.mdPlus, fontSize: 15, fontWeight: 400 },
  cell: { height: 36, radius: '10px', pad: spacing.mdPlus, gap: spacing.sm, fontSize: 13.5, fontWeight: 600 },
}

export interface FieldBoxState {
  error?: boolean
  disabled?: boolean
  multiline?: boolean
  density?: FieldDensity
  /** A minimum height for a multiline box, in px. */
  minHeight?: number
}

/**
 * The field box: 52 px, padding 0 `basePlus`, gap `mdPlus`, radius `control`, 1px `border`.
 * Focus (inside it) and error draw a 2 px border; the extra pixel comes out of the padding.
 * `compact` (44 px, radius `lg`) and `cell` (36 px, radius 10) are the console sizes.
 */
export function fieldBoxSx({ error = false, disabled = false, multiline = false, density = 'default', minHeight }: FieldBoxState) {
  const m = METRICS[density]
  const isDefault = density === 'default'
  // A multiline console field pads 12 px above and below, 14 px at the sides.
  const padY = isDefault ? m.pad : spacing.base
  const thick = (color: string) => ({ border: `2px solid ${color}`, px: `${m.pad - 1}px`, ...(multiline && { py: `${padY - 1}px` }) })
  const rest = error
    ? thick(isDefault ? colors.errorDark : colors.error)
    : { border: `1px solid ${colors.border}`, px: `${m.pad}px`, '&:focus-within': thick(colors.greenDark) }
  let fill: string = colors.surface
  if (disabled) fill = isDefault ? colors.backgroundSunken : colors.background
  return {
    position: 'relative',
    display: 'flex',
    alignItems: multiline ? 'flex-start' : 'center',
    gap: `${m.gap}px`,
    height: multiline ? 'auto' : m.height,
    minHeight: multiline && minHeight ? minHeight : m.height,
    py: multiline ? `${padY - (error ? 1 : 0)}px` : 0,
    boxSizing: 'border-box',
    borderRadius: m.radius,
    bgcolor: fill,
    color: disabled ? colors.disabledText : colors.textPrimary,
    ...rest,
  } as const
}

/** The text inside a field box: `input`, one line with an ellipsis, `textSecondary` placeholder. */
export const fieldInputSx = {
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
} as const

/** The `input` text of a console field: 14 px (13.5 px and weight 600 in a cell; 13.5 px for a multiline box). */
export function fieldInputFor(density: FieldDensity, multiline = false) {
  const m = METRICS[density]
  return {
    ...fieldInputSx,
    fontSize: multiline && (density === 'compact' || density === 'cell') ? 13.5 : m.fontSize,
    fontWeight: multiline && (density === 'compact' || density === 'cell') ? 500 : m.fontWeight,
    ...(density !== 'default' && multiline && { lineHeight: 1.5 }),
  } as const
}

export interface LabelledFieldProps {
  /** `compact` and `cell` draw the console label (12.5 px), help and error (12 px) lines with a 6 px gap. */
  density?: FieldDensity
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
export function LabelledField({ htmlFor, labelId, label, help, error, helpId, errorId, children, density = 'default' }: LabelledFieldProps) {
  const compact = density === 'compact' || density === 'cell'
  const gap = density === 'default' ? FIELD_GAP : 6
  const labelText = compact ? { ...fieldText.label, fontSize: 12.5 } : fieldText.label
  const helpText = compact ? { ...fieldText.help, fontSize: 12 } : { ...fieldText.help, fontSize: density === 'form' ? 13 : fieldText.help.fontSize }
  const errorText = compact ? { ...fieldText.error, fontSize: 12 } : { ...fieldText.error, fontSize: density === 'form' ? 13 : fieldText.error.fontSize }
  return (
    <Box sx={{ display: 'grid', gap: `${gap}px`, alignContent: 'start', width: '100%' }}>
      {label && (
        <Box component="label" htmlFor={htmlFor} id={labelId} sx={{ display: 'block', ...labelText, color: colors.textPrimary }}>
          {label}
        </Box>
      )}
      <Box>
        {children}
        {help && !error && (
          <Box id={helpId} sx={{ mt: `${gap}px`, ...helpText, color: colors.textSecondary }}>
            {help}
          </Box>
        )}
        <Box id={errorId} aria-live="polite">
          {error && (
            <Box
              component="span"
              sx={{ mt: `${gap}px`, display: 'flex', gap: `${spacing.sm}px`, alignItems: 'flex-start', ...errorText, color: colors.errorDark }}
            >
              <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
                <MaterialSymbol name="error" size={compact ? 15 : 17} filled />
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
export const hitArea48 = {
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
} as const

/** The 2 px `greenDark` keyboard focus outline at a 2 px offset. */
export const focusRing = {
  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
} as const
