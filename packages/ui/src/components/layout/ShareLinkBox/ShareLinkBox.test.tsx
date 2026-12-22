// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ShareLinkBox } from './ShareLinkBox'
import type { ShareLinkBoxProps } from './ShareLinkBox.types'

expect.extend(toHaveNoViolations)

const URL_TEXT = 'mitumba.example/s/kamau-threads'
const props: ShareLinkBoxProps = {
  label: "Your shop's link",
  url: URL_TEXT,
  copyLabel: 'Copy',
  shareLabel: 'Share',
  copiedAnnouncement: 'Link copied',
  onShare: () => {},
}
const wrap = (over: Partial<ShareLinkBoxProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <ShareLinkBox {...props} {...over} />
    </MitumbaThemeProvider>,
  )

function setClipboard(writeText: (t: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
}
function setShare(value: unknown) {
  Object.defineProperty(navigator, 'share', { value, configurable: true, writable: true })
}

afterEach(() => {
  cleanup()
  setShare(undefined)
})

describe('ShareLinkBox', () => {
  it('shows the label, the link as plain selectable text, and two buttons named by their text', () => {
    wrap()
    expect(screen.getByText("Your shop's link")).toBeInTheDocument()
    const link = screen.getByText(URL_TEXT)
    expect(link.tagName).toBe('SPAN')
    expect(link.closest('a,button')).toBeNull()
    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument()
  })

  it('draws the link at 15 px on a phone (16 px from 900 px up; jsdom has no media queries), weight 700, line height 1.3, breaking anywhere', () => {
    wrap()
    const style = getComputedStyle(screen.getByText(URL_TEXT))
    expect(style.fontSize).toBe('15px')
    expect(style.fontWeight).toBe('700')
    expect(style.lineHeight).toBe('1.3')
    expect(style.wordBreak).toBe('break-all')
  })

  it('draws the buttons 42 px high, with the copy and share icons', () => {
    wrap()
    expect(getComputedStyle(screen.getByRole('button', { name: 'Copy' })).height).toBe('42px')
    expect(screen.getByRole('button', { name: 'Copy' }).querySelector('[data-icon="content_copy"]')).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Share' }).querySelector('[data-icon="share"]')).not.toBeNull()
  })

  it('copies the address, calls onCopy and announces it in a polite live region', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setClipboard(writeText)
    const onCopy = vi.fn()
    wrap({ onCopy })
    const live = screen.getByRole('status')
    expect(live).toHaveAttribute('aria-live', 'polite')
    expect(live).toBeEmptyDOMElement()
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }))
    await waitFor(() => expect(live).toHaveTextContent('Link copied'))
    expect(writeText).toHaveBeenCalledWith(URL_TEXT)
    expect(onCopy).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument()
  })

  it('selects the text when the clipboard is blocked, and does not call onCopy', async () => {
    setClipboard(() => Promise.reject(new Error('blocked')))
    const onCopy = vi.fn()
    wrap({ onCopy })
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }))
    await waitFor(() => expect(window.getSelection()?.toString()).toBe(URL_TEXT))
    expect(onCopy).not.toHaveBeenCalled()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('calls onShare on Share', () => {
    const onShare = vi.fn()
    wrap({ onShare })
    fireEvent.click(screen.getByRole('button', { name: 'Share' }))
    expect(onShare).toHaveBeenCalledTimes(1)
  })

  it('hides Share when there is no handler and no system share', () => {
    wrap({ onShare: undefined })
    expect(screen.queryByRole('button', { name: 'Share' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument()
  })

  it('uses the system share sheet when there is no handler but navigator.share exists', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    setShare(share)
    wrap({ onShare: undefined })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Share' }))
    })
    expect(share).toHaveBeenCalledWith({ url: URL_TEXT })
  })

  it('keeps the buttons reachable by keyboard, in order', () => {
    wrap()
    const copy = screen.getByRole('button', { name: 'Copy' })
    const share = screen.getByRole('button', { name: 'Share' })
    copy.focus()
    expect(copy).toHaveFocus()
    share.focus()
    expect(share).toHaveFocus()
    expect(copy.compareDocumentPosition(share)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap()
    expect(await axe(container)).toHaveNoViolations()
  })
})