/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { focusRing, linkAttrs } from '../../shell/internal/shared'
import type { SearchPanelItem } from '../../shell/HeaderPanels/HeaderPanels.types'
import type { SearchSuggestProps } from './SearchSuggest.types'

const { colors, radius, sizes, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies

function Highlight({ label, query }: { label: string; query: string }) {
  const q = query.trim()
  const at = q ? label.toLowerCase().indexOf(q.toLowerCase()) : -1
  if (at < 0) return <span>{label}</span>
  return <>{label.slice(0, at)}<b>{label.slice(at, at + q.length)}</b>{label.slice(at + q.length)}</>
}

/**
 * The chosen typed search (`search-suggest`): a pill field with a 2 px green border and a clear button, and under it one panel of
 * suggestions in the page flow: matching queries (typed part in bold), then categories with their piece counts, then shops.
 * A combobox: focus stays in the field, Arrow keys move through the options, Enter opens the one chosen or submits the text.
 */
export function SearchSuggest({ value, onChange, onClear, onSubmit, inputLabel, clearLabel, placeholder, sections, activeItemId, onSelect, linkComponent, id }: SearchSuggestProps) {
  const generated = useId()
  const listId = id ?? `${generated}-list`
  const [own, setOwn] = useState<string | undefined>()
  const active = activeItemId ?? own
  const shown = sections.filter((s) => s.items.length > 0)
  const flat = shown.flatMap((s) => s.items.map((item) => ({ section: s.id, item })))
  const optionId = (itemId: string) => `${listId}-${itemId}`

  const move = (step: number) => {
    if (flat.length === 0) return
    const at = flat.findIndex((entry) => entry.item.id === active)
    const start = step > 0 ? 0 : flat.length - 1
    const next = at < 0 ? start : (at + step + flat.length) % flat.length
    setOwn(flat[next].item.id)
  }
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); move(1) }
    else if (event.key === 'ArrowUp') { event.preventDefault(); move(-1) }
    else if (event.key === 'Enter') {
      const entry = flat.find((e) => e.item.id === active)
      if (entry) { event.preventDefault(); document.getElementById(optionId(entry.item.id))?.click() } else onSubmit?.(value)
    }
  }

  const lead = (sectionId: string, item: SearchPanelItem) => {
    if (sectionId === 'queries') return <MaterialSymbol name="search" size={22} color={colors.textSecondary} />
    if (item.imageUrl || !item.initials) {
      return (
        <Box component="span" aria-hidden sx={{ width: sizes.suggestionThumb, height: sizes.suggestionThumb, flex: 'none', borderRadius: '50%', bgcolor: colors.backgroundSunken, overflow: 'hidden', display: 'inline-block' }}>
          {item.imageUrl ? <Box component="img" src={item.imageUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : null}
        </Box>
      )
    }
    return <Box component="span" aria-hidden sx={{ width: sizes.suggestionThumb, height: sizes.suggestionThumb, flex: 'none', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.smPlus }}>{item.initials}</Box>
  }

  return (
    <Box sx={{ width: '100%', maxWidth: sizes.searchBodyMax, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: `${spacing.md}px`, fontFamily: body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px`, height: sizes.searchField, boxSizing: 'border-box', px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, bgcolor: colors.surface, border: `2px solid ${colors.greenDark}` }}>
        <MaterialSymbol name="search" size={22} />
        <Box
          component="input"
          role="combobox"
          aria-expanded={shown.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active && flat.some((e) => e.item.id === active) ? optionId(active) : undefined}
          aria-label={inputLabel}
          type="search"
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => { setOwn(undefined); onChange(event.target.value) }}
          onKeyDown={onKeyDown}
          sx={{ flex: 1, minWidth: 0, height: '100%', border: 0, outline: 0, bgcolor: 'transparent', p: 0, fontFamily: body, fontSize: typography.fontSizes.md, color: colors.textPrimary, appearance: 'none', '&::-webkit-search-cancel-button': { display: 'none' }, '&::placeholder': { color: colors.textSecondary } }}
        />
        {value ? (
          <Box component="button" type="button" aria-label={clearLabel} onClick={onClear} sx={{ width: sizes.tapTarget, height: sizes.tapTarget, mr: `-${spacing.md}px`, flex: 'none', display: 'grid', placeItems: 'center', border: 0, borderRadius: '50%', bgcolor: 'transparent', color: colors.textPrimary, cursor: 'pointer', '&:focus-visible': focusRing }}>
            <MaterialSymbol name="close" size={20} />
          </Box>
        ) : null}
      </Box>
      {shown.length > 0 ? (
        <Box id={listId} role="listbox" aria-label={inputLabel} sx={{ p: `${spacing.md}px`, bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px` }}>
          {shown.map((section) => (
            <Box key={section.id} role="group" aria-label={section.title || section.id}>
              {section.title ? <Box aria-hidden component="div" sx={{ px: `${spacing.base}px`, pt: `${spacing.mdPlus}px`, pb: `${spacing.xxs}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.sm, letterSpacing: '0.6px', textTransform: 'uppercase', color: colors.textSecondary }}>{section.title}</Box> : null}
              {section.items.map((item) => (
                <Box
                  key={item.id}
                  {...(item.href ? linkAttrs(item.href, linkComponent) : {})}
                  id={optionId(item.id)}
                  role="option"
                  tabIndex={-1}
                  aria-selected={item.id === active}
                  onClick={() => onSelect?.(section.id, item.id)}
                  sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: sizes.searchField, boxSizing: 'border-box', py: `${spacing.xs}px`, px: `${spacing.base}px`, borderRadius: `${radius.lg}px`, color: 'inherit', textDecoration: 'none', cursor: 'pointer', bgcolor: item.id === active ? colors.greenLight : 'transparent', '&:hover': { bgcolor: colors.background } }}
                >
                  {lead(section.id, item)}
                  <Box component="span" sx={{ flex: 1, minWidth: 0, fontSize: typography.fontSizes.basePlus }}>
                    {section.id === 'queries' ? <Highlight label={item.label} query={value} /> : item.label}
                    {item.meta || item.rating ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{[item.meta, item.rating].filter(Boolean).join(' · ')}</Box> : null}
                  </Box>
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
  )
}

export default SearchSuggest
