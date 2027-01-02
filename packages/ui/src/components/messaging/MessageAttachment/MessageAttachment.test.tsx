// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { AttachmentBubble, AttachmentComposerControl, AttachmentViewer } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)

describe('AttachmentBubble', () => {
  it('uploading: shows a determinate progress bar and a cancel button', () => {
    const onCancel = vi.fn()
    wrap(<AttachmentBubble state="uploading" fileName="a.pdf" progress={42} onCancel={onCancel} />)
    expect(screen.getByRole('progressbar', { name: 'a.pdf' })).toHaveAttribute('aria-valuenow', '42')
    expect(screen.getByText('Uploading 42%')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('processing: a neutral checking line, no download', () => {
    wrap(<AttachmentBubble state="processing" fileName="a.pdf" downloadUrl="/d" />)
    expect(screen.getByText('Checking this file…')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('ready file: a download link to the ticketed address', () => {
    wrap(<AttachmentBubble state="ready" fileName="a.pdf" sizeLabel="1 MB" downloadUrl="/ticket/1" />)
    expect(screen.getByRole('link', { name: 'Download: a.pdf' })).toHaveAttribute('href', '/ticket/1')
    expect(screen.getByText('1 MB')).toBeInTheDocument()
  })

  it('ready image: the thumbnail opens the viewer', () => {
    const onOpen = vi.fn()
    wrap(<AttachmentBubble state="ready" fileName="d.jpg" thumbnailUrl="/t.jpg" onOpen={onOpen} />)
    fireEvent.click(screen.getByRole('button', { name: 'Open image: d.jpg' }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it('ready image that fails to load falls back to the file chip', () => {
    wrap(<AttachmentBubble state="ready" fileName="d.jpg" thumbnailUrl="/bad.jpg" downloadUrl="/d" />)
    fireEvent.error(screen.getByAltText('d.jpg'))
    expect(screen.queryByAltText('d.jpg')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download: d.jpg' })).toBeInTheDocument()
  })

  it('blocked and expired are calm terminal states with no actions', () => {
    const { unmount } = wrap(<AttachmentBubble state="blocked" fileName="x.exe" downloadUrl="/d" />)
    expect(screen.getByText("This file couldn't be shared.")).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    unmount()
    wrap(<AttachmentBubble state="expired" fileName="x.pdf" />)
    expect(screen.getByText('This file is no longer available.')).toBeInTheDocument()
  })

  it('failed: offers Try again', () => {
    const onRetry = vi.fn()
    wrap(<AttachmentBubble state="failed" fileName="a.pdf" onRetry={onRetry} />)
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('takes translated labels', () => {
    wrap(<AttachmentBubble state="processing" fileName="a.pdf" labels={{ processing: 'Tunakagua faili…' }} />)
    expect(screen.getByText('Tunakagua faili…')).toBeInTheDocument()
  })

  it('has no axe violations in any state', async () => {
    const { container } = wrap(<div><AttachmentBubble state="ready" fileName="a.pdf" downloadUrl="/d" /><AttachmentBubble state="uploading" fileName="b.pdf" progress={10} onCancel={() => {}} /></div>)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('AttachmentComposerControl', () => {
  const props = { accept: ['image/png', 'application/pdf'], maxBytes: 1000, maxLabel: '1 KB', onSelect: vi.fn(), onRemove: vi.fn() }
  const file = (name: string, type: string, size: number) => new File([new Uint8Array(size)], name, { type })
  const pick = (f: File) => fireEvent.change(screen.getByTestId('attachment-input'), { target: { files: [f] } })

  it('draws nothing when the capability is off', () => {
    const { container } = wrap(<AttachmentComposerControl {...props} enabled={false} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('passes a valid file on', () => {
    const onSelect = vi.fn()
    wrap(<AttachmentComposerControl {...props} onSelect={onSelect} />)
    const f = file('a.png', 'image/png', 10)
    pick(f)
    expect(onSelect).toHaveBeenCalledWith(f)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('rejects a file that is too large, with the limit in the message', () => {
    const onSelect = vi.fn()
    wrap(<AttachmentComposerControl {...props} onSelect={onSelect} />)
    pick(file('a.png', 'image/png', 5000))
    expect(onSelect).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('That file is too large. The limit is 1 KB.')
  })

  it('rejects a type that is not accepted', () => {
    const onSelect = vi.fn()
    wrap(<AttachmentComposerControl {...props} onSelect={onSelect} />)
    pick(file('a.exe', 'application/x-msdownload', 10))
    expect(onSelect).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent("That type of file can't be sent.")
  })

  it('shows the chosen file with a remove button', () => {
    const onRemove = vi.fn()
    wrap(<AttachmentComposerControl {...props} selected={{ name: 'a.png', sizeLabel: '2 KB' }} onRemove={onRemove} />)
    expect(screen.getByTestId('attachment-chip')).toHaveTextContent('a.png')
    fireEvent.click(screen.getByRole('button', { name: 'Remove file: a.png' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it('disables the attach button when disabled', () => {
    wrap(<AttachmentComposerControl {...props} disabled />)
    expect(screen.getByRole('button', { name: 'Attach a file' })).toBeDisabled()
  })
})

describe('AttachmentViewer', () => {
  it('shows the image and closes with the button and with Escape', () => {
    const onClose = vi.fn()
    wrap(<AttachmentViewer open imageUrl="/full.jpg" alt="dress.jpg" onClose={onClose} />)
    expect(screen.getByAltText('dress.jpg')).toHaveAttribute('src', '/full.jpg')
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('draws nothing when closed', () => {
    wrap(<AttachmentViewer open={false} imageUrl="/full.jpg" alt="dress.jpg" onClose={() => {}} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
