// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaTabs } from './MitumbaTabs'
import type { MitumbaTabsProps } from './MitumbaTabs.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const tabs = [
  { label: 'All', value: 'all', count: 51 },
  { label: 'Drafts', value: 'drafts', count: 3 },
  { label: 'Removed', value: 'removed', count: 0 },
  { label: 'Archive', value: 'archive' },
]

function Harness({ variant = 'console', onChange }: { variant?: MitumbaTabsProps['variant']; onChange?: (v: string | number) => void }) {
  const [value, setValue] = useState<string | number>('all')
  return (
    <MitumbaThemeProvider>
      <MitumbaTabs variant={variant} tabs={tabs} value={value} onChange={(v) => { setValue(v); onChange?.(v) }} />
    </MitumbaThemeProvider>
  )
}

describe('MitumbaTabs console', () => {
  it('puts counts in the accessible name, shows 0 and shows nothing for a missing count', () => {
    render(<Harness />)
    expect(screen.getByRole('tab', { name: 'All, 51' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Drafts, 3' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Removed, 0' })).toHaveTextContent('Removed0')
    expect(screen.getByRole('tab', { name: 'Archive' })).toHaveTextContent(/^Archive$/)
  })

  it('draws the selected tab bold in greenDark and the others 600 in textSecondary, 44 px high', () => {
    render(<Harness />)
    const all = screen.getByRole('tab', { name: 'All, 51' })
    expect(all).toHaveStyle({ color: colors.greenDark, fontWeight: '700', height: '44px', fontSize: '14px' })
    expect(screen.getByRole('tab', { name: 'Drafts, 3' })).toHaveStyle({ color: colors.textSecondary, fontWeight: '600' })
  })

  it('changes on click and with the arrow keys', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    fireEvent.click(screen.getByRole('tab', { name: 'Drafts, 3' }))
    expect(onChange).toHaveBeenLastCalledWith('drafts')
    const drafts = screen.getByRole('tab', { name: 'Drafts, 3' })
    drafts.focus()
    fireEvent.keyDown(drafts, { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'Removed, 0' })).toHaveFocus()
  })

  it('leaves the primary and secondary looks unchanged', () => {
    const { unmount } = render(<Harness variant="primary" />)
    expect(screen.getByRole('tab', { name: 'All, 51' })).toHaveStyle({ color: colors.white, backgroundColor: colors.green })
    unmount()
    render(<Harness variant="secondary" />)
    expect(screen.getByRole('tab', { name: 'All, 51' })).toHaveStyle({ color: colors.green, backgroundColor: 'rgba(0, 0, 0, 0)' })
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
