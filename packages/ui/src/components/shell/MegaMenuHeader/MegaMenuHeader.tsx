/* eslint-disable react/jsx-props-no-spreading -- link props come from the app's link component */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import { alpha } from '@mui/material/styles'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { ShellIconButton, bodyFont, focusRing, heading, linkAttrs, useWidth } from '../internal/shared'
import type { MegaMenuCategory, MegaMenuFeatured, MegaMenuHeaderProps, ShellHeaderSlots } from './MegaMenuHeader.types'

const { colors, radius, shadows, sizes, spacing, typography, zIndex } = tokens

// Plain dimensions from the chosen design (round 1, option C): the laptop bar is 72 px, the phone bar 56 px.
const BAR = 72
const BAR_PHONE = 56
const STRIP_PHONE = 48
const COMPACT_BELOW = 768
const SEARCH_MAX = 600
const COLUMN = 200
const TILE = 160
const DRAWER = 320
// The menu never grows past the screen: the page below stays reachable and the menu scrolls inside itself.
const MENU_MAX_HEIGHT = 'min(70vh, 560px)'
const MENU_CONTENT_MAX = 1440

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

/** A count is shown only when there is something to count: a zero or missing count draws nothing. */
function Count({ value }: { value?: number }) {
  if (value === undefined || !(value > 0)) return null
  return <Box component="span" sx={{ ml: `${spacing.sm}px`, color: colors.textSecondary, fontSize: typography.fontSizes.smPlus }}>{value}</Box>
}

function MenuColumns({ categories, linkComponent, allLabel, allHref }: { categories: MegaMenuCategory[]; linkComponent?: React.ElementType; allLabel: string; allHref?: string }) {
  const columns = categories.filter((c) => c.children?.length)
  const tiles = categories.filter((c) => !c.children?.length && c.imageUrl)
  const plain = categories.filter((c) => !c.children?.length && !c.imageUrl)
  const itemSx = { display: 'block', width: 'fit-content', maxWidth: '100%', fontSize: typography.fontSizes.basePlus, lineHeight: '36px', color: colors.textPrimary, textDecoration: 'none', '&:hover': { color: colors.greenDark }, '&:focus-visible': focusRing } as const
  const column = (cat: MegaMenuCategory) => (
        <Box key={cat.id} data-mm-group sx={{ minWidth: 0 }}>
          <Box {...linkAttrs(cat.href, linkComponent)} sx={{ ...columnTitle, display: 'block', width: 'fit-content', maxWidth: '100%', mb: `${spacing.md}px`, '&:focus-visible': focusRing }}>{cat.label}</Box>
          {cat.children?.map((child) => (
            <Box key={child.href} {...linkAttrs(child.href, linkComponent)} sx={itemSx}>{child.label}<Count value={child.count} /></Box>
          ))}
        </Box>
  )
  // Categories are grouped under their section label, in the order the sections first appear. Categories with no section come first, unlabelled.
  const sections: Array<{ label?: string; items: MegaMenuCategory[] }> = []
  columns.forEach((cat) => {
    let group = sections.find((g) => g.label === cat.section)
    if (!group) { group = { label: cat.section, items: [] }; sections.push(group) }
    group.items.push(cat)
  })
  sections.sort((a, b) => Number(a.label !== undefined) - Number(b.label !== undefined))
  return (
    <>
      {sections.map((group, index) => (
        <Box key={group.label ?? `section-${index}`} component="section" aria-label={group.label} sx={{ gridColumn: '1 / -1', minWidth: 0 }}>
          {group.label ? (
            <Box component="h2" sx={{ m: 0, mb: `${spacing.base}px`, pb: `${spacing.md}px`, borderBottom: `1px solid ${colors.divider}`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, color: colors.textPrimary }}>{group.label}</Box>
          ) : null}
          <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN}px, 1fr))`, columnGap: 'clamp(24px, 3vw, 48px)', rowGap: `${spacing.xxl}px` }}>
            {group.items.map(column)}
          </Box>
        </Box>
      ))}
      {plain.length || (allLabel && allHref) ? (
        <Box data-mm-group sx={{ minWidth: 0, maxWidth: COLUMN }}>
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
              {cat.count !== undefined && cat.count > 0 ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{cat.count}</Box> : null}
            </Box>
          ))}
        </Box>
      ) : null}
    </>
  )
}

const FEATURED_MAX = 2

/** `menuLayout="sections"`: one labelled column per section, a link per category, and up to two featured pieces at the right. */
function SectionColumns({ categories, featured, linkComponent }: { categories: MegaMenuCategory[]; featured: MegaMenuFeatured[]; linkComponent?: React.ElementType }) {
  const idBase = useId()
  const sections: Array<{ label: string; items: MegaMenuCategory[] }> = []
  categories.forEach((cat) => {
    const label = cat.section ?? ''
    let group = sections.find((g) => g.label === label)
    if (!group) { group = { label, items: [] }; sections.push(group) }
    group.items.push(cat)
  })
  const pieces = featured.slice(0, FEATURED_MAX)
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: `${spacing.xxl}px` }}>
      <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN}px, 1fr))`, columnGap: `${spacing.lg}px`, rowGap: `${spacing.xxl}px` }}>
        {sections.map((group, index) => (
          <Box key={group.label || `section-${index}`} role={group.label ? 'group' : undefined} aria-labelledby={group.label ? `${idBase}-${index}` : undefined} data-mm-group sx={{ minWidth: 0 }}>
            {group.label ? (
              <Box id={`${idBase}-${index}`} component="h2" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.sm, letterSpacing: typography.letterSpacings.sectionLabel, textTransform: 'uppercase', color: colors.textSecondary }}>{group.label}</Box>
            ) : null}
            {group.items.map((cat) => (
              <Box key={cat.id} {...linkAttrs(cat.href, linkComponent)} sx={{ display: 'block', width: 'fit-content', maxWidth: '100%', fontSize: typography.fontSizes.base, lineHeight: '36px', color: colors.textPrimary, textDecoration: 'none', '&:hover': { color: colors.greenDark }, '&:focus-visible': focusRing }}>{cat.label}</Box>
            ))}
          </Box>
        ))}
      </Box>
      {pieces.length ? (
        <Box sx={{ flex: 'none', display: 'flex', gap: `${spacing.lg}px` }}>
          {pieces.map((piece) => (
            <Box key={piece.id} data-mm-group {...linkAttrs(piece.href, linkComponent)} sx={{ display: 'block', width: sizes.featuredPieceImage, textDecoration: 'none', color: colors.textPrimary, '&:focus-visible': focusRing }}>
              {piece.imageUrl ? <Box component="img" src={piece.imageUrl} alt="" sx={{ display: 'block', width: sizes.featuredPieceImage, height: sizes.featuredPieceImage, objectFit: 'cover', borderRadius: `${radius.lg}px`, bgcolor: colors.backgroundSunken }} /> : null}
              <Box component="span" sx={{ display: 'block', mt: `${spacing.md}px`, fontFamily: heading, fontWeight: 600, fontSize: typography.fontSizes.smPlus }}>{piece.label}</Box>
              {piece.priceLabel ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{piece.priceLabel}</Box> : null}
            </Box>
          ))}
        </Box>
      ) : null}
    </Box>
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
          {!cat.imageUrl && cat.icon ? (
            <Box aria-hidden component="span" sx={{ width: sizes.drawerIconTile, height: sizes.drawerIconTile, flex: 'none', display: 'grid', placeItems: 'center', borderRadius: '50%', bgcolor: colors.greenLight, color: colors.greenDark }}>
              <MaterialSymbol name={cat.icon} size={20} />
            </Box>
          ) : null}
          <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
            <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus }}>{cat.label}</Box>
            {cat.subtitle ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{cat.subtitle}</Box> : null}
          </Box>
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
  logo, categories, search, slots, signedOut, menuOpen: menuOpenProp, onMenuOpenChange, allCategoriesHref, menuLayout = 'categories', featured, compact: compactProp, linkComponent, labels,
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

  // Arrow keys inside the laptop menu: Up and Down walk every link in reading order, Left and Right jump to the same row of the
  // neighbouring group (or its last link when it is shorter), Home and End go to the first and last link. Tab keeps the page order.
  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const keys = ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return
    const menu = menuRef.current
    const current = document.activeElement as HTMLElement | null
    if (!menu || !current || !menu.contains(current)) return
    const links = Array.from(menu.querySelectorAll<HTMLElement>('a[href]'))
    const at = links.indexOf(current)
    if (at < 0) return
    let target: HTMLElement | undefined
    if (event.key === 'ArrowDown') target = links[Math.min(at + 1, links.length - 1)]
    else if (event.key === 'ArrowUp') target = links[Math.max(at - 1, 0)]
    else if (event.key === 'Home') [target] = links
    else if (event.key === 'End') target = links[links.length - 1]
    else {
      const groups = Array.from(menu.querySelectorAll<HTMLElement>('[data-mm-group]'))
      const groupIndex = groups.findIndex((g) => g.contains(current))
      const next = groups[groupIndex + (event.key === 'ArrowRight' ? 1 : -1)]
      if (groupIndex >= 0 && next) {
        const inGroup = Array.from(groups[groupIndex].querySelectorAll<HTMLElement>('a[href]')).indexOf(current)
        const there = next.querySelectorAll<HTMLElement>('a[href]')
        target = there[Math.min(inGroup, there.length - 1)]
      }
    }
    event.preventDefault()
    event.stopPropagation()
    target?.focus()
  }

  // Tabbing out of the open laptop menu to the page closes it, so it never stays open over content the keyboard moved on to.
  const onBlur = (event: React.FocusEvent) => {
    const next = event.relatedTarget as Node | null
    if (open && !compact && next && !rootRef.current?.contains(next)) setOpen(false)
  }

  const right = SLOT_ORDER.filter((key) => !(key === 'account' && signedOut)).map((key) => (slots[key] ? <React.Fragment key={key}>{slots[key]}</React.Fragment> : null))
  const link = (href: string) => linkAttrs(href, linkComponent)

  const signInClick = signedOut?.signIn.onClick ? (event: React.MouseEvent<HTMLElement>) => {
    // Modified clicks keep the link's own behaviour (new tab, new window).
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    signedOut.signIn.onClick?.(event)
  } : undefined

  const signedOutActions = signedOut && !compact ? (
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
        onClick={signInClick}
        sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', height: 40, px: `${spacing.lgPlus}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, textDecoration: 'none', whiteSpace: 'nowrap', flex: 'none', '&:focus-visible': focusRing }}
      >
        {signedOut.signIn.label}
      </Box>
    </>
  ) : null

  // Phone: the chosen header keeps the bar for menu, logo, bell and cart, and puts Sign in and Start selling in a strip under the search.
  const signedOutStrip = signedOut && compact ? (
    <Box sx={{ height: STRIP_PHONE, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.md}px`, boxSizing: 'border-box', pl: `${spacing.lg}px`, pr: `${spacing.mdPlus}px`, bgcolor: colors.greenLight, borderTop: `1px solid ${colors.divider}` }}>
      <Box
        {...link(signedOut.signIn.href)}
        ref={signedOut.signIn.anchorRef}
        aria-haspopup={signedOut.signIn['aria-haspopup']}
        aria-expanded={signedOut.signIn['aria-expanded']}
        onClick={signInClick}
        sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', height: 36, px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.white, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, textDecoration: 'none', whiteSpace: 'nowrap', flex: 'none', '&:focus-visible': focusRing }}
      >
        {signedOut.signIn.label}
      </Box>
      <Box
        {...link(signedOut.sell.href)}
        sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, minHeight: 44, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base, color: colors.greenDark, textDecoration: 'none', whiteSpace: 'nowrap', '&:focus-visible': focusRing }}
      >
        <MaterialSymbol name="storefront" size={20} />
        {signedOut.sell.label}
        <MaterialSymbol name="chevron_right" size={20} />
      </Box>
    </Box>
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
            </Box>
            <Box sx={{ px: `${spacing.lg}px`, pb: `${spacing.mdPlus}px` }}>{search}</Box>
            {signedOutStrip}
          </>
        ) : (
          <Box sx={{ height: BAR, display: 'flex', alignItems: 'center', gap: 'clamp(8px, 1.6vw, 16px)', px: 'clamp(16px, 3vw, 40px)', boxSizing: 'border-box' }}>
            {logo}
            {categoriesButton}
            <Box sx={{ flex: '0 1 auto', width: SEARCH_MAX, minWidth: 0, maxWidth: SEARCH_MAX, '& input': { textOverflow: 'ellipsis' } }}>{search}</Box>
            <Box sx={{ flex: 1, minWidth: 0 }} />
            {right}
            {signedOutActions}
          </Box>
        )}

        {!compact && open && (categories.length > 0 || allCategoriesHref) ? (
          <>
            <Box aria-hidden data-testid="mega-menu-scrim" onClick={() => setOpen(false)} sx={{ position: 'absolute', left: 0, right: 0, top: '100%', height: '100vh', bgcolor: alpha(colors.backgroundDark, 0.25), zIndex: -1 }} />
            <Box
              ref={menuRef}
              component="nav"
              id={menuId}
              aria-label={labels.categories}
              onKeyDown={onMenuKeyDown}
              sx={{ position: 'absolute', left: 0, top: '100%', width: '100%', boxSizing: 'border-box', bgcolor: colors.surface, borderTop: `1px solid ${colors.divider}`, borderBottom: `1px solid ${colors.divider}`, boxShadow: shadows.deep, px: `${spacing.xxxlPlus}px`, pt: `${spacing.xxl}px`, pb: `${spacing.xxlPlus}px`, maxHeight: MENU_MAX_HEIGHT, overflowY: 'auto', overscrollBehavior: 'contain' }}
            >
              <Box sx={{ maxWidth: MENU_CONTENT_MAX, mx: 'auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', rowGap: `${spacing.xxl}px`, alignContent: 'start' }}>
                {menuLayout === 'sections'
                  ? <SectionColumns categories={categories} featured={featured ?? []} linkComponent={linkComponent} />
                  : <MenuColumns categories={categories} linkComponent={linkComponent} allLabel={labels.allCategories} allHref={allCategoriesHref} />}
              </Box>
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
