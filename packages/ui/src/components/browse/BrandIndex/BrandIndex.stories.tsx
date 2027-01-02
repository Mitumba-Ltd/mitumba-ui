/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BrandIndex } from './BrandIndex'
import type { BrandIndexProps } from './BrandIndex.types'

const meta: Meta = { title: 'Browse/BrandIndex', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const props: BrandIndexProps = {
  current: { name: 'Levi\u2019s', countLabel: '118 pieces' },
  letters: [
    { letter: 'A', brands: ['Adidas', 'Asos', 'Aldo'].map((name, i) => ({ name, href: '#', countLabel: String(60 - i * 10) })) },
    { letter: 'B', brands: [] },
    { letter: 'L', brands: ['Levi\u2019s', 'Lacoste'].map((name) => ({ name, href: '#', countLabel: '24' })) },
    { letter: 'Z', brands: [{ name: 'Zara', href: '#', countLabel: '210' }] },
  ],
  labels: { title: 'Brands', all: 'All brands', jump: 'Jump to a letter' },
}
export const Index: Story = { render: () => <BrandIndex {...props} activeLetter="A" /> }
export const IndexOnPhone: Story = { render: () => <BrandIndex {...props} />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
/** A to Z sections: a heading and a grid of tiles per letter, under the sticky letter bar. */
export const LettersLayout: Story = { render: () => <BrandIndex {...props} layout="letters" /> }
/** The chosen route-brand grid: one alphabetical grid of tiles with quiet letter dividers. */
export const GridLayout: Story = { render: () => <BrandIndex {...props} current={undefined} layout="grid" /> }
/** The toggle decides and remembers the choice on the device. */
export const WithViewToggle: Story = { render: () => <BrandIndex {...props} current={undefined} /> }
export const WithoutCurrentBrand: Story = { render: () => <BrandIndex {...props} current={undefined} /> }
export const Loading: Story = { render: () => <BrandIndex {...props} loading /> }
