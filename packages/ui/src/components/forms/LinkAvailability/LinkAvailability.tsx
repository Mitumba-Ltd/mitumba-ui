import React, { useId } from 'react'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { LinkAvailabilityProps } from './LinkAvailability.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

// Values from the design kit where it differs from the nearest token: the free row's vertical
// padding is 11 px (`base` is 12); the sentence is Open Sans 600 14 px at line-height 1.3 (free) and
// 1.4 (taken) where `textStyles.label` is 700 at 1.2; the taken icon is 8 px from the text (`md`);
// chips are padded 0 13 px (`basePlus` is 14) with 600 13.5 px text at line-height 1
// (`textStyles.bodySm` is 500 at 1.45) and a 6 px gap before the tick.

/** The path part of `base` ("go.example.com/s/" gives "/s/"). */
function pathOf(base: string) {
  const i = base.indexOf('/')
  return i < 0 ? '' : base.slice(i)
}

const sentence = (lineHeight: number) => ({ fontFamily: fontFamilies.body, fontSize: 14, fontWeight: 600, lineHeight })

function SuggestionChips({ suggestions, selected, onSelect, base, labelledBy }: { suggestions: string[]; selected?: string; onSelect?: (slug: string) => void; base: string; labelledBy: string }) {
  return (
    <Box role="group" aria-labelledby={labelledBy} sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
      {suggestions.map((s) => {
        const on = s === selected
        return (
          <Box
            key={s}
            component="button"
            type="button"
            aria-pressed={on}
            onClick={() => onSelect?.(s)}
            sx={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              gap: `${spacing.sm}px`,
              height: 36,
              m: 0,
              px: '13px',
              boxSizing: 'border-box',
              borderRadius: `${radius.card}px`,
              border: on ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`,
              bgcolor: on ? colors.greenLight : colors.surface,
              color: on ? colors.greenDark : colors.textPrimary,
              fontFamily: fontFamilies.body,
              fontSize: 13.5,
              fontWeight: 600,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              '&::before': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
              '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' },
            }}
          >
            {on && <MaterialSymbol name="check" size={16} />}
            {`${pathOf(base)}${s}`}
          </Box>
        )
      })}
    </Box>
  )
}

/** Says whether the web address built from a name is free, and offers suggestions when it is taken. */
export function LinkAvailability({
  status,
  base,
  slug,
  short = false,
  freeLabel,
  takenLabel,
  suggestions = [],
  selected,
  onSelect,
  pending = false,
  look = 'box',
  checkingLabel,
}: LinkAvailabilityProps) {
  const id = useId()
  const sentenceId = `${id}-sentence`
  const link = `${short ? pathOf(base) : base}${slug}`

  if (look === 'line') {
    const tone = { free: colors.greenDark, taken: colors.errorDark, checking: colors.textSecondary }[status]
    const label = { free: freeLabel, taken: takenLabel, checking: checkingLabel ?? '' }[status]
    let mark = <MaterialSymbol name="error" size={15} filled />
    if (status === 'free') mark = <MaterialSymbol name="check_circle" size={15} filled />
    if (status === 'checking') mark = <CircularProgress size={15} color="inherit" aria-hidden />
    return (
      <Box role="status" aria-live="polite" aria-busy={pending || status === 'checking' || undefined} sx={{ display: 'grid', gap: `${spacing.md}px` }}>
        <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.sm}px`, color: tone, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 600, lineHeight: 1.4 }}>
          <Box component="span" aria-hidden sx={{ display: 'inline-flex', flex: 'none' }}>{mark}</Box>
          <span id={sentenceId}>{`${link} ${label}`.trim()}</span>
        </Box>
        {status === 'taken' && suggestions.length > 0 && <SuggestionChips suggestions={suggestions} selected={selected} onSelect={onSelect} base={base} labelledBy={sentenceId} />}
      </Box>
    )
  }

  if (status === 'checking') {
    return (
      <Box role="status" aria-live="polite" aria-busy sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, py: '11px', px: `${spacing.basePlus}px`, borderRadius: `${radius.control}px`, bgcolor: colors.background, color: colors.textSecondary, ...sentence(1.3) }}>
        <CircularProgress size={19} color="inherit" aria-hidden />
        <span>{`${link} ${checkingLabel ?? ''}`.trim()}</span>
      </Box>
    )
  }

  if (status === 'free') {
    return (
      <Box
        role="status"
        aria-live="polite"
        aria-busy={pending || undefined}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: `${spacing.md}px`,
          py: '11px',
          px: `${spacing.basePlus}px`,
          borderRadius: `${radius.control}px`,
          bgcolor: colors.greenLight,
          color: colors.greenDark,
          ...sentence(1.3),
        }}
      >
        <MaterialSymbol name="check_circle" size={19} filled />
        <Box component="span" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {link} {freeLabel}
        </Box>
      </Box>
    )
  }

  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy={pending || undefined}
      sx={{
        display: 'grid',
        gap: `${spacing.mdPlus}px`,
        py: `${spacing.base}px`,
        px: `${spacing.basePlus}px`,
        borderRadius: `${radius.control}px`,
        bgcolor: colors.warningLight,
      }}
    >
      <Box component="span" sx={{ display: 'flex', gap: `${spacing.md}px`, alignItems: 'flex-start', color: colors.warningText, ...sentence(1.4) }}>
        <Box component="span" sx={{ display: 'inline-flex', flex: 'none', mt: '1px' }}>
          <MaterialSymbol name="link_off" size={18} />
        </Box>
        <span id={sentenceId}>
          {link} {takenLabel}
        </span>
      </Box>
      {suggestions.length > 0 && <SuggestionChips suggestions={suggestions} selected={selected} onSelect={onSelect} base={base} labelledBy={sentenceId} />}
    </Box>
  )
}

export default LinkAvailability
