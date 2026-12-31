import React from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { PaymentColumn, PaymentRow, PaymentsTableProps } from './PaymentsTable.types'

const { colors, radius, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const TONE = { paid: [colors.successLight, colors.greenDark], refunded: [colors.infoLight, colors.infoDark], failed: [colors.errorLight, colors.errorDark], pending: [colors.warningLight, colors.warningDark] } as const
const hidden = { position: 'absolute', width: 1, height: 1, p: 0, m: '-1px', border: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } as const
const DEFAULT_COLUMNS: PaymentColumn[] = ['date', 'number', 'method', 'amount']

function Status({ row }: { row: PaymentRow }) {
  const [bg, fg] = TONE[row.status]
  return <Box component="span" data-status={row.status} sx={{ display: 'inline-flex', alignItems: 'center', height: 24, px: '9px', borderRadius: '12px', bgcolor: bg, color: fg, fontFamily: heading, fontSize: typography.fontSizes.sm, fontWeight: 700, whiteSpace: 'nowrap' }}>{row.statusLabel}</Box>
}

/** Payments and refunds ("Table by month"): a summary line, month chips and a table of date, invoice, paid with and amount; on a phone a list of rows with a round method tile. Totals are never added across currencies. */
export function PaymentsTable({ months, month, onMonth, totals, rows, loading, emptyState, presentation, linkComponent, columns = DEFAULT_COLUMNS, filterInList = false, labels }: PaymentsTableProps) {
  const phone = useMediaQuery('(max-width:767.95px)')
  const list = (presentation ?? (phone ? 'list' : 'table')) === 'list'
  const Link = (linkComponent ?? 'a') as React.ElementType
  const head: Record<PaymentColumn, string> = { date: labels.date, number: labels.number, shops: labels.shops, method: labels.method, amount: labels.amount, status: labels.status, receipt: labels.receipt }
  const right = (c: PaymentColumn) => c === 'amount' || c === 'receipt'
  const width: Partial<Record<PaymentColumn, number>> = { date: 110, number: 110, amount: 90 }
  const cell = (r: PaymentRow, c: PaymentColumn): React.ReactNode => {
    switch (c) {
      case 'date': return r.dateLabel
      case 'number': return <Box component="b" sx={{ fontFamily: heading }}>{r.numberLabel}</Box>
      case 'shops': return r.shops
      case 'method': return <Box component="span" sx={{ color: colors.textSecondary }}>{r.methodLabel}</Box>
      case 'amount': return <Box component="b" sx={{ fontFamily: heading, whiteSpace: 'nowrap' }}>{r.amountLabel}</Box>
      case 'status': return <Status row={r} />
      default: return r.receiptHref ? <Box component={Link} href={r.receiptHref} aria-label={`${labels.receipt}: ${r.numberLabel}`} sx={{ fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus, color: colors.greenDark, '&:focus-visible': ring }}>{labels.receipt}</Box> : null
    }
  }
  let content: React.ReactNode
  if (loading) content = <Box aria-hidden data-testid="payments-skeleton">{[0, 1, 2, 3].map((i) => <Box key={i} sx={{ height: 52, mb: `${spacing.md}px`, borderRadius: `${radius.md}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
  else if (rows.length === 0) content = emptyState ? <Box>{emptyState}</Box> : null
  else if (list) {
    content = (
      <Box component="ul" aria-label={labels.caption} sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {rows.map((r) => {
          const inner = (
            <>
              <Box aria-hidden sx={{ width: 44, height: 44, flex: 'none', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark, display: 'grid', placeItems: 'center' }}><MaterialSymbol name={r.methodIcon ?? 'smartphone'} size={22} /></Box>
              <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                <Box component="b" sx={{ display: 'block', fontFamily: heading, fontSize: typography.fontSizes.basePlus }}>{r.numberLabel} · {r.dateLabel}</Box>
                <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{r.detail ?? r.shops}</Box>
                <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{r.methodLabel}</Box>
                {r.status !== 'paid' || columns.includes('status') ? <Box component="span" sx={{ display: 'block', mt: '4px' }}><Status row={r} /></Box> : null}
              </Box>
              <Box component="b" sx={{ fontFamily: heading, fontSize: typography.fontSizes.basePlus, whiteSpace: 'nowrap', textAlign: 'right' }}>{r.amountLabel}</Box>
            </>
          )
          const rowSx = { display: 'flex', alignItems: 'center', gap: '14px', p: '14px 16px', bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, color: colors.textPrimary, textDecoration: 'none' } as const
          return (
            <Box component="li" key={r.id}>
              {r.receiptHref ? <Box component={Link} href={r.receiptHref} aria-label={`${labels.receipt}: ${r.numberLabel}`} sx={{ ...rowSx, '&:focus-visible': ring }}>{inner}</Box> : <Box sx={rowSx}>{inner}</Box>}
            </Box>
          )
        })}
      </Box>
    )
  } else {
    content = (
      <Box sx={{ position: 'relative', overflowX: 'auto', bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px` }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: typography.fontSizes.base }}>
          <Box component="caption" sx={hidden}>{labels.caption}</Box>
          <thead>
            <tr>{columns.map((c) => <Box component="th" scope="col" key={c} sx={{ p: '12px 6px', '&:first-of-type': { pl: '16px' }, '&:last-of-type': { pr: '16px' }, width: width[c], textAlign: right(c) ? 'right' : 'left', bgcolor: colors.background, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.sm, letterSpacing: '0.5px', textTransform: 'uppercase', color: colors.textSecondary, whiteSpace: 'nowrap' }}>{c === 'receipt' ? <Box component="span" sx={hidden}>{head[c]}</Box> : head[c]}</Box>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                {columns.map((c) => <Box component={c === 'number' ? 'th' : 'td'} scope={c === 'number' ? 'row' : undefined} key={c} sx={{ p: '14px 6px', '&:first-of-type': { pl: '16px' }, '&:last-of-type': { pr: '16px' }, textAlign: right(c) ? 'right' : 'left', fontWeight: 400, borderTop: `1px solid ${colors.divider}`, verticalAlign: 'middle' }}>{cell(r, c)}</Box>)}
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
    )
  }
  const showFilter = !list || filterInList
  return (
    <Box sx={{ fontFamily: body, color: colors.textPrimary }}>
      {showFilter && totals.length ? (
        <Box component="dl" sx={{ m: 0, mb: '12px', display: 'flex', flexWrap: 'wrap', fontSize: typography.fontSizes.base, color: colors.textSecondary }}>
          {totals.map((t, i) => <Box key={t.label} sx={{ display: 'contents' }}>{i ? <Box component="span" aria-hidden sx={{ mx: '0.3em' }}>·</Box> : null}<Box component="dt">{t.label}</Box><Box component="dd" sx={{ m: 0, ml: '0.3em' }}>{t.value}</Box></Box>)}
        </Box>
      ) : null}
      {showFilter && months.length ? (
        <Box role="group" aria-label={labels.month} sx={{ display: 'flex', gap: '8px', mb: '12px', flexWrap: 'wrap' }}>
          {months.map((m) => {
            const on = m.value === month
            return <Box component="button" type="button" key={m.value} aria-pressed={on} onClick={() => onMonth(m.value)} sx={{ height: 36, px: '14px', boxSizing: 'border-box', borderRadius: '18px', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.smPlus, whiteSpace: 'nowrap', '&:focus-visible': ring, ...(on ? { bgcolor: colors.greenDark, color: colors.surface, border: 0 } : { bgcolor: colors.surface, color: colors.textPrimary, border: `1px solid ${colors.border}` }) }}>{m.label}</Box>
          })}
        </Box>
      ) : null}
      {content}
    </Box>
  )
}
