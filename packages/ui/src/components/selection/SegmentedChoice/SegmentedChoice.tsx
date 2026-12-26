import React, { useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { focusRing } from '../../../internal/LabelledField'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SegmentedChoiceOption, SegmentedChoiceProps } from './SegmentedChoice.types'

const { colors, spacing, radius, typography } = tokens
const { fontFamilies } = typography

/*
 * Values from the chosen design as plain dimensions: in the side-by-side row the title is 14.5 px at weight 700
 * and line height 1.2 (`textStyles.body` is weight 500 at 1.45), the description is 12.5 px at 1.3
 * (`textStyles.caption` is 13 px at 1.4), the gap between them is 3 px (`xxs` is 2), and the chosen fill is
 * `greenTint` (the design's #F6FBF7).
 * The stacked and grid cards draw the title at 14 px / 1.3, the line at 12.5 px / 1.45, the amount at 13 px / 800,
 * the radio dot 20 px with a 10 px centre, and the icon cards a 13.5 px title with a 12 px line and a 22 px icon.
 * A chosen card keeps its padding as the design has it, so its content sits 1 px further in than an unchosen one.
 */

/** One choice from a short list, drawn as cards: side by side, stacked or in a grid, with an optional radio dot or icon and a right-hand amount. Works as a radio group. */
export function SegmentedChoice({
  label,
  showLabel = false,
  options,
  value,
  onChange,
  disabled = false,
  layout = 'row',
  columns = 2,
  marker = 'none',
  selectedFill = 'tint',
  density = 'regular',
}: SegmentedChoiceProps) {
  const uid = useId().replace(/:/g, '')
  const labelId = `segmented-${uid}-label`
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const chosen = options.findIndex((o) => o.value === value)
  const enabled = (i: number) => !disabled && !options[i].disabled
  const firstEnabled = options.findIndex((_, i) => enabled(i))
  const stop = chosen >= 0 && enabled(chosen) ? chosen : Math.max(firstEnabled, 0)
  // The side-by-side row with no marker and no right-hand text is the original look and structure.
  const plain = layout === 'row' && marker === 'none' && !options.some((o) => o.aside != null)
  const fill = selectedFill === 'light' ? colors.greenLight : colors.greenTint

  const move = (from: number, step: number) => {
    for (let n = 1; n <= options.length; n += 1) {
      const next = (from + step * n + options.length * n) % options.length
      if (enabled(next)) {
        onChange(options[next].value)
        refs.current[next]?.focus()
        return
      }
    }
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

  let groupSx: Record<string, unknown>
  if (layout === 'stack') {
    groupSx = { display: 'grid', gap: `${spacing.mdPlus}px` }
  } else if (layout === 'grid') {
    const cols = `repeat(${columns}, minmax(0, 1fr))`
    groupSx = {
      display: 'grid',
      gridTemplateColumns: marker === 'radio' ? { xs: '1fr', sm: cols } : cols,
      gap: marker === 'icon' ? `${spacing.mdPlus}px` : `${spacing.md}px`,
    }
  } else {
    groupSx = { display: 'grid', gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`, gap: `${spacing.md}px` }
  }

  const cardPadding = () => {
    if (density === 'compact') return `${spacing.base}px`
    if (layout === 'grid' && marker === 'radio') return `${spacing.base}px ${spacing.basePlus}px`
    return `${spacing.basePlus}px`
  }

  const renderOption = (option: SegmentedChoiceOption, index: number) => {
    const on = index === chosen
    const off = !enabled(index)
    const quiet = disabled || option.disabled
    const titleId = `segmented-${uid}-${index}-title`
    const descId = `segmented-${uid}-${index}-desc`
    const asideId = `segmented-${uid}-${index}-aside`
    const iconCard = marker === 'icon'
    const titleColor = quiet ? colors.textTertiary : colors.textPrimary
    const lineColor = quiet ? colors.textTertiary : colors.textSecondary
    const common = {
      m: 0,
      textAlign: 'left',
      borderRadius: `${radius.control}px`,
      border: on ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`,
      boxSizing: 'border-box',
      cursor: off ? 'default' : 'pointer',
      ...focusRing,
    } as const
    const cardSx = plain
      ? {
          ...common,
          display: 'grid',
          alignContent: 'start',
          gap: '3px',
          minHeight: 48,
          py: `${spacing.base}px`,
          px: `${spacing.basePlus}px`,
          bgcolor: on ? fill : colors.surface,
        }
      : {
          ...common,
          display: 'flex',
          alignItems: 'flex-start',
          gap: iconCard ? `${spacing.mdPlus}px` : `${spacing.base}px`,
          minHeight: 48,
          p: cardPadding(),
          bgcolor: (() => {
            if (option.disabled) return colors.background
            return on ? fill : colors.white
          })(),
        }
    const titleSx = plain
      ? { fontFamily: fontFamilies.body, fontSize: 14.5, fontWeight: 700, lineHeight: 1.2, color: disabled ? colors.textDisabled : colors.textPrimary }
      : { fontFamily: fontFamilies.body, fontSize: iconCard ? 13.5 : 14, fontWeight: 700, lineHeight: iconCard ? 'normal' : 1.3, color: titleColor }
    const lineSx = plain
      ? { fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.3, color: disabled ? colors.textDisabled : colors.textSecondary }
      : { fontFamily: fontFamilies.body, fontSize: iconCard ? 12 : 12.5, fontWeight: 500, lineHeight: 1.45, color: lineColor }

    const titleEl = (
      <Box component="span" id={plain ? undefined : titleId} sx={titleSx}>
        {option.title}
      </Box>
    )
    const lineEl = option.description ? (
      <Box component="span" id={plain ? undefined : descId} sx={lineSx}>
        {option.description}
      </Box>
    ) : null

    return (
      <Box
        key={option.value}
        component="button"
        type="button"
        role="radio"
        aria-checked={on}
        aria-labelledby={plain ? undefined : titleId}
        aria-describedby={plain ? undefined : [option.description ? descId : null, option.aside != null ? asideId : null].filter(Boolean).join(' ') || undefined}
        disabled={off}
        tabIndex={index === stop ? 0 : -1}
        ref={(el: HTMLButtonElement | null) => {
          refs.current[index] = el
        }}
        onClick={() => onChange(option.value)}
        onKeyDown={(e: React.KeyboardEvent) => onKeyDown(e, index)}
        sx={cardSx}
      >
        {plain ? (
          <>
            {titleEl}
            {lineEl}
          </>
        ) : (
          <>
            {marker === 'radio' && (
              <Box
                component="span"
                aria-hidden
                sx={{
                  flex: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 20,
                  height: 20,
                  mt: '1px',
                  boxSizing: 'border-box',
                  borderRadius: `${radius.full}px`,
                  border: `2px solid ${on ? colors.greenDark : colors.border}`,
                }}
              >
                {on && <Box component="span" sx={{ width: 10, height: 10, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark }} />}
              </Box>
            )}
            {iconCard && option.icon && (
              <Box component="span" aria-hidden sx={{ flex: 'none', display: 'inline-flex', color: on && !quiet ? colors.greenDark : colors.textSecondary }}>
                <MaterialSymbol name={option.icon} size={22} />
              </Box>
            )}
            <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: iconCard ? '3px' : `${spacing.xs}px` }}>
              {titleEl}
              {lineEl}
            </Box>
            {option.aside != null && (
              <Box
                component="span"
                id={asideId}
                sx={{ flex: 'none', whiteSpace: 'nowrap', fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 800, lineHeight: 1.3, color: titleColor }}
              >
                {option.aside}
              </Box>
            )}
          </>
        )}
      </Box>
    )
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
        sx={groupSx}
      >
        {options.map(renderOption)}
      </Box>
    </Box>
  )
}

export default SegmentedChoice
