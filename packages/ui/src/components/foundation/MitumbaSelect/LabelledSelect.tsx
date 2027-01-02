import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { LabelledField, describedBy, fieldBoxSx, fieldInputFor } from '../../../internal/LabelledField'
import type { FieldDensity } from '../../../internal/LabelledField'
import { useMitumbaFormat } from '../../../format'
import type { MitumbaSelectOption, MitumbaSelectProps } from './MitumbaSelect.types'

const { colors, spacing, radius, shadows } = tokens
const { fontFamilies } = tokens.typography

/**
 * The labelled, searchable single choice: one combobox input in the labelled field look. Typing
 * filters the list; Up and Down move; Enter picks; Escape closes. The open list uses the library's
 * menu look (radius `md`, the `deep` shadow, a 1px `divider` border).
 */
export function LabelledSelect({
  value,
  name,
  label,
  placeholder,
  options,
  onChange,
  loading = false,
  error,
  disabled = false,
  help,
  searchPlaceholder,
  emptyLabel = '',
  id: idProp,
  size,
  sx,
}: MitumbaSelectProps) {
  const density: FieldDensity = size === 'compact' || size === 'cell' || size === 'form' ? size : 'default'
  const { region } = useMitumbaFormat()
  const list: MitumbaSelectOption[] = useMemo(
    () => (options.length ? options : region.options.map((r) => ({ value: r, label: r }))),
    [options, region.options],
  )
  const fieldLabel = label ?? region.label
  const generated = useId()
  const id = idProp ?? generated
  const listId = `${id}-list`
  const helpId = `${id}-help`
  const errorId = `${id}-error`
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(-1)

  const selected = list.find((o) => o.value === value)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter((o) => o.label.toLowerCase().includes(q) || o.subtitle?.toLowerCase().includes(q))
  }, [list, query])
  const off = disabled || loading

  const close = () => {
    setOpen(false)
    setQuery('')
    setActive(-1)
  }
  const openList = () => {
    if (off) return
    setOpen(true)
    const at = filtered.findIndex((o) => o.value === value)
    setActive(at >= 0 ? at : 0)
  }
  const pick = (o: MitumbaSelectOption) => {
    if (o.disabled) return
    onChange(o.value)
    close()
  }
  const move = (step: number) => {
    if (!open) {
      openList()
      return
    }
    if (!filtered.length) return
    setActive((a) => (a + step + filtered.length) % filtered.length)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      move(1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      move(-1)
    } else if (e.key === 'Enter') {
      if (open && filtered[active]) {
        e.preventDefault()
        pick(filtered[active])
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault()
        close()
      }
    } else if (e.key === 'Tab') {
      close()
    }
  }

  const optionId = (i: number) => `${id}-opt-${i}`

  useEffect(() => {
    if (!open || active < 0) return
    const el = document.getElementById(`${id}-opt-${active}`)
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' })
  }, [open, active, id])
  const shown = open ? query : selected?.label ?? ''

  return (
    <Box sx={[{ width: '100%', position: 'relative' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <LabelledField htmlFor={id} label={fieldLabel} help={help} error={error} helpId={helpId} errorId={errorId} density={density}>
        <Box sx={[fieldBoxSx({ error: Boolean(error), disabled: off, density }), { cursor: off ? 'default' : 'pointer' }, density !== 'default' && { pr: '12px', '&:focus-within': { pr: '11px' } }]} onMouseDown={(e: React.MouseEvent) => {
          if (off || e.target === inputRef.current) return
          e.preventDefault()
          inputRef.current?.focus()
          if (open) close()
          else openList()
        }}>
          <Box
            component="input"
            ref={inputRef}
            id={id}
            name={name}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && active >= 0 && filtered[active] ? optionId(active) : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy({ help, error, helpId, errorId })}
            aria-busy={loading || undefined}
            disabled={off}
            value={shown}
            placeholder={open ? searchPlaceholder ?? placeholder : placeholder}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setQuery(e.target.value)
              setOpen(true)
              setActive(0)
            }}
            onClick={() => (open ? undefined : openList())}
            onKeyDown={onKeyDown}
            onBlur={close}
            sx={[fieldInputFor(density), { cursor: 'inherit' }]}
          />
          <MaterialSymbol name="expand_more" size={density === 'default' ? 22 : 20} color={colors.textSecondary} />
        </Box>
      </LabelledField>
      <Box
        component="ul"
        id={listId}
        role="listbox"
        aria-label={fieldLabel}
        hidden={!open}
        sx={{
          display: open ? 'block' : 'none',
          position: 'absolute',
          zIndex: 10,
          left: 0,
          right: 0,
          mt: `${spacing.xs}px`,
          mx: 0,
          mb: 0,
          p: `${spacing.xs}px 0`,
          listStyle: 'none',
          maxHeight: 288,
          overflowY: 'auto',
          bgcolor: colors.surface,
          border: `1px solid ${colors.divider}`,
          borderRadius: `${radius.md}px`,
          boxShadow: shadows.deep,
        }}
      >
        {filtered.map((o, i) => {
          const isSel = o.value === value
          return (
            <Box
              component="li"
              key={o.value}
              id={optionId(i)}
              role="option"
              aria-selected={isSel}
              aria-disabled={o.disabled || undefined}
              onMouseDown={(e: React.MouseEvent) => e.preventDefault()}
              onClick={() => pick(o)}
              onMouseEnter={() => setActive(i)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: `${spacing.base}px`,
                minHeight: 48,
                px: `${spacing.lg}px`,
                boxSizing: 'border-box',
                cursor: o.disabled ? 'default' : 'pointer',
                fontFamily: fontFamilies.body,
                fontSize: 15,
                fontWeight: isSel ? 700 : 500,
                color: o.disabled ? colors.textDisabled : colors.textPrimary,
                bgcolor: i === active ? colors.background : 'transparent',
                ...(isSel && { color: colors.greenDark }),
              }}
            >
              <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                {o.label}
              </Box>
              {isSel && <MaterialSymbol name="check" size={18} color={colors.greenDark} />}
            </Box>
          )
        })}
        {filtered.length === 0 && emptyLabel && (
          <Box component="li" role="presentation" sx={{ minHeight: 48, display: 'flex', alignItems: 'center', px: `${spacing.lg}px`, fontFamily: fontFamilies.body, fontSize: 15, color: colors.textSecondary }}>
            {emptyLabel}
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default LabelledSelect
