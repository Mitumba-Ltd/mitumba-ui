import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaModal } from './MitumbaModal'
import { StatusChip } from '../../data/StatusChip'
import { ActionBar } from '../../layout/ActionBar'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'

const meta: Meta<typeof MitumbaModal> = {
  title: 'Feedback/MitumbaModal/Drawer, tall sheet and split',
  component: MitumbaModal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof MitumbaModal>

function Card({ children }: { children: React.ReactNode }) {
  return <Box sx={{ p: '16px 18px', borderRadius: '18px', bgcolor: '#fff', border: '1px solid #EAEAE7', fontSize: 14 }}>{children}</Box>
}

/** The payout drawer: a status chip, the payout and its journey. */
export const PayoutDrawer: Story = {
  args: {
    open: true,
    onClose: () => undefined,
    presentation: 'drawer',
    hideTitle: true,
    ariaLabel: 'Payout of KES 1,270',
    headerContent: <StatusChip label="Sent" tone="done" />,
    title: 'Payout',
    children: (
      <>
        <Box sx={{ fontFamily: 'Manrope, sans-serif', fontSize: 17, fontWeight: 800 }}>KES 1,270 for MB-48166</Box>
        <Card>Paid by Peter, Thu 3 Dec</Card>
        <Card>Released by Mitumba, Fri 11 Dec</Card>
      </>
    ),
  },
}

export const DrawerWithTitle: Story = {
  args: { ...PayoutDrawer.args, hideTitle: false, headerContent: undefined, title: 'Payout details', drawerWidth: 520 },
}

/** Below 600 px the drawer is the sheet. */
export const DrawerOnPhone: Story = {
  args: PayoutDrawer.args,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}

/** An order over the board on a phone: no title row, the page background, the actions fixed at the bottom. */
export const OrderSheet: Story = {
  args: {
    open: true,
    onClose: () => undefined,
    presentation: 'tallSheet',
    hideTitle: true,
    surface: 'background',
    ariaLabel: 'Order MB-48166',
    title: 'Order',
    children: (
      <>
        <Card>Confirm it is available</Card>
        <Card>You will receive KES 1,270</Card>
        <Card>Achieng, Kisumu</Card>
      </>
    ),
    actions: (
      <ActionBar
        position="absolute"
        layout="phone"
        start={<MitumbaPrimaryButton variant="outline" height={48} label="I cannot sell it" />}
        end={<MitumbaPrimaryButton variant="greenDark" height={48} startIcon="check_circle" label="Confirm" />}
      />
    ),
  },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}

export const TallSheetWithTitle: Story = {
  args: { ...OrderSheet.args, hideTitle: false, surface: 'white', title: 'Order MB-48166', actions: undefined },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}

const threads = (
  <Box sx={{ display: 'grid' }}>
    {['Achieng O.', 'Brian K.', 'Mercy W.'].map((n) => (
      <Box key={n} sx={{ p: '14px 18px', borderBottom: '1px solid #EAEAE7', fontSize: 14, fontWeight: 700 }}>{n}</Box>
    ))}
  </Box>
)

/** All threads: 880 x 560 with a 360 px list. */
export const AllThreadsDialog: Story = {
  args: {
    open: true,
    onClose: () => undefined,
    presentation: 'split',
    title: 'All threads',
    ariaLabel: 'All threads',
    split: { width: 880, height: 560, startWidth: 360, start: threads, end: <Box sx={{ p: 3 }}>A preview of the chosen thread.</Box> },
  },
}

/** The saved-replies manager: 820 x 560 with a 320 px list. */
export const ManageDialog: Story = {
  args: {
    ...AllThreadsDialog.args,
    title: 'Saved replies',
    ariaLabel: 'Saved replies',
    split: { width: 820, height: 560, startWidth: 320, start: threads, end: <Box sx={{ p: 3 }}>An editor for the chosen reply.</Box> },
  },
}

/** Below 900 px the dialog is full screen with the panes stacked. */
export const SplitFallback: Story = {
  args: AllThreadsDialog.args,
  parameters: { viewport: { defaultViewport: 'tablet' } },
}
