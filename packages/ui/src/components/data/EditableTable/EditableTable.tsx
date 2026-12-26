import React, { useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { fieldBoxSx, fieldInputFor } from '../../../internal/LabelledField'
import { affixSx, visuallyHidden } from '../../foundation/MitumbaTextField/fieldCounter'
import { MitumbaSwitch } from '../../selection/MitumbaSwitch/MitumbaSwitch'
import type { EditableColumn, EditableNumberColumn, EditableRow, EditableTableProps } from './EditableTable.types'

const { colors, radius, spacing } = tokens
const { fontFamilies } = tokens.typography
const PHONE = '@media (max-width:599.95px)'

const isZero = (value: unknown) => value !== '' && value !== undefined && value !== null && Number(value) === 0
const hasText = (v: unknown): v is string | number => typeof v === 'string' || typeof v === 'number'

function rowName(row: EditableRow, columns: EditableColumn[]): string {
  if (row.name) return row.name
  const first = columns.find((c) => c.kind === 'label')
  const v = first ? row.values[first.key] : undefined
  return hasText(v) ? String(v) : row.id
}

interface NumberCellProps {
  column: EditableNumberColumn
  row: EditableRow
  rowIndex: number
  name: string
  errorId: string
  onEdit: (next: string) => void
  onEnter: () => void
}

function NumberCell({ column, row, rowIndex, name, errorId, onEdit, onEnter }: NumberCellProps) {
  const raw = row.values[column.key]
  const value = hasText(raw) ? String(raw) : ''
  const message = row.error?.[column.key]
  const step = column.step ?? 1
  const min = column.min ?? 0

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onEnter()
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const current = value === '' ? min : Number(value)
      const next = e.key === 'ArrowUp' ? current + step : Math.max(min, current - step)
      onEdit(String(next))
    }
  }

  return (
    <>
      <Box
        component="span"
        aria-hidden="true"
        sx={{ display: 'none', [PHONE]: { display: 'block', mb: `${spacing.xs}px` }, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1, color: colors.textSecondary }}
      >
        {column.label}
      </Box>
      <Box sx={fieldBoxSx({ error: Boolean(message), density: 'cell' })}>
        {column.prefix && (
          <Box component="span" sx={[{ display: 'inline-flex', alignItems: 'center', flex: 'none' }, affixSx]}>
            {column.prefix}
          </Box>
        )}
        <Box
          component="input"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onEdit(e.target.value.replace(/\D/g, ''))}
          onKeyDown={onKeyDown}
          aria-label={`${column.label}, ${name}`}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? errorId : undefined}
          data-et-col={column.key}
          data-et-row={rowIndex}
          sx={fieldInputFor('cell')}
        />
        {column.suffix && (
          <Box component="span" sx={[{ display: 'inline-flex', alignItems: 'center', flex: 'none' }, affixSx]}>
            {column.suffix}
          </Box>
        )}
      </Box>
    </>
  )
}

/**
 * A bordered table whose rows are edited in place: a label or tag, number fields and an on-sale
 * switch per row under a shaded head, with add-row actions below.
 */
export function EditableTable({ columns, rows, onChange, zeroOffKey, addActions, density = 'regular', caption, sx }: EditableTableProps) {
  const uid = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const compact = density === 'compact'
  const gap = compact ? 10 : spacing.base
  const template = columns.map((c) => c.width).join(' ')
  const padY = compact ? 9 : spacing.mdPlus
  const firstLabelKey = columns.find((c) => c.kind === 'label')?.key
  const switches = columns.filter((c) => c.kind === 'switch')

  const focusBelow = (key: string, index: number) => {
    const next = rootRef.current?.querySelector<HTMLInputElement>(`input[data-et-col="${CSS.escape(key)}"][data-et-row="${index + 1}"]`)
    next?.focus()
  }

  const rowGrid = {
    display: 'grid',
    gridTemplateColumns: template,
    gap: `${gap}px`,
    alignItems: 'center',
    px: `${spacing.basePlus}px`,
    [PHONE]: { gridTemplateColumns: '1fr 1fr', alignItems: 'end' },
  } as const

  return (
    <Box sx={sx}>
      <Box ref={rootRef} sx={{ border: `1px solid ${colors.divider}`, borderRadius: `${radius.control}px`, overflow: 'hidden', bgcolor: colors.surface, [PHONE]: { border: 'none', borderRadius: 0, overflow: 'visible', bgcolor: 'transparent' } }}>
        <Box component="table" role="table" sx={{ display: 'block', width: '100%', borderCollapse: 'collapse', fontFamily: fontFamilies.body }}>
          <Box component="caption" sx={visuallyHidden}>
            {caption}
          </Box>
          <Box component="thead" role="rowgroup" sx={{ display: 'block', [PHONE]: visuallyHidden }}>
            <Box component="tr" role="row" sx={{ ...rowGrid, py: `${spacing.mdPlus}px`, bgcolor: colors.background, textAlign: 'left' }}>
              {columns.map((c) => (
                <Box
                  key={c.key}
                  component="th"
                  scope="col"
                  role="columnheader"
                  sx={{ p: 0, textAlign: 'left', fontSize: 12, fontWeight: 700, lineHeight: 1, color: colors.textSecondary }}
                >
                  {c.label}
                </Box>
              ))}
            </Box>
          </Box>
          {rows.map((row, index) => {
            const name = rowName(row, columns)
            const zero = zeroOffKey ? isZero(row.values[zeroOffKey]) : false
            const switchOff = switches.length > 0 && switches.every((s) => !row.values[s.key])
            const off = zero || switchOff
            const errors = Object.entries(row.error ?? {}).filter(([, m]) => Boolean(m))
            return (
              <Box
                key={row.id}
                component="tbody"
                role="rowgroup"
                data-testid="editable-row"
                sx={{
                  display: 'block',
                  borderTop: `1px solid ${colors.divider}`,
                  [PHONE]: { mt: `${spacing.mdPlus}px`, border: `1px solid ${colors.divider}`, borderRadius: `${radius.control}px`, bgcolor: colors.surface, pb: `${padY}px` },
                }}
              >
                <Box component="tr" role="row" sx={{ ...rowGrid, minHeight: 48, py: `${padY}px` }}>
                  {columns.map((c) => {
                    if (c.kind === 'label') {
                      const value = row.values[c.key] as React.ReactNode
                      const isRowHeader = c.key === firstLabelKey
                      return (
                        <Box
                          key={c.key}
                          component={isRowHeader ? 'th' : 'td'}
                          scope={isRowHeader ? 'row' : undefined}
                          role={isRowHeader ? 'rowheader' : 'cell'}
                          sx={{
                            p: 0,
                            textAlign: 'left',
                            fontSize: compact ? 13.5 : 14,
                            fontWeight: 700,
                            lineHeight: 1.3,
                            color: off ? colors.textSecondary : colors.textPrimary,
                            minWidth: 0,
                            [PHONE]: { gridColumn: '1', gridRow: '1', alignSelf: 'center' },
                          }}
                        >
                          {value}
                          {isRowHeader && off && <Box component="span" sx={visuallyHidden}>, not on sale</Box>}
                        </Box>
                      )
                    }
                    if (c.kind === 'switch') {
                      return (
                        <Box key={c.key} component="td" role="cell" sx={{ p: 0, display: 'flex', alignItems: 'center', [PHONE]: { gridColumn: '2', gridRow: '1', justifySelf: 'end', alignSelf: 'center' } }}>
                          <MitumbaSwitch
                            size="sm"
                            ariaLabel={`${c.label}, ${name}`}
                            on={Boolean(row.values[c.key]) && !zero}
                            disabled={zero}
                            onChange={(next) => onChange(row.id, c.key, next)}
                          />
                        </Box>
                      )
                    }
                    return (
                      <Box key={c.key} component="td" role="cell" sx={{ p: 0, minWidth: 0 }}>
                        <NumberCell
                          column={c}
                          row={row}
                          rowIndex={index}
                          name={name}
                          errorId={`${uid}-${row.id}-${c.key}-error`}
                          onEdit={(next) => {
                            onChange(row.id, c.key, next)
                            if (c.key === zeroOffKey && isZero(next)) switches.forEach((s) => onChange(row.id, s.key, false))
                          }}
                          onEnter={() => focusBelow(c.key, index)}
                        />
                      </Box>
                    )
                  })}
                </Box>
                {errors.length > 0 && (
                  <Box component="tr" role="row" sx={{ display: 'block' }}>
                    <Box component="td" role="cell" colSpan={columns.length} sx={{ display: 'block', p: 0, px: `${spacing.basePlus}px`, pb: `${spacing.md}px` }}>
                      {errors.map(([key, message]) => (
                        <Box
                          key={key}
                          id={`${uid}-${row.id}-${key}-error`}
                          sx={{ fontSize: 12, fontWeight: 600, lineHeight: 1.4, color: colors.errorDark }}
                        >
                          {message}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            )
          })}
        </Box>
      </Box>
      {addActions && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.mdPlus}px`, mt: `${spacing.base}px` }}>{addActions}</Box>}
    </Box>
  )
}

export default EditableTable
