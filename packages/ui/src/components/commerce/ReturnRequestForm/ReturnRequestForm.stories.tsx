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

const chosenItems = [{ id: 'd', title: 'Rust wrap dress', imageUrl: 'https://placehold.co/112x112/EAF5EC/2C7A3E?text=Dress', detail: 'Received 30 Dec · return by Wed 6 Jan · Wanjiru Vintage', priceLabel: 'KSh 1,400', returnable: true }]
const chosenReasons = [{ value: 'fit', label: 'It does not fit' }, { value: 'desc', label: 'Not as described' }, { value: 'damaged', label: 'Damaged or stained' }, { value: 'mind', label: 'I changed my mind' }]
const chosenMethods = [{ value: 'drop', label: 'Drop it at a pickup point', detail: 'Free. Pickup Mtaani, Kilimani Mall. Show code R-5521.' }, { value: 'rider', label: 'A rider collects it', detail: 'KSh 250, taken from your refund.' }]
const chosenRefund = { rows: [{ label: 'Item refunded', value: 'KSh 1,400' }, { label: 'Delivery and fee', value: 'Not refunded', muted: true }], total: { label: 'Refund to M-Pesa', value: 'KSh 1,400' } }
const chosenLabels = { ...labels, note: undefined, nextTitle: undefined, reason: 'Why are you returning it?', photos: 'Add photos if it helps', method: 'How will it get back?' }
function Chosen() {
  const [value, setValue] = useState<ReturnRequestValue>({ itemIds: ['d'], reason: 'fit', note: '', photos: [new File(['x'], 'dress.jpg')], method: 'drop' })
  return <div style={{ maxWidth: 720, margin: '0 auto', padding: 16 }}><ReturnRequestForm items={chosenItems} reasons={chosenReasons} methods={chosenMethods} refund={chosenRefund} value={value} onChange={setValue} onSubmit={() => {}} photoPreviews={['https://placehold.co/128x128/EAF5EC/2C7A3E?text=Photo']} labels={chosenLabels} /></div>
}
/** The chosen `nr-return-new` option A (One page), at 1280 and 375. */
export const OnePage: Story = { parameters: { layout: 'fullscreen' }, render: () => <Chosen /> }
