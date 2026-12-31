import React, { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { SearchFieldProps, SortButtonProps } from './SearchField.types'

const { colors, shadows, radius, spacing } = tokens
const { body, bodySm } = tokens.typography.textStyles

/**
 * An inline filter field shaped as a pill, for filtering a list on the page. It never submits: Enter does nothing,
 * Escape clears. For the marketplace search use `MitumbaSearchBar`.
 */
export function SearchField({
  value,
  onChange,
  label,
  placeholder,
  size = 40,
  tone = 'surface',
  width = '100%',
  maxLength = 80,
  debounceMs = 0,
  clearLabel = 'Clear search',
}: SearchFieldProps) {
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()
  useEffect(() => setDraft(value), [value])
  useEffect(() => () => clearTimeout(timer.current), [])

  const push = (next: string) => {
    setDraft(next)
    clearTimeout(timer.current)
    if (debounceMs > 0) timer.current = setTimeout(() => onChange(next), debounceMs)
    else onChange(next)
  }
  const clear = () => {
    clearTimeout(timer.current)
    setDraft('')
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: `${spacing.mdPlus}px`,
        boxSizing: 'border-box',
        width,
        height: size,
        pl: `${spacing.basePlus}px`,
        pr: `${spacing.mdPlus}px`,
        borderRadius: `${radius.full}px`,
        border: `1px solid ${colors.divider}`,
        bgcolor: tone === 'muted' ? colors.background : colors.white,
        color: colors.textSecondary,
        '&:focus-within': { border: `2px solid ${colors.greenDark}`, pl: `${spacing.basePlus - 1}px`, pr: `${spacing.mdPlus - 1}px` },
      }}
    >
      <MaterialSymbol name="search" size={20} />
      <Box
        component="input"
        ref={inputRef}
        type="search"
        role="searchbox"
        aria-label={label}
        placeholder={placeholder ?? label}
        value={draft}
        maxLength={maxLength}
        autoComplete="off"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => push(e.target.value)}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === 'Escape' && draft) {
            e.preventDefault()
            clear()
          }
        }}
        sx={{
          flex: 1,
          minWidth: 0,
          height: '100%',
          m: 0,
          p: 0,
          border: 'none',
          outline: 'none',
          bgcolor: 'transparent',
          fontFamily: bodySm.fontFamily,
          fontSize: bodySm.fontSize,
          fontWeight: bodySm.fontWeight,
          lineHeight: 1,
          color: colors.textPrimary,
          '&::placeholder': { color: colors.textSecondary, opacity: 1 },
          '&::-webkit-search-cancel-button, &::-webkit-search-decoration': { display: 'none', WebkitAppearance: 'none' },
        }}
      />
      {draft && (
        <Box
          component="button"
          type="button"
          aria-label={clearLabel}
          onClick={clear}
          sx={{
            position: 'relative',
            display: 'inline-flex',
            flex: 'none',
            p: 0,
            m: 0,
            border: 'none',
            bgcolor: 'transparent',
            color: colors.textSecondary,
            cursor: 'pointer',
            borderRadius: '50%',
            '&::before': { content: '""', position: 'absolute', left: '50%', top: '50%', width: 48, height: 48, transform: 'translate(-50%, -50%)' },
            '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
          }}
        >
          <MaterialSymbol name="close" size={20} />
        </Box>
      )}
    </Box>
  )
}

const pillSx = (size: number) => ({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: `${spacing.sm}px`,
  boxSizing: 'border-box',
  height: size,
  px: `${spacing.basePlus}px`,
  m: 0,
  borderRadius: `${radius.full}px`,
  border: `1px solid ${colors.border}`,
  bgcolor: colors.white,
  color: colors.textPrimary,
  fontFamily: body.fontFamily,
  fontSize: 13,
  fontWeight: 700,
  lineHeight: 1,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
} as const)

/** The result-count row's sort: the plain label and a chevron, 15 px, no border. */
const textSx = {
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  height: 44,
  p: 0,
  m: 0,
  border: 'none',
  bgcolor: 'transparent',
  color: colors.textPrimary,
  fontFamily: body.fontFamily,
  fontSize: tokens.typography.fontSizes.basePlus,
  fontWeight: 400,
  lineHeight: 1,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
} as const

/** The results head's sort: a 40 px outlined select (8 px corners, 1 px line) with the word Sort set on the border. */
const fieldSx = {
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  height: 40,
  minWidth: 200,
  px: '12px',
  m: 0,
  borderRadius: `${radius.md}px`,
  // The design's select line, #8E8E86: no token covers it.
  border: '1px solid #8E8E86',
  bgcolor: 'transparent',
  color: colors.textPrimary,
  fontFamily: body.fontFamily,
  fontSize: tokens.typography.fontSizes.basePlus,
  fontWeight: 400,
  lineHeight: 1,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
} as const

/** A pill that opens a menu of sorts: the current sort on the button, the chosen one checked in the menu. */
export function SortButton({ label, options, value, onChange, size = 40, nameLabel = 'Sort', appearance = 'pill' }: SortButtonProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const open = Boolean(anchor)
  const menuId = React.useId()
  return (
    <>
      <Box
        component="button"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${nameLabel}: ${label}`}
        onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
        sx={{ pill: pillSx(size), text: textSx, field: fieldSx }[appearance]}
      >
        {appearance === 'pill' && <MaterialSymbol name="swap_vert" size={18} />}
        {appearance === 'field' && (
          <Box component="span" sx={{ position: 'absolute', left: 8, top: -8, px: '4px', bgcolor: colors.background, color: colors.textSecondary, fontFamily: body.fontFamily, fontSize: 12, lineHeight: '16px' }}>
            {nameLabel}
          </Box>
        )}
        {appearance === 'field' ? <Box component="span" sx={{ flex: 1, textAlign: 'left' }}>{label}</Box> : label}
        {appearance === 'text' && <MaterialSymbol name="expand_more" size={18} />}
        {appearance === 'field' && <MaterialSymbol name="expand_more" size={24} />}
      </Box>
      <Menu
        id={menuId}
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        slotProps={{ paper: { sx: { mt: `${spacing.xs}px`, borderRadius: `${radius.lg}px`, boxShadow: shadows.popover, minWidth: 180 } } }}
        MenuListProps={{ 'aria-label': nameLabel }}
      >
        {options.map((o) => {
          const chosen = o.value === value
          return (
            <MenuItem
              key={o.value}
              role="menuitemradio"
              aria-checked={chosen}
              selected={chosen}
              onClick={() => {
                onChange(o.value)
                setAnchor(null)
              }}
              sx={{ minHeight: 44, gap: `${spacing.mdPlus}px`, fontFamily: body.fontFamily, fontSize: 14, fontWeight: chosen ? 700 : 500, color: colors.textPrimary }}
            >
              <Box component="span" sx={{ flex: 1 }}>{o.label}</Box>
              {chosen && <MaterialSymbol name="check" size={18} color={colors.greenDark} />}
            </MenuItem>
          )
        })}
      </Menu>
    </>
  )
}

export default SearchField
