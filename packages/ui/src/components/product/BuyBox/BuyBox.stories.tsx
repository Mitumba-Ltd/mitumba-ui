/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BuyBox } from './BuyBox'
import type { BuyBoxProps } from './BuyBox.types'

const meta: Meta = { title: 'Product/BuyBox', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const base: BuyBoxProps = {
  priceLabel: 'KSh 2,400', delivery: { title: 'Delivery to Nairobi', detail: 'Arrives Thursday, 2 January', costLabel: 'KSh 250' },
  primary: { label: 'Add to cart', onClick: () => {} }, secondary: { label: 'Buy now', onClick: () => {} }, onToggleSaved: () => {},
  trust: [{ icon: 'verified_user', text: 'Pay safely, held until it arrives' }, { icon: 'undo', text: 'Report a problem within 48 hours' }],
  labels: { save: 'Save', saved: 'Saved', price: 'Price' },
}
const box = (extra: Partial<BuyBoxProps>) => <div style={{ maxWidth: 380 }}><BuyBox {...base} sticky={false} {...extra} /></div>
export const Default: Story = { render: () => box({}) }
export const PriceDrop: Story = { render: () => box({ wasPriceLabel: 'KSh 3,000' }) }
export const LoadingAddToCart: Story = { render: () => box({ primary: { label: 'Adding…', onClick: () => {}, loading: true } }) }
export const Added: Story = { render: () => box({ primary: { label: '✓ Added to cart', onClick: () => {} }, saved: true }) }
export const DisabledUntilOptionChosen: Story = { render: () => box({ primary: { label: 'Choose a size', onClick: () => {}, disabled: true } }) }
export const Unavailable: Story = { render: () => box({ unavailable: <p style={{ margin: 0 }}>Sold. Pieces like it are below.</p> }) }
/** Phone (375): the price and the primary action in a bottom bar. */
export const PhoneBottomBar: Story = { render: () => <BuyBox {...base} />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
