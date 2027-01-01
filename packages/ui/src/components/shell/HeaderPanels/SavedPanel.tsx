/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { ShellPanel } from '../internal/ShellPanel'
import { bodyFont, heading, linkAttrs } from '../internal/shared'
import { PanelHeading, PanelNote, SkeletonRows, Thumb, rowSx, textButtonSx } from './PanelParts'
import type { SavedPanelProps } from './HeaderPanels.types'

const { colors, radius, spacing, typography } = tokens

/** The saved items panel: a short list of pieces with price, a price-drop or sold note, and a link to all of them. */
export function SavedPanel({ open, onClose, anchorEl, items, seeAllHref, loading, linkComponent, labels, countLabel, onAddToCart }: SavedPanelProps) {
  let body: React.ReactNode
  if (loading) body = <SkeletonRows />
  else if (items.length === 0) body = <PanelNote role="status">{labels.empty}</PanelNote>
  else {
    body = (
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {items.map((item) => {
          const dropped = Boolean(item.wasPriceLabel) && !item.sold
          return (
            <Box component="li" key={item.id} sx={{ display: 'flex', alignItems: 'center' }}>
              <Box {...linkAttrs(item.href, linkComponent)} sx={{ ...rowSx, flex: 1, minWidth: 0, alignItems: 'center', py: `${spacing.md}px`, opacity: item.sold ? 0.7 : 1 }}>
                <Thumb src={item.imageUrl} />
                <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                  <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.base, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</Box>
                  <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{item.priceLabel}</Box>
                  {dropped ? <Box component="span" sx={{ ml: `${spacing.md}px`, fontSize: typography.fontSizes.sm, color: colors.textSecondary, textDecoration: 'line-through' }}>{item.wasPriceLabel}</Box> : null}
                  {dropped || item.sold ? (
                    <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, fontWeight: dropped ? 700 : 400, color: dropped ? colors.greenDark : colors.textSecondary }}>
                      {dropped ? labels.priceDrop : labels.sold}
                    </Box>
                  ) : item.status ? (
                    <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{item.status}</Box>
                  ) : null}
                </Box>
              </Box>
              {onAddToCart && !item.sold ? (
                <Box component="button" type="button" aria-label={`${labels.addToCart ?? 'Add to cart'}: ${item.title}`} onClick={() => onAddToCart(item.id)} sx={{ flex: 'none', width: 44, height: 44, m: 0, mr: `${spacing.xs}px`, p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: colors.greenDark, cursor: 'pointer', display: 'grid', placeItems: 'center', '&:hover': { bgcolor: colors.greenLight }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>
                  <MaterialSymbol name="add_shopping_cart" size={22} />
                </Box>
              ) : null}
            </Box>
          )
        })}
      </Box>
    )
  }
  return (
    <ShellPanel open={open} onClose={onClose} anchorEl={anchorEl} label={labels.title} title={null} closeLabel={labels.close} width={380}>
      <Box sx={{ fontFamily: bodyFont, color: colors.textPrimary }}>
        <PanelHeading title={labels.title} trailing={countLabel ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{countLabel}</Box> : null} />
        {body}
        <Box sx={{ textAlign: 'center', p: `${spacing.xs}px` }}>
          <Box {...linkAttrs(seeAllHref, linkComponent)} sx={{ ...textButtonSx, display: 'inline-flex', alignItems: 'center', px: `${spacing.base}px`, fontSize: typography.fontSizes.base, textDecoration: 'none', borderRadius: `${radius.lg}px` }}>{labels.seeAll}</Box>
        </Box>
      </Box>
    </ShellPanel>
  )
}
