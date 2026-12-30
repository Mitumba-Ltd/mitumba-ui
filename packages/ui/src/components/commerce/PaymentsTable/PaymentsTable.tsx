import React, { useId } from 'react'
import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import type { PaymentRow, PaymentsTableProps } from './PaymentsTable.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const TONE = { paid: [colors.successLight, colors.greenDark], refunded: [colors.infoLight, colors.infoDark], failed: [colors.errorLight, colors.errorDark], pending: [colors.warningLight, colors.warningDark] } as const

function Status({ row }: { row: PaymentRow }) {
  const [bg, fg] = TONE[row.status]
  return <Box component="span" data-status={row.status} sx={{ display: 'inline-block', px: `${spacing.md}px`, py: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: bg, color: fg, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{row.statusLabel}</Box>
}

/** Payments and refunds: a month filter, one total per currency and a table of invoices (a list on a phone). Totals are never added across currencies. */
export function PaymentsTable({ months, month, onMonth, totals, rows, loading, emptyState, presentation, linkComponent, labels }: PaymentsTableProps) {
  const phone = useMediaQuery('(max-width:767.95px)')
  const list = (presentation ?? (phone ? 'list' : 'table')) === 'list'
  const id = useId()
  const Link = (linkComponent ?? 'a') as React.ElementType
  const receipt = (r: PaymentRow) => (r.receiptHref ? <Box component={Link} href={r.receiptHref} aria-label={`${labels.receipt}: ${r.numberLabel}`} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontFamily: heading, fontWeight: 700, color: colors.greenDark, '&:focus-visible': ring }}>{labels.receipt}</Box> : null)
  let body: React.ReactNode
  if (loading) body = <Box aria-hidden data-testid="payments-skeleton">{[0, 1, 2, 3].map((i) => <Box key={i} sx={{ height: 52, mb: `${spacing.md}px`, borderRadius: `${radius.md}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
  else if (rows.length === 0) body = emptyState ? <Box>{emptyState}</Box> : null
  else if (list) {
    body = (
      <Box component="ul" aria-label={labels.caption} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
        {rows.map((r) => (
          <Box component="li" key={r.id} sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, fontWeight: 800 }}><span>{r.numberLabel}</span><span>{r.amountLabel}</span></Box>
            <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{r.dateLabel} · {r.shops}</Box>
            <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{r.methodLabel}</Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: `${spacing.xs}px` }}><Status row={r} />{receipt(r)}</Box>
          </Box>
        ))}
      </Box>
    )
  } else {
    body = (
      <Box sx={{ overflowX: 'auto', border: `1px solid ${colors.divider}`, borderRadius: `${radius.lg}px` }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: typography.fontSizes.base }}>
          <Box component="caption" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{labels.caption}</Box>
          <thead>
            <tr>{[labels.number, labels.date, labels.shops, labels.method, labels.amount, labels.status].map((h) => <Box component="th" scope="col" key={h} sx={{ p: `${spacing.base}px`, textAlign: 'start', fontWeight: 700, color: colors.textSecondary, bgcolor: colors.background, borderBottom: `1px solid ${colors.divider}`, whiteSpace: 'nowrap' }}>{h}</Box>)}<Box component="th" scope="col" sx={{ bgcolor: colors.background, borderBottom: `1px solid ${colors.divider}` }}><Box component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{labels.receipt}</Box></Box></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <Box component="th" scope="row" sx={{ p: `${spacing.base}px`, textAlign: 'start', fontWeight: 700, borderBottom: `1px solid ${colors.divider}` }}>{r.numberLabel}</Box>
                {[r.dateLabel, r.shops, r.methodLabel, r.amountLabel].map((c, i) => <Box component="td" key={i === 0 ? `d-${r.id}` : `${i}-${r.id}`} sx={{ p: `${spacing.base}px`, borderBottom: `1px solid ${colors.divider}`, fontWeight: i === 3 ? 700 : 400 }}>{c}</Box>)}
                <Box component="td" sx={{ p: `${spacing.base}px`, borderBottom: `1px solid ${colors.divider}` }}><Status row={r} /></Box>
                <Box component="td" sx={{ p: `${spacing.xs}px ${spacing.base}px`, borderBottom: `1px solid ${colors.divider}`, textAlign: 'end' }}>{receipt(r)}</Box>
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
    )
  }
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.lg}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: `${spacing.lg}px`, flexWrap: 'wrap' }}>
        <Box>
          <Box component="label" htmlFor={id} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.month}</Box>
          <Box component="select" id={id} value={month} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onMonth(e.target.value)} sx={{ minHeight: 44, px: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, bgcolor: colors.surface, font: 'inherit', '&:focus-visible': ring }}>
            {months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </Box>
        </Box>
        <Box component="dl" sx={{ m: 0, display: 'flex', gap: `${spacing.xl}px`, flexWrap: 'wrap' }}>
          {totals.map((t) => <Box key={t.label}><Box component="dt" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{t.label}</Box><Box component="dd" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{t.value}</Box></Box>)}
        </Box>
      </Box>
      {body}
    </Box>
  )
}
