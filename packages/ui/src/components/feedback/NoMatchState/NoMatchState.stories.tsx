import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { NoMatchState } from './NoMatchState'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'

const meta: Meta<typeof NoMatchState> = { title: 'Feedback/NoMatchState', component: NoMatchState, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof NoMatchState>

/** The chosen wholesale "no match" state (`wb-st-a` A): the filters in force as chips, Clear filters or Request bales. */
export const ChosenNoBales: Story = {
  args: {
    title: 'Wholesale bales', titleIcon: 'inventory_2', filters: ['Grade A', 'Over 60 kg', 'Nairobi'], filtersLabel: 'Active filters',
    emptyTitle: 'No bales match all of these', emptyText: 'Try removing a filter, or ask wholesalers for exactly what you need.',
    secondaryAction: <MitumbaPrimaryButton variant="outline" height={44} label="Clear filters" />,
    primaryAction: <MitumbaPrimaryButton variant="greenDark" height={44} label="Request bales" />,
  },
}
export const NoFilters: Story = { args: { ...ChosenNoBales.args, filters: [] } }
