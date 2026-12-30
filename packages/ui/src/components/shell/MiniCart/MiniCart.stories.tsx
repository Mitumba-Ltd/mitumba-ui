/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MiniCart } from './MiniCart'
import type { MiniCartProps } from './MiniCart.types'
import { kenyaGroup, miniCartLabels, testlandGroup } from './MiniCart.fixtures'

const meta: Meta = { title: 'Shell/MiniCart', tags: ['autodocs'], parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj

function Demo(props: Partial<MiniCartProps>) {
  const [open, setOpen] = useState(true)
  return (
    <Box sx={{ minHeight: 700, p: 2, bgcolor: tokens.colors.background }}>
      <Box component="button" type="button" onClick={() => setOpen(true)} sx={{ height: 44, px: 3, borderRadius: `${tokens.radius.full}px`, border: 0 }}>Cart</Box>
      <MiniCart open={open} onClose={() => setOpen(false)} groups={[kenyaGroup, testlandGroup]} viewCartHref="/cart" labels={miniCartLabels} {...props} />
    </Box>
  )
}
const phone = { parameters: { viewport: { defaultViewport: 'mobile1' } } }

/** Several markets: a group and a checkout button each, as the chosen cart drawer (family D) draws it. */
export const SeveralMarkets: Story = { render: () => <Demo /> }
export const OneMarket: Story = { render: () => <Demo groups={[kenyaGroup]} /> }
/** After "Add to cart" on the product page: the new line is marked, announced, and "Keep browsing" closes the drawer. */
export const JustAdded: Story = { render: () => <Demo groups={[{ ...kenyaGroup, lines: [...kenyaGroup.lines] }, testlandGroup]} justAddedId="l2" /> }
export const WithRemove: Story = { render: () => <Demo onRemove={() => {}} /> }
export const Empty: Story = { render: () => <Demo groups={[]} browseHref="/" browseLabel="Browse pieces" /> }
export const Loading: Story = { render: () => <Demo loading /> }
export const ErrorState: Story = { render: () => <Demo error={{ message: 'We could not load your cart.', onRetry: () => {} }} /> }
/** Under 768 px the drawer is a bottom sheet. */
export const PhoneSheet: Story = { render: () => <Demo />, ...phone }
export const PhoneJustAdded: Story = { render: () => <Demo justAddedId="l1" />, ...phone }
