import React, { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, hitArea48 } from '../../../internal/LabelledField'
import type { FilterChipOption, FilterChipsProps } from './FilterChips.types'

const { colors, spacing } = tokens
const { body } = tokens.typography.fontFamilies

// Plain dimensions the designs draw and no token covers: 30, 32 and 34 px chip heights, 12.5 and 13 px text, the 10 px corner.
const FONT = { 30: 12, 32: 12.5, 34: 13 } as const
const RADIUS = { 30: 16, 32: 16, 34: 17 } as const

function rovingIndex(single: boolean, isStop: boolean): number | undefined {
  if (!single) return undefined
  return isStop ? 0 : -1
}

interface ChipProps {
  option: FilterChipOption
  on: boolean
  size: 30 | 32 | 34
  rounded: boolean
  single: boolean
  check: boolean
  disabled: boolean
  tabIndex?: number
  onPick: () => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void
  buttonRef: (el: HTMLButtonElement | null) => void
}

function Chip({ option, on, size, rounded, single, check, disabled, tabIndex, onPick, onKeyDown, buttonRef }: ChipProps) {
  const hasCount = option.count !== undefined
  let fontSize: number = FONT[size]
  if (rounded && size === 34) fontSize = 12.5
  let fill: string = on ? colors.textPrimary : colors.white
  if (disabled) fill = colors.background
  let color: string = on ? colors.white : colors.textPrimary
  if (disabled) color = colors.textTertiary
  let borderColor: string = on ? colors.textPrimary : colors.border
  if (disabled) borderColor = colors.background
  return (
    <Box
      component="button"
      type="button"
      ref={buttonRef}
      role={single ? 'radio' : undefined}
      aria-checked={single ? on : undefined}
      aria-pressed={single ? undefined : on}
      aria-label={hasCount ? `${option.label}, ${option.count}` : undefined}
      disabled={disabled}
      tabIndex={tabIndex}
      onClick={onPick}
      onKeyDown={onKeyDown}
      sx={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${spacing.sm}px`,
        height: size,
        m: 0,
        px: size === 34 ? '13px' : `${spacing.base}px`,
        boxSizing: 'border-box',
        borderRadius: rounded ? '10px' : `${RADIUS[size]}px`,
        border: `1px solid ${borderColor}`,
        backgroundColor: fill,
        color,
        fontFamily: body,
        fontSize,
        fontWeight: 700,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        cursor: disabled ? 'default' : 'pointer',
        ...hitArea48,
        ...focusRing,
      }}
    >
      {option.icon && <MaterialSymbol name={option.icon} size={16} />}
      {on && check && <MaterialSymbol name="check" size={16} />}
      {option.label}
      {hasCount && <Box component="span" aria-hidden sx={{ opacity: 0.7 }}>{option.count}</Box>}
    </Box>
  )
}

/**
 * A row of pill chips for filtering or choosing, where a chosen chip is filled with the primary text colour.
 * Single choice is a radio group (one is always chosen); multiple is a group of toggle buttons.
 */
export function FilterChips({
  options,
  value,
  onChange,
  multiple = false,
  label,
  size = 32,
  shape = 'pill',
  checkOnSelected = false,
  collapseAfter,
  moreLabel = (hidden) => `+${hidden} more`,
  onSelectAll,
  selectAllLabel = 'Select all',
  clearLabel = 'Clear',
  overflow = 'wrap',
  bleed = 0,
  disabled = false,
}: FilterChipsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const moreRef = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState(false)
  const focusAfterExpand = useRef<number | null>(null)
  const list = typeof value === 'string' ? [value] : value
  const collapsed = collapseAfter !== undefined && !expanded && options.length > collapseAfter
  const shown = collapsed ? options.slice(0, collapseAfter) : options
  const hidden = options.length - shown.length
  const single = !multiple
  const rounded = shape === 'rounded'

  const enabled = shown.map((o, i) => (o.disabled || disabled ? -1 : i)).filter((i) => i >= 0)
  const checkedIndex = shown.findIndex((o) => list.includes(o.value) && !o.disabled)
  const stop = checkedIndex >= 0 ? checkedIndex : enabled[0]

  const toggle = (key: string) => {
    const set = new Set(list)
    if (set.has(key)) set.delete(key)
    else set.add(key)
    onChange(options.map((o) => o.value).filter((v) => set.has(v)))
  }
  const choose = (key: string) => {
    if (list.length === 1 && list[0] === key) return
    onChange(key)
  }

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!single) return
    let target = -1
    const at = enabled.indexOf(index)
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') target = enabled[(at + 1) % enabled.length]
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') target = enabled[(at - 1 + enabled.length) % enabled.length]
    else if (e.key === 'Home') [target] = enabled
    else if (e.key === 'End') target = enabled[enabled.length - 1]
    if (target < 0 || at < 0) return
    e.preventDefault()
    refs.current[target]?.focus()
    choose(shown[target].value)
  }

  // The chosen chip is scrolled into view on mount and when it changes.
  const chosenKey = list.join('|')
  useEffect(() => {
    if (overflow !== 'scroll') return
    const i = shown.findIndex((o) => list.includes(o.value))
    refs.current[i]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenKey, overflow])

  // After "+N more", focus moves to the first chip that was hidden.
  useEffect(() => {
    if (expanded && focusAfterExpand.current !== null) {
      refs.current[focusAfterExpand.current]?.focus()
      focusAfterExpand.current = null
    }
  }, [expanded])

  const expand = () => {
    focusAfterExpand.current = shown.length
    setExpanded(true)
  }

  const allOn = multiple && options.filter((o) => !o.disabled).every((o) => list.includes(o.value))
  const textButton = { border: 0, background: 'transparent', p: 0, minHeight: size, fontFamily: body, fontSize: 12.5, fontWeight: 700, color: colors.greenDark, cursor: 'pointer', ...focusRing, borderRadius: '8px' } as const
  const scroll = overflow === 'scroll'
  return (
    <Box
      role={single ? 'radiogroup' : 'group'}
      aria-label={label}
      data-testid="filter-chips"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.sm}px`,
        ...(scroll
          ? { flexWrap: 'nowrap', overflowX: 'auto', py: '8px', my: '-8px', mx: `-${bleed}px`, px: `${bleed}px`, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }
          : { flexWrap: 'wrap' }),
      }}
    >
      {shown.map((o, i) => {
        const on = list.includes(o.value)
        return (
          <Chip
            key={o.value}
            option={o}
            on={on}
            size={size}
            rounded={rounded}
            single={single}
            check={checkOnSelected}
            disabled={Boolean(o.disabled) || disabled}
            tabIndex={rovingIndex(single, i === stop)}
            onPick={() => (single ? choose(o.value) : toggle(o.value))}
            onKeyDown={(e) => onKey(e, i)}
            buttonRef={(el) => {
              refs.current[i] = el
            }}
          />
        )
      })}
      {hidden > 0 && (
        <Box component="button" type="button" ref={moreRef} onClick={expand} sx={{ ...textButton, flex: 'none', px: '6px' }}>{moreLabel(hidden)}</Box>
      )}
      {onSelectAll && multiple && (
        <Box component="button" type="button" onClick={() => (allOn ? onChange([]) : onSelectAll())} sx={{ ...textButton, flex: 'none', px: '6px' }}>
          {allOn ? clearLabel : selectAllLabel}
        </Box>
      )}
    </Box>
  )
}

export default FilterChips
