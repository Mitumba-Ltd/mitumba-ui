/* eslint-disable react/function-component-definition */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { NextStepCard } from '../../layout/NextStepCard'
import { AmountBreakdown } from '../../data/AmountBreakdown'
import { ContactCard } from '../../data/ContactCard'
import { MediaRow } from '../../data/MediaRow'
import { JourneyTimeline } from './JourneyTimeline'
import type { JourneyStep } from './JourneyTimeline.types'

const meta: Meta = { title: 'Feedback/JourneyTimeline/Chosen order page', parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj

const A = 'https://mitumba-marketplace-design.pages.dev/assets'

const panel = (
  <NextStepCard
    look="panel"
    icon="local_shipping"
    tone="info"
    title="On its way to Kilimani"
    titleLevel={3}
    description="Pickup Mtaani has your parcel (PM-90417). It should reach the pickup point on Wed 30 Dec."
    actions={<><MitumbaPrimaryButton label="Track the parcel" height={44} variant="greenDark" /><MitumbaPrimaryButton label="Get help with this order" height={44} variant="greenOutline" /></>}
    foot="We tell you the moment it is ready to collect."
  />
)
const steps: JourneyStep[] = [
  { id: 'paid', label: 'Paid', status: 'done', time: 'Mon 28 Dec, 15:21', detail: 'M-Pesa receipt SLK4X9Q2R1' },
  { id: 'prep', label: 'Being prepared', status: 'done', time: 'Mon 28 Dec, 16:05', detail: 'Wanjiru Vintage confirmed it and is packing it' },
  { id: 'hand', label: 'Handed over', status: 'done', time: 'Tue 29 Dec, 09:30', detail: 'Pickup Mtaani collected the parcel' },
  { id: 'transit', label: 'In transit', status: 'current', time: 'Tue 29 Dec, 11:00', detail: 'On its way to Kilimani Mall', content: panel },
  { id: 'ready', label: 'Ready to collect', status: 'todo' },
  { id: 'recv', label: 'Received', status: 'todo' },
]

/** The chosen `or-transit` A: the journey, the item, the money and the delivery, open at 1280 (two columns) and 375 (one). */
export const OrderTransit: Story = {
  render: () => (
    <Box sx={{ p: { xs: '16px', md: '24px 48px' }, bgcolor: '#F7F7F5' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1fr) 340px' }, gap: '24px', alignItems: 'start' }}>
        <Box sx={{ bgcolor: '#fff', border: '1px solid #EAEAE7', borderRadius: '16px', p: { xs: '16px', md: '20px 24px' } }}>
          <JourneyTimeline look="marketplace" label="Order journey" steps={steps} />
        </Box>
        <Box sx={{ display: 'grid', gap: '12px' }}>
          <MediaRow separated lead={{ kind: 'photo', src: `${A}/dress.webp`, size: 56, radius: 12 }} title="Rust wrap dress" meta={<>Size M · Good · Qty 1<br /><b>WV</b> Wanjiru Vintage</>} trailing={<b>KSh 1,400</b>} />
          <AmountBreakdown look="statement" title="Money" totalLabel="Total paid" total="KSh 1,590" lines={[{ label: 'Item', amount: 'KSh 1,400' }, { label: 'Delivery', amount: 'KSh 120' }, { label: 'Buyer protection fee (BPF)', amount: 'KSh 70' }]} note="Paid with M-Pesa on Mon 28 Dec · Invoice INV-48217" links={<><a href="#receipt">Receipt</a><a href="#invoice">Invoice</a></>} />
          <ContactCard look="details" title="Delivery" name="Collect from a pickup point" lines={['Pickup Mtaani · Kilimani Mall, ground floor', 'Open 8:00 to 20:00']} />
        </Box>
      </Box>
    </Box>
  ),
}
