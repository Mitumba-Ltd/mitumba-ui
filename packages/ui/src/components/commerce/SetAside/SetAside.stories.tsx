/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { FoldedRow, SetAsideList } from './SetAside'
import { CartItem } from '../CartItem'

const meta: Meta = { title: 'Commerce/SetAside', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const line = (title: string, extra = {}) => <CartItem id={title} imageUrl="https://placehold.co/280x280" title={title} price={2400} {...extra} />
export const FoldedSavedForLater: Story = { render: () => <div style={{ maxWidth: 640 }}><FoldedRow title="Saved for later" count={2} summary="Denim jacket and 1 more"><div>{line('Denim jacket')}</div></FoldedRow></div> }
export const OpenSavedForLater: Story = { render: () => <div style={{ maxWidth: 640 }}><FoldedRow title="Saved for later" count={2} defaultOpen><div style={{ display: 'grid', gap: 8 }}>{line('Denim jacket')}{line('Silk scarf')}</div></FoldedRow></div> }
export const SetAsideEachReason: Story = {
  render: () => (
    <div style={{ maxWidth: 640 }}>
      <SetAsideList title="Cannot be ordered right now" items={[
        { id: 'a', node: line('Rust wrap dress', { dimmed: true }), reason: 'Sold out', tone: 'error', action: { label: 'Find similar', onClick: () => {} } },
        { id: 'b', node: line('Denim jacket', { dimmed: true }), reason: 'Only 1 left, you chose 2', tone: 'warning', action: { label: 'Take 1', onClick: () => {} } },
        { id: 'c', node: line('Silk scarf', { dimmed: true }), reason: 'The shop is away until 14 January', tone: 'warning' },
      ]} />
    </div>
  ),
}

const P = 'https://mitumba-marketplace-design.pages.dev/assets'
const savedRowStory = (title: string, shop: string, price: string, img: string) => (
  <div key={title} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 0', borderTop: '1px solid #EAEAE7' }}>
    <img src={`${P}/${img}.webp`} alt="" width={64} height={64} style={{ borderRadius: 10, objectFit: 'cover' }} />
    <span style={{ flex: 1 }}><b style={{ display: 'block', fontSize: 14 }}>{title}</b><span style={{ fontSize: 12, color: '#6B6B65' }}>{shop}</span><b style={{ display: 'block', fontSize: 14 }}>{price}</b></span>
  </div>
)
/** The chosen `cart-saved` C: closed it is 64 px with the pieces' photos; open it lists them. */
export const ChosenFoldedClosed: Story = { render: () => <div style={{ maxWidth: 640 }}><FoldedRow look="marketplace" title="Saved for later" count={2} photos={[{ url: `${P}/outerwear.webp` }, { url: `${P}/kids.webp` }]}><div /></FoldedRow></div> }
export const ChosenFoldedOpen: Story = { render: () => <div style={{ maxWidth: 640 }}><FoldedRow look="marketplace" title="Saved for later" count={2} defaultOpen photos={[{ url: `${P}/outerwear.webp` }]}>{[savedRowStory("Men's denim jacket", 'Kilimani Closet · Size L · Very good', 'KSh 1,800', 'outerwear'), savedRowStory('Kids dungarees set', 'Kilimani Closet · Age 2 · Like new', 'KSh 700', 'kids')]}</FoldedRow></div> }
/** The chosen `cart-issues` C: the dashed group with Save all for later. */
export const ChosenSetAside: Story = {
  render: () => (
    <div style={{ maxWidth: 760 }}>
      <SetAsideList look="marketplace" title="Can't order right now" onSaveAll={() => {}} items={[
        { id: 'a', tone: 'error', reason: 'Sold out', line: { imageUrl: `${P}/jeans.webp`, title: 'Straight-leg jeans', priceLabel: 'KSh 1,100', message: 'Sold to another buyer. Remove it or save it to watch for a similar piece.' }, action: { label: 'Remove', onClick: () => {} } },
        { id: 'b', tone: 'warning', reason: 'Only 1 left', line: { imageUrl: `${P}/outerwear.webp`, title: 'Green wool jacket', priceLabel: 'KSh 4,400', message: 'You have 2 in your cart. Only 1 is left.' }, action: { label: 'Keep 1', onClick: () => {} } },
        { id: 'c', tone: 'warning', reason: 'Shop away', line: { imageUrl: `${P}/kids.webp`, title: 'Kids dungarees set', priceLabel: 'KSh 700', message: 'Kilimani Closet is away until Monday. Your piece stays in the cart.' }, action: { label: 'Save for later', onClick: () => {} } },
      ]} />
    </div>
  ),
}
