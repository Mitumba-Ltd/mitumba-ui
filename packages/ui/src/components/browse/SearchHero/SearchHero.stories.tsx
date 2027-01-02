/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SearchHero } from './SearchHero'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'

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

const photo = (name: string) => `https://placehold.co/64x64?text=${name}`
const chosenField = (
  <form role="search" style={{ display: 'flex', alignItems: 'center', gap: 10, height: 56, borderRadius: 28, border: '2px solid #2C7A3E', boxSizing: 'border-box', padding: '0 8px 0 18px', background: '#fff' }}>
    <MaterialSymbol name="search" size={24} />
    <input aria-label="Search Mitumba" placeholder="Search dresses, denim, school shoes" style={{ flex: 1, minWidth: 0, border: 0, outline: 0, fontSize: 16, background: 'transparent' }} />
    <button type="submit" style={{ height: 40, padding: '0 18px', border: 0, borderRadius: 22, background: '#2C7A3E', color: '#fff', fontWeight: 700, fontSize: 15 }}>Search</button>
  </form>
)
/** The chosen visitor Home hero (`home-hero-out` V3): no band, a larger headline, small chips, outlined pills with photos. Laptop 1280. */
export const ChosenHomeHero: Story = {
  args: {
    look: 'marketplace', title: 'What are you looking for today?', search: chosenField,
    popular: [{ label: 'denim jacket', href: '#' }, { label: 'kitenge fabric', href: '#' }, { label: 'school shoes', href: '#' }],
    categories: ['Tops', 'Dresses', 'Shoes', 'Bags', 'Kids', 'Outerwear', 'Bottoms', 'Accessories', 'Curtains'].map((label, i) => ({ label, href: '#', imageUrl: photo(['top', 'dress', 'shoes', 'bag', 'kids', 'outerwear', 'bottom', 'accessory', 'fabric'][i]) })),
    labels: { popular: 'Popular:', categories: 'Shop by category' },
  },
}
/** The same hero on a phone (375). */
export const ChosenHomeHeroPhone: Story = { ...ChosenHomeHero, parameters: { viewport: { defaultViewport: 'mobile1' } } }
