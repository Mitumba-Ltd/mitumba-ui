import React, { useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { PayoutMethodPickerProps } from './PayoutMethodPicker.types'

const { colors, spacing, radius } = tokens
const { fontFamilies, fontWeights, textStyles } = tokens.typography

/*
 * Values from the chosen design (round 3, option A Card and C Sheet) as plain dimensions where no token
 * has them: the mark is 44 px with radius 13 and its text is 10.5 px / 800 / 1 in the heading family;
 * the title is `bodyLg` at weight 700 and line height 1.2; the line is `caption` at line height 1.3;
 * the "more ways" label is 14 px / 600 / 1.3 and the note is 13.5 px / 600 / 1.45.
 */
const focusRing = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/**
 * A radio list of ways to be paid. Each row shows a mark, a title and a line; the chosen row can show a field
 * under it. An optional "more ways" row and a note sit under the list. The component knows no provider.
 */
export function PayoutMethodPicker({ methods, value, onChange, more, note, 'aria-label': ariaLabel }: PayoutMethodPickerProps) {
  const uid = useId()
  const rows = useRef<Array<HTMLDivElement | null>>([])
  const tabStop = methods.some((m) => m.id === value) ? value : methods[0]?.id

  const move = (from: number, step: number) => {
    const next = (from + step + methods.length) % methods.length
    rows.current[next]?.focus()
    onChange(methods[next].id)
  }

  const onKeyDown = (index: number) => (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      move(index, 1)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      move(index, -1)
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      onChange(methods[index].id)
    }
  }

  return (
    <Box sx={{ display: 'grid', gap: `${spacing.md}px`, fontFamily: fontFamilies.body }}>
      <Box role="radiogroup" aria-label={ariaLabel} sx={{ display: 'grid', gap: `${spacing.mdPlus}px` }}>
        {methods.map((m, index) => {
          const chosen = m.id === value
          const lineId = `${uid}-${m.id}-line`
          return (
            <React.Fragment key={m.id}>
              <Box
                ref={(el: HTMLDivElement | null) => {
                  rows.current[index] = el
                }}
                role="radio"
                aria-checked={chosen}
                aria-describedby={lineId}
                tabIndex={m.id === tabStop ? 0 : -1}
                onClick={() => onChange(m.id)}
                onKeyDown={onKeyDown(index)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: `${spacing.base}px`,
                  py: `${spacing.basePlus}px`,
                  px: `${spacing.lg}px`,
                  borderRadius: `${radius.xl}px`,
                  border: chosen ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`,
                  bgcolor: chosen ? colors.greenTint : colors.surface,
                  boxSizing: 'border-box',
                  cursor: 'pointer',
                  '&:focus-visible': focusRing,
                }}
              >
                <Box
                  component="span"
                  sx={{
                    flex: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: '13px',
                    bgcolor: m.markTone?.background,
                    color: m.markTone?.foreground,
                    fontFamily: fontFamilies.heading,
                    fontSize: 10.5,
                    fontWeight: fontWeights.extrabold,
                    lineHeight: 1,
                    letterSpacing: '-0.01em',
                    overflow: 'hidden',
                  }}
                >
                  {m.mark}
                </Box>
                <Box component="span" sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '3px' }}>
                  <Box
                    component="span"
                    sx={{ ...textStyles.bodyLg, fontWeight: fontWeights.bold, lineHeight: 1.2, color: colors.textPrimary }}
                  >
                    {m.title}
                  </Box>
                  <Box component="span" id={lineId} sx={{ ...textStyles.caption, lineHeight: 1.3, color: colors.textSecondary }}>
                    {m.description}
                  </Box>
                </Box>
                <Box
                  component="span"
                  aria-hidden
                  sx={{
                    flex: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    boxSizing: 'border-box',
                    border: `2px solid ${chosen ? colors.greenDark : colors.controlBorder}`,
                  }}
                >
                  {chosen && <Box component="span" sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: colors.greenDark }} />}
                </Box>
              </Box>
              {chosen && m.children}
            </React.Fragment>
          )
        })}
        {more && (
          <Box
            component="button"
            type="button"
            onClick={more.onClick}
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: `${spacing.base}px`,
              width: '100%',
              m: 0,
              py: `${spacing.base}px`,
              px: `${spacing.lg}px`,
              borderRadius: `${radius.xl}px`,
              border: `1px dashed ${colors.border}`,
              bgcolor: 'transparent',
              cursor: 'pointer',
              textAlign: 'left',
              boxSizing: 'border-box',
              '&::before': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' },
              '&:focus-visible': focusRing,
            }}
          >
            <MaterialSymbol name="more_horiz" size={22} color={colors.textSecondary} />
            <Box
              component="span"
              sx={{ flex: 1, fontFamily: fontFamilies.body, fontSize: 14, fontWeight: fontWeights.semibold, lineHeight: 1.3, color: colors.textPrimary }}
            >
              {more.label}
            </Box>
            <MaterialSymbol name="chevron_right" size={22} color={colors.textSecondary} />
          </Box>
        )}
      </Box>
      {note && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: `${spacing.mdPlus}px`,
            py: `${spacing.base}px`,
            px: `${spacing.basePlus}px`,
            borderRadius: `${radius.control}px`,
            bgcolor: colors.infoLight,
            color: colors.infoDark,
            boxSizing: 'border-box',
          }}
        >
          <Box component="span" sx={{ display: 'inline-flex', flex: 'none', mt: '1px' }}>
            <MaterialSymbol name="badge" size={20} />
          </Box>
          <Box
            component="span"
            sx={{ flex: 1, minWidth: 0, fontFamily: fontFamilies.body, fontSize: textStyles.bodySm.fontSize, fontWeight: fontWeights.semibold, lineHeight: 1.45 }}
          >
            {note}
          </Box>
        </Box>
      )}
    </Box>
  )
}

export default PayoutMethodPicker
