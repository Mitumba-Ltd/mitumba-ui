import type { Meta, StoryObj } from '@storybook/react';
import { LinkRow } from './LinkRow';

const meta: Meta<typeof LinkRow> = {
  title: 'Forms/LinkRow',
  component: LinkRow,
  tags: ['autodocs'],
  args: { url: 'https://mitumba.shop/corner-stall', onCopy: () => {} },
  decorators: [(S) => <div style={{ width: 420 }}><S /></div>],
};
export default meta;
type Story = StoryObj<typeof LinkRow>;

/** Press Copy link to see "Copied" for two seconds. */
export const Default: Story = {};
export const LongLink: Story = { args: { url: 'https://mitumba.shop/a-very-long-store-name-that-does-not-fit-in-one-line' } };
