/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import { alpha } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { ShellIconButton, bodyFont, focusRing, heading, linkAttrs, useWidth } from '../internal/shared'
import type { MegaMenuCategory, MegaMenuHeaderProps, ShellHeaderSlots } from './MegaMenuHeader.types'

const { colors, radius, shadows, spacing, typography, zIndex } = tokens

// Plain dimensions from the chosen design (round 1, option C): the laptop bar is 72 px, the phone bar 56 px.
const BAR = 72
const BAR_PHONE = 56
const COMPACT_BELOW = 768
const SEARCH_MAX = 600
const COLUMN = 200
const TILE = 160
const DRAWER = 320
// The menu never grows past the screen: the page below stays reachable and the menu scrolls inside itself.
const MENU_MAX_HEIGHT = `calc(100vh - ${BAR}px - ${spacing.lg}px)`

const SLOT_ORDER: Array<keyof ShellHeaderSlots> = ['market', 'saved', 'messages', 'notifications', 'cart', 'account']

const columnTitle = {
  fontFamily: heading,
  fontWeight: 800,
  fontSize: typography.fontSizes.base,
  letterSpacing: '0.6px',
  textTransform: 'uppercase',
  color: colors.textSecondary,
  textDecoration: 'none',
} as const

function Count({ value }: { value?: number }) {
  if (value === undefined) return null
  return <Box component="span" sx={{ ml: `${spacing.sm}px`, color: colors.textSecondary, fontSize: typography.fontSizes.smPlus }}>{value}</Box>
}

function MenuColumns({ categories, linkComponent, allLabel, allHref }: { categories: MegaMenuCategory[]; linkComponent?: React.ElementType; allLabel: string; allHref?: string }) {
  const columns = categories.filter((c) => c.children?.length)
  const tiles = categories.filter((c) => !c.children?.length && c.imageUrl)
  const plain = categories.filter((c) => !c.children?.length && !c.imageUrl)
  const itemSx = { display: 'block', width: 'fit-content', maxWidth: '100%', fontSize: typography.fontSizes.basePlus, lineHeight: '36px', color: colors.textPrimary, textDecoration: 'none', '&:hover': { color: colors.greenDark }, '&:focus-visible': focusRing } as const
  return (
    <>
      {columns.map((cat) => (
        <Box key={cat.id} sx={{ width: COLUMN, flex: 'none' }}>
          <Box {...linkAttrs(cat.href, linkComponent)} sx={{ ...columnTitle, display: 'block', width: 'fit-content', maxWidth: '100%', mb: `${spacing.md}px`, '&:focus-visible': focusRing }}>{cat.label}</Box>
          {cat.children?.map((child) => (
            <Box key={child.href} {...linkAttrs(child.href, linkComponent)} sx={itemSx}>{child.label}<Count value={child.count} /></Box>
          ))}
        </Box>
      ))}
      {plain.length || (allLabel && allHref) ? (
        <Box sx={{ width: COLUMN, flex: 'none' }}>
          {plain.map((cat) => (
            <Box key={cat.id} {...linkAttrs(cat.href, linkComponent)} sx={itemSx}>{cat.label}<Count value={cat.count} /></Box>
          ))}
          {allHref ? <Box {...linkAttrs(allHref, linkComponent)} sx={{ ...itemSx, fontFamily: heading, fontWeight: 700, color: colors.greenDark, mt: `${spacing.md}px` }}>{allLabel}</Box> : null}
        </Box>
      ) : null}
      {tiles.length ? (
        <Box sx={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: `${spacing.lg}px` }}>
          {tiles.map((cat) => (
            <Box key={cat.id} {...linkAttrs(cat.href, linkComponent)} sx={{ display: 'block', width: TILE, flex: 'none', textDecoration: 'none', color: colors.textPrimary, '&:focus-visible': focusRing }}>
              <Box component="img" src={cat.imageUrl} alt="" sx={{ display: 'block', width: TILE, height: TILE, objectFit: 'cover', borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} />
              <Box component="span" sx={{ display: 'block', mt: `${spacing.md}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base }}>{cat.label}</Box>
              {cat.count !== undefined ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{cat.count}</Box> : null}
            </Box>
          ))}
        </Box>
      ) : null}
    </>
  )
}

function DrawerRows({ categories, linkComponent, allLabel, allHref }: { categories: MegaMenuCategory[]; linkComponent?: React.ElementType; allLabel: string; allHref?: string }) {
  return (
    <>
      {categories.map((cat) => (
        <Box
          key={cat.id}
          {...linkAttrs(cat.href, linkComponent)}
          sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 44, px: `${spacing.base}px`, py: `${spacing.xs}px`, borderRadius: `${radius.lg}px`, textDecoration: 'none', color: colors.textPrimary, '&:hover': { bgcolor: colors.background }, '&:focus-visible': focusRing }}
        >
          {cat.imageUrl ? <Box component="img" src={cat.imageUrl} alt="" sx={{ width: 32, height: 32, flex: 'none', borderRadius: '50%', objectFit: 'cover', bgcolor: colors.backgroundSunken }} /> : null}
          <Box component="span" sx={{ flex: 1, minWidth: 0, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus }}>{cat.label}</Box>
          <Count value={cat.count} />
          <MaterialSymbol name="chevron_right" size={20} color={colors.textSecondary} />
        </Box>
      ))}
      {allHref ? <Box {...linkAttrs(allHref, linkComponent)} sx={{ display: 'flex', alignItems: 'center', minHeight: 44, px: `${spacing.base}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, color: colors.greenDark, textDecoration: 'none', '&:focus-visible': focusRing }}>{allLabel}</Box> : null}
    </>
  )
}

/**
 * The marketplace shell header (round 1, option C): logo, a Categories button that opens a full-width menu of category
 * columns, a wide search field and slots for the market, saved, messages, notifications, cart and account. On a phone the
 * menu is a drawer and the bar is compact. It never fetches data and never reads a market or a currency.
 */
export function MegaMenuHeader({
  logo, categories, search, slots, signedOut, menuOpen: menuOpenProp, onMenuOpenChange, allCategoriesHref, compact: compactProp, linkComponent, labels,
}: MegaMenuHeaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const menuId = useId()
  const width = useWidth(rootRef)
  const compact = compactProp ?? (width !== null && width < COMPACT_BELOW)
  const [inner, setInner] = useState(false)
  const open = menuOpenProp ?? inner
  const setOpen = useCallback((next: boolean) => {
    if (menuOpenProp === undefined) setInner(next)
    onMenuOpenChange?.(next)
  }, [menuOpenProp, onMenuOpenChange])

  // Focus moves into the laptop menu on open and returns to the button on close.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (!compact && open) menuRef.current?.querySelector<HTMLElement>('a[href]')?.focus()
    else if (wasOpen.current && !open) buttonRef.current?.focus()
    wasOpen.current = open
  }, [open, compact])

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      event.stopPropagation()
      setOpen(false)
    }
  }

  // Tabbing out of the open laptop menu to the page closes it, so it never stays open over content the keyboard moved on to.
  const onBlur = (event: React.FocusEvent) => {
    const next = event.relatedTarget as Node | null
    if (open && !compact && next && !rootRef.current?.contains(next)) setOpen(false)
  }

  const right = SLOT_ORDER.filter((key) => !(key === 'account' && signedOut)).map((key) => (slots[key] ? <React.Fragment key={key}>{slots[key]}</React.Fragment> : null))
  const link = (href: string) => linkAttrs(href, linkComponent)

  const signedOutActions = signedOut ? (
    <>
      <Box
        {...link(signedOut.sell.href)}
        sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', height: 44, px: `${spacing.md}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, color: colors.greenDark, textDecoration: 'none', whiteSpace: 'nowrap', '&:focus-visible': focusRing }}
      >
        {signedOut.sell.label}
      </Box>
      <Box
        {...link(signedOut.signIn.href)}
        ref={signedOut.signIn.anchorRef}
        aria-haspopup={signedOut.signIn['aria-haspopup']}
        aria-expanded={signedOut.signIn['aria-expanded']}
        onClick={signedOut.signIn.onClick ? (event: React.MouseEvent<HTMLElement>) => {
          // Modified clicks keep the link's own behaviour (new tab, new window).
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          signedOut.signIn.onClick?.(event)
        } : undefined}
        sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', height: 40, px: `${spacing.lgPlus}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, textDecoration: 'none', whiteSpace: 'nowrap', flex: 'none', '&:focus-visible': focusRing }}
      >
        {signedOut.signIn.label}
      </Box>
    </>
  ) : null

  const categoriesButton = (
    <Box
      ref={buttonRef}
      component="button"
      type="button"
      aria-expanded={open}
      aria-controls={menuId}
      onClick={() => setOpen(!open)}
      sx={{
        display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, height: 44, boxSizing: 'border-box', flex: 'none', m: 0,
        pl: `${spacing.base}px`, pr: `${spacing.lg}px`, border: 0, borderRadius: `${radius.full}px`, cursor: 'pointer',
        bgcolor: open ? colors.greenDark : colors.greenLight, color: open ? colors.white : colors.greenDark,
        fontFamily: heading, fontWeight: 800, fontSize: 14.5, whiteSpace: 'nowrap',
        '&:focus-visible': focusRing,
      }}
    >
      <MaterialSymbol name="menu" size={22} />
      {labels.categories}
      <MaterialSymbol name={open ? 'expand_less' : 'expand_more'} size={20} />
    </Box>
  )

  return (
    <ClickAwayListener onClickAway={() => { if (open && !compact) setOpen(false) }}>
      <Box
        ref={rootRef}
        component="header"
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        sx={{ position: 'relative', zIndex: zIndex.sticky, bgcolor: colors.surface, borderBottom: `1px solid ${colors.divider}`, fontFamily: bodyFont, color: colors.textPrimary }}
      >
        {compact ? (
          <>
            <Box sx={{ height: BAR_PHONE, display: 'flex', alignItems: 'center', gap: `${spacing.xs}px`, pl: `${spacing.lg}px`, pr: `${spacing.xs}px`, boxSizing: 'border-box' }}>
              <ShellIconButton ref={buttonRef} label={labels.categories} icon="menu" expanded={open} haspopup="dialog" controls={menuId} onClick={() => setOpen(!open)} />
              <Box sx={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center' }}>{logo}</Box>
              {slots.notifications}
              {slots.cart}
              {signedOutActions}
            </Box>
            <Box sx={{ px: `${spacing.lg}px`, pb: `${spacing.mdPlus}px` }}>{search}</Box>
          </>
        ) : (
          <Box sx={{ height: BAR, display: 'flex', alignItems: 'center', gap: `${spacing.lg}px`, px: `${spacing.xxxl}px`, boxSizing: 'border-box' }}>
            {logo}
            {categoriesButton}
            <Box sx={{ flex: '0 1 auto', width: SEARCH_MAX, minWidth: 0, maxWidth: SEARCH_MAX }}>{search}</Box>
            <Box sx={{ flex: 1, minWidth: 0 }} />
            {right}
            {signedOutActions}
          </Box>
        )}

        {!compact && open && (categories.length > 0 || allCategoriesHref) ? (
          <>
            <Box aria-hidden sx={{ position: 'absolute', left: 0, right: 0, top: '100%', height: '100vh', bgcolor: alpha(colors.backgroundDark, 0.4), zIndex: -1 }} />
            <Box
              ref={menuRef}
              component="nav"
              id={menuId}
              aria-label={labels.categories}
              sx={{ position: 'absolute', left: 0, top: '100%', width: '100%', boxSizing: 'border-box', bgcolor: colors.surface, borderBottom: `1px solid ${colors.divider}`, boxShadow: shadows.deep, px: `${spacing.xxxlPlus}px`, pt: `${spacing.xxl}px`, pb: `${spacing.xxlPlus}px`, display: 'grid', gridTemplateColumns: `repeat(auto-fill, ${COLUMN}px)`, columnGap: 'clamp(32px, 4vw, 56px)', rowGap: `${spacing.xxl}px`, alignContent: 'start', maxHeight: MENU_MAX_HEIGHT, overflowY: 'auto', overscrollBehavior: 'contain' }}
            >
              <MenuColumns categories={categories} linkComponent={linkComponent} allLabel={labels.allCategories} allHref={allCategoriesHref} />
            </Box>
          </>
        ) : null}

        {compact ? (
          <Drawer
            anchor="left"
            open={open}
            onClose={() => setOpen(false)}
            PaperProps={{ id: menuId, role: 'dialog', 'aria-label': labels.categories, sx: { width: DRAWER, maxWidth: '100vw', boxShadow: shadows.deep } }}
          >
            <Box sx={{ height: BAR_PHONE, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', pl: `${spacing.lg}px`, pr: `${spacing.xs}px`, borderBottom: `1px solid ${colors.divider}` }}>
              {logo}
              <ShellIconButton label={labels.closeMenu} icon="close" onClick={() => setOpen(false)} />
            </Box>
            <Box component="nav" aria-label={labels.categories} sx={{ flex: 1, overflowY: 'auto', p: `${spacing.xs + spacing.xs}px ${spacing.xs}px` }}>
              <DrawerRows categories={categories} linkComponent={linkComponent} allLabel={labels.allCategories} allHref={allCategoriesHref} />
            </Box>
            {slots.market ? <Box sx={{ p: `${spacing.base}px ${spacing.lg}px ${spacing.xxlPlus}px`, borderTop: `1px solid ${colors.divider}` }}>{slots.market}</Box> : null}
          </Drawer>
        ) : null}
      </Box>
    </ClickAwayListener>
  )
}
