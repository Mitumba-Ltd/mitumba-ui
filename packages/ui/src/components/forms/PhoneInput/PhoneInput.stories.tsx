import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PhoneInput } from './PhoneInput'

const meta: Meta<typeof PhoneInput> = {
  title: 'Forms/PhoneInput',
  component: PhoneInput,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof PhoneInput>

const defaultArgs = () => ({
  value: '',
  onChange: (() => undefined) as (value: string) => void,
  error: undefined,
  disabled: false,
})

export const Default: Story = {
  args: defaultArgs(),
}

export const WithValue: Story = {
  args: {
    ...defaultArgs(),
    value: '712345678',
  },
}

export const WithError: Story = {
  args: {
    ...defaultArgs(),
    error: 'Please enter a valid phone number',
  },
}

export const Disabled: Story = {
  args: {
    ...defaultArgs(),
    value: '712345678',
    disabled: true,
  },
}


// ---------------------------------------------------------------- labelled (label set)
/* eslint-disable react/jsx-props-no-spreading */

function Labelled({ initial = '', ...p }: Partial<React.ComponentProps<typeof PhoneInput>> & { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <div style={{ width: 400 }}>
      <PhoneInput label="Phone for payouts" value={value} onChange={setValue} {...p} />
    </div>
  )
}

const focusInput = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  canvasElement.querySelector('input')?.focus()
}

export const LabelledResting: Story = { render: () => <Labelled /> }
export const LabelledFocus: Story = { render: () => <Labelled initial="712345678" />, play: focusInput }
export const LabelledVerified: Story = {
  render: () => <Labelled initial="712345678" verified verifiedLabel="Verified" help="The number you signed up with." />,
}
export const LabelledNeedsVerifying: Story = {
  render: () => <Labelled initial="798112233" onVerify={() => undefined} verifyLabel="Verify" help="A different number from your account. Verify it with a code." />,
}
export const LabelledVerifying: Story = {
  render: () => <Labelled initial="798112233" onVerify={() => undefined} verifyLabel="Verify" verifying help="A different number from your account. Verify it with a code." />,
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
}
export const LabelledError: Story = {
  render: () => <Labelled label="Phone number" initial="712345678" error="This number is on another account. Sign in with it, or use a different number." />,
}
export const LabelledDisabled: Story = { render: () => <Labelled initial="712345678" disabled /> }

/** The chosen "About you" step: the account's number, already verified, and a different number to verify. */
export const LabelledChosenAboutYou: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Labelled initial="712345678" verified verifiedLabel="Verified" help="Your account’s number, already verified." />
      <Labelled initial="798112233" onVerify={() => undefined} verifyLabel="Verify" help="A different number from your account. Verify it with a code." />
    </div>
  ),
}

/** The marketplace form field (ad-form, ac-pay-add): 48 px, radius 12, the code as plain text, Verified as green text. */
export const FormFieldMarketplace: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: 360 }}>
      <Labelled appearance="form" label="Phone for delivery" initial="712345678" verified verifiedLabel="Verified" hideCallingCode help="The number you signed up with." />
      <Labelled appearance="form" label="Phone number" initial="712345678" help="We send a prompt to this number at checkout. Nothing is charged now." />
    </div>
  ),
}
