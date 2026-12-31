/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ReviewForm } from './ReviewForm'
import type { ReviewFormProps, ReviewFormValue } from './ReviewForm.types'

const meta: Meta = { title: 'Commerce/ReviewForm', tags: ['autodocs'], parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj
const labels: ReviewFormProps['labels'] = {
  yes: 'Yes', no: 'No', overall: 'Overall', star: (n) => `${n} of 5 stars`, more: 'Add a comment or photos', comment: 'Comment', commentPlaceholder: 'What should other buyers know?',
  photosHint: 'Show the piece as you got it. Up to 5 photos, 5 MB each.', addPhotos: 'Add photos', removePhoto: (n) => `Remove ${n}`, uploading: (n, p) => `Sending ${n}, ${p}%`, submit: 'Send my review', rateOverall: 'Choose the overall stars.',
}
const questions = [{ id: 'described', label: 'Was it as described?' }, { id: 'onTime', label: 'Did it arrive on time?' }, { id: 'easy', label: 'Was the shop easy to deal with?' }, { id: 'again', label: 'Would you buy from them again?' }]
const piece = { title: 'Rust wrap dress', imageUrl: 'https://placehold.co/128x128/EAF5EC/2C7A3E?text=Dress', subtitle: 'Size M · Good · from Wanjiru Vintage', meta: 'Received Wed 30 Dec · Order #A41F7C02' }
const empty: ReviewFormValue = { answers: {}, overall: 0, comment: '', photos: [] }
const filled: ReviewFormValue = { answers: { described: 'yes', onTime: 'yes', easy: 'yes', again: 'yes' }, overall: 5, comment: '', photos: [] }
const photo = 'https://placehold.co/144x144/EAF5EC/2C7A3E?text=Photo'
function Demo(props: Partial<ReviewFormProps> & { start?: ReviewFormValue }) {
  const [value, setValue] = useState<ReviewFormValue>(props.start ?? empty)
  return <div style={{ maxWidth: 680, margin: '0 auto', padding: 16 }}><ReviewForm piece={piece} questions={questions} onSubmit={() => {}} labels={labels} {...props} value={value} onChange={setValue} /></div>
}
export const Empty: Story = { render: () => <Demo /> }
/** The chosen `rv-form` option C (Four questions), at 1280 and 375. */
export const FourQuestions: Story = { render: () => <Demo start={filled} /> }
/** The chosen `rv-photos` option A (In the form): two photos, one at 62 %, one too big with two ways to fix it. */
export const PhotosInTheForm: Story = { render: () => <Demo start={{ ...filled, photos: [new File(['a'], 'one.jpg'), new File(['b'], 'two.jpg')] }} photoPreviews={[photo, photo]} uploads={[{ name: 'three.jpg', progress: 62 }, { name: 'big.jpg', error: 'One photo is too big (8.4 MB). Choose a smaller one or let us shrink it.', actions: [{ label: 'Shrink and add', onClick: () => {} }, { label: 'Remove it', onClick: () => {} }] }]} /> }
export const PhotoTooBig: Story = { render: () => <Demo start={filled} uploads={[{ name: 'big.jpg', error: 'One photo is too big (8.4 MB). Choose a smaller one or let us shrink it.' }]} /> }
export const Submitting: Story = { render: () => <Demo start={filled} submitting editNote="You can edit your review for 24 hours." /> }
export const ErrorState: Story = { render: () => <Demo start={filled} error="We could not send your review. Try again." /> }
