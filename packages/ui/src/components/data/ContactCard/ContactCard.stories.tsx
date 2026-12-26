import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ContactCard } from './ContactCard'

const meta: Meta<typeof ContactCard> = {
  title: 'Data/ContactCard',
  component: ContactCard,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 380 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof ContactCard>

/** A person with a delivery point. */
export const PersonWithPlace: Story = {
  args: {
    title: 'Buyer and delivery',
    name: 'Achieng Otieno',
    line: 'Kisumu \u00b7 ordered today, 11:42',
    initials: 'A',
    message: { href: '#message' },
    place: { icon: 'directions_bus', name: 'Easy Coach', address: 'Accra Road, Nairobi' },
  },
}

/** A business with no place: the block is left out. */
export const BusinessWithoutPlace: Story = {
  args: {
    title: 'Buyer',
    name: 'Kilimani Kids Corner',
    line: 'Retail shop \u00b7 Nairobi \u00b7 6 orders with you',
    initials: 'KK',
    avatar: { shape: 'square', tone: 'info' },
    message: { onClick: () => undefined },
  },
}

/** The order page's card. */
export const OrderPage: Story = {
  args: { ...PersonWithPlace.args, place: { icon: 'storefront', name: 'Pickup point, Kimathi Way', address: 'Nyeri' } },
}

export const WithoutMessage: Story = {
  args: { title: 'Buyer', name: 'Achieng Otieno', initials: 'A' },
}

export const LongText: Story = {
  decorators: [(S) => <Box sx={{ width: 300 }}><S /></Box>],
  args: { ...PersonWithPlace.args, name: 'Achieng Otieno-Wanjiku of Lakeside', line: 'Lakeside \u00b7 buying since 2024, with a very long line' },
}
