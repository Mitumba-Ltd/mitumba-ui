/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { TaskHub } from './TaskHub'
import type { TaskHubProps, TaskHubTask } from './TaskHub.types'

const TITLES = ['About you', 'Your shop', 'Seller agreement']
const ICONS = ['person', 'storefront', 'handshake']
const DONE = ['Wanjiru Kamau · Nairobi', 'Kamau Threads · /s/kamau-threads', 'Fees, handover and refunds']

/** The three tasks with the first `done` finished and the next one `now`, as the chosen design shows 0/3 to 3/3. */
const tasksAt = (done: number): TaskHubTask[] =>
  TITLES.map((title, i) => {
    let status: TaskHubTask['status'] = 'todo'
    if (i < done) status = 'done'
    else if (i === done) status = 'now'
    let summary = 'To do'
    if (i < done) summary = DONE[i]
    else if (i === done) summary = 'Not finished'
    return { id: ['you', 'shop', 'terms'][i], title, icon: ICONS[i], status, summary }
  })

const args = (done: number): TaskHubProps => ({
  title: 'Open your shop',
  description: 'Three tasks, in any order. Saved as you go.',
  tasks: tasksAt(done),
  onOpenTask: () => {},
  action: { label: 'Open my shop', icon: 'storefront', disabled: done < 3, onClick: () => {} },
})

const meta: Meta<typeof TaskHub> = {
  title: 'Layout/TaskHub',
  component: TaskHub,
  tags: ['autodocs'],
  args: args(0),
  parameters: { viewport: { defaultViewport: 'mobile' } },
  decorators: [(Story) => <Box sx={{ width: 343 }}><Story /></Box>],
}
export default meta
type Story = StoryObj<typeof TaskHub>

export const NoneDone: Story = { args: args(0) }
export const OneDone: Story = { args: args(1) }
export const TwoDone: Story = { args: args(2) }
/** All three done: the ring is full and the main action is enabled. */
export const AllDone: Story = { args: args(3) }
export const LongSummary: Story = {
  args: { ...args(1), tasks: tasksAt(1).map((t, i) => (i === 0 ? { ...t, summary: 'Wanjiru Kamau Njeri-Mwangi · Kisii County, Nyamira North' } : t)) },
}

/** The hub on the chosen "Open your shop" screen (375 px): finishing a task by pressing its row. */
function ChosenHub() {
  const [done, setDone] = useState(0)
  return <TaskHub {...args(done)} onOpenTask={() => setDone((d) => Math.min(3, d + 1))} />
}

export const ChosenShopPhone: Story = { render: () => <ChosenHub /> }

const withChips = (done: number): TaskHubTask[] =>
  tasksAt(done).map((t) => (t.status === 'done' ? t : { ...t, summary: 'Missing details', chip: { label: 'Needs adding' } }))

/** Rows with missing parts carry a red "Needs adding" chip; the app adds its own banner above the hub. */
export const MissingParts: Story = { args: { ...args(1), tasks: withChips(1) } }
/** The chip beside a long summary: the summary truncates, the chip stays whole. */
export const MissingPartsLongSummary: Story = {
  args: { ...args(0), tasks: withChips(0).map((t, i) => (i === 0 ? { ...t, summary: 'Wanjiru Kamau Njeri-Mwangi, Kisii County, Nyamira North' } : t)) },
}
export const ChipTones: Story = {
  args: {
    ...args(0),
    tasks: tasksAt(0).map((t, i) => ({ ...t, chip: [{ label: 'Needs adding' }, { label: 'Review', tone: 'warning' as const }, { label: 'Saved', tone: 'success' as const }][i] })),
  },
}
