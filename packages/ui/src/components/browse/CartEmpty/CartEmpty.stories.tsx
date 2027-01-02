import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { CartEmpty } from './CartEmpty'

const meta: Meta<typeof CartEmpty> = { title: 'Browse/CartEmpty', component: CartEmpty, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof CartEmpty>

const categories = ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Bags', 'Kids', 'Accessories'].map((label) => ({ id: label, label, href: '#', imageUrl: `https://placehold.co/80x80?text=${label[0]}` }))

/** The chosen empty cart (`cart-empty` B): recent searches and the categories as photo tiles. Four tiles across on a laptop, two on a phone (six). */
export const ChosenEmptyCart: Story = {
  render: () => <CartEmpty title="Nothing in your cart yet" subtitle="Start with what you were looking for." recent={['denim jacket', 'kitenge fabric', 'school shoes size 38'].map((label) => ({ id: label, label, href: '#' }))} recentLabel="Recent searches" categories={categories} categoriesLabel="Categories" />,
}
export const NoRecentSearches: Story = { render: () => <CartEmpty title="Nothing in your cart yet" subtitle="Start with what you were looking for." categories={categories} categoriesLabel="Categories" /> }
