/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SearchHero } from './SearchHero'

const meta: Meta<typeof SearchHero> = { title: 'Browse/SearchHero', component: SearchHero, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof SearchHero>

const field = <input aria-label="Search Mitumba" placeholder="Search dresses, jeans, sneakers" style={{ width: '100%', height: 56, borderRadius: 28, border: '1px solid #ddd', padding: '0 24px', fontSize: 16, boxSizing: 'border-box' }} />
const args = {
  title: 'Find your next favourite piece',
  subtitle: 'Second-hand fashion from shops near you',
  search: field,
  popular: [{ label: 'Denim jacket', href: '#' }, { label: 'Leather sneakers', href: '#' }, { label: 'Wrap dress', href: '#' }],
  categories: ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Bags', 'Bales', 'Home textiles'].map((label) => ({ label, href: '#' })),
  labels: { popular: 'Popular searches', categories: 'Shop by category' },
}
/** Laptop (1280). */
export const Default: Story = { args }
export const WithoutPopularSearches: Story = { args: { ...args, popular: undefined } }
/** Phone (375): the category pills scroll sideways. */
export const PhonePillsOverflow: Story = { args, parameters: { viewport: { defaultViewport: 'mobile1' } } }
