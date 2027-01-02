/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MegaMenuHeader } from './MegaMenuHeader'
import type { MegaMenuHeaderProps } from './MegaMenuHeader.types'
import { AccountMenuPanel } from '../HeaderPanels/AccountMenuPanel'
import { signedOutGroups } from '../HeaderPanels/HeaderPanels.fixtures'
import { Logo, SearchStub, categories, chosenFeatured, chosenSections, drawerCategories, phoneCategories, sectionedCategories, slots } from './MegaMenuHeader.fixtures'

const labels = { categories: 'Categories', allCategories: 'All categories', closeMenu: 'Close menu' }
const meta: Meta<typeof MegaMenuHeader> = {
  title: 'Shell/MegaMenuHeader',
  component: MegaMenuHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { logo: <Logo />, categories, search: <SearchStub />, slots, labels, allCategoriesHref: '/categories', compact: false },
}
export default meta
type Story = StoryObj<typeof MegaMenuHeader>

function Controlled({ menuOpen, ...props }: MegaMenuHeaderProps) {
  const [open, setOpen] = useState(menuOpen ?? false)
  return <MegaMenuHeader {...props} menuOpen={open} onMenuOpenChange={setOpen} />
}
const page = (height: number) => <Box sx={{ height, bgcolor: tokens.colors.background }} />

/** Laptop 1280, at rest. */
export const Rest: Story = { render: (args) => <Box sx={{ width: 1280 }}><Controlled {...args} />{page(200)}</Box> }
/** The Categories menu open: category columns, counts and two photo tiles. */
export const MenuOpen: Story = { args: { menuOpen: true }, render: (args) => <Box sx={{ width: 1280, height: 520 }}><Controlled {...args} />{page(200)}</Box> }
/** Two sections under their labels, counts of zero left out, the panel capped at 70vh (560 px at most) and scrolling inside. */
export const MenuSections: Story = { args: { menuOpen: true, categories: sectionedCategories }, render: (args) => <Box sx={{ width: 1280, height: 720 }}><Controlled {...args} />{page(200)}</Box> }
/** The same at 1024: the search placeholder ends in an ellipsis instead of being cut. */
export const MenuSections1024: Story = { ...MenuSections, render: (args) => <Box sx={{ width: 1024, height: 720 }}><Controlled {...args} />{page(200)}</Box> }
/** Signed out: Start selling and Sign in replace the account. */
export const SignedOut: Story = {
  args: { slots: { market: slots.market, saved: slots.saved, cart: slots.cart }, signedOut: { signIn: { label: 'Sign in', href: '/sign-in' }, sell: { label: 'Start selling', href: '/sell' } } },
  render: (args) => <Box sx={{ width: 1280 }}><Controlled {...args} />{page(120)}</Box>,
}
const base = { logo: <Logo />, categories, search: <SearchStub />, labels }
function SignInPanel({ width }: { width: number }) {
  const [el, setEl] = useState<HTMLElement | null>(null)
  const [open, setOpen] = useState(true)
  return (
    <Box sx={{ width, minHeight: 560 }}>
      <MegaMenuHeader
        {...base}
        compact={width < 768}
        slots={{ market: slots.market, saved: slots.saved, cart: slots.cart }}
        signedOut={{ signIn: { label: 'Sign in', href: '/sign-in', onClick: () => setOpen((v) => !v), 'aria-haspopup': 'dialog', 'aria-expanded': open, anchorRef: setEl }, sell: { label: 'Start selling', href: '/sell' } }}
      />
      <AccountMenuPanel
        open={open}
        onClose={() => setOpen(false)}
        anchorEl={el}
        groups={signedOutGroups}
        signedOut={{ signIn: { label: 'Sign in', href: '/sign-in' }, create: { label: 'Create account', href: '/join' }, sell: { label: 'Start selling', href: '/sell' }, why: 'Sign in to save pieces, follow shops and check out.' }}
      />
    </Box>
  )
}
/** Signed out, Sign in opens the visitor menu (`signIn.onClick`, `aria-haspopup`, `aria-expanded`, `anchorRef`), laptop 1280. */
export const SignInOpensPanel: Story = { render: () => <SignInPanel width={1280} /> }
/** The same on a phone, 375. */
export const SignInOpensPanelPhone: Story = { parameters: { viewport: { defaultViewport: 'mobile1' } }, render: () => <SignInPanel width={375} /> }
/** The chosen phone header for a visitor (`shell-signedout`): menu, logo and cart in the bar, the search, then a strip with Sign in and Start selling. */
export const SignedOutPhone: Story = {
  args: { compact: true, categories: phoneCategories, slots: { cart: slots.cart, market: slots.market }, search: <SearchStub placeholder="Search clothes, shoes, bags" />, signedOut: { signIn: { label: 'Sign in', href: '/sign-in' }, sell: { label: 'Start selling', href: '/sell' } } },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (args) => <Box sx={{ width: 375 }}><Controlled {...args} />{page(200)}</Box>,
}
/** Slot badges: the app passes its CountBadge in the slot. */
export const SlotBadges: Story = { render: Rest.render }
/** Phone 375: a 56 px bar, the search under it. */
export const Phone: Story = {
  args: { compact: true, categories: phoneCategories, slots: { notifications: slots.notifications, cart: slots.cart, market: slots.market }, search: <SearchStub placeholder="Search clothes, shoes, bags" /> },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (args) => <Box sx={{ width: 375 }}><Controlled {...args} />{page(200)}</Box>,
}
/** Phone with the category drawer open. */
export const PhoneDrawerOpen: Story = { ...Phone, args: { ...Phone.args, menuOpen: true } }
/** The chosen shell screens use this at 1280 (rest, categories, product, checkout, signed out) and 375. */
export const ChosenLaptopCategories: Story = { ...MenuOpen }

/** `menuLayout="sections"` with `featured`: one column per section (Clothing, Shoes and bags, For the home, Buy in bulk) and two photo cards at the right (the chosen `shell-categories`). Laptop 1280. */
export const SectionsWithFeaturedPieces: Story = {
  name: 'Sections with featured pieces',
  args: { menuOpen: true, categories: chosenSections, menuLayout: 'sections', featured: chosenFeatured, allCategoriesHref: undefined },
  render: (args) => <Box sx={{ width: 1280, height: 520 }}><Controlled {...args} />{page(200)}</Box>,
}
/** The phone drawer with a second line and an icon tint on rows that have no photo. 375. */
export const DrawerWithSubtitlesAndIcons: Story = {
  name: 'Drawer with subtitles and icons',
  args: { compact: true, menuOpen: true, categories: drawerCategories, allCategoriesHref: undefined, slots: { notifications: slots.notifications, cart: slots.cart, market: slots.market }, search: <SearchStub placeholder="Search clothes, shoes, bags" /> },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (args) => <Box sx={{ width: 375 }}><Controlled {...args} />{page(400)}</Box>,
}
