/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { MessageComposerInline } from './MessageComposerInline'
import type { MessageComposerInlineProps } from './MessageComposerInline.types'

const meta: Meta = { title: 'Product/MessageComposerInline', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const base: MessageComposerInlineProps = {
  quickQuestions: ['Is it still available?', 'Can you send more photos?', 'Does it come with the belt?'], value: '', onChange: () => {}, onSend: () => {},
  labels: { title: 'Message Wanjiru Vintage', placeholder: 'Write your question', send: 'Send', sent: 'Your message was sent.' },
}
function Demo(props: Partial<MessageComposerInlineProps>) {
  const [value, setValue] = useState(props.value ?? '')
  return <div style={{ maxWidth: 520 }}><MessageComposerInline {...base} {...props} value={value} onChange={setValue} /></div>
}
export const Empty: Story = { render: () => <Demo /> }
export const ChipChosen: Story = { render: () => <Demo value="Is it still available?" /> }
export const Typed: Story = { render: () => <Demo value="Hello, could you measure the shoulders?" /> }
export const Sending: Story = { render: () => <Demo value="Hello" sending /> }
export const Sent: Story = { render: () => <Demo sent={{ href: '#', label: 'Open the conversation' }} /> }
export const ErrorState: Story = { render: () => <Demo value="Hello" error="We could not send your message. Try again." /> }
export const SignedOut: Story = { render: () => <Demo value="Hello" signedOutPrompt={() => {}} /> }
