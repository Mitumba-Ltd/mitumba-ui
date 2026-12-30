/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ActiveFilterChips, FilterRail } from '.'
import type { FilterRailProps, FilterRailValue } from '.'
import { baleGroups, groups, labels } from './FilterRail.fixtures'

const meta: Meta<typeof FilterRail> = { title: 'Browse/FilterRail', component: FilterRail, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof FilterRail>

function Demo(props: Partial<FilterRailProps>) {
  const [value, setValue] = useState<FilterRailValue>(props.value ?? { condition: ['good'], size: ['M'] })
  return <FilterRail groups={groups} labels={labels} resultCount={42} {...props} value={value} onChange={setValue} onClearAll={() => setValue({})} />
}

/** Laptop (1280): groups open and collapsed, counts, a zero-count option disabled, a range. */
export const Rail: Story = { render: () => <Demo presentation="rail" /> }
/** Bales: grade dot, origin and a weight range. */
export const BaleFacets: Story = { render: () => <Demo presentation="rail" groups={baleGroups} value={{ grade: ['A'] }} /> }
export const Loading: Story = { render: () => <Demo presentation="rail" loading /> }
/** Phone (375): a bottom sheet opened from a Filters chip; Apply shows the result count. */
export const Sheet: Story = { render: () => <Demo presentation="sheet" open onClose={() => {}} />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
export const ActiveChips: StoryObj<typeof ActiveFilterChips> = {
  render: () => (
    <ActiveFilterChips chips={[{ id: 'size:M', label: 'Size M' }, { id: 'condition:good', label: 'Good' }, { id: 'price', label: 'KSh 500 – KSh 2,500' }]} onRemove={() => {}} onClearAll={() => {}} labels={{ remove: (l) => `Remove ${l}`, clearAll: 'Clear all', region: 'Active filters' }} />
  ),
}
