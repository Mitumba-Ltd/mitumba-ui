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

const photo = (c: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34"><rect width="34" height="34" fill="${c}"/></svg>`)}`
const chosenField = <input aria-label="Search Mitumba" placeholder="Search dresses, denim, school shoes" style={{ width: '100%', height: 52, borderRadius: 26, border: '2px solid #2C7A3E', padding: '0 20px', fontSize: 16, boxSizing: 'border-box', background: '#fff' }} />
/** The chosen visitor Home hero (`home-hero-out` V3): no band, a larger headline, small chips, outlined pills with photos. Laptop 1280. */
export const ChosenHomeHero: Story = {
  args: {
    look: 'marketplace', title: 'What are you looking for today?', search: chosenField,
    popular: [{ label: 'denim jacket', href: '#' }, { label: 'kitenge fabric', href: '#' }, { label: 'school shoes', href: '#' }],
    categories: ['Tops', 'Dresses', 'Shoes', 'Bags', 'Kids', 'Outerwear', 'Bottoms', 'Accessories', 'Curtains'].map((label, i) => ({ label, href: '#', imageUrl: photo(['#C9B8A6', '#B98A5E', '#9A6B45', '#A77B4F', '#B9C6D4'][i % 5]) })),
    labels: { popular: 'Popular:', categories: 'Shop by category' },
  },
}
/** The same hero on a phone (375). */
export const ChosenHomeHeroPhone: Story = { ...ChosenHomeHero, parameters: { viewport: { defaultViewport: 'mobile1' } } }
