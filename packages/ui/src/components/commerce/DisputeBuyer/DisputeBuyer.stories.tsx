/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { DisputeAnswerCard, RaiseDisputeInline } from './DisputeBuyer'
import type { DisputeAnswerCardProps, RaiseDisputeInlineProps } from './DisputeBuyer.types'

const meta: Meta = { title: 'Commerce/DisputeBuyer', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { title: 'Report a problem', reason: 'What went wrong?', message: 'Tell us more', outcome: 'What would you like?', photos: 'Photos', addPhotos: 'Add photos', removePhoto: (n: string) => `Remove ${n}`, submit: 'Send', cancel: 'Cancel', reasonRequired: 'Choose a reason.', messageRequired: 'Write a message.', outcomeRequired: 'Choose an outcome.', photosPrivate: 'Only Mitumba and the shop see them.' }
const base: RaiseDisputeInlineProps = { reasons: [{ value: 'damaged', label: 'Damaged' }, { value: 'not_as_described', label: 'Not as described' }], outcomes: [{ value: 'refund', label: 'Refund' }, { value: 'replace', label: 'Replacement' }], onSubmit: () => {}, onCancel: () => {}, labels }
const w = (n: React.ReactNode) => <div style={{ maxWidth: 560 }}>{n}</div>
export const FormEmpty: Story = { render: () => w(<RaiseDisputeInline {...base} />) }
export const Submitting: Story = { render: () => w(<RaiseDisputeInline {...base} submitting />) }
export const FormError: Story = { render: () => w(<RaiseDisputeInline {...base} error="We could not send your report. Try again." />) }
const answer: DisputeAnswerCardProps = { shopName: 'Wanjiru Vintage', answeredAtLabel: 'Answered yesterday', message: 'I am sorry about the zip. I can refund you in full.', proposal: { label: 'Refund', amountLabel: 'KSh 2,400' }, deadlineLabel: 'Answer by Friday 3 January', onAccept: () => {}, onEscalate: () => {}, labels: { title: 'Answer from the shop', accept: 'Accept', escalate: 'Ask Mitumba to decide', photo: (i) => `Photo ${i}` } }
export const AnswerWithProposal: Story = { render: () => w(<DisputeAnswerCard {...answer} photos={[{ url: 'https://placehold.co/144x144' }]} />) }
export const AnswerWithoutProposal: Story = { render: () => w(<DisputeAnswerCard {...answer} proposal={undefined} onAccept={undefined} message="Could you send a photo of the zip?" />) }
export const Escalated: Story = { render: () => w(<DisputeAnswerCard {...answer} escalatedLabel="Mitumba is looking at this and will reply within 2 days." />) }

const declineLabels = { ...answer.labels, decline: { button: 'Decline the offer', title: 'Decline this offer?', reasons: 'Why?', note: 'Tell the shop more (optional)', confirm: 'Yes, decline', keep: 'Keep the offer' } }
const declineReasons = [{ value: 'amount_too_low', label: 'The amount is too low' }, { value: 'want_replacement', label: 'I want a replacement' }, { value: 'other', label: 'Something else' }]
export const WithDecline: Story = { render: () => w(<DisputeAnswerCard {...answer} onDecline={() => {}} declineReasons={declineReasons} labels={declineLabels} />) }
export const DeclinedWaitingForTheShop: Story = { render: () => w(<DisputeAnswerCard {...answer} onDecline={() => {}} labels={declineLabels} declinedLabel="You declined this offer. The shop can make one new offer." />) }
export const ShopRevisedItsOffer: Story = { render: () => w(<DisputeAnswerCard {...answer} onDecline={() => {}} declineReasons={declineReasons} labels={declineLabels} revisedLabel="The shop made a new offer." proposal={{ label: 'Part of the price back', amountLabel: 'KSh 1,800' }} />) }
