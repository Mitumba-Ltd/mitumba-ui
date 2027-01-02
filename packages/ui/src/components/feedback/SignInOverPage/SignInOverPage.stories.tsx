import React from 'react'
import Box from '@mui/material/Box'
import type { Meta, StoryObj } from '@storybook/react'
import { SignInOverPage } from './SignInOverPage'

const meta: Meta<typeof SignInOverPage> = { title: 'Feedback/SignInOverPage', component: SignInOverPage, tags: ['autodocs'], parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj<typeof SignInOverPage>

const field = (label: string, value: string) => (
  <Box sx={{ mb: '16px' }}>
    <Box sx={{ fontWeight: 700, fontSize: 13, mb: '6px' }}>{label}</Box>
    <Box sx={{ border: '1px solid #DADAD5', borderRadius: '14px', height: 48, display: 'flex', alignItems: 'center', px: '14px', bgcolor: '#fff' }}>{value}</Box>
  </Box>
)
const profile = (
  <Box sx={{ maxWidth: 700, mx: 'auto', p: { xs: '16px', md: '28px 16px' } }}>
    <Box component="h1" sx={{ m: '0 0 16px', fontSize: 28 }}>Profile</Box>
    <Box sx={{ bgcolor: '#fff', border: '1px solid #EAEAE7', borderRadius: '16px', p: '20px' }}>
      {field('Display name', 'Amina Njoroge')}{field('Email', 'amina.njoroge@example.com')}{field('Phone', '+254 712 345 678')}{field('County', 'Nairobi')}
    </Box>
  </Box>
)

/** The chosen signed-out state of a private page (`ac-st-out` B): the page dimmed behind one sign-in card (a sheet on a phone). */
export const ChosenOverProfile: Story = {
  render: () => <SignInOverPage title="Sign in to continue" subtitle="Settings are private to your account." action={{ label: 'Sign in', onClick: () => {} }} onClose={() => {}} closeLabel="Close" minHeight={640}>{profile}</SignInOverPage>,
}
export const AsLink: Story = {
  render: () => <SignInOverPage title="Sign in to continue" subtitle="Settings are private to your account." action={{ label: 'Sign in', href: '/sign-in' }} minHeight={640}>{profile}</SignInOverPage>,
}
