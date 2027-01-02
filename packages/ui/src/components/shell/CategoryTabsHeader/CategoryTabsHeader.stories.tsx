/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { CategoryTabsHeader } from './CategoryTabsHeader'
import { Logo, SearchStub, slots } from '../MegaMenuHeader/MegaMenuHeader.fixtures'

const names = ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Bags', 'Kids', 'Accessories', 'Home textiles', 'Bales']
const tabs = names.map((label) => ({ id: label.toLowerCase(), label, href: `/c/${label.toLowerCase()}` }))

const meta: Meta<typeof CategoryTabsHeader> = {
  title: 'Shell/CategoryTabsHeader',
  component: CategoryTabsHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { logo: <Logo />, tabs, search: <SearchStub placeholder="Search Mitumba" />, slots, labels: { tabsLabel: 'Shop by category', more: 'More categories' }, compact: false },
}
export default meta
type Story = StoryObj<typeof CategoryTabsHeader>

const page = <Box sx={{ height: 200, bgcolor: tokens.colors.background }} />

/** Laptop 1280, the tabs fit. */
export const Default: Story = { render: (args) => (<Box sx={{ width: 1280 }}><CategoryTabsHeader {...args} />{page}</Box>) }
/** The current category's tab is underlined and has `aria-current="page"`. */
export const ActiveTab: Story = { ...Default, args: { activeTabId: 'shoes' } }
/** A narrow container: the row scrolls sideways, fades at the edge it can still scroll to, and shows a button. */
export const OverflowingRow: Story = { args: { activeTabId: 'dresses' }, render: (args) => (<Box sx={{ width: 760 }}><CategoryTabsHeader {...args} />{page}</Box>) }
/** Phone 375: a 56 px bar with notifications and cart, then one row of category chips. */
export const Phone: Story = {
  args: { compact: true, activeTabId: 'dresses', search: <SearchStub placeholder="Search Mitumba" /> },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (args) => (<Box sx={{ width: 375 }}><CategoryTabsHeader {...args} />{page}</Box>),
}
/** The chosen scrolled shell (laptop 1280): the large header swaps to this at the scroll threshold and back at the top. */
/** The chosen scrolled header (`shell-scrolled`, laptop 1280): Home textiles opens a menu (chevron) and New today ends the row. */
export const ChosenScrolledLaptop: Story = {
  ...Default,
  args: { tabs: tabs.map((t) => (t.id === 'home textiles' ? { ...t, hasMenu: true } : t)), trailingLink: { label: 'New today', href: '/new' } },
}
