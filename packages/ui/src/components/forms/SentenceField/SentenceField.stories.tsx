import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import { SentenceField } from './SentenceField';
import type { SentencePart } from './SentenceField.types';

function Menu({ options, pick, close }: { options: string[]; pick: (v: string) => void; close: () => void }) {
  return (
    <MenuList autoFocusItem>
      {options.map((o) => <MenuItem key={o} onClick={() => { pick(o); close(); }}>{o}</MenuItem>)}
    </MenuList>
  );
}
const menu = (options: string[], pick: (v: string) => void) => (close: () => void) => <Menu options={options} pick={pick} close={close} />;

function Demo({ initial, size, error }: { initial: [string, string, string]; size?: 'laptop' | 'phone'; error?: boolean }) {
  const [qty, setQty] = React.useState(initial[0]);
  const [grade, setGrade] = React.useState(initial[1]);
  const [by, setBy] = React.useState(initial[2]);
  const parts: SentencePart[] = [
    { kind: 'text', text: 'I need ' },
    { kind: 'blank', id: 'qty', label: 'How many', display: qty, renderPicker: menu(['1 bale', '2 bales', '5 bales'], setQty), error: error ? 'Choose how many bales.' : undefined },
    { kind: 'text', text: ' of ' },
    { kind: 'blank', id: 'grade', label: 'Which grade', display: grade, renderPicker: menu(['Grade A', 'Grade B'], setGrade) },
    { kind: 'text', text: ' by ' },
    { kind: 'blank', id: 'by', label: 'By when', display: by, renderPicker: menu(['Friday', 'Next week'], setBy) },
    { kind: 'text', text: '.' },
  ];
  return <Box sx={{ width: size === 'phone' ? 343 : 760 }}><SentenceField parts={parts} size={size} label="Your request" /></Box>;
}

const meta: Meta<typeof SentenceField> = { title: 'Forms/SentenceField', component: SentenceField, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof SentenceField>;

export const Filled: Story = { render: () => <Demo initial={['2 bales', 'Grade A', 'Friday']} /> };
export const EmptyBlanks: Story = { render: () => <Demo initial={['', '', '']} /> };
export const WithError: Story = { render: () => <Demo initial={['', 'Grade A', 'Friday']} error /> };
export const Phone: Story = { render: () => <Demo initial={['2 bales', 'Grade A', 'Friday']} size="phone" />, parameters: { viewport: { defaultViewport: 'mobile' } } };
/** Press a blank to open its picker. */
export const OpenPicker: Story = { render: () => <Demo initial={['2 bales', 'Grade A', 'Friday']} /> };
/** The chosen request form. */
export const ChosenRequestForm: Story = Filled;
