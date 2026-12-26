import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { ProfileSidePanel } from './ProfileSidePanel';

const card = (title: string, line: string) => (
  <Box sx={{ p: '10px 12px', borderRadius: `${tokens.radius.control}px`, border: `1px solid ${tokens.colors.divider}`, bgcolor: tokens.colors.white }}>
    <Box sx={{ fontSize: 13.5, fontWeight: 700 }}>{title}</Box>
    <Box sx={{ fontSize: 12, color: tokens.colors.textSecondary }}>{line}</Box>
  </Box>
);
const rows = (items: [string, string][]) => (
  <Box sx={{ display: 'grid', gap: `${tokens.spacing.sm}px` }}>{items.map(([t, l]) => <React.Fragment key={t}>{card(t, l)}</React.Fragment>)}</Box>
);

const meta: Meta<typeof ProfileSidePanel> = {
  title: 'Messaging/ProfileSidePanel',
  component: ProfileSidePanel,
  tags: ['autodocs'],
  args: {
    name: 'Achieng O.',
    initials: 'A',
    meta: 'Kisumu · Buying since Mar 2025',
    verifiedLabel: 'Phone verified',
    figures: [{ label: 'Orders', value: '3' }, { label: 'Spent', value: 'KES 4.3k' }, { label: 'Disputes', value: '0' }],
    subject: card('Floral wrap dress', 'Listing · KES 1,400'),
    otherThreadsLabel: 'Also with Achieng',
    otherThreads: rows([['Order MB-48213', 'Achieng paid KES 1,400'], ['General', 'Thanks, that helps.']]),
    onReport: () => {},
  },
  decorators: [(S) => <Box sx={{ height: 640, display: 'flex', justifyContent: 'flex-end', bgcolor: tokens.colors.background }}><S /></Box>],
};
export default meta;
type Story = StoryObj<typeof ProfileSidePanel>;

export const Full: Story = {};
export const NoOtherThreads: Story = { args: { otherThreads: undefined, otherThreadsLabel: undefined } };
export const ThreeThreadsWithMore: Story = {
  args: {
    otherThreads: rows([['Order MB-48213', 'Achieng paid KES 1,400'], ['General', 'Thanks, that helps.'], ['Linen shirt', 'Is it available?']]),
    moreCount: 2,
    onViewAll: () => {},
  },
};
export const Loading: Story = { args: { loading: true } };
export const NotVerified: Story = { args: { verifiedLabel: undefined, figures: undefined } };
/** The chosen buyer panel beside a thread. */
export const ChosenBuyerPanel: Story = ThreeThreadsWithMore;
