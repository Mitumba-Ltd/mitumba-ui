import React, { useState } from 'react'
/* eslint-disable react/jsx-props-no-spreading */
import type { Meta, StoryObj } from '@storybook/react'
import { InlineButtonField } from './InlineButtonField'

const meta: Meta<typeof InlineButtonField> = { title: 'Forms/InlineButtonField', component: InlineButtonField, tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj<typeof InlineButtonField>

function Live(props: Partial<React.ComponentProps<typeof InlineButtonField>>) {
  const [value, setValue] = useState('amina.njoroge@example.com')
  return <div style={{ maxWidth: 520 }}><InlineButtonField value={value} onChange={setValue} label="Email address" buttonLabel="Notify me" onSubmit={() => {}} {...props} /></div>
}

/** The chosen "notify me" box of an empty market (`home-empty`). */
export const Default: Story = { render: () => <Live /> }
export const Empty: Story = { render: () => <Live placeholder="Your email" /> }
export const Loading: Story = { render: () => <Live loading /> }
export const WithError: Story = { render: () => <Live error="Enter a valid email address" /> }
