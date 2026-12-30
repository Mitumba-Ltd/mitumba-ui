/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { ReviewRow, RatingSummary, StarRating } from './ReviewRow'

const meta: Meta<typeof ReviewRow> = {
  title: 'Data/ReviewRow',
  component: ReviewRow,
  tags: ['autodocs'],
  args: {
    author: { name: 'Achieng O.', initials: 'AO' },
    rating: 5,
    date: '12 Dec',
    piece: { title: 'Floral wrap dress' },
    body: 'Arrived quickly and exactly as pictured. The fit is perfect.',
  },
  decorators: [(S) => <Box sx={{ width: 720, bgcolor: tokens.colors.white }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof ReviewRow>

const distribution = [{ stars: 5 as const, count: 52 }, { stars: 4 as const, count: 8 }, { stars: 3 as const, count: 3 }, { stars: 2 as const, count: 1 }, { stars: 1 as const, count: 0 }]

export const WithEditableReply: Story = { args: { reply: { body: 'Thank you, Achieng! Enjoy the dress.', when: 'yesterday', editableUntil: 'tomorrow, 11:20', onEdit: () => {} } } }
export const WithLockedReply: Story = { args: { reply: { body: 'Thank you, Achieng! Enjoy the dress.', when: '3 weeks ago' } } }
function Composer(args: React.ComponentProps<typeof ReviewRow> & { start?: string; err?: string; busy?: boolean }) {
  const { start = '', err, busy, ...rest } = args
  const [value, setValue] = React.useState(start)
  return <ReviewRow {...rest} composer={{ value, onChange: setValue, onSubmit: () => {}, error: err, submitting: busy, max: 1000, hint: 'Public, shown as the shop. You can edit it for 24 hours.' }} />
}
export const ComposerEmpty: Story = { render: (a) => <Composer {...a} /> }
export const ComposerTyping: Story = { render: (a) => <Composer {...a} start="Thank you so much, we hope to see you again." /> }
export const ComposerError: Story = { render: (a) => <Composer {...a} start="Thanks" err="We couldn’t post your reply. Try again." /> }
export const ComposerSubmitting: Story = { render: (a) => <Composer {...a} start="Thanks" busy /> }
export const Phone: Story = { args: { density: 'phone', reply: { body: 'Thank you!', when: 'yesterday', editableUntil: 'tomorrow, 11:20' } }, decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>], parameters: { viewport: { defaultViewport: 'mobile' } } }
export const SummaryLaptop: Story = { render: () => <Box sx={{ width: 520, p: 2 }}><RatingSummary average="4.8" count="from 64 reviews" distribution={distribution} /></Box> }
export const SummaryPhone: Story = { render: () => <Box sx={{ width: 343, p: 2 }}><RatingSummary average="4.8" count="from 64 reviews" distribution={distribution} density="phone" /></Box> }
export const Stars: Story = { render: () => <Box sx={{ display: 'grid', gap: 1 }}>{[13, 14, 16].map((s) => <StarRating key={s} value={3.5} size={s as 13 | 14 | 16} />)}</Box> }
/** The chosen Reviews section: summary, then reviews with a reply and a composer. */
export const ChosenReviewsSection: Story = {
  render: () => (
    <Box sx={{ width: 760, bgcolor: tokens.colors.white, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.card}px` }}>
      <Box sx={{ p: 2.25 }}><RatingSummary average="4.8" count="from 64 reviews" distribution={distribution} /></Box>
      <ReviewRow author={{ name: 'Achieng O.', initials: 'AO' }} rating={5} date="12 Dec" piece={{ title: 'Floral wrap dress' }} body="Arrived quickly and exactly as pictured." reply={{ body: 'Thank you!', when: 'yesterday', editableUntil: 'tomorrow, 11:20', onEdit: () => {} }} />
      <Composer author={{ name: 'Brian K.', initials: 'BK' }} rating={4} date="9 Dec" piece={{ title: 'Linen shirt' }} body="Good quality, a little long in the sleeve." />
    </Box>
  ),
}

const dist = [{ stars: 5 as const, count: 31 }, { stars: 4 as const, count: 12 }, { stars: 3 as const, count: 3 }, { stars: 2 as const, count: 1 }, { stars: 1 as const, count: 0 }]
/** The breakdown as a filter: the 5-star bar is selected. */
export const BreakdownAsFilter: StoryObj = {
  render: () => <Box sx={{ width: 420 }}><RatingSummary average="4.8" count="from 47 reviews" distribution={dist} selectedRating={5} onSelectRating={() => {}} /></Box>,
}
/** A review with photos, a "Bought" line, a helpful toggle and the shop's reply. */
export const WithPhotosReplyAndBought: StoryObj = {
  render: () => (
    <Box sx={{ width: 640 }}>
      <ReviewRow
        author={{ name: 'Achieng', initials: 'A' }} rating={5} date="3 days ago" body="Exactly as pictured, and it arrived fast."
        boughtLabel="Bought: Rust, size M"
        photos={[{ url: 'https://placehold.co/144x144', alt: 'The dress, front' }, { url: 'https://placehold.co/144x144/ccc', alt: 'The dress, back' }]} onOpenPhoto={() => {}}
        helpful={{ count: 4, marked: false, onToggle: () => {} }}
        reply={{ storeName: 'Wanjiru Vintage', createdAtLabel: '2 days ago', body: 'Thank you, enjoy it!' }}
      />
    </Box>
  ),
}
