import type { Meta, StoryObj } from '@storybook/react'
import { AddAddressModal } from './AddAddressModal'

const meta: Meta<typeof AddAddressModal> = {
  title: 'Forms/AddAddressModal',
  component: AddAddressModal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj<typeof AddAddressModal>

export const Default: Story = {
  args: {
    open: true,
    onClose: () => {},
    onSave: () => {},
  },
}

export const FirstAddress: Story = {
  args: {
    open: true,
    onClose: () => {},
    onSave: () => {},
    isFirstAddress: true,
  },
}

export const Saving: Story = {
  args: {
    open: true,
    onClose: () => {},
    onSave: () => {},
    saving: true,
  },
}

export const WithError: Story = {
  args: {
    open: true,
    onClose: () => {},
    onSave: () => {},
    error: 'Failed to save address. Please try again.',
  },
}

export const Mobile: Story = {
  args: Default.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const WithHeadingDesktop: Story = {
  args: { ...Default.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

export const WithHeadingMobile: Story = {
  args: { ...Default.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** Edit from an existing address: the form starts from `initialValues`. */
export const EditExisting: Story = {
  args: {
    open: true,
    onClose: () => {},
    onSave: () => {},
    title: 'Edit address',
    subtitle: 'Change anything, then save.',
    saveLabel: 'Save changes',
    initialValues: { label: 'Home', fullName: 'Wanjiru Kamau', phone: '0712345678', line1: '12 Moi Avenue', city: 'Nairobi', county: 'Nairobi', isDefault: true },
  },
}

/** The chosen look (`ac-addr-form`), laptop 1280: a 480 px panel from the right, the page dimmed behind it. */
export const PanelLaptop: Story = {
  args: { ...Default.args, look: 'panel', initialValues: { label: 'Mum, Kisumu', fullName: 'Grace Njoroge', line1: 'Milimani Road, near the post office', line2: 'Gate B', city: 'Kisumu', county: 'Kisumu', phone: '+254 7•• ••• 214' } },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}
/** The same on a phone, 375: a full screen with Save fixed at the foot. */
export const PanelPhone: Story = { args: PanelLaptop.args, parameters: { viewport: { defaultViewport: 'mobile1' } } }
/** Errors: empty required fields after Save, and a failed save. */
export const PanelWithError: Story = { args: { ...Default.args, look: 'panel', error: 'Could not save the address. Try again.' } }
