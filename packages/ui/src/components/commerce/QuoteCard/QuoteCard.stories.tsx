/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { StatusChip } from '../../data/StatusChip';
import { QuoteCard, QuoteColumns } from './QuoteCard';

const meta: Meta<typeof QuoteCard> = {
  title: 'Commerce/QuoteCard',
  component: QuoteCard,
  tags: ['autodocs'],
  args: {
    validity: { text: 'Valid for 3 days' },
    seller: { name: 'Riverside Bale House', verified: true, meta: '4.8 · 230 orders' },
    price: '18,000',
    unit: 'a bale',
    total: 'Total for 2: 36,000',
    facts: [{ label: 'Bale', value: 'Grade A, 45 kg' }, { label: 'Getting them', value: 'Delivered in 3 days' }],
    note: 'We can hold it until Friday if you need more time.',
    onAccept: () => {},
    onMessage: () => {},
  },
  decorators: [(S) => <Box sx={{ width: 320 }}><S /></Box>],
};
export default meta;
type Story = StoryObj<typeof QuoteCard>;

export const Plain: Story = {};
export const Cheapest: Story = { args: { highlight: true, primary: true, tags: <StatusChip label="Cheapest" tone="done" size="sm" /> } };
export const BestRated: Story = { args: { tags: <StatusChip label="Best rated" tone="info" size="sm" />, seller: { name: 'Gikomba Traders', verified: true, meta: '4.9 · 410 orders' }, price: '19,500' } };
export const UrgentValidity: Story = { args: { validity: { text: 'Valid for 6 h', urgent: true } } };
export const WithoutNote: Story = { args: { note: undefined } };
export const Accepting: Story = { args: { primary: true, accepting: true } };
export const OtherAccepting: Story = { args: { acceptDisabled: true } };
export const Phone300: Story = { args: { width: 300, primary: true }, decorators: [(S) => <Box sx={{ width: 300 }}><S /></Box>], parameters: { viewport: { defaultViewport: 'mobile' } } };
/** The chosen comparison: three offers side by side. */
export const ChosenComparison: StoryObj = {
  render: () => (
    <Box sx={{ width: 1040 }}>
      <QuoteColumns label="Quotes">
        <QuoteCard {...(meta.args as React.ComponentProps<typeof QuoteCard>)} highlight primary tags={<StatusChip label="Cheapest" tone="done" size="sm" />} />
        <QuoteCard {...(meta.args as React.ComponentProps<typeof QuoteCard>)} tags={<StatusChip label="Best rated" tone="info" size="sm" />} seller={{ name: 'Gikomba Traders', verified: true, meta: '4.9 · 410 orders' }} price="19,500" total="Total for 2: 39,000" />
        <QuoteCard {...(meta.args as React.ComponentProps<typeof QuoteCard>)} seller={{ name: 'Eastlands Wholesale', meta: '4.4 · 62 orders' }} price="21,000" total="Total for 2: 42,000" note={undefined} />
      </QuoteColumns>
    </Box>
  ),
  decorators: [],
};
