/* eslint-disable react/jsx-props-no-spreading -- the demo forwards props */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ChipCombobox } from './ChipCombobox'
import type { ChipComboboxProps } from './ChipCombobox.types'

const meta: Meta<typeof ChipCombobox> = {
  title: 'Selection/ChipCombobox',
  component: ChipCombobox,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 468, maxWidth: '100%', minHeight: 320 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof ChipCombobox>

const options = [
  { value: 'GB', label: 'UK', keywords: ['United Kingdom', 'Britain'] },
  { value: 'US', label: 'USA', keywords: ['United States', 'America'] },
  { value: 'CA', label: 'Canada' },
  { value: 'CN', label: 'China' },
  { value: 'DE', label: 'Germany' },
  { value: 'AE', label: 'UAE', keywords: ['United Arab Emirates', 'Dubai'] },
]

function Demo({ initial, ...rest }: { initial: string[] } & Partial<ChipComboboxProps>) {
  const [value, setValue] = useState(initial)
  return <ChipCombobox label="Import origins" options={options} value={value} onChange={setValue} {...rest} />
}

/** Nothing chosen: the placeholder shows. */
export const Empty: Story = { render: () => <Demo initial={[]} placeholder="Search a country" /> }
/** Chosen options are removable chips. */
export const WithChips: Story = { render: () => <Demo initial={['GB', 'US', 'CA']} helperText="Choose every country you import from." /> }
/** Many chips wrap onto more lines. */
export const ManyChips: Story = { render: () => <Demo initial={['GB', 'US', 'CA', 'CN', 'DE', 'AE']} /> }
/** The console's 44 px field. */
export const Compact: Story = { render: () => <Demo initial={['GB']} size="compact" /> }
/** An error under the field. */
export const WithError: Story = { render: () => <Demo initial={[]} error="Choose at least one country." /> }
/** Read only: no remove buttons. */
export const Disabled: Story = { render: () => <Demo initial={['GB', 'US']} disabled /> }
