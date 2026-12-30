import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { CollectionCover } from './CollectionCover'

const meta: Meta = { title: 'Browse/CollectionCover', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const img = 'https://placehold.co/800x600/cbd5c0'
const chip = (t: string) => <button key={t} type="button" style={{ height: 36, padding: '0 14px', borderRadius: 18, border: '1px solid #ccc', background: '#fff' }}>{t}</button>
export const CardWithPhoto: Story = { render: () => <div style={{ width: 320 }}><CollectionCover variant="card" title="Rainy season layers" description="Coats, knits and boots" countLabel="42 pieces" href="#" imageUrl={img} /></div> }
export const CardWithoutPhoto: Story = { render: () => <div style={{ width: 320 }}><CollectionCover variant="card" title="Rainy season layers" countLabel="42 pieces" href="#" /></div> }
export const PageCoverWithChips: Story = { render: () => <CollectionCover variant="page-cover" headingLevel={1} title="Rainy season layers" description="Coats, knits and boots for the wet weeks" countLabel="42 pieces" imageUrl={img} chips={['All', 'Coats', 'Knits', 'Boots'].map(chip)} /> }
export const PageCoverWithoutPhoto: Story = { render: () => <CollectionCover variant="page-cover" headingLevel={1} title="Rainy season layers" chips={['All', 'Coats'].map(chip)} /> }
