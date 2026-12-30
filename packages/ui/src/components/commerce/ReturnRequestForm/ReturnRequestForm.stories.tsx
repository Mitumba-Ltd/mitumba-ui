/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ReturnRequestForm } from './ReturnRequestForm'
import type { ReturnRequestFormProps, ReturnRequestValue } from './ReturnRequestForm.types'

const meta: Meta = { title: 'Commerce/ReturnRequestForm', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { items: 'Which pieces?', reason: 'Why are you returning?', note: 'Anything to add?', photos: 'Photos', addPhotos: 'Add photos', removePhoto: (n: string) => `Remove ${n}`, nextTitle: 'What happens next', submit: 'Send return request', chooseOne: 'Choose a piece and a reason.' }
const items = [{ id: 'a', title: 'Rust wrap dress', priceLabel: 'KSh 2,400', returnable: true }, { id: 'b', title: 'Silk scarf', priceLabel: 'KSh 600', returnable: false, notReturnableReason: 'Final sale: this shop does not take it back' }]
const base: Omit<ReturnRequestFormProps, 'value' | 'onChange'> = { items, reasons: [{ value: 'size', label: 'Wrong size' }, { value: 'damaged', label: 'Damaged' }], onSubmit: () => {}, nextSteps: ['The shop reviews your request within 2 days.', 'You send the piece back.', 'You get your refund.'], policy: <span>This shop takes returns within 7 days of delivery.</span>, labels }
function Demo(props: Partial<ReturnRequestFormProps> & { start?: ReturnRequestValue }) {
  const [value, setValue] = useState<ReturnRequestValue>(props.start ?? { itemIds: [], note: '', photos: [] })
  return <div style={{ maxWidth: 640 }}><ReturnRequestForm {...base} {...props} value={value} onChange={setValue} /></div>
}
export const Empty: Story = { render: () => <Demo /> }
export const Filled: Story = { render: () => <Demo start={{ itemIds: ['a'], reason: 'size', note: 'It is a size too small.', photos: [] }} /> }
export const Submitting: Story = { render: () => <Demo submitting start={{ itemIds: ['a'], reason: 'size', note: '', photos: [] }} /> }
export const ErrorState: Story = { render: () => <Demo error="We could not send your request. Try again." start={{ itemIds: ['a'], reason: 'size', note: '', photos: [] }} /> }
export const WindowClosed: Story = { render: () => <Demo windowClosed policy={<span>The return window for this order closed on 9 January.</span>} /> }
