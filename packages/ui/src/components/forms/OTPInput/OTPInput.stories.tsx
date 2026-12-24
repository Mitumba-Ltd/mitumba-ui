import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { OTPInput } from './OTPInput'

const meta: Meta<typeof OTPInput> = {
  title: 'Forms/OTPInput',
  component: OTPInput,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof OTPInput>

const defaultArgs = () => ({
  value: '',
  onChange: (() => undefined) as (value: string) => void,
  onComplete: (() => undefined) as (otp: string) => void,
  error: false,
  loading: false,
})

export const Default: Story = {
  args: defaultArgs(),
}

export const WithError: Story = {
  args: {
    ...defaultArgs(),
    error: true,
  },
}

export const Loading: Story = {
  args: {
    ...defaultArgs(),
    loading: true,
  },
}


// ---------------------------------------------------------------- variant="boxes"
/* eslint-disable react/jsx-props-no-spreading */

function Boxes({ initial = '', ...p }: Partial<React.ComponentProps<typeof OTPInput>> & { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <OTPInput variant="boxes" aria-label="6-digit code" value={value} onChange={setValue} onComplete={() => undefined} {...p} />
  )
}

const focusField = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  canvasElement.querySelector('input')?.focus()
}

const resend = { resendCountdownLabel: 'Send a new code in {time}', resendLabel: 'Send a new code', onResend: () => undefined }

export const BoxesEmpty: Story = { render: () => <Boxes /> }
export const BoxesTyping: Story = { render: () => <Boxes initial="3814" />, play: focusField }
export const BoxesFull: Story = { render: () => <Boxes initial="381472" /> }
export const BoxesWrongCode: Story = { render: () => <Boxes initial="381472" error errorId="code-error" {...resend} /> }
export const BoxesCountdown: Story = { render: () => <Boxes initial="3814" resendIn={42} {...resend} />, parameters: { chromatic: { pauseAnimationAtEnd: true } } }
export const BoxesResendReady: Story = { render: () => <Boxes {...resend} /> }
export const BoxesChangeNumber: Story = { render: () => <Boxes changeNumberLabel="Change number" onChangeNumber={() => undefined} /> }
export const BoxesLoading: Story = { render: () => <Boxes initial="381472" loading /> }
export const BoxesPhone: Story = { render: () => <Boxes initial="3814" size={46} gap={8} />, play: focusField }
export const BoxesLarge: Story = { render: () => <Boxes initial="3814" size={58} />, play: focusField }
export const BoxesTightPanel: Story = { render: () => <Boxes initial="52" size={42} gap={6} />, play: focusField }

/** The chosen code screen (laptop): Change number, the boxes with the cursor, and the countdown. */
export const BoxesChosenCodeScreen: Story = {
  render: () => <Boxes initial="3814" changeNumberLabel="Change number" onChangeNumber={() => undefined} resendIn={42} {...resend} />,
  play: focusField,
}

// ---------------------------------------------------------------- the code panel (surface="panel", footerLayout="row")

const panelLabel = (
  <>
    Enter the code we sent to <b>0700 *** 123</b>
  </>
)
const panel = {
  surface: 'panel' as const,
  footerLayout: 'row' as const,
  label: panelLabel,
  size: 42,
  gap: 6,
  resendCountdownLabel: 'New code in {time}',
  resendLabel: 'Send a new code',
  onResend: () => undefined,
  changeNumberLabel: 'Use my sign-up number',
  onChangeNumber: () => undefined,
}
const frame = (w: number, node: React.ReactNode) => <div style={{ width: w }}>{node}</div>
const still = { chromatic: { pauseAnimationAtEnd: true } }

export const PanelDefault: Story = { render: () => frame(560, <Boxes {...panel} resendIn={51} />), parameters: still }
export const PanelTyping: Story = { render: () => frame(560, <Boxes {...panel} initial="52" resendIn={51} />), play: focusField, parameters: still }
export const PanelWrongCode: Story = {
  render: () => frame(560, <Boxes {...panel} initial="381472" resendIn={51} errorText="That code is not right. Check it and try again." />),
}
export const PanelResendReady: Story = { render: () => frame(560, <Boxes {...panel} initial="52" resendIn={0} />) }
export const PanelLoading: Story = { render: () => frame(560, <Boxes {...panel} initial="381472" loading resendIn={51} />), parameters: still }
export const PanelPhone: Story = { render: () => frame(343, <Boxes {...panel} initial="52" size={40} resendIn={51} />), play: focusField, parameters: still }

/** The chosen delivery step (laptop): the panel under the phone field, two digits in, the countdown and the change link on one row. */
export const PanelChosenDeliver: Story = {
  render: () => frame(560, <Boxes {...panel} initial="52" resendIn={51} />),
  play: focusField,
  parameters: still,
}
