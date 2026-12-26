import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { MitumbaAvatar } from '../../foundation/MitumbaAvatar';
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton';
import { StatusChip } from '../../data/StatusChip';
import { BannerCard } from './BannerCard';

const meta: Meta<typeof BannerCard> = {
  title: 'Layout/BannerCard',
  component: BannerCard,
  tags: ['autodocs'],
  args: {
    bannerSrc: 'https://placehold.co/640x192/C9D8C5/1A1A18?text=banner',
    mark: <MitumbaAvatar shape="square" size={48} tone="earth" name="Corner Stall" ring />,
    name: 'Corner Stall',
    line: '12 listings · Central',
    tags: <StatusChip label="Retail" tone="neutral" size="sm" />,
    tiles: [{ label: 'To answer', value: '3', tone: 'warn' }, { label: 'This week', value: 'KES 12,400' }],
    action: <MitumbaPrimaryButton variant="greenDark" height={40} label="Open shop" fullWidth />,
  },
  decorators: [(S) => <Box sx={{ width: 320 }}><S /></Box>],
};
export default meta;
type Story = StoryObj<typeof BannerCard>;

export const WithBannerAndTiles: Story = {};
export const WithoutBanner: Story = { args: { bannerSrc: undefined } };
export const PreviewEmpty: Story = { args: { bannerSrc: undefined, name: '', placeholderName: 'Your shop’s name', line: undefined, tags: undefined, tiles: undefined, action: <MitumbaPrimaryButton variant="greenDark" height={40} label="Open shop" fullWidth />, preview: { eyebrow: 'Your new shop', caption: 'This is how buyers will see it.' }, mark: <MitumbaAvatar shape="square" size={48} tone="earth" name="" ring /> } };
export const PreviewTyped: Story = { args: { preview: { eyebrow: 'Your new shop', caption: 'This is how buyers will see it.' }, line: '0 listings · Central', tiles: undefined } };
/** The chosen new-shop page's card. */
export const ChosenNewShopCard: Story = PreviewTyped;
