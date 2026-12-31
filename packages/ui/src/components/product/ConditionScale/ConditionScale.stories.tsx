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

const mpSteps = ['New', 'Like new', 'Very good', 'Good', 'Fair'].map((label, i) => ({ id: `m${i}`, label }))
/** The chosen product page condition block: the scale marked at Good and the flaw card with its photo. */
export const MarketplaceConditionAndFlaw: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 343 }}>
      <ConditionScale look="marketplace" steps={mpSteps} value="m3" labels={{ title: 'Condition: Good' }} />
      <FlawNote look="marketplace" summary="1 flaw." text="A small faded patch near the left hem, about 1 cm. See photo 4." photoUrl="https://placehold.co/144x144/EFE9DD/2C7A3E?text=Flaw" onOpenPhoto={() => {}} labels={labels} />
    </div>
  ),
}
