import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { AccordionSteps } from './AccordionSteps'
import type { AccordionStep } from './AccordionSteps.types'

const meta: Meta<typeof AccordionSteps> = {
  title: 'Navigation/AccordionSteps',
  component: AccordionSteps,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 544 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof AccordionSteps>

const fields = (
  <Box sx={{ p: 2, border: '1px dashed #D9D9D5', borderRadius: 2 }}>The open part&apos;s fields and actions go here.</Box>
)
const more = (n: number) => `${n} more done`

/** The first part open, the others waiting as grey rows. */
export const FirstOpen: Story = {
  args: {
    eyebrow: 'Apply to sell bales',
    editLabel: 'Edit',
    moreDoneLabel: more,
    onEdit: () => {},
    children: fields,
    steps: [
      { id: 'business', title: 'Your business', status: 'open' },
      { id: 'store', title: 'Your store', status: 'todo' },
      { id: 'depot', title: 'Depot', status: 'todo' },
      { id: 'proof', title: 'Proof of stock', status: 'todo' },
      { id: 'agree', title: 'Agree and submit', status: 'todo' },
    ],
  },
}

/** One done part, one open, the rest waiting: nothing folds. */
export const OneDone: Story = {
  args: {
    ...FirstOpen.args,
    steps: [
      { id: 'business', title: 'Your business', status: 'done', summary: 'Registered business' },
      { id: 'store', title: 'Your store', status: 'open' },
      { id: 'depot', title: 'Depot', status: 'todo' },
      { id: 'proof', title: 'Proof of stock', status: 'todo' },
      { id: 'agree', title: 'Agree and submit', status: 'todo' },
    ],
  },
}

/** Three done parts fold to "2 more done" above the last one. The chosen screen: Proof of stock open, Agree and submit to do. */
export const Folded: Story = {
  args: {
    ...FirstOpen.args,
    steps: [
      { id: 'business', title: 'Your business', status: 'done', summary: 'Registered business' },
      { id: 'store', title: 'Your store', status: 'done', summary: 'Sells bales' },
      { id: 'depot', title: 'Depot', status: 'done', summary: 'Gikomba main depot � Gikomba, Nairobi' },
      { id: 'proof', title: 'Proof of stock', status: 'open' },
      { id: 'agree', title: 'Agree and submit', status: 'todo' },
    ],
  },
}

/** A done part with a problem: the error mark, the problem in place of the summary, and Add. It is never folded. */
export const DoneWithProblem: Story = {
  args: {
    ...Folded.args,
    steps: [
      { id: 'business', title: 'Your business', status: 'done', summary: 'Registered business', problem: 'Add your registration number' },
      { id: 'store', title: 'Your store', status: 'done', summary: 'Sells bales' },
      { id: 'depot', title: 'Depot', status: 'done', summary: 'Gikomba main depot � Gikomba, Nairobi' },
      { id: 'proof', title: 'Proof of stock', status: 'open' },
      { id: 'agree', title: 'Agree and submit', status: 'todo' },
    ],
    addLabel: 'Add',
  },
}

/** A long summary stays on one line with an ellipsis. */
export const LongSummary: Story = {
  args: {
    ...FirstOpen.args,
    steps: [
      { id: 'depot', title: 'Depot', status: 'done', summary: 'Gikomba main depot, second floor, behind the old market building, Gikomba, Nairobi, Kenya' },
      { id: 'proof', title: 'Proof of stock', status: 'open' },
    ],
  },
}

function Interactive() {
  const [open, setOpen] = useState('proof')
  const order = ['business', 'store', 'depot', 'proof', 'agree']
  const titles: Record<string, string> = { business: 'Your business', store: 'Your store', depot: 'Depot', proof: 'Proof of stock', agree: 'Agree and submit' }
  const steps: AccordionStep[] = order.map((id) => {
    if (id === open) return { id, title: titles[id], status: 'open' as const }
    return order.indexOf(id) < order.indexOf(open)
      ? { id, title: titles[id], status: 'done' as const, summary: `${titles[id]} saved` }
      : { id, title: titles[id], status: 'todo' as const }
  })
  return (
    <AccordionSteps eyebrow="Apply to sell bales" steps={steps} editLabel="Edit" moreDoneLabel={more} onEdit={setOpen}>
      <button type="button" onClick={() => setOpen(order[Math.min(order.indexOf(open) + 1, order.length - 1)])}>Save and continue</button>
    </AccordionSteps>
  )
}

/** Edit opens that part and moves focus to its heading. */
export const EditMovesFocus: Story = { render: () => <Interactive /> }

/** The chosen checkout steps: done steps as cards, the open step in a green-bordered card. */
export const CheckoutCards: Story = {
  render: () => (
    <div style={{ width: 343 }}>
      <AccordionSteps look="cards" steps={[{ id: 'a', title: 'Delivery address', status: 'done', summary: 'Home · 14 Argwings Kodhek Rd' }, { id: 'd', title: 'Delivery for each shop', status: 'open' }, { id: 'p', title: 'Payment', status: 'todo' }]} editLabel="Change" onEdit={() => {}}>
        <div>Pick up or have it delivered, per shop.</div>
      </AccordionSteps>
    </div>
  ),
}

/** The chosen `ck-address` A: step 1 open on a laptop (760 px) with the later steps as closed cards. */
export const CheckoutAddressOpen: Story = {
  render: () => (
    <div style={{ maxWidth: 810 }}>
      <AccordionSteps look="cards" editLabel="Change" onEdit={() => {}} steps={[{ id: 'a', title: 'Delivery address', status: 'open' }, { id: 'd', title: 'Delivery for each shop', status: 'todo' }, { id: 'p', title: 'Payment', status: 'todo' }]}>
        <div style={{ display: 'grid', gap: 12 }}>
          {[['Home · Amina Njoroge', '14 Argwings Kodhek Road, Kilimani, Nairobi'], ['Work · Amina Njoroge', 'Westlands Square, Ring Road Westlands, Nairobi']].map(([t, a]) => (
            <div key={t} style={{ border: '1px solid #EAEAE7', borderRadius: 14, padding: '12px 16px' }}><b>{t}</b><div style={{ color: '#6B6B65' }}>{a}</div></div>
          ))}
        </div>
      </AccordionSteps>
    </div>
  ),
}
