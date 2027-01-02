import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { AttachmentBubble, AttachmentComposerControl, AttachmentViewer } from '.'

const meta: Meta<typeof AttachmentBubble> = { title: 'Messaging/MessageAttachment', component: AttachmentBubble, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof AttachmentBubble>

const photo = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#C9B8A6"/></svg>')}`

export const Uploading: Story = { args: { state: 'uploading', fileName: 'receipt.pdf', sizeLabel: '1.2 MB', progress: 42, onCancel: () => {} } }
export const Processing: Story = { args: { state: 'processing', fileName: 'receipt.pdf', sizeLabel: '1.2 MB' } }
export const ReadyFile: Story = { args: { state: 'ready', fileName: 'receipt.pdf', sizeLabel: '1.2 MB', downloadUrl: '#' } }
export const ReadyImage: Story = { args: { state: 'ready', fileName: 'dress.jpg', sizeLabel: '860 KB', thumbnailUrl: photo, downloadUrl: '#', onOpen: () => {} } }
export const ImageFailedToLoad: Story = { args: { state: 'ready', fileName: 'dress.jpg', sizeLabel: '860 KB', thumbnailUrl: 'https://invalid.invalid/x.jpg', downloadUrl: '#' } }
export const Blocked: Story = { args: { state: 'blocked', fileName: 'invoice.exe' } }
export const Expired: Story = { args: { state: 'expired', fileName: 'receipt.pdf' } }
export const Failed: Story = { args: { state: 'failed', fileName: 'receipt.pdf', sizeLabel: '1.2 MB', onRetry: () => {} } }
export const Mine: Story = { args: { state: 'ready', fileName: 'receipt.pdf', sizeLabel: '1.2 MB', downloadUrl: '#', mine: true } }

function ComposerDemo() {
  const [file, setFile] = useState<{ name: string; sizeLabel?: string } | null>(null)
  return (
    <Box sx={{ width: 343 }}>
      <AttachmentComposerControl accept={['image/jpeg', 'image/png', 'application/pdf']} maxBytes={10 * 1024 * 1024} maxLabel="10 MB" selected={file} onSelect={(f) => setFile({ name: f.name, sizeLabel: `${Math.round(f.size / 1024)} KB` })} onRemove={() => setFile(null)} />
    </Box>
  )
}
export const Composer: StoryObj<typeof AttachmentComposerControl> = { render: () => <ComposerDemo /> }

function ViewerDemo() {
  const [open, setOpen] = useState(true)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Open</button>
      <AttachmentViewer open={open} imageUrl={photo} alt="dress.jpg" downloadUrl="#" onClose={() => setOpen(false)} />
    </>
  )
}
export const Viewer: StoryObj<typeof AttachmentViewer> = { render: () => <ViewerDemo /> }
