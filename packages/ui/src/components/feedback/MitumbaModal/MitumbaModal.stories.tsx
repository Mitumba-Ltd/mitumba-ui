import type { Meta, StoryObj } from '@storybook/react'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton/MitumbaPrimaryButton'
import { MitumbaModal } from './MitumbaModal'

const meta: Meta<typeof MitumbaModal> = {
  title: 'Feedback/MitumbaModal',
  component: MitumbaModal,
  tags: ['autodocs'],
}

export default meta
export type Story = StoryObj<typeof MitumbaModal>

export const Default: Story = {
  args: {
    open: false,
    title: 'Confirm Action',
    children: <Typography>Are you sure you want to proceed with this action?</Typography>,
  },
}

export const WithActions: Story = {
  args: {
    open: false,
    title: 'Delete Item',
    children: (
      <Typography>Are you sure you want to delete this item? This action cannot be undone.</Typography>
    ),
    actions: (
      <>
        <Button>Cancel</Button>
        <Button variant="contained" color="error">Delete</Button>
      </>
    ),
  },
}

const field = <Typography>Legal name, county and phone go here.</Typography>
const pill = <MitumbaPrimaryButton variant="greenDark" height={48} fullWidth label="Save and continue" />

/** A bottom sheet at every width: handle, title with close, body, full-width actions. */
export const Sheet: Story = {
  args: { open: true, presentation: 'sheet', title: 'About you', closeLabel: 'Close', children: field, actions: pill },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** Below 900 px a sheet, from there up the centred dialog. */
export const SheetAuto: Story = { args: { ...Sheet.args, presentation: 'auto' }, parameters: Sheet.parameters }

/** The payout and identity sheets: 20 px under the content, the page dimmed at 42% over Home. */
export const SheetRoomyOverHome: Story = { args: { ...Sheet.args, roomy: true, scrimOpacity: 0.42 }, parameters: Sheet.parameters }

export const SheetWithSubtitle: Story = { args: { ...Sheet.args, subtitle: 'Saved as you go.' }, parameters: Sheet.parameters }

export const SheetLoading: Story = { args: { ...Sheet.args, loading: true }, parameters: Sheet.parameters }

export const SheetLongContent: Story = {
  args: { ...Sheet.args, children: <Typography>{'Long content scrolls inside the sheet. '.repeat(120)}</Typography> },
  parameters: Sheet.parameters,
}

/** The sheet that opens from a task row on the chosen "Open your shop" screen (375 px). */
export const ChosenShopTaskSheet: Story = {
  args: { ...Sheet.args, title: 'Your shop', children: <Typography>Shop name and link go here.</Typography>, actions: <MitumbaPrimaryButton variant="greenDark" height={48} fullWidth label="Save" /> },
  parameters: Sheet.parameters,
}
/** Compared 1:1 with the shell's phone sheets (market chooser, account menu): same handle, corners, title row and close button. */
export const ChosenShellPhoneSheet: Story = {
  args: { ...Sheet.args, title: 'Choose your market', children: <Typography>Prices, delivery and payment follow your market.</Typography> },
  parameters: Sheet.parameters,
}
