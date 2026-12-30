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
