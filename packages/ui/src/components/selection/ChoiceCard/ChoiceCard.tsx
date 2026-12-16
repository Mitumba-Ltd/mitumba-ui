import React, { createContext, useCallback, useContext, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ChoiceCardProps, ChoiceGroupProps, ChoiceLayout } from './ChoiceCard.types'

const { colors, spacing, radius } = tokens
const { textStyles } = tokens.typography
type TextStyle = (typeof textStyles)[keyof typeof textStyles]
const text = (s: TextStyle) => ({
  fontFamily: s.fontFamily,
  fontSize: s.fontSize,
  fontWeight: s.fontWeight,
  lineHeight: s.lineHeight,
  letterSpacing: s.letterSpacing,
})

interface GroupContext {
  value: string | null
  tabValue: string | null
  layout: ChoiceLayout
  choose: (value: string) => void
}
const Context = createContext<GroupContext | null>(null)

const ENABLED = '[role="radio"]:not([aria-disabled="true"])'

/** A radio group of ChoiceCards: one tab stop, arrow keys move and choose, Space chooses. */
export function ChoiceGroup({ 'aria-label': ariaLabel, value, onChange, layout, children }: ChoiceGroupProps) {
  const theme = useTheme()
  const wide = useMediaQuery(theme.breakpoints.up('md'))
  const resolved: ChoiceLayout = layout ?? (wide ? 'tile' : 'row')
  const ref = useRef<HTMLDivElement>(null)
  const [tabValue, setTabValue] = useState<string | null>(value)

  // The tab stop is the chosen card, or the first enabled one when nothing is chosen.
  useLayoutEffect(() => {
    const enabled = [...(ref.current?.querySelectorAll<HTMLElement>(ENABLED) ?? [])].map((el) => el.dataset.value ?? '')
    const next = value !== null && enabled.includes(value) ? value : enabled[0] ?? null
    setTabValue((current) => (current === next ? current : next))
  }, [value, children])

  const choose = useCallback(
    (next: string) => {
      if (next !== value) onChange(next)
    },
    [value, onChange],
  )

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const forward = ['ArrowRight', 'ArrowDown'].includes(event.key)
    const backward = ['ArrowLeft', 'ArrowUp'].includes(event.key)
    if (!forward && !backward) return
    const radios = [...(ref.current?.querySelectorAll<HTMLElement>(ENABLED) ?? [])]
    if (radios.length === 0) return
    event.preventDefault()
    const at = radios.indexOf(event.target as HTMLElement)
    let to = 0
    if (at >= 0) to = (at + (forward ? 1 : -1) + radios.length) % radios.length
    else if (backward) to = radios.length - 1
    const target = radios[to]
    target.focus()
    choose(target.dataset.value ?? '')
  }

  const context = useMemo(() => ({ value, tabValue, layout: resolved, choose }), [value, tabValue, resolved, choose])

  return (
    <Context.Provider value={context}>
      <Box
        ref={ref}
        role="radiogroup"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        sx={
          resolved === 'tile'
            ? { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: `${spacing.lg}px` }
            : { display: 'grid', gap: `${spacing.base}px` }
        }
      >
        {children}
      </Box>
    </Context.Provider>
  )
}

function Radio({ on }: { on: boolean }) {
  return (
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
        boxSizing: 'border-box',
        borderRadius: '50%',
        border: `2px solid ${on ? colors.greenDark : colors.controlBorder}`,
      }}
    >
      {on && <Box component="span" sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: colors.greenDark }} />}
    </Box>
  )
}

/** One choice: an icon square, a title and a short list of facts. Used inside a ChoiceGroup. */
export function ChoiceCard({ value, title, icon, facts, tone = 'green', layout, disabled = false }: ChoiceCardProps) {
  const group = useContext(Context)
  const titleId = useId()
  const factsId = useId()
  const mode = layout ?? group?.layout ?? 'tile'
  const on = group?.value === value
  const row = mode === 'row'
  const square = row ? 40 : 52
  const iconSize = row ? 25 : 29
  const [soft, strong] = tone === 'earth' ? [colors.earthLight, colors.earthDark] : [colors.greenLight, colors.greenDark]
  const border = on ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`
  // The border grows from 1 px to 2 px; the padding gives the 1 px back so nothing moves.
  const shrink = on ? 1 : 0

  const choose = () => {
    if (!disabled) group?.choose(value)
  }

  const iconSquare = (
    <Box
      component="span"
      aria-hidden
      sx={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: square,
        height: square,
        borderRadius: `${radius.xl}px`,
        bgcolor: soft,
        color: strong,
      }}
    >
      {typeof icon === 'string' ? <MaterialSymbol name={icon} size={iconSize} /> : icon}
    </Box>
  )

  const titleNode = (
    <Box
      component="span"
      id={titleId}
      sx={{ ...text(row ? textStyles.titleSm : textStyles.title), fontWeight: 800, color: colors.textPrimary, minWidth: 0 }}
    >
      {title}
    </Box>
  )

  const factList = (
    <Box
      component="ul"
      id={factsId}
      sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${row ? spacing.sm : spacing.md}px` }}
    >
      {facts.map((fact) => (
        <Box component="li" key={fact} sx={{ display: 'flex', gap: `${spacing.md}px`, alignItems: 'flex-start', ...text(textStyles.body), color: colors.textPrimary }}>
          <Box component="span" sx={{ mt: '1px', display: 'inline-flex' }}>
            <MaterialSymbol name="check" size={19} color={colors.greenDark} />
          </Box>
          <span>{fact}</span>
        </Box>
      ))}
    </Box>
  )

  return (
    <Box
      role="radio"
      aria-checked={on}
      aria-disabled={disabled || undefined}
      aria-labelledby={titleId}
      aria-describedby={factsId}
      data-value={value}
      tabIndex={!disabled && group?.tabValue === value ? 0 : -1}
      onClick={choose}
      onKeyDown={(event: React.KeyboardEvent) => {
        if (event.key === ' ' && event.target === event.currentTarget) {
          event.preventDefault()
          choose()
        }
      }}
      sx={{
        boxSizing: 'border-box',
        display: 'grid',
        alignContent: 'start',
        gap: `${row ? spacing.base : spacing.basePlus}px`,
        padding: row
          ? `${spacing.basePlus - shrink}px ${spacing.lg - shrink}px ${spacing.lg - shrink}px`
          : `${spacing.xxl - shrink}px`,
        borderRadius: `${row ? radius.cardLg : radius.xxl}px`,
        bgcolor: on ? colors.greenTint : colors.surface,
        border,
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'default' : 'pointer',
        '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
      }}
    >
      {row ? (
        <>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px` }}>
            {iconSquare}
            <Box sx={{ flex: 1, minWidth: 0 }}>{titleNode}</Box>
            <Radio on={on} />
          </Box>
          {factList}
        </>
      ) : (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            {iconSquare}
            <Radio on={on} />
          </Box>
          {titleNode}
          {factList}
        </>
      )}
    </Box>
  )
}

export default ChoiceCard
