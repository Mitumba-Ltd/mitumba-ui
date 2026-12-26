import React, { useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import type { ShareSplitEditorProps } from './ShareSplitEditor.types'

const { colors, radius, spacing } = tokens
const { fontFamilies } = tokens.typography

/** Segment colours, in order: three brand hues, then their deep versions. Rows after the sixth repeat them. */
const SWATCHES = [colors.green, colors.earth, colors.info, colors.greenDark, colors.earthDark, colors.infoDark] as const
const swatch = (index: number) => SWATCHES[index % SWATCHES.length]

const hitArea48 = {
  position: 'relative',
  '&::after': { content: '""', position: 'absolute', top: '50%', left: '50%', width: 48, height: 48, transform: 'translate(-50%, -50%)' },
} as const

/**
 * Shares of a whole: a stacked colour bar over a legend with an editable percentage per row, and a
 * line that says whether they add up to 100%. The component never rebalances rows.
 */
export function ShareSplitEditor({ rows, onChange, onAdd, onRemove, maxRows = 8, labels, label, sx }: ShareSplitEditorProps) {
  const uid = useId()
  const total = rows.reduce((sum, r) => sum + r.share, 0)
  const ok = total === 100
  const words = {
    done: labels?.done ?? 'Adds up to 100%',
    over: labels?.over ?? ((t: number) => `Adds up to ${t}%. Make it 100%.`),
    under: labels?.under ?? ((t: number) => `Adds up to ${t}%. Make it 100%.`),
    add: labels?.add ?? 'Add a row',
    remove: labels?.remove ?? 'Remove',
    shareInPercent: labels?.shareInPercent ?? 'share in percent',
  }
  let line = words.done
  if (total > 100) line = words.over(total)
  else if (total < 100) line = words.under(total)

  // The status region speaks only when the shares start or stop adding up, not on every digit.
  const [announcement, setAnnouncement] = useState('')
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setAnnouncement(line)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ok])

  const canAdd = Boolean(onAdd) && rows.length < maxRows

  return (
    <Box role="group" aria-label={label} sx={sx}>
      <Box aria-hidden="true" data-testid="share-bar" sx={{ display: 'flex', height: 12, borderRadius: `${radius.sm}px`, overflow: 'hidden', bgcolor: colors.backgroundSunken }}>
        {rows.map((r, i) => (
          <Box key={r.id} data-testid="share-segment" sx={{ flex: 'none', width: `${Math.max(0, r.share)}%`, bgcolor: swatch(i) }} />
        ))}
      </Box>
      <Box sx={{ display: 'grid', gap: `${spacing.md}px`, mt: `${spacing.base}px` }}>
        {rows.map((r, i) => {
          const inputId = `${uid}-${r.id}`
          return (
            <Box
              key={r.id}
              data-testid="share-row"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: `${spacing.mdPlus}px`,
                '&:hover .share-remove, &:focus-within .share-remove': { opacity: 1 },
              }}
            >
              <Box aria-hidden="true" sx={{ width: 10, height: 10, borderRadius: '3px', flex: 'none', bgcolor: swatch(i) }} />
              <Box component="label" htmlFor={inputId} sx={{ flex: 1, minWidth: 0, fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 600, color: colors.textPrimary }}>
                {r.label}
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: `${spacing.xs}px`,
                  boxSizing: 'border-box',
                  width: 70,
                  height: 34,
                  px: `${spacing.mdPlus}px`,
                  borderRadius: '10px',
                  border: `1px solid ${colors.border}`,
                  bgcolor: colors.surface,
                  '&:focus-within': { border: `2px solid ${colors.greenDark}`, px: '9px' },
                }}
              >
                <Box
                  component="input"
                  id={inputId}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={String(r.share)}
                  aria-label={`${r.label}, ${words.shareInPercent}`}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const digits = e.target.value.replace(/\D/g, '')
                    const next = Math.min(100, digits === '' ? 0 : parseInt(digits, 10))
                    onChange(r.id, next)
                  }}
                  sx={{ flex: 1, minWidth: 0, width: '100%', p: 0, m: 0, border: 'none', outline: 'none', bgcolor: 'transparent', textAlign: 'right', fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, color: colors.textPrimary }}
                />
                <Box component="span" aria-hidden="true" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, color: colors.textSecondary }}>
                  %
                </Box>
              </Box>
              {onRemove && (
                <Box
                  component="button"
                  type="button"
                  className="share-remove"
                  aria-label={`${words.remove} ${r.label}`}
                  onClick={() => onRemove(r.id)}
                  sx={[
                    {
                      flex: 'none',
                      width: 28,
                      height: 28,
                      p: 0,
                      border: 'none',
                      borderRadius: '50%',
                      bgcolor: 'transparent',
                      color: colors.textSecondary,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      '&:focus-visible': { opacity: 1, outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 },
                      '@media (hover: none)': { opacity: 1 },
                    },
                    hitArea48,
                  ]}
                >
                  <MaterialSymbol name="close" size={18} />
                </Box>
              )}
            </Box>
          )
        })}
      </Box>
      <Box
        data-testid="share-total"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: `${spacing.sm}px`,
          mt: `${spacing.mdPlus}px`,
          fontFamily: fontFamilies.body,
          fontSize: 12.5,
          fontWeight: 700,
          lineHeight: 1.3,
          color: ok ? colors.greenDark : colors.errorDark,
        }}
      >
        <MaterialSymbol name={ok ? 'check_circle' : 'error'} size={16} filled />
        <span>{line}</span>
      </Box>
      <Box role="status" sx={visuallyHidden}>
        {announcement}
      </Box>
      {canAdd && (
        <Box
          component="button"
          type="button"
          onClick={onAdd}
          sx={[
            {
              display: 'inline-flex',
              alignItems: 'center',
              gap: `${spacing.xs}px`,
              mt: `${spacing.base}px`,
              p: 0,
              height: 28,
              border: 'none',
              bgcolor: 'transparent',
              cursor: 'pointer',
              fontFamily: fontFamilies.body,
              fontSize: 13,
              fontWeight: 700,
              color: colors.greenDark,
              '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2, borderRadius: `${radius.xs}px` },
            },
            { position: 'relative', '&::after': { content: '""', position: 'absolute', top: -10, bottom: -10, left: -4, right: -4 } },
          ]}
        >
          <MaterialSymbol name="add" size={18} />
          {words.add}
        </Box>
      )}
    </Box>
  )
}

export default ShareSplitEditor
