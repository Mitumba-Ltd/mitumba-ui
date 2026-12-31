import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { NetworkTilePickerProps, PayWithItem, PayWithListProps } from './PayWith.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Logo({ url, size }: { url?: string; size: number }) {
  return <Box component="span" aria-hidden sx={{ flex: 'none', width: size, height: size, display: 'grid', placeItems: 'center', borderRadius: `${radius.md}px`, overflow: 'hidden', bgcolor: colors.greenLight, color: colors.greenDark }}>{url ? <Box component="img" src={url} alt="" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <MaterialSymbol name="payments" size={size / 2} />}</Box>
}

function MarkTile({ mark, icon, url, size, on = false }: { mark?: string; icon?: React.ReactNode; url?: string; size: number; on?: boolean }) {
  if (icon) return <Box component="span" aria-hidden sx={{ flex: 'none', display: 'inline-flex', color: colors.textPrimary }}>{icon}</Box>
  return (
    <Box component="span" aria-hidden sx={{ flex: 'none', width: size, height: size, display: 'grid', placeItems: 'center', borderRadius: '10px', overflow: 'hidden', bgcolor: on ? colors.white : colors.greenLight, color: colors.greenDark, fontFamily: heading, fontWeight: 800, fontSize: 12 }}>
      {url ? <Box component="img" src={url} alt="" sx={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : mark}
    </Box>
  )
}

function RadioItem({ item, labels, selected, onSelect, onMakeDefault, onRemove }: { item: PayWithItem; selected: boolean; onSelect: () => void } & Pick<PayWithListProps, 'labels' | 'onMakeDefault' | 'onRemove'>) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', p: '12px', borderRadius: '14px', border: `${selected ? 2 : 1}px solid ${selected ? colors.greenDark : colors.divider}`, bgcolor: colors.surface }}>
      <Box component="button" type="button" role="radio" aria-checked={selected} onClick={onSelect} sx={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0, minHeight: 48, p: 0, border: 0, bgcolor: 'transparent', textAlign: 'left', color: 'inherit', font: 'inherit', cursor: 'pointer', '&:focus-visible': ring }}>
        <Box component="span" aria-hidden sx={{ flex: 'none', width: 22, height: 22, boxSizing: 'border-box', borderRadius: '50%', border: `2px solid ${selected ? colors.greenDark : colors.border}`, display: 'grid', placeItems: 'center' }}>
          {selected ? <Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors.greenDark }} /> : null}
        </Box>
        <MarkTile mark={item.mark} icon={item.icon} url={item.networkLogoUrl} size={40} />
        <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: 15 }}>{item.label}</Box>
            {item.isDefault ? <Box component="span" sx={{ px: '9px', height: 22, display: 'inline-flex', alignItems: 'center', borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: heading, fontSize: 12, fontWeight: 700 }}>{labels.defaultChip}</Box> : null}
          </Box>
          <Box component="span" sx={{ display: 'block', fontSize: 13.5, lineHeight: 1.4, color: colors.textSecondary }}>{item.detail}</Box>
        </Box>
      </Box>
      {item.removable ? (
        <>
          <Box component="button" type="button" aria-haspopup="menu" aria-expanded={Boolean(anchor)} aria-label={`${labels.menu}: ${item.label} ${item.detail}`} onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)} sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="more_vert" size={22} /></Box>
          <Menu open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
            {item.isDefault ? null : <MenuItem onClick={() => { setAnchor(null); onMakeDefault(item.id) }} sx={{ minHeight: 44 }}>{labels.makeDefault}</MenuItem>}
            <MenuItem onClick={() => { setAnchor(null); onRemove(item.id) }} sx={{ minHeight: 44, color: colors.error }}>{labels.remove}</MenuItem>
          </Menu>
        </>
      ) : null}
    </Box>
  )
}

function Item({ item, labels, onMakeDefault, onRemove }: { item: PayWithItem } & Pick<PayWithListProps, 'labels' | 'onMakeDefault' | 'onRemove'>) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <Box component="li" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface }}>
      <Logo url={item.networkLogoUrl} size={44} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }}>
          <Box component="span" sx={{ fontFamily: heading, fontWeight: 800 }}>{item.label}</Box>
          {item.isDefault ? <Box component="span" sx={{ px: `${spacing.md}px`, borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{labels.defaultChip}</Box> : null}
        </Box>
        <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{item.detail}</Box>
      </Box>
      <Box component="button" type="button" aria-haspopup="menu" aria-expanded={Boolean(anchor)} aria-label={`${labels.menu}: ${item.label} ${item.detail}`} onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)} sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer', '&:hover': { bgcolor: colors.background }, '&:focus-visible': ring }}><MaterialSymbol name="more_vert" size={22} /></Box>
      <Menu open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
        {item.isDefault ? null : <MenuItem onClick={() => { setAnchor(null); onMakeDefault(item.id) }} sx={{ minHeight: 44 }}>{labels.makeDefault}</MenuItem>}
        <MenuItem onClick={() => { setAnchor(null); onRemove(item.id) }} sx={{ minHeight: 44, color: colors.error }}>{labels.remove}</MenuItem>
      </Menu>
    </Box>
  )
}

/** The payment methods page: methods as "Pay with" choices with a masked detail, a Default chip and a menu. No network or country is named here. */
export function PayWithList({ items, onMakeDefault, onRemove, onAdd, emptyState, loading, labels, appearance = 'default' }: PayWithListProps) {
  const radioLook = appearance === 'radio'
  let body: React.ReactNode
  if (loading) body = <Box aria-hidden data-testid="paywith-skeleton">{[0, 1].map((i) => <Box key={i} sx={{ height: 72, mb: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
  else if (items.length === 0) body = emptyState ? <Box>{emptyState}</Box> : null
  else if (radioLook) body = <Box role="radiogroup" aria-label={labels.list} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: '12px' }}>{items.map((i) => <RadioItem key={i.id} item={i} labels={labels} selected={Boolean(i.isDefault)} onSelect={() => { if (!i.isDefault) onMakeDefault(i.id) }} onMakeDefault={onMakeDefault} onRemove={onRemove} />)}</Box>
  else body = <Box component="ul" aria-label={labels.list} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>{items.map((i) => <Item key={i.id} item={i} labels={labels} onMakeDefault={onMakeDefault} onRemove={onRemove} />)}</Box>
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.base}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {body}
      {radioLook ? (
        <Box component="button" type="button" onClick={onAdd} sx={{ justifySelf: 'start', minHeight: 48, p: 0, border: 0, bgcolor: 'transparent', color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: 15, '&:focus-visible': ring }}>{labels.add}</Box>
      ) : (
      <Box component="button" type="button" onClick={onAdd} sx={{ minHeight: 48, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:focus-visible': ring }}>{labels.add}</Box>
      )}
    </Box>
  )
}

/** The add flow's tiles, one per network or card the market offers. A `radiogroup`. */
export function NetworkTilePicker({ tiles, selectedId, onSelect, label, appearance = 'default' }: NetworkTilePickerProps) {
  if (appearance === 'marketplace') {
    return (
      <Box role="radiogroup" aria-label={label} sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: '10px', fontFamily: typography.fontFamilies.body }}>
        {tiles.map((t) => {
          const on = t.id === selectedId
          return (
            <Box key={t.id} component="button" type="button" role="radio" aria-checked={on} onClick={() => onSelect(t.id)} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', minHeight: 84, p: '14px', boxSizing: 'border-box', textAlign: 'left', borderRadius: `${radius.control}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.border}`, bgcolor: on ? colors.greenLight : colors.surface, color: colors.textPrimary, cursor: 'pointer', '&:focus-visible': ring }}>
              <MarkTile mark={t.mark} icon={t.icon} url={t.logoUrl} size={36} on={on} />
              <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: 14 }}>{t.label}</Box>
            </Box>
          )
        })}
      </Box>
    )
  }
  return (
    <Box role="radiogroup" aria-label={label} sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: `${spacing.base}px`, fontFamily: typography.fontFamilies.body }}>
      {tiles.map((t) => {
        const on = t.id === selectedId
        return (
          <Box key={t.id} component="button" type="button" role="radio" aria-checked={on} onClick={() => onSelect(t.id)} sx={{ display: 'grid', justifyItems: 'center', gap: `${spacing.md}px`, p: `${spacing.lg}px ${spacing.base}px`, minHeight: 112, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface, color: colors.textPrimary, cursor: 'pointer', '&:focus-visible': ring }}>
            <Logo url={t.logoUrl} size={48} />
            <Box component="span" sx={{ fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base }}>{t.label}</Box>
            {t.hint ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{t.hint}</Box> : null}
          </Box>
        )
      })}
    </Box>
  )
}
