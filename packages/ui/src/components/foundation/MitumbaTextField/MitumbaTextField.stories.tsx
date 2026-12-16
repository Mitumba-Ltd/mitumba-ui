import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Stack from '@mui/material/Stack'
import LockIcon from '@mui/icons-material/Lock'
import MailIcon from '@mui/icons-material/Mail'
import VisibilityIcon from '@mui/icons-material/Visibility'
import SearchIcon from '@mui/icons-material/Search'
import { MitumbaTextField } from './MitumbaTextField'
import { MitumbaPrimaryButton } from '../MitumbaPrimaryButton/MitumbaPrimaryButton'

const meta: Meta<typeof MitumbaTextField> = {
  title: 'Foundation/MitumbaTextField',
  component: MitumbaTextField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof MitumbaTextField>

function ScaleShowcaseComponent() {
  const [val, setVal] = useState('')
  return (
    <Stack spacing={4} sx={{ width: 400 }}>
      <MitumbaTextField 
        label="Small Input" 
        size="small" 
        hint="Type something..."
        value={val} 
        onChange={setVal} 
      />
      <MitumbaTextField 
        label="Medium Input" 
        size="medium" 
        hint="Type something..."
        value={val} 
        onChange={setVal} 
      />
      <MitumbaTextField 
        label="Large Input" 
        size="large" 
        hint="Type something..."
        value={val} 
        onChange={setVal} 
      />
    </Stack>
  )
}

export const ScaleShowcase: Story = {
  render: () => <ScaleShowcaseComponent />
}

function StatusShowcaseComponent() {
  return (
    <Stack spacing={4} sx={{ width: 400 }}>
      <MitumbaTextField 
        label="Success State" 
        status="success"
        hint="Enter name"
        value="Isaac Stanley" 
        onChange={() => {}} 
        helperText="Username is available"
      />
      <MitumbaTextField 
        label="Error State" 
        error="Invalid email address"
        hint="Enter email"
        value="isaac@invalid" 
        onChange={() => {}} 
      />
      <MitumbaTextField 
        label="Warning State" 
        status="warning"
        hint="Enter password"
        value="123" 
        onChange={() => {}} 
        helperText="Password is too weak"
      />
    </Stack>
  )
}

export const StatusShowcase: Story = {
  render: () => <StatusShowcaseComponent />
}

function AdornmentShowcaseComponent() {
  const [pass, setPass] = useState('password123')
  return (
    <Stack spacing={4} sx={{ width: 400 }}>
      <MitumbaTextField 
        label="Password Toggle (Auto)" 
        type="password"
        prefix={<LockIcon />}
        hint="Password"
        value={pass} 
        onChange={setPass} 
      />
      <MitumbaTextField 
        label="Right Side Icon" 
        suffix={<VisibilityIcon />}
        hint="Password"
        value="••••••••" 
        onChange={() => {}} 
      />
      <MitumbaTextField 
        label="Integrated Search (Benchmark)" 
        hint="Search items..."
        value="" 
        onChange={() => {}} 
        endButton={
          <MitumbaPrimaryButton 
            icon={<SearchIcon />} 
            size="medium" 
          />
        }
      />
      <MitumbaTextField 
        label="Seamless Submit (Benchmark)" 
        prefix={<MailIcon />}
        hint="Email address"
        value="" 
        onChange={() => {}} 
        endButton={
          <MitumbaPrimaryButton 
            label="Submit" 
            size="medium" 
          />
        }
      />
    </Stack>
  )
}

export const AdornmentShowcase: Story = {
  render: () => <AdornmentShowcaseComponent />
}

export const PillGeometry: Story = {
  render: () => (
    <Stack spacing={4} sx={{ width: 400 }}>
      <MitumbaTextField 
        label="Pill Input" 
        rounding="pill"
        hint="Search items..."
        value="" 
        onChange={() => {}} 
        prefix={<SearchIcon />}
      />
      <MitumbaTextField 
        label="Pill with Button" 
        rounding="pill"
        hint="Enter email..."
        value="" 
        onChange={() => {}} 
        endButton={
          <MitumbaPrimaryButton 
            label="Subscribe" 
            size="medium" 
          />
        }
      />
    </Stack>
  ),
}

export const TextArea: Story = {
  args: {
    label: 'Description',
    multiline: true,
    rows: 4,
    hint: 'Enter a detailed description of the item...',
    value: '',
  },
}

export const States: Story = {
  render: () => (
    <Stack spacing={4} sx={{ width: 400 }}>
      <MitumbaTextField 
        label="Disabled State" 
        disabled 
        hint="Cannot type here"
        value="" 
        onChange={() => {}} 
      />
      <MitumbaTextField 
        label="Read Only State" 
        readOnly 
        hint="View only"
        value="This is read only content" 
        onChange={() => {}} 
      />
    </Stack>
  )
}


// ---------------------------------------------------------------- labelPlacement="above"

function Labelled({ value: initial = '', ...rest }: Partial<React.ComponentProps<typeof MitumbaTextField>>) {
  const [value, setValue] = useState(initial)
  return (
    <div style={{ width: 400 }}>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <MitumbaTextField labelPlacement="above" label="Shop name" hint="For example, Mama Njeri Fashions" {...rest} value={value} onChange={setValue} />
    </div>
  )
}

const focusFirstInput = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  canvasElement.querySelector('input')?.focus()
}

export const LabelledResting: Story = { render: () => <Labelled /> }

export const LabelledFocus: Story = { render: () => <Labelled />, play: focusFirstInput }

export const LabelledFilled: Story = {
  render: () => <Labelled value="Mama Njeri Fashions and Second-hand Clothes of the Old Market" />,
}

export const LabelledHelp: Story = {
  render: () => <Labelled value="Mama Njeri Fashions" helperText="Buyers see this name. Your shop’s link comes from it." />,
}

export const LabelledError: Story = {
  render: () => (
    <Labelled label="ID number" value="12345" inputMode="numeric" error="A national ID number has 7 or 8 digits." helperText="As on the front of your ID." />
  ),
}

export const LabelledPassword: Story = {
  render: () => <Labelled label="Password" hint="" type="password" value="hunter2024" autoComplete="new-password" helperText="At least 8 characters" />,
}

export const LabelledSlots: Story = {
  render: () => <Labelled label="Price" hint="0" value="1,200" prefix={<span style={{ fontWeight: 600 }}>KES</span>} suffix={<span>per piece</span>} />,
}

export const LabelledDisabled: Story = { render: () => <Labelled value="Mama Njeri Fashions" disabled /> }

export const LabelledReadOnly: Story = { render: () => <Labelled value="Mama Njeri Fashions" readOnly /> }

/** The shop step of the chosen design: the shop name field in focus with its help line, then an ID number with an error. */
export const LabelledChosenShopStep: Story = {
  render: () => (
    <Stack spacing={2} sx={{ width: 420 }}>
      <Labelled value="Mama Njeri Fashions" autoComplete="organization" helperText="Buyers see this name. Your shop’s link comes from it." />
      <Labelled label="Your name as on your ID" value="Njeri Wanjiru Kamau" autoComplete="name" helperText="Payouts only go to a number registered in this name." />
      <Labelled label="ID number" value="12345" inputMode="numeric" error="A national ID number has 7 or 8 digits." />
    </Stack>
  ),
  play: focusFirstInput,
}