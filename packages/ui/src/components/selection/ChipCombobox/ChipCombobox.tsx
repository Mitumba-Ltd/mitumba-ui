/* eslint-disable react/jsx-props-no-spreading -- MUI's Autocomplete hands its render functions the props the parts must carry */
import React, { useId, useMemo } from 'react'
import Box from '@mui/material/Box'
import Autocomplete from '@mui/material/Autocomplete'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { FIELD_GAP, fieldText, focusRing } from '../../../internal/LabelledField'
import type { ChipComboboxOption, ChipComboboxProps } from './ChipCombobox.types'

const { colors, spacing, radius } = tokens

/** Whether a typed search matches an option: its label or one of its keywords, ignoring case, accents and spaces at the ends. */
export function matchesOption(option: ChipComboboxOption, search: string): boolean {
  const fold = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const wanted = fold(search.trim())
  if (!wanted) return true
  return [option.label, ...(option.keywords ?? [])].some((text) => fold(text).includes(wanted))
}

// Module-level so their identity never changes: the list resets what is typed whenever one of its callbacks changes.
const optionLabel = (option: ChipComboboxOption) => option.label
const sameOption = (a: ChipComboboxOption, b: ChipComboboxOption) => a.value === b.value
const filterBySearch = (all: ChipComboboxOption[], state: { inputValue: string }) => all.filter((option) => matchesOption(option, state.inputValue))

/**
 * A searchable dropdown that chooses several options, each chosen option a removable chip in the field. Typing filters
 * the list; Enter or a click chooses; Backspace in an empty field, or the chip's remove button, removes. Built on the
 * combobox pattern (a listbox with `aria-multiselectable`), so it works with the keyboard and a screen reader.
 */
export function ChipCombobox({
  label, options, value, onChange, placeholder, helperText, error, noOptionsText = 'No match', removeLabel = (chipLabel) => `Remove ${chipLabel}`,
  disabled = false, size = 'default', name,
}: ChipComboboxProps) {
  const uid = useId()
  const labelId = `chip-combobox-${uid}-label`
  const noteId = `chip-combobox-${uid}-note`
  // The same array while the value and options are the same: the list resets what is typed whenever its value changes.
  const chosen = useMemo(() => {
    const byValue = new Map(options.map((option) => [option.value, option]))
    return value.map((v) => byValue.get(v)).filter((option): option is ChipComboboxOption => option !== undefined)
  }, [options, value])
  const note = error ?? helperText
  const minHeight = size === 'compact' ? 44 : 52

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${FIELD_GAP}px` }}>
      <Box component="span" id={labelId} sx={{ ...fieldText.label, color: colors.textPrimary }}>{label}</Box>
      <Autocomplete<ChipComboboxOption, true, false, false>
        multiple
        disableCloseOnSelect
        openOnFocus
        autoHighlight
        disabled={disabled}
        options={options}
        value={chosen}
        onChange={(_, next) => onChange(next.map((option) => option.value))}
        isOptionEqualToValue={sameOption}
        getOptionLabel={optionLabel}
        filterOptions={filterBySearch}
        noOptionsText={noOptionsText}
        clearIcon={null}
        forcePopupIcon
        popupIcon={<MaterialSymbol name="expand_more" size={22} />}
        slotProps={{
          paper: { sx: { mt: '4px', borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, boxShadow: 'none', fontFamily: fieldText.input.fontFamily } },
          listbox: { 'aria-labelledby': labelId, sx: { p: '6px' } } as never,
        }}
        renderTags={(tags, getTagProps) => tags.map((option, index) => {
          const { key, onDelete, ...rest } = getTagProps({ index }) as ReturnType<typeof getTagProps> & { key: string; onDelete: (e: unknown) => void }
          return (
            <Box
              key={key}
              component="span"
              {...(rest as object)}
              sx={{
                display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, height: 32, pl: `${spacing.md}px`, pr: '4px', m: '2px',
                borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, border: `1px solid ${colors.greenDark}`, boxSizing: 'border-box',
                fontFamily: fieldText.input.fontFamily, fontSize: 14, fontWeight: 600, lineHeight: 1, color: colors.greenDark,
                '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
              }}
            >
              {option.label}
              {!disabled && (
                <Box
                  component="button" type="button" aria-label={removeLabel(option.label)} onClick={onDelete as never} tabIndex={-1}
                  sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, p: 0, m: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: 'inherit', cursor: 'pointer', ...focusRing }}
                >
                  <MaterialSymbol name="close" size={16} />
                </Box>
              )}
            </Box>
          )
        })}
        renderOption={(props, option, { selected }) => {
          const { key, ...rest } = props as typeof props & { key: string }
          return (
            <Box
              component="li" key={key} {...rest}
              sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, minHeight: 40, px: `${spacing.md}px`, borderRadius: '8px', fontFamily: fieldText.input.fontFamily, fontSize: 14.5, fontWeight: selected ? 700 : 500, color: colors.textPrimary, cursor: 'pointer',
                '&.Mui-focused': { bgcolor: colors.background }, '&[aria-selected="true"]': { bgcolor: colors.greenLight } }}
            >
              <Box component="span" aria-hidden="true" sx={{ width: 18, display: 'inline-flex' }}>{selected && <MaterialSymbol name="check" size={18} />}</Box>
              {option.label}
            </Box>
          )
        }}
        renderInput={(params) => (
          <Box
            ref={params.InputProps.ref}
            sx={{
              display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '2px', minHeight, py: '4px', pl: `${spacing.md}px`, pr: `${spacing.md}px`, boxSizing: 'border-box',
              borderRadius: `${size === 'compact' ? radius.lg : radius.control}px`, bgcolor: disabled ? colors.background : colors.surface,
              border: error ? `2px solid ${colors.errorDark}` : `1px solid ${colors.border}`,
              '&:focus-within': { border: `2px solid ${error ? colors.errorDark : colors.greenDark}` },
            }}
          >
            {params.InputProps.startAdornment}
            <Box
              component="input"
              {...params.inputProps}
              name={name}
              placeholder={chosen.length === 0 ? placeholder : undefined}
              aria-labelledby={labelId}
              aria-describedby={note ? noteId : undefined}
              aria-invalid={error ? true : undefined}
              sx={{ flex: '1 1 80px', minWidth: 80, height: 32, p: 0, border: 0, outline: 0, bgcolor: 'transparent', color: colors.textPrimary, ...fieldText.input, '&::placeholder': { color: colors.textTertiary, opacity: 1 } }}
            />
            <Box sx={{ display: 'inline-flex', color: colors.textSecondary }}>{params.InputProps.endAdornment}</Box>
          </Box>
        )}
      />
      {note && (
        <Box id={noteId} component="span" role={error ? 'alert' : undefined} sx={{ display: 'flex', gap: `${spacing.sm}px`, alignItems: 'flex-start', ...(error ? fieldText.error : fieldText.help), color: error ? colors.errorDark : colors.textSecondary }}>
          {error && <MaterialSymbol name="error" size={17} filled />}
          {note}
        </Box>
      )}
    </Box>
  )
}
