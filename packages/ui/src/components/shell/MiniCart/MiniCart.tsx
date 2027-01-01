/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { PHONE_QUERY, bodyFont, focusRing, heading, linkAttrs } from '../internal/shared'
import { PanelNote, SkeletonRows, Thumb, textButtonSx } from '../HeaderPanels/PanelParts'
import type { MiniCartGroup, MiniCartLine, MiniCartProps } from './MiniCart.types'

const { colors, radius, shadows, spacing, typography } = tokens

const visuallyHidden = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } as const

function Line({ line, added, onRemove, labels }: { line: MiniCartLine; added: boolean; onRemove?: (id: string) => void; labels: MiniCartProps['labels'] }) {
  return (
    <Box component="li" data-added={added || undefined} sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.base}px`, px: `${spacing.base}px`, py: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: added ? colors.greenLight : 'transparent' }}>
      <Thumb src={line.imageUrl} round />
      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
        <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.base, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{line.title}</Box>
        <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>
          {line.shopName}{line.optionsLabel ? ` · ${line.optionsLabel}` : ''}
        </Box>
        <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{line.priceLabel}</Box>
        {line.sellerPriceLabel ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}> · {line.sellerPriceLabel}</Box> : null}
        {added && labels.justAdded ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, fontWeight: 700, color: colors.greenDark }}>{labels.justAdded}</Box> : null}
      </Box>
      <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, whiteSpace: 'nowrap' }}>{labels.quantity(line.quantity)}</Box>
      {onRemove ? (
        <Box
          component="button"
          type="button"
          aria-label={labels.remove(line.title)}
          onClick={() => onRemove(line.id)}
          sx={{ width: 44, height: 44, mt: '-10px', mr: '-10px', flex: 'none', display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: colors.textSecondary, cursor: 'pointer', '&:hover': { bgcolor: colors.background }, '&:focus-visible': focusRing }}
        >
          <MaterialSymbol name="delete_outline" size={20} />
        </Box>
      ) : null}
    </Box>
  )
}

function Group({ group, index, justAddedId, onRemove, labels, linkComponent }: { group: MiniCartGroup; index: number } & Pick<MiniCartProps, 'justAddedId' | 'onRemove' | 'labels' | 'linkComponent'>) {
  const other = group.tone === 'other'
  const filled = index === 0
  return (
    <Box component="section" aria-label={group.marketLabel} sx={{ pb: `${spacing.md}px`, '& + &': { borderTop: `1px solid ${colors.divider}`, mt: `${spacing.xs}px`, pt: `${spacing.md}px` } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, px: `${spacing.base}px`, pb: `${spacing.xs}px` }}>
        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, height: 24, px: '9px', borderRadius: `${radius.lg}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm, whiteSpace: 'nowrap', bgcolor: other ? colors.infoLight : colors.greenLight, color: other ? colors.infoDark : colors.greenDark }}>
          <MaterialSymbol name={group.icon ?? 'public'} size={14} />{group.marketLabel}
        </Box>
        {group.noteLabel ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{group.noteLabel}</Box> : null}
      </Box>
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {group.lines.map((line) => <Line key={line.id} line={line} added={line.id === justAddedId} onRemove={onRemove} labels={labels} />)}
      </Box>
      <Box sx={{ px: `${spacing.base}px`, pt: `${spacing.sm}px` }}>
        <Box
          {...linkAttrs(group.checkoutHref, linkComponent)}
          sx={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: 44, px: `${spacing.xl}px`, borderRadius: `${radius.xxl}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, textDecoration: 'none', whiteSpace: 'nowrap', ...(filled ? { bgcolor: colors.greenDark, color: colors.surface, '&:hover': { bgcolor: colors.green } } : { bgcolor: colors.surface, color: colors.greenDark, border: `1.5px solid ${colors.greenDark}`, '&:hover': { bgcolor: colors.greenLight } }), '&:focus-visible': focusRing }}
        >
          {group.checkoutLabel}
        </Box>
      </Box>
    </Box>
  )
}

/**
 * The mini-cart: a 420 px drawer on the right edge on a laptop, a bottom sheet on a phone. One cart grouped by the seller's market,
 * with one checkout button per group. It never adds across groups and never formats money. It is a labelled `dialog`; Escape and an
 * outside click close it, and a polite live region announces a piece that was just added.
 */
export function MiniCart({ open, onClose, groups, viewCartHref, justAddedId, loading, error, browseHref, browseLabel, onRemove, labels, linkComponent }: MiniCartProps) {
  const phone = useMediaQuery(PHONE_QUERY)
  const empty = !loading && !error && groups.every((g) => g.lines.length === 0)
  let body: React.ReactNode
  if (loading) body = <Box role="status" aria-label={labels.loading}><SkeletonRows count={3} /></Box>
  else if (error) {
    body = (
      <Box role="alert" sx={{ textAlign: 'center', px: `${spacing.base}px`, py: `${spacing.xl}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>
        {error.message}
        <Box component="button" type="button" onClick={error.onRetry} sx={{ ...textButtonSx, display: 'block', mx: 'auto', mt: `${spacing.md}px`, px: `${spacing.lg}px` }}>{labels.retry}</Box>
      </Box>
    )
  } else if (empty) {
    body = (
      <>
        <PanelNote role="status">{labels.empty}</PanelNote>
        {browseHref && browseLabel ? (
          <Box sx={{ textAlign: 'center' }}>
            <Box {...linkAttrs(browseHref, linkComponent)} sx={{ ...textButtonSx, display: 'inline-flex', alignItems: 'center', px: `${spacing.base}px`, textDecoration: 'none' }}>{browseLabel}</Box>
          </Box>
        ) : null}
      </>
    )
  } else {
    body = groups.filter((g) => g.lines.length > 0).map((g, i) => <Group key={g.marketCode} group={g} index={i} justAddedId={justAddedId} onRemove={onRemove} labels={labels} linkComponent={linkComponent} />)
  }

  const header = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flex: 'none', px: `${spacing.xl}px`, py: `${spacing.lg}px`, borderBottom: `1px solid ${colors.divider}` }}>
      <Box component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl, lineHeight: 1.25 }}>{labels.title}</Box>
      {empty || loading ? null : <Box component="span" sx={{ ml: 'auto', mr: `${spacing.md}px`, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{labels.count}</Box>}
      <Box
        component="button"
        type="button"
        aria-label={labels.close}
        onClick={onClose}
        sx={{ ml: empty || loading ? 'auto' : 0, width: 44, height: 44, my: '-8px', mr: '-8px', flex: 'none', display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: colors.textPrimary, cursor: 'pointer', '&:hover': { bgcolor: colors.background }, '&:focus-visible': focusRing }}
      >
        <MaterialSymbol name="close" size={24} />
      </Box>
    </Box>
  )

  return (
    <Drawer
      anchor={phone ? 'bottom' : 'right'}
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: { sx: { bgcolor: 'rgba(0,0,0,0.4)' } },
        paper: {
          role: 'dialog',
          'aria-label': labels.title,
          sx: phone
            ? { maxHeight: '92%', borderRadius: `${radius.cardLg}px ${radius.cardLg}px 0 0`, boxShadow: shadows.bottomSheet }
            : { width: 420, maxWidth: '100vw', boxShadow: shadows.deep },
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1, fontFamily: bodyFont, color: colors.textPrimary }}>
        {phone ? <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: `${radius.xxs}px`, bgcolor: colors.border, mx: 'auto', mt: `${spacing.mdPlus}px`, flex: 'none' }} /> : null}
        {header}
        <Box sx={{ flex: '0 1 auto', minHeight: 0, overflowY: 'auto', p: `${spacing.md}px ${spacing.xs}px` }}>{body}</Box>
        <Box role="status" aria-live="polite" sx={visuallyHidden}>{justAddedId ? labels.added : ''}</Box>
        {empty || loading || error ? null : (
          <Box sx={{ flex: 'none', textAlign: 'center', p: `${spacing.xs}px ${spacing.base}px ${spacing.md}px` }}>
            {justAddedId ? <Box component="button" type="button" onClick={onClose} sx={{ ...textButtonSx, px: `${spacing.lg}px`, mr: `${spacing.md}px` }}>{labels.keepBrowsing}</Box> : null}
            <Box {...linkAttrs(viewCartHref, linkComponent)} sx={{ ...textButtonSx, display: 'inline-flex', alignItems: 'center', px: `${spacing.base}px`, textDecoration: 'none' }}>{labels.viewCart}</Box>
          </Box>
        )}
      </Box>
    </Drawer>
  )
}
