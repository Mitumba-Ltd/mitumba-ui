/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { CONTROLS, MediaRow, RowBody, RowCheckbox, RowLead, RowOverlay, visuallyHidden } from './MediaRow'
import type { MediaLead, MediaTableProps, MediaTableRow } from './MediaRow.types'

const { colors, radius, breakpoints } = tokens
const { body: bodyFont } = tokens.typography.fontFamilies

function leadWidth(lead?: MediaLead): number {
  if (!lead) return 0
  if (lead.kind === 'photo') return lead.size ?? 56
  if (lead.kind === 'avatar') return lead.size ?? 36
  if (lead.kind === 'icon') return lead.size ?? 38
  return 46
}

const rowLabel = (row: MediaTableRow): string => {
  if (row.accessibleName) return row.accessibleName
  return typeof row.title === 'string' ? `Select ${row.title}` : 'Select row'
}

/** The title, meta and chips of a row without its lead (the table draws the lead in its own cell). */
function BodyOnly({ row, ids }: { row: MediaTableRow; ids: { title: string; meta: string; chips: string } }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
      <RowBody title={row.title} titleTag={row.titleTag} meta={row.meta} chips={row.chips} titleStyle={row.titleStyle} metaSize={row.metaSize} ids={ids} withLead={false} />
    </Box>
  )
}

/**
 * Rows in a card with an uppercase column head and optional selection. On a laptop it is a real table;
 * below 900 px it stacks to rows that keep only the cells marked `keepOnPhone`.
 */
export function MediaTable({ columns, rows, selectable = false, selectedIds = [], onSelectionChange, caption, selectAllLabel = 'Select all', actionsLabel = 'Actions', selectLabel = rowLabel }: MediaTableProps) {
  const uid = useId()
  const wide = useMediaQuery(`(min-width:${breakpoints.md}px)`, { defaultMatches: true })
  const ids = rows.map((r) => r.id)
  const selectedSet = new Set(selectedIds)
  const count = ids.filter((id) => selectedSet.has(id)).length
  const allOn = rows.length > 0 && count === rows.length
  const someOn = count > 0 && !allOn
  const emit = (next: string[]) => onSelectionChange?.(next)
  const toggleAll = () => emit(allOn ? [] : ids)
  const toggleOne = (id: string, on: boolean) => emit(ids.filter((x) => (x === id ? on : selectedSet.has(x))))
  const [first, ...rest] = columns
  const card = { borderRadius: `${radius.card}px`, border: `1px solid ${colors.divider}`, boxShadow: tokens.shadows.hairline, overflow: 'hidden', backgroundColor: colors.white } as const

  if (!wide) {
    return (
      <Box component="ul" aria-label={caption} data-testid="media-table-stacked" sx={{ ...card, m: 0, p: 0, listStyle: 'none' }}>
        {rows.map(({ id, cells, trailing, ...row }) => {
          const kept = rest.filter((c) => c.keepOnPhone && cells?.[c.key] != null)
          const phoneTrailing = kept.length > 0 || trailing ? (
            <>
              {kept.map((c) => <Box component="span" key={c.key} sx={{ textAlign: c.align === 'end' ? 'right' : 'left' }}>{cells?.[c.key]}</Box>)}
              {trailing}
            </>
          ) : undefined
          return (
            <MediaRow
              key={id}
              component="li"
              density="compact"
              {...row}
              trailing={phoneTrailing}
              selected={row.selected ?? (selectable && selectedSet.has(id))}
              select={selectable ? { checked: selectedSet.has(id), label: selectLabel({ id, cells, trailing, ...row }), onChange: (on) => toggleOne(id, on) } : undefined}
            />
          )
        })}
      </Box>
    )
  }

  const hasLead = rows.some((r) => r.lead)
  const hasActions = rows.some((r) => r.trailing || r.chevron)
  const lw = Math.max(0, ...rows.map((r) => leadWidth(r.lead)))
  const cellBase = { p: 0, verticalAlign: 'middle' } as const
  const colWidth = (w?: number | string) => (typeof w === 'number' ? `${w}px` : w)
  return (
    <Box sx={card}>
      <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', fontFamily: bodyFont }}>
        {caption && <Box component="caption" sx={visuallyHidden}>{caption}</Box>}
        {/* Widths are set per column so a fixed layout gives the lead column only its own width, not half of what is left. */}
        <colgroup>
          {selectable && <col style={{ width: 50 }} />}
          {hasLead && <col style={{ width: lw + 14 + (selectable ? 0 : 4) }} />}
          <col />
          {rest.map((c) => <col key={c.key} style={c.width !== undefined ? { width: colWidth(c.width) } : undefined} />)}
          {hasActions && <col style={{ width: 52 }} />}
        </colgroup>
        <Box component="thead">
          <Box component="tr" sx={{ '& > th': { ...cellBase, py: '11px', borderBottom: `1px solid ${colors.divider}`, fontFamily: bodyFont, fontSize: 12, fontWeight: 700, lineHeight: 1, letterSpacing: '.02em', textTransform: 'uppercase', color: colors.textSecondary, pl: '14px', whiteSpace: 'nowrap' } }}>
            {selectable && (
              <Box component="th" scope="col" sx={{ width: 50, pl: '18px !important', pr: 0 }}>
                <RowCheckbox checked={allOn} indeterminate={someOn} label={selectAllLabel} onChange={toggleAll} />
              </Box>
            )}
            <Box component="th" scope="col" colSpan={hasLead ? 2 : 1} sx={{ textAlign: 'left', ...(!selectable ? { pl: '18px !important' } : {}) }}>{first?.label}</Box>
            {rest.map((c, i) => (
              <Box component="th" scope="col" key={c.key} sx={{ width: colWidth(c.width), textAlign: c.align === 'end' ? 'right' : 'left', ...(!hasActions && i === rest.length - 1 ? { pr: '18px !important' } : {}) }}>{c.label}</Box>
            ))}
            {hasActions && <Box component="th" scope="col" sx={{ width: 52, pr: '18px' }}><Box component="span" sx={visuallyHidden}>{actionsLabel}</Box></Box>}
          </Box>
        </Box>
        <Box component="tbody">
          {rows.map((row) => {
            const rid = `${uid}-${row.id}`
            const rowIds = { title: `${rid}-t`, meta: `${rid}-m`, chips: `${rid}-c` }
            const interactive = Boolean(row.href || row.onClick)
            const on = row.selected ?? (selectable && selectedSet.has(row.id))
            return (
              <Box
                component="tr"
                key={row.id}
                aria-selected={selectable ? selectedSet.has(row.id) : undefined}
                data-testid="media-table-row"
                sx={{
                  position: 'relative',
                  backgroundColor: on ? colors.greenLight : colors.white,
                  '&:not(:first-of-type) > td': { borderTop: `1px solid ${colors.divider}` },
                  '& > td': { ...cellBase, py: '12px', pl: '14px', fontFamily: bodyFont },
                  ...(on ? { '& > td:first-of-type': { boxShadow: `inset 3px 0 0 ${colors.green}` } } : {}),
                  ...(interactive && !on ? { '&:hover': { backgroundColor: colors.background } } : {}),
                }}
              >
                {selectable && (
                  <Box component="td" sx={{ pl: '18px !important', pr: 0, position: 'relative', zIndex: 1 }}>
                    <RowCheckbox checked={selectedSet.has(row.id)} label={selectLabel(row)} onChange={(v) => toggleOne(row.id, v)} />
                  </Box>
                )}
                {hasLead && (
                  <Box component="td" sx={{ width: lw + 14, pl: selectable ? '14px' : '18px !important', pr: 0, pt: '12px' }}>
                    {row.lead && <RowLead lead={row.lead} />}
                  </Box>
                )}
                <Box component="td" sx={{ minWidth: 0, pl: hasLead ? '14px !important' : undefined }}>
                  <RowOverlay href={row.href} linkComponent={row.linkComponent} onClick={row.onClick} accessibleName={row.accessibleName} ids={rowIds} has={{ meta: Boolean(row.meta), chips: Boolean(row.chips) }} current={interactive && on} />
                  <BodyOnly row={row} ids={rowIds} />
                </Box>
                {rest.map((c, i) => (
                  <Box component="td" key={c.key} sx={{ position: 'relative', zIndex: 1, pointerEvents: 'none', ...(!hasActions && i === rest.length - 1 ? { pr: '18px !important' } : {}), [`& ${CONTROLS}`]: { pointerEvents: 'auto' }, textAlign: c.align === 'end' ? 'right' : 'left' }}>
                    {row.cells?.[c.key]}
                  </Box>
                ))}
                {hasActions && (
                  <Box component="td" sx={{ position: 'relative', zIndex: 1, pr: '18px', pointerEvents: 'none', [`& ${CONTROLS}`]: { pointerEvents: 'auto' } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' }}>
                      {row.trailing}
                      {row.chevron && <Box component="span" sx={{ display: 'inline-flex', color: colors.textTertiary }}><MaterialSymbol name="chevron_right" size={22} /></Box>}
                    </Box>
                  </Box>
                )}
              </Box>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}

export default MediaTable


