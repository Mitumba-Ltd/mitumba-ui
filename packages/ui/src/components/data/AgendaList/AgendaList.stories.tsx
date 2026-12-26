import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { TextLink } from '../../navigation/TextLink'
import { AgendaList } from './AgendaList'
import type { AgendaGroup } from './AgendaList.types'

const meta: Meta<typeof AgendaList> = {
  title: 'Data/AgendaList',
  component: AgendaList,
  parameters: { layout: 'padded' },
  args: { label: 'Your day' },
}
export default meta
type Story = StoryObj<typeof AgendaList>

const solid = <MitumbaPrimaryButton variant="greenDark" height={34} label="Hand over" />
const outline = <MitumbaPrimaryButton variant="outline" height={34} label="Answer" />

const quiet: AgendaGroup[] = [
  {
    id: 'today',
    label: 'Today',
    nowBeforeItemId: 'e2',
    nowLabel: 'Now 2:58 pm',
    items: [
      { id: 'e1', when: '10–11 am', kind: 'event', title: 'A rider collected order 1041', detail: 'Delivered to Nairobi CBD', lead: { kind: 'icon', icon: 'local_shipping' } },
      { id: 'e2', when: '4–6 pm', kind: 'event', title: 'A rider collects order 1043', lead: { kind: 'icon', icon: 'local_shipping' } },
      { id: 'e3', when: 'Thu', kind: 'event', title: 'Payout of KES 12,480 is sent', lead: { kind: 'icon', icon: 'payments', tone: 'money' } },
    ],
  },
  { id: 'nothing', label: 'Due from you', items: [] },
]

const busy: AgendaGroup[] = [
  {
    id: 'overdue',
    label: 'Overdue',
    tone: 'overdue',
    items: [{ id: 'o1', when: 'Since 12', kind: 'overdue', title: 'Hand over the kitenge dress', detail: 'Order 1042 · Achieng', lead: { kind: 'photo' }, action: solid, href: '#o1' }],
  },
  {
    id: 'today',
    label: 'Today',
    nowBeforeItemId: 't2',
    nowLabel: 'Now 2:58 pm',
    items: [
      { id: 't1', when: 'By 12', kind: 'task', title: 'Answer a quote request', detail: '12 bales of mixed tops', lead: { kind: 'photo' }, action: outline, href: '#t1' },
      { id: 't2', when: 'By 4 pm', kind: 'task', title: 'Hand over the linen dress', detail: 'Order 1043 · Njeri', lead: { kind: 'photo' }, action: outline, href: '#t2' },
      { id: 't3', when: '4–6 pm', kind: 'event', title: 'A rider collects order 1041', lead: { kind: 'icon', icon: 'local_shipping' } },
    ],
  },
  { id: 'tomorrow', label: 'Tomorrow', items: [{ id: 'm1', when: 'Thu', kind: 'event', title: 'Payout of KES 12,480 is sent', lead: { kind: 'icon', icon: 'payments', tone: 'money' } }] },
]

const footer = (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span>Thursday, Friday · 3 more</span>
    <TextLink href="#week">See the week</TextLink>
  </Box>
)

export const QuietDayEventsOnly: Story = { render: (a) => <Box sx={{ width: 640 }}><AgendaList label={a.label} groups={quiet} /></Box> }

export const BusyDay: Story = { render: (a) => <Box sx={{ width: 640 }}><AgendaList label={a.label} groups={busy} /></Box> }

export const WithFooter: Story = { render: (a) => <Box sx={{ width: 640 }}><AgendaList label={a.label} groups={busy} footer={footer} /></Box> }

export const Phone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (a) => <Box sx={{ width: 343 }}><AgendaList label={a.label} groups={busy} density="phone" footer={footer} /></Box>,
}

/** The quiet Home, as chosen. */
export const QuietHome: Story = {
  render: (a) => (
    <Box sx={{ width: 680, bgcolor: tokens.colors.white, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.card}px`, overflow: 'hidden' }}>
      <AgendaList label={a.label} groups={quiet} footer={footer} />
    </Box>
  ),
}