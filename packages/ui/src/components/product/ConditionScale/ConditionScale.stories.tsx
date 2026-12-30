import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ConditionScale, FlawNote } from '.'

const meta: Meta = { title: 'Product/ConditionScale', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

const steps = ['New with tags', 'Like new', 'Good', 'Fair', 'Worn'].map((label, i) => ({ id: `s${i}`, label }))
const labels = { title: 'Flaws', viewPhoto: 'View the flaw photo' }
export const EachStep: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 520 }}>
      {steps.map((s) => <ConditionScale key={s.id} steps={steps} value={s.id} labels={{ title: 'Condition' }} description="Worn a few times, no marks." />)}
    </div>
  ),
}
export const WithFlawPhoto: Story = { render: () => <div style={{ maxWidth: 520 }}><FlawNote text="A small mark on the left cuff, shown in the photo." photoUrl="https://placehold.co/192x144" onOpenPhoto={() => {}} labels={labels} /></div> }
export const FlawWithoutPhoto: Story = { render: () => <div style={{ maxWidth: 520 }}><FlawNote text="A small mark on the left cuff." labels={labels} /></div> }
export const NoFlaws: Story = { render: () => <div style={{ maxWidth: 520 }}><FlawNote text="" labels={labels} /></div> }
