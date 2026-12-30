// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { ShellPanel } from './ShellPanel'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const phoneMatch = (matches: boolean) =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches, media: query, onchange: null, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {}, dispatchEvent: () => false,
  }))

function Harness({ onClose = () => {} }: { onClose?: () => void }) {
  const [el, setEl] = React.useState<HTMLElement | null>(null)
  return (
    <MitumbaThemeProvider>
      <button type="button" ref={setEl}>anchor</button>
      <ShellPanel open onClose={onClose} anchorEl={el} label="Saved items" width={380} closeLabel="Close panel">
        <p>content</p>
      </ShellPanel>
    </MitumbaThemeProvider>
  )
}

describe('ShellPanel', () => {
  it('is a labelled dialog popover on a laptop, with no close button', () => {
    phoneMatch(false)
    render(<Harness />)
    expect(screen.getByRole('dialog', { name: 'Saved items' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Close panel' })).toBeNull()
  })

  it('is a bottom sheet with a title and close button on a phone', () => {
    phoneMatch(true)
    const onClose = vi.fn()
    render(<Harness onClose={onClose} />)
    expect(screen.getByRole('dialog', { name: 'Saved items' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Saved items' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Close panel' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('closes on Escape', () => {
    phoneMatch(false)
    const onClose = vi.fn()
    render(<Harness onClose={onClose} />)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })
})
