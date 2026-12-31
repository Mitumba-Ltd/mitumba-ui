import React, { useId, useRef } from 'react'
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
 * (`textStyles.label` is weight 700 at 1.2) and 6 px from the check (`sm`). `textSize="sm"` is the
 * listings design: 13.5 px (`textStyles.bodySm` size), weight 700 when on, and a 16 px check.
 */

interface ChipProps {
  label: string
  on: boolean
  disabled: boolean
  onToggle: () => void
  /** `radio` draws a single-choice chip: `aria-checked`, a roving tab stop and the quiet disabled look. */
  single?: boolean
  rounded?: boolean
  small?: boolean
  solid?: boolean
  tabIndex?: number
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void
  buttonRef?: (el: HTMLButtonElement | null) => void
}

function Chip({ label, on, disabled, onToggle, single = false, rounded = false, small = false, solid = false, tabIndex, onKeyDown, buttonRef }: ChipProps) {
  const quiet = single && disabled && !on
  let fontWeight = 600
  if (small && on) fontWeight = 700
  let color: string = on ? colors.greenDark : colors.textPrimary
  if (quiet) color = colors.textTertiary
  let fill: string = on ? colors.greenLight : colors.surface
  if (quiet) fill = colors.background
  let chipFontSize: number = small ? typography.textStyles.bodySm.fontSize : 14
  if (solid) {
    chipFontSize = 13
    // The marketplace look: a 36 px pill, deep green and white when on, Manrope 13 at weight 700 (plain dimensions from the design).
    fill = on ? colors.greenDark : colors.surface
    color = on ? colors.white : colors.textPrimary
    if (quiet) { fill = colors.background; color = colors.textTertiary }
  }
  return (
    <Box
      component="button"
      type="button"
      ref={buttonRef}
      role={single ? 'radio' : undefined}
      aria-pressed={single ? undefined : on}
      aria-checked={single ? on : undefined}
      disabled={disabled}
      tabIndex={tabIndex}
      onClick={onToggle}
      onKeyDown={onKeyDown}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${spacing.sm}px`,
        height: solid ? 36 : 38,
        px: solid ? '14px' : `${spacing.basePlus}px`,
        m: 0,
        borderRadius: `${rounded && !solid ? radius.lg : radius.full}px`,
        border: on && !solid ? `2px solid ${colors.greenDark}` : `1px solid ${on ? colors.greenDark : colors.border}`,
        bgcolor: fill,
        boxSizing: 'border-box',
        fontFamily: solid ? fontFamilies.heading : fontFamilies.body,
        fontSize: chipFontSize,
        fontWeight: solid ? 700 : fontWeight,
        ...(solid ? { gap: `${spacing.sm}px` } : {}),
        lineHeight: 1,
        color,
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled && !quiet ? 0.5 : 1,
        ...hitArea48,
        ...focusRing,
      }}
    >
      {on && !solid && <MaterialSymbol name="check" size={small ? 16 : 17} />}
      {label}
    </Box>
  )
}

/**
 * A labelled set of chips for choosing from a short list: several (each toggles on or off, with an optional Other), or
 * with `selection="single"` exactly one, as a radio group. `rounding` and `textSize` give the squarer, smaller chips of the listings design.
 */
export function ChipMultiSelect({
  label,
  options,
  value,
  onChange,
  other,
  helperText,
  error,
  max,
  selection = 'multiple',
  rounding = 'pill',
  textSize = 'md',
  appearance = 'default',
}: ChipMultiSelectProps) {
  const uid = useId().replace(/:/g, '')
  const labelId = `chips-${uid}-label`
  const noteId = `chips-${uid}-note`
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const single = selection === 'single'
  const list = typeof value === 'string' ? [value] : value
  const otherOn = !single && Boolean(other) && list.includes(CHIP_MULTI_SELECT_OTHER)
  const count = options.filter((o) => list.includes(o.value)).length + (otherOn ? 1 : 0)
  const full = max !== undefined && count >= max
  const rounded = rounding === 'rounded'
  const small = textSize === 'sm'
  const solid = appearance === 'solid'

  const toggle = (key: string) => {
    const set = new Set(list)
    if (set.has(key)) set.delete(key)
    else set.add(key)
    const next = options.map((o) => o.value).filter((v) => set.has(v))
    if (other && set.has(CHIP_MULTI_SELECT_OTHER)) next.push(CHIP_MULTI_SELECT_OTHER)
    onChange(next)
  }

  const choose = (key: string) => {
    if (list.length === 1 && list[0] === key) return
    onChange([key])
  }

  const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0)
  const checkedIndex = options.findIndex((o) => list.includes(o.value) && !o.disabled)
  const stop = checkedIndex >= 0 ? checkedIndex : enabled[0]

  const onArrow = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = e.key === 'ArrowRight' || e.key === 'ArrowDown'
    const backward = e.key === 'ArrowLeft' || e.key === 'ArrowUp'
    if (!forward && !backward) return
    e.preventDefault()
    const at = enabled.indexOf(index)
    if (at < 0 || enabled.length < 2) return
    const target = enabled[(at + (forward ? 1 : -1) + enabled.length) % enabled.length]
    refs.current[target]?.focus()
    choose(options[target].value)
  }

  const note = error ?? helperText
  return (
    <Box sx={{ display: 'grid', gap: solid ? '8px' : `${spacing.md}px`, alignContent: 'start' }}>
      <Box component="span" id={labelId} sx={solid ? { fontFamily: fontFamilies.heading, fontSize: 12, fontWeight: 800, letterSpacing: '.6px', textTransform: 'uppercase', lineHeight: 1, color: colors.textSecondary } : { ...typography.textStyles.label, lineHeight: 1, color: colors.textPrimary }}>
        {label}
      </Box>
      <Box>
        <Box
          role={single ? 'radiogroup' : 'group'}
          aria-labelledby={labelId}
          aria-describedby={note ? noteId : undefined}
          sx={{ display: 'flex', flexWrap: 'wrap', gap: solid ? '8px' : `${spacing.md}px` }}
        >
          {options.map((o, i) => {
            const on = list.includes(o.value)
            if (single) {
              return (
                <Chip
                  key={o.value}
                  label={o.label}
                  on={on}
                  single
                  rounded={rounded}
                  small={small}
                  solid={solid}
                  disabled={Boolean(o.disabled)}
                  tabIndex={i === stop ? 0 : -1}
                  buttonRef={(el) => {
                    refs.current[i] = el
                  }}
                  onKeyDown={(e) => onArrow(e, i)}
                  onToggle={() => choose(o.value)}
                />
              )
            }
            return (
              <Chip
                key={o.value}
                label={o.label}
                on={on}
                rounded={rounded}
                small={small}
                  solid={solid}
                disabled={Boolean(o.disabled) || (full && !on)}
                onToggle={() => toggle(o.value)}
              />
            )
          })}
          {other && !single && (
            <Chip label={other.label} on={otherOn} rounded={rounded} small={small}
                  solid={solid} disabled={full && !otherOn} onToggle={() => toggle(CHIP_MULTI_SELECT_OTHER)} />
          )}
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
