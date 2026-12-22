import React, { useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { focusRing } from '../../../internal/LabelledField'
import type { SegmentedChoiceProps } from './SegmentedChoice.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: the title is 14.5 px at weight 700 and line height 1.2
 * (`textStyles.body` is weight 500 at 1.45), the description is 12.5 px at 1.3 (`textStyles.caption` is 13 px
 * at 1.4), the gap between them is 3 px (`xxs` is 2), and the chosen fill is `greenTint` (the contract names
 * `greenLight`; the design's #F6FBF7 is `greenTint`).
 */

/** Two or three choices side by side, each a box with a title and one line; one is chosen. Works as a radio group. */
export function SegmentedChoice({ label, showLabel = false, options, value, onChange, disabled = false }: SegmentedChoiceProps) {
  const uid = useId().replace(/:/g, '')
  const labelId = `segmented-${uid}-label`
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const chosen = options.findIndex((o) => o.value === value)
  const stop = chosen >= 0 ? chosen : 0

  const move = (from: number, step: number) => {
    const next = (from + step + options.length) % options.length
    onChange(options[next].value)
    refs.current[next]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (disabled) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      move(index, 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      move(index, -1)
    }
  }

  return (
    <Box sx={{ display: 'grid', gap: `${spacing.md}px`, alignContent: 'start' }}>
      {showLabel && (
        <Box component="span" id={labelId} sx={{ ...typography.textStyles.label, color: disabled ? colors.textDisabled : colors.textPrimary }}>
          {label}
        </Box>
      )}
      <Box
        role="radiogroup"
        aria-label={showLabel ? undefined : label}
        aria-labelledby={showLabel ? labelId : undefined}
        aria-disabled={disabled || undefined}
        sx={{ display: 'grid', gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`, gap: `${spacing.md}px` }}
      >
        {options.map((option, index) => {
          const on = index === chosen
          return (
            <Box
              key={option.value}
              component="button"
              type="button"
              role="radio"
              aria-checked={on}
              disabled={disabled}
              tabIndex={index === stop ? 0 : -1}
              ref={(el: HTMLButtonElement | null) => {
                refs.current[index] = el
              }}
              onClick={() => onChange(option.value)}
              onKeyDown={(e: React.KeyboardEvent) => onKeyDown(e, index)}
              sx={{
                display: 'grid',
                alignContent: 'start',
                gap: '3px',
                minHeight: 48,
                py: `${spacing.base}px`,
                px: `${spacing.basePlus}px`,
                m: 0,
                textAlign: 'left',
                borderRadius: `${radius.control}px`,
                border: on ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`,
                bgcolor: on ? colors.greenTint : colors.surface,
                boxSizing: 'border-box',
                cursor: disabled ? 'default' : 'pointer',
                ...focusRing,
              }}
            >
              <Box
                component="span"
                sx={{ fontFamily: fontFamilies.body, fontSize: 14.5, fontWeight: 700, lineHeight: 1.2, color: disabled ? colors.textDisabled : colors.textPrimary }}
              >
                {option.title}
              </Box>
              {option.description && (
                <Box
                  component="span"
                  sx={{ fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.3, color: disabled ? colors.textDisabled : colors.textSecondary }}
                >
                  {option.description}
                </Box>
              )}
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}

export default SegmentedChoice
