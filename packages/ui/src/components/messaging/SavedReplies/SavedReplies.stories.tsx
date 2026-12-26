import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { Kbd } from './Kbd';
import { SavedReplyManager } from './SavedReplyManager';
import { SavedReplyPicker } from './SavedReplyPicker';
import type { SavedReply } from './SavedReplies.types';

const replies: SavedReply[] = [
  { id: 'a', name: 'Still available', body: 'Hi {first name}, yes it is still available. Would you like me to hold it for you?', uses: 42 },
  { id: 'b', name: 'Shipping', body: 'We ship within 2 days. You can follow the order from {store link}.', uses: 17 },
  { id: 'c', name: 'Size help', body: 'The {piece} is a UK 12 and fits true to size.', uses: 9 },
  { id: 'd', name: 'Thank you', body: 'Thank you {first name}! Tell me if anything is not right.', uses: 6 },
  { id: 'e', name: 'Returns', body: 'Returns are accepted for 7 days if the piece is unworn.', uses: 2 },
];
const fillIn = (body: string) => body.replace('{first name}', 'Achieng').replace('{store link}', 'mitumba.shop/corner-stall').replace('{piece}', 'floral dress');
const placeholders = [{ token: '{first name}', label: 'first name' }, { token: '{store link}', label: 'store link' }, { token: '{piece}', label: 'piece' }, { token: '{order number}', label: 'order number' }];

const meta: Meta<typeof SavedReplyPicker> = {
  title: 'Messaging/SavedReplies',
  component: SavedReplyPicker,
  tags: ['autodocs'],
  args: { replies, fill: fillIn, onChoose: () => {}, onManage: () => {} },
  decorators: [(S) => <Box sx={{ minHeight: 460, pt: 52, pl: 3 }}><S /></Box>],
};
export default meta;
type Story = StoryObj<typeof SavedReplyPicker>;

/** Press Replies to open the list. The first four have key caps. */
export const PickerFilled: Story = {};
export const PickerNoMatch: Story = { args: { replies: [] }, name: 'Picker: empty' };
export const PickerLoading: Story = { args: { loading: true } };
export const PickerPhoneSheet: Story = { args: { presentation: 'sheet' }, parameters: { viewport: { defaultViewport: 'mobile' } } };
export const KeyCaps: Story = { render: () => <Box sx={{ display: 'flex', gap: 1 }}>{['Alt 1', 'Alt 2', 'Ctrl 3'].map((k) => <Kbd key={k}>{k}</Kbd>)}</Box>, decorators: [] };
/** The Replies button beside the reply box. */
export const ChosenRepliesList: Story = { decorators: [(S) => <Box sx={{ width: 520, minHeight: 440, pt: 52, pl: 3, bgcolor: tokens.colors.white }}><S /></Box>] };

function ManagerDemo({ start, limits }: { start?: string; limits?: { name: number; body: number; count: number } }) {
  const [list, setList] = React.useState(replies);
  const [selected, setSelected] = React.useState<string | undefined>(start);
  return (
    <Box sx={{ width: 820, height: 560, border: `1px solid ${tokens.colors.divider}`, borderRadius: '22px', overflow: 'hidden' }}>
      <SavedReplyManager
        replies={list}
        selectedId={selected}
        onSelect={setSelected}
        onReorder={(ids) => setList(ids.map((id) => list.find((r) => r.id === id) as SavedReply))}
        onNew={() => setSelected(undefined)}
        onSave={() => {}}
        onDelete={() => {}}
        placeholders={placeholders}
        preview={fillIn}
        previewLabel="Preview for Achieng"
        limits={limits}
      />
    </Box>
  );
}
export const ManagerList: StoryObj = { render: () => <ManagerDemo />, decorators: [] };
export const ManagerEditorWithChips: StoryObj = { render: () => <ManagerDemo start="a" />, decorators: [] };
export const ManagerNewReply: StoryObj = { render: () => <ManagerDemo />, decorators: [] };
export const ManagerLimitReached: StoryObj = { render: () => <ManagerDemo start="b" limits={{ name: 40, body: 1000, count: 5 }} />, decorators: [] };
/** The manager inside its dialog, as chosen. */
export const ChosenManager: StoryObj = { render: () => <ManagerDemo start="a" />, decorators: [] };
