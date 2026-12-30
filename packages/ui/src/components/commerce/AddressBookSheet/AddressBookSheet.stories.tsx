/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { AddressBookSheet } from './AddressBookSheet'
import type { AddressBookSheetProps } from './AddressBookSheet.types'

const meta: Meta = { title: 'Commerce/AddressBookSheet', tags: ['autodocs'], parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj
const labels = { title: 'Your addresses', add: 'Add new address', edit: 'Edit', remove: 'Delete', makeDefault: 'Make default', defaultChip: 'Default', close: 'Close', empty: 'You have no addresses yet. Add one to check out faster.', retry: 'Try again' }
const addresses = [
  { id: 'a', label: 'Home', lines: ['Mpaka Road', 'Westlands, Nairobi'], phone: '+254 700 000 000', isDefault: true, marketLabel: 'Kenya' },
  { id: 'b', label: 'Work', lines: ['Argwings Kodhek Road', 'Kilimani, Nairobi'], marketLabel: 'Kenya' },
  { id: 'c', label: 'Sample', lines: ['1 Sample Street'], marketLabel: 'Testland' },
]
const base: AddressBookSheetProps = { open: true, onClose: () => {}, addresses, onEdit: () => {}, onDelete: () => {}, onMakeDefault: () => {}, onAdd: () => {}, labels }
function Demo(props: Partial<AddressBookSheetProps>) {
  const [sel, setSel] = useState('a')
  return <div style={{ minHeight: 640 }}><AddressBookSheet {...base} {...props} selectedId={props.onSelect === undefined ? undefined : sel} onSelect={props.onSelect === undefined ? undefined : setSel} /></div>
}
export const List: Story = { render: () => <Demo /> }
/** Selecting an address for checkout. */
export const SelectingForCheckout: Story = { render: () => <Demo onSelect={() => {}} /> }
export const Empty: Story = { render: () => <Demo addresses={[]} /> }
export const Loading: Story = { render: () => <Demo loading /> }
export const ErrorState: Story = { render: () => <Demo error={{ message: 'We could not load your addresses.', onRetry: () => {} }} /> }
/** Settings: the same list grouped by market, as a page section. */
export const GroupedByMarketInline: Story = { render: () => <div style={{ maxWidth: 560, padding: 24 }}><AddressBookSheet {...base} inline groupByMarket /></div> }
export const PhoneBottomSheet: Story = { render: () => <Demo />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
