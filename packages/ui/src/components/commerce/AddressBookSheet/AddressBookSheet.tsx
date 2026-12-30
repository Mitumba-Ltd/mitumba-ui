/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { AddressBookEntry, AddressBookSheetProps } from './AddressBookSheet.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const textButton = { minHeight: 44, px: `${spacing.md}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, '&:focus-visible': ring } as const

type EntryProps = { a: AddressBookEntry } & Pick<AddressBookSheetProps, 'selectedId' | 'onSelect' | 'onEdit' | 'onDelete' | 'onMakeDefault' | 'labels'>

function Entry({ a, selectedId, onSelect, onEdit, onDelete, onMakeDefault, labels }: EntryProps) {
  const selecting = Boolean(onSelect)
  const on = a.id === selectedId
  return (
    <Box component="li" role={selecting ? 'none' : undefined} sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface }}>
      <Box sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'flex-start' }}>
        {selecting ? (
          <Box component="button" type="button" role="radio" aria-checked={on} aria-label={`${a.label}, ${a.lines.join(', ')}`} onClick={() => onSelect?.(a.id)} sx={{ flex: 'none', width: 44, height: 44, m: '-10px', display: 'grid', placeItems: 'center', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', '&:focus-visible': ring }}>
            <Box component="span" aria-hidden sx={{ width: 22, height: 22, boxSizing: 'border-box', display: 'grid', placeItems: 'center', borderRadius: '50%', border: `2px solid ${on ? colors.greenDark : colors.border}` }}>{on ? <Box component="span" sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors.greenDark }} /> : null}</Box>
          </Box>
        ) : null}
        <Box sx={{ flex: 1, minWidth: 0, fontSize: typography.fontSizes.base }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px` }}>
            <Box component="span" sx={{ fontFamily: heading, fontWeight: 800 }}>{a.label}</Box>
            {a.isDefault ? <Box component="span" sx={{ px: `${spacing.md}px`, borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontSize: typography.fontSizes.sm, fontWeight: 700 }}>{labels.defaultChip}</Box> : null}
          </Box>
          {a.lines.map((l) => <Box key={l} sx={{ color: colors.textSecondary }}>{l}</Box>)}
          {a.phone ? <Box sx={{ color: colors.textSecondary }}>{a.phone}</Box> : null}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${spacing.xs}px`, mt: `${spacing.xs}px` }}>
        <Box component="button" type="button" onClick={() => onEdit(a.id)} aria-label={`${labels.edit}: ${a.label}`} sx={textButton}>{labels.edit}</Box>
        {a.isDefault ? null : <Box component="button" type="button" onClick={() => onMakeDefault(a.id)} aria-label={`${labels.makeDefault}: ${a.label}`} sx={textButton}>{labels.makeDefault}</Box>}
        <Box component="button" type="button" onClick={() => onDelete(a.id)} aria-label={`${labels.remove}: ${a.label}`} sx={{ ...textButton, color: colors.error }}>{labels.remove}</Box>
      </Box>
    </Box>
  )
}

function Body({ addresses, onAdd, loading, error, groupByMarket, labels, onSelect, selectedId, onEdit, onDelete, onMakeDefault }: AddressBookSheetProps) {
  const groups = groupByMarket
    ? [...new Set(addresses.map((a) => a.marketLabel ?? ''))].map((m) => ({ market: m, items: addresses.filter((a) => (a.marketLabel ?? '') === m) }))
    : [{ market: '', items: addresses }]
  let content: React.ReactNode
  if (loading) content = <Box aria-hidden data-testid="address-skeleton">{[0, 1].map((i) => <Box key={i} sx={{ height: 112, mb: `${spacing.md}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />)}</Box>
  else if (error) content = <Box role="alert" sx={{ textAlign: 'center', py: `${spacing.xl}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{error.message}<Box component="button" type="button" onClick={error.onRetry} sx={{ ...textButton, display: 'block', mx: 'auto' }}>{labels.retry}</Box></Box>
  else if (addresses.length === 0) content = <Box role="status" sx={{ textAlign: 'center', py: `${spacing.xl}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{labels.empty}</Box>
  else {
    content = groups.map((g) => (
      <Box key={g.market || 'all'} component="section" aria-label={g.market || undefined} sx={{ mb: `${spacing.base}px` }}>
        {g.market ? <Box component="h3" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{g.market}</Box> : null}
        <Box component="ul" role={onSelect ? 'radiogroup' : undefined} aria-label={onSelect ? labels.title : undefined} sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
          {g.items.map((a) => <Entry key={a.id} a={a} selectedId={selectedId} onSelect={onSelect} onEdit={onEdit} onDelete={onDelete} onMakeDefault={onMakeDefault} labels={labels} />)}
        </Box>
      </Box>
    ))
  }
  return (
    <>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>{content}</Box>
      <Box sx={{ flex: 'none', pt: `${spacing.base}px` }}>
        <Box component="button" type="button" onClick={onAdd} sx={{ width: '100%', height: 48, border: `1.5px solid ${colors.greenDark}`, borderRadius: `${radius.full}px`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:focus-visible': ring }}>{labels.add}</Box>
      </Box>
    </>
  )
}

/**
 * The address book: a side sheet over checkout (a bottom sheet on a phone), or an inline section on the settings page. Each address has a Default chip,
 * Edit, Delete (the app confirms) and Make default; Add new opens the app's add-address form. A `radiogroup` when selecting for checkout.
 */
export function AddressBookSheet(props: AddressBookSheetProps) {
  const { open, onClose, labels, inline } = props
  const phone = useMediaQuery('(max-width:767.95px)')
  const titleId = useId()
  const head = (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 'none', pb: `${spacing.base}px` }}>
      <Box id={titleId} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{labels.title}</Box>
      {inline ? null : <Box component="button" type="button" aria-label={labels.close} onClick={onClose} sx={{ width: 44, height: 44, m: '-8px', display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer', '&:hover': { bgcolor: colors.background }, '&:focus-visible': ring }}><MaterialSymbol name="close" size={24} /></Box>}
    </Box>
  )
  const frame = { display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1, boxSizing: 'border-box', p: `${spacing.xl}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary } as const
  if (inline) return <Box component="section" aria-labelledby={titleId} sx={{ ...frame, p: 0 }}>{head}<Body {...props} /></Box>
  return (
    <Drawer anchor={phone ? 'bottom' : 'right'} open={open} onClose={onClose} slotProps={{ paper: { role: 'dialog', 'aria-labelledby': titleId, sx: phone ? { maxHeight: '92%', borderRadius: `${radius.cardLg}px ${radius.cardLg}px 0 0`, boxShadow: shadows.bottomSheet } : { width: 440, maxWidth: '100vw', boxShadow: shadows.elevated } } }}>
      <Box sx={frame}>{head}<Body {...props} /></Box>
    </Drawer>
  )
}
