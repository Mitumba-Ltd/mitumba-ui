import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { ActionTile, ActionTileGroup } from './ActionTile';

const meta: Meta<typeof ActionTile> = {
  title: 'Layout/ActionTile',
  component: ActionTile,
  tags: ['autodocs'],
  args: { icon: 'add_photo_alternate', label: 'List an item', onClick: () => {} },
  decorators: [(S) => <Box sx={{ width: 200 }}><S /></Box>],
};
export default meta;
type Story = StoryObj<typeof ActionTile>;

export const Main: Story = { args: { main: true } };
export const Other: Story = {};
export const AsLink: Story = { args: { href: '#next', onClick: undefined, icon: 'storefront', label: 'View your shop' } };
export const ThreeTiles: StoryObj = {
  render: () => (
    <Box sx={{ width: 620 }}>
      <ActionTileGroup label="Next steps">
        <ActionTile main icon="add_photo_alternate" label="List an item" onClick={() => {}} />
        <ActionTile icon="palette" label="Brand your shop" onClick={() => {}} />
        <ActionTile icon="group_add" label="Invite your team" onClick={() => {}} />
      </ActionTileGroup>
    </Box>
  ),
};
export const PhoneStack: StoryObj = {
  render: () => (
    <Box sx={{ width: 343 }}>
      <ActionTileGroup label="Next steps">
        <ActionTile main icon="add_photo_alternate" label="List an item" onClick={() => {}} />
        <ActionTile icon="palette" label="Brand your shop" onClick={() => {}} />
      </ActionTileGroup>
    </Box>
  ),
  parameters: { viewport: { defaultViewport: 'mobile' } },
};
/** Hover or tab to a tile to see the raised shadow, the deeper fill and the focus ring. */
export const HoverAndFocus: Story = { args: { main: true } };
/** The opened shop page's tiles as chosen. */
export const ChosenOpenedPageTiles: StoryObj = ThreeTiles;
