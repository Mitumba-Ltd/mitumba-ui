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

function Demo({ initial, size, error, appearance }: { initial: [string, string, string]; size?: 'laptop' | 'phone'; error?: boolean; appearance?: 'underline' | 'tint' }) {
  const [qty, setQty] = React.useState(initial[0]);
  const [grade, setGrade] = React.useState(initial[1]);
  const [by, setBy] = React.useState(initial[2]);
  const parts: SentencePart[] = [
    { kind: 'text', text: 'I need ' },
    { kind: 'blank', id: 'qty', label: 'How many', display: qty, renderPicker: (close) => <Menu options={['1 bale', '2 bales', '5 bales']} pick={setQty} close={close} />, error: error ? 'Choose how many bales.' : undefined },
    { kind: 'text', text: ' of ' },
    { kind: 'blank', id: 'grade', label: 'Which grade', display: grade, renderPicker: (close) => <Menu options={['Grade A', 'Grade B']} pick={setGrade} close={close} /> },
    { kind: 'text', text: ' by ' },
    { kind: 'blank', id: 'by', label: 'By when', display: by, renderPicker: (close) => <Menu options={['Friday', 'Next week']} pick={setBy} close={close} /> },
    { kind: 'text', text: '.' },
  ];
  return <Box sx={{ width: size === 'phone' ? 343 : 760 }}><SentenceField parts={parts} size={size} label="Your request" appearance={appearance} /></Box>;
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
/** The chosen request form (wb-req-new, choice A), laptop 1280: tinted blanks at weight 800 in a 26 px sentence, no chevron. */
export const ChosenRequestForm: Story = { render: () => <Demo initial={['20 bales', 'Grade B', 'Fri 16 Jan']} appearance="tint" /> };
/** The same on a phone, 375: 21 px. */
export const ChosenRequestFormPhone: Story = { render: () => <Demo initial={['20 bales', 'Grade B', 'Fri 16 Jan']} size="phone" appearance="tint" />, parameters: { viewport: { defaultViewport: 'mobile' } } };
