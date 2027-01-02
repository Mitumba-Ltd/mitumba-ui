/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SearchSuggest } from './SearchSuggest'
import type { SearchSuggestProps } from './SearchSuggest.types'

const meta: Meta<typeof SearchSuggest> = { title: 'Browse/SearchSuggest', component: SearchSuggest, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof SearchSuggest>

const img = (name: string) => `https://placehold.co/72x72?text=${name}`
const sections: SearchSuggestProps['sections'] = [
  { id: 'queries', title: '', items: ['denim jacket', 'denim jeans', 'denim shorts'].map((label) => ({ id: label, label, href: '#' })) },
  { id: 'categories', title: 'In categories', items: [{ id: 'outer', label: 'Denim in Outerwear', meta: '48 pieces', imageUrl: img('O'), href: '#' }, { id: 'bottoms', label: 'Denim in Bottoms', meta: '112 pieces', imageUrl: img('B'), href: '#' }] },
  { id: 'shops', title: 'Shops', items: [{ id: 'dd', label: 'Denim Depot Nairobi', meta: 'Nairobi · 4.8 · 61 items', initials: 'DD', href: '#' }] },
]

function Live(props: Partial<SearchSuggestProps>) {
  const [value, setValue] = useState('den')
  return <SearchSuggest value={value} onChange={setValue} onClear={() => setValue('')} inputLabel="Search" clearLabel="Clear search" placeholder="Search clothes, shoes, bags" sections={value ? sections : []} {...props} />
}

/** The chosen typed search (`search-suggest` V1): matching queries with the typed part in bold, categories with counts, then shops. */
export const ChosenTyped: Story = { render: () => <Live /> }
/** Nothing typed: only the field. */
export const Empty: Story = { render: () => <Live value="" sections={[]} /> }
/** The arrow keys have moved onto a category. */
export const ActiveItem: Story = { render: () => <Live activeItemId="outer" /> }
