/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SavedSearchList } from './SavedSearchList'

const meta: Meta = { title: 'Browse/SavedSearchList', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { newMatches: (n: number) => `${n} new matches`, alerts: 'Alerts', delete: 'Delete', rename: 'Rename', menu: 'More', renamePrompt: 'New name' }
const rows = [
  { id: 's1', title: 'Denim jacket', filtersLabel: 'M · Good · under KSh 3,000', newCount: 4, alertsOn: true, href: '#' },
  { id: 's2', title: 'Leather sneakers', filtersLabel: 'Size 40', alertsOn: true, href: '#' },
  { id: 's3', title: 'Wool coat', alertsOn: false, href: '#' },
]
const base = { onToggleAlerts: () => {}, onDelete: () => {}, onRename: () => {}, labels }
export const Rows: Story = { render: () => <div style={{ maxWidth: 560 }}><SavedSearchList rows={rows} {...base} /></div> }
export const Empty: Story = { render: () => <SavedSearchList rows={[]} {...base} emptyState={<p>Save a search to get alerts when new pieces match.</p>} /> }
export const Loading: Story = { render: () => <div style={{ maxWidth: 560 }}><SavedSearchList rows={[]} loading {...base} /></div> }
