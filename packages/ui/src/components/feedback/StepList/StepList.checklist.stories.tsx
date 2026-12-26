import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { StepList } from './StepList'
import type { StepListItem } from './StepList.types'

const meta: Meta<typeof StepList> = {
  title: 'Feedback/StepList/Checklist',
  component: StepList,
  parameters: { layout: 'centered' },
  args: { look: 'checklist', 'aria-label': 'Before you publish' },
}
export default meta
type Story = StoryObj<typeof StepList>

const done = (id: string, label: string, description?: string): StepListItem => ({ id, label, status: 'done', description })

const notReady: StepListItem[] = [
  done('photos', 'Photos', '3 added; 3 or more help buyers decide'),
  done('details', 'Title and category'),
  { id: 'price', label: 'A price of at least 50', status: 'blocked', description: 'Needed to publish' },
  { id: 'delivery', label: 'Delivery', status: 'todo', description: 'Choose how it ships' },
]

function Card({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ width: 380, p: '16px 18px', bgcolor: tokens.colors.white, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.card}px` }}>{children}</Box>
  )
}

export const EveryStatus: Story = {
  args: {
    items: [
      done('a', 'Done with a line', 'A grey line under the title'),
      { id: 'b', label: 'Current', status: 'current' },
      { id: 'c', label: 'To do', status: 'todo', description: 'Choose how it ships' },
      { id: 'd', label: 'Blocked', status: 'blocked', description: 'Needed to publish' },
    ],
  },
  render: (args) => (
    <Card>
      <StepList look="checklist" aria-label={args['aria-label']} items={args.items} />
    </Card>
  ),
}

export const AllDone: Story = {
  args: { items: [done('a', 'Photos', '4 added'), done('b', 'Title and category'), done('c', 'A price of at least 50'), done('d', 'Delivery')] },
  render: (args) => (
    <Card>
      <StepList look="checklist" aria-label={args['aria-label']} items={args.items} />
    </Card>
  ),
}

/** The publish step when the price is missing. */
export const NotReadyReviewStep: Story = {
  args: { items: notReady },
  render: (args) => (
    <Card>
      <StepList look="checklist" aria-label={args['aria-label']} items={args.items} />
    </Card>
  ),
}

export const DefaultLookBlocked: Story = {
  args: { look: 'default', items: notReady },
  render: (args) => (
    <Card>
      <StepList look="default" aria-label={args['aria-label']} items={args.items} />
    </Card>
  ),
}