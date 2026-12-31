/* eslint-disable react/jsx-props-no-spreading */
import React, { useId, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MeasurementsPanelProps } from './MeasurementsPanel.types'

const { colors, radius, spacing, typography } = tokens
const {heading} = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The size block: size and fit in one line, with a disclosure that opens the measurements table, a unit toggle and a size guide link. */
export function MeasurementsPanel({ sizeLabel, fitLabel, rows = [], unitToggle, sizeGuideHref, defaultOpen = false, labels, linkComponent, look = 'default', sections }: MeasurementsPanelProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const built = sections ?? [
    { id: 'size', icon: 'straighten', title: fitLabel ? `${sizeLabel} · ${fitLabel}` : sizeLabel, rows, defaultOpen: true },
    ...(rows.length > 0 ? [{ id: 'measurements', icon: 'square_foot', title: labels.measurements ?? labels.title, rows }] : []),
    ...(sizeGuideHref ? [{ id: 'guide', icon: 'help_outline', title: labels.sizeGuide, href: sizeGuideHref }] : []),
  ]
  const [openId, setOpenId] = useState<string | null>(built.find((x) => x.defaultOpen)?.id ?? null)
  const Link = (linkComponent ?? 'a') as React.ElementType
  const hasRows = rows.length > 0
  if (look === 'marketplace') {
    return (
      <Box component="section" aria-label={labels.title} sx={{ border: `1px solid ${colors.divider}`, borderRadius: `${radius.lg}px`, bgcolor: colors.surface, overflow: 'hidden', fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
        {built.map((sec, i) => {
          const isOpen = openId === sec.id
          const head = (
            <>
              <MaterialSymbol name={sec.icon} size={22} color={colors.greenDark} />
              <Box component="span" sx={{ flex: 1, textAlign: 'start' }}>{sec.title}</Box>
              <MaterialSymbol name={sec.href ? 'chevron_right' : (isOpen && 'expand_less') || 'expand_more'} size={22} />
            </>
          )
          const headSx = { display: 'flex', alignItems: 'center', gap: '12px', width: '100%', minHeight: 52, px: `${spacing.base}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, color: colors.textPrimary, textDecoration: 'none', '&:focus-visible': ring } as const
          return (
            <Box key={sec.id} sx={{ borderTop: i ? `1px solid ${colors.divider}` : undefined }}>
              {sec.href ? (
                <Box component={Link} href={sec.href} sx={headSx}>{head}</Box>
              ) : (
                <Box component="button" type="button" aria-expanded={isOpen} aria-controls={`${id}-${sec.id}`} onClick={() => setOpenId(isOpen ? null : sec.id)} sx={headSx}>{head}</Box>
              )}
              {isOpen && !sec.href ? (
                <Box id={`${id}-${sec.id}`} sx={{ pl: '50px', pr: `${spacing.base}px`, pb: `${spacing.base}px` }}>
                  {sec.content ?? (
                    <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: '110px 1fr', gap: '8px 16px', fontSize: typography.fontSizes.base }}>
                      {(sec.rows ?? []).map((r) => (
                        <React.Fragment key={r.label}><Box component="dt" sx={{ color: colors.textSecondary }}>{r.label}</Box><Box component="dd" sx={{ m: 0, fontWeight: 700 }}>{r.value}</Box></React.Fragment>
                      ))}
                    </Box>
                  )}
                </Box>
              ) : null}
            </Box>
          )
        })}
      </Box>
    )
  }
  return (
    <Box component="section" aria-label={labels.title} sx={{ border: `1px solid ${colors.divider}`, borderRadius: `${radius.md}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 52, px: `${spacing.base}px` }}>
        <Box sx={{ flex: 1, minWidth: 0, fontSize: typography.fontSizes.base }}>
          <Box component="span" sx={{ fontFamily: heading, fontWeight: 800 }}>{sizeLabel}</Box>
          {fitLabel ? <Box component="span" sx={{ color: colors.textSecondary }}> · {fitLabel}</Box> : null}
        </Box>
        {hasRows ? (
          <Box component="button" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, minHeight: 44, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>
            {open ? labels.hide : labels.show}
            <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={20} />
          </Box>
        ) : null}
      </Box>
      {hasRows && open ? (
        <Box id={id} sx={{ borderTop: `1px solid ${colors.divider}`, p: `${spacing.base}px` }}>
          {unitToggle ? (
            <Box role="group" aria-label={labels.unit} sx={{ display: 'inline-flex', mb: `${spacing.md}px`, p: `${spacing.xxs}px`, borderRadius: `${radius.full}px`, bgcolor: colors.background }}>
              {unitToggle.options.map((o) => (
                <Box key={o.value} component="button" type="button" aria-pressed={o.value === unitToggle.value} onClick={() => unitToggle.onChange(o.value)} sx={{ minHeight: 32, px: `${spacing.base}px`, border: 0, borderRadius: `${radius.full}px`, cursor: 'pointer', fontWeight: 700, fontSize: typography.fontSizes.base, bgcolor: o.value === unitToggle.value ? colors.surface : 'transparent', color: colors.textPrimary, '&:focus-visible': ring }}>{o.label}</Box>
              ))}
            </Box>
          ) : null}
          <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: typography.fontSizes.base }}>
            <Box component="caption" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{labels.title}</Box>
            <tbody>
              {rows.map((r) => (
                <Box component="tr" key={r.label} sx={{ borderBottom: `1px solid ${colors.divider}`, '&:last-child': { borderBottom: 0 } }}>
                  <Box component="th" scope="row" sx={{ py: `${spacing.md}px`, textAlign: 'start', fontWeight: 400, color: colors.textSecondary }}>{r.label}</Box>
                  <Box component="td" sx={{ py: `${spacing.md}px`, textAlign: 'end', fontWeight: 700 }}>{r.value}</Box>
                </Box>
              ))}
            </tbody>
          </Box>
        </Box>
      ) : null}
      {sizeGuideHref ? (
        <Box sx={{ px: `${spacing.base}px`, pb: `${spacing.xs}px`, borderTop: hasRows && open ? `1px solid ${colors.divider}` : undefined }}>
          <Box component={Link} href={sizeGuideHref} sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring }}>{labels.sizeGuide}</Box>
        </Box>
      ) : null}
    </Box>
  )
}
