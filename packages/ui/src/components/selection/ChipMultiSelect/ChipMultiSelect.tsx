import React, { useId } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { FIELD_GAP, fieldText, focusRing, hitArea48 } from '../../../internal/LabelledField'
import { MitumbaTextField } from '../../foundation/MitumbaTextField/MitumbaTextField'
import type { ChipMultiSelectProps } from './ChipMultiSelect.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/** The entry of `value` that means the Other chip is on. */
export const CHIP_MULTI_SELECT_OTHER = 'other'

/*
 * Values from the chosen design as plain dimensions: the chip text is weight 600 at line height 1
 * (`textStyles.label` is weight 700 at 1.2) and 6 px from the check (`sm`).
 */

interface ChipProps {
  label: string
  on: boolean
  disabled: boolean
  onToggle: () => void
}

function Chip({ label, on, disabled, onToggle }: ChipProps) {
  return (
    <Box
      component="button"
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onToggle}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${spacing.sm}px`,
        height: 38,
        px: `${spacing.basePlus}px`,
        m: 0,
        borderRadius: `${radius.full}px`,
        border: on ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`,
        bgcolor: on ? colors.greenLight : colors.surface,
        boxSizing: 'border-box',
        fontFamily: fontFamilies.body,
        fontSize: 14,
        fontWeight: 600,
        lineHeight: 1,
        color: on ? colors.greenDark : colors.textPrimary,
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        ...hitArea48,
        ...focusRing,
      }}
    >
      {on && <MaterialSymbol name="check" size={17} />}
      {label}
    </Box>
  )
}

/** A labelled set of pill chips that each toggle on or off, for choosing several from a short list, with an optional Other. */
export function ChipMultiSelect({ label, options, value, onChange, other, helperText, error, max }: ChipMultiSelectProps) {
  const uid = useId().replace(/:/g, '')
  const labelId = `chips-${uid}-label`
  const noteId = `chips-${uid}-note`
  const otherOn = Boolean(other) && value.includes(CHIP_MULTI_SELECT_OTHER)
  const count = options.filter((o) => value.includes(o.value)).length + (otherOn ? 1 : 0)
  const full = max !== undefined && count >= max

  const toggle = (key: string) => {
    const set = new Set(value)
    if (set.has(key)) set.delete(key)
    else set.add(key)
    const next = options.map((o) => o.value).filter((v) => set.has(v))
    if (other && set.has(CHIP_MULTI_SELECT_OTHER)) next.push(CHIP_MULTI_SELECT_OTHER)
    onChange(next)
  }

  const note = error ?? helperText
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.md}px`, alignContent: 'start' }}>
      <Box component="span" id={labelId} sx={{ ...typography.textStyles.label, lineHeight: 1, color: colors.textPrimary }}>
        {label}
      </Box>
      <Box>
        <Box
          role="group"
          aria-labelledby={labelId}
          aria-describedby={note ? noteId : undefined}
          sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}
        >
          {options.map((o) => {
            const on = value.includes(o.value)
            return <Chip key={o.value} label={o.label} on={on} disabled={full && !on} onToggle={() => toggle(o.value)} />
          })}
          {other && <Chip label={other.label} on={otherOn} disabled={full && !otherOn} onToggle={() => toggle(CHIP_MULTI_SELECT_OTHER)} />}
        </Box>
        <Box id={noteId} aria-live="polite">
          {note && !error && (
            <Box sx={{ mt: `${FIELD_GAP}px`, ...fieldText.help, color: colors.textSecondary }}>{note}</Box>
          )}
          {error && (
            <Box component="span" sx={{ mt: `${FIELD_GAP}px`, display: 'flex', gap: `${spacing.sm}px`, alignItems: 'flex-start', ...fieldText.error, color: colors.errorDark }}>
              <Box component="span" sx={{ display: 'inline-flex', mt: '1px' }}>
                <MaterialSymbol name="error" size={17} filled />
              </Box>
              <span>{error}</span>
            </Box>
          )}
        </Box>
      </Box>
      {other && otherOn && (
        <MitumbaTextField labelPlacement="above" label={other.fieldLabel} hint="" value={other.value} onChange={other.onChange} />
      )}
    </Box>
  )
}

export default ChipMultiSelect
