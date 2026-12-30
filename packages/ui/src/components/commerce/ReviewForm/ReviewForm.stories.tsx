/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ReviewForm } from './ReviewForm'
import type { ReviewFormProps, ReviewFormValue } from './ReviewForm.types'

const meta: Meta = { title: 'Commerce/ReviewForm', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = {
  piece: 'How is the piece?', shop: 'How was', star: (n: number) => `${n} star${n === 1 ? '' : 's'}`, ratingValue: (n: number) => `${n} out of 5`,
  matched: 'Did it match the photos?', matchedYes: 'Yes', matchedMostly: 'Mostly', matchedNo: 'No', onTime: 'Did it arrive on time?', onTimeYes: 'On time', onTimeLate: 'Late',
  comment: 'Your review', photos: 'Photos', addPhotos: 'Add photos', removePhoto: (n: string) => `Remove ${n}`, uploading: (n: string, p: number) => `Uploading ${n}, ${p}%`, submit: 'Post review', rateBoth: 'Rate the piece and the shop to post.',
}
const base: Omit<ReviewFormProps, 'value' | 'onChange'> = { piece: { title: 'Rust wrap dress', subtitle: 'M · Good', imageUrl: 'https://placehold.co/128x128' }, shopName: 'Wanjiru Vintage', onSubmit: () => {}, editNote: 'You can edit your review for 24 hours.', labels }
function Demo(props: Partial<ReviewFormProps> & { start?: ReviewFormValue }) {
  const [value, setValue] = useState<ReviewFormValue>(props.start ?? { pieceRating: 0, shopRating: 0, comment: '', photos: [] })
  return <div style={{ maxWidth: 560 }}><ReviewForm {...base} {...props} value={value} onChange={setValue} /></div>
}
const filled: ReviewFormValue = { pieceRating: 5, shopRating: 4, matchedPhotos: 'yes', onTime: 'yes', comment: 'Exactly as pictured.', photos: [] }
const file = (n: string) => new File(['x'], n, { type: 'image/jpeg' })
export const Empty: Story = { render: () => <Demo /> }
export const Filled: Story = { render: () => <Demo start={filled} /> }
export const PhotoUploading: Story = { render: () => <Demo start={{ ...filled, photos: [file('front.jpg')] }} uploads={[{ name: 'front.jpg', progress: 62 }]} /> }
export const PhotoTooBig: Story = { render: () => <Demo start={{ ...filled, photos: [file('back.jpg')] }} uploads={[{ name: 'back.jpg', error: 'Too big: the limit is 5 MB' }]} /> }
export const Submitting: Story = { render: () => <Demo start={filled} submitting /> }
export const ErrorState: Story = { render: () => <Demo start={filled} error="We could not post your review. Try again." /> }
