// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { FoldedRow, SetAsideList } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)

describe('FoldedRow', () => {
  it('is folded with a one-line summary and an aria-expanded button', () => {
    wrap(<FoldedRow title="Saved for later" count={2} summary="Denim jacket and 1 more"><p>The saved lines</p></FoldedRow>)
    const button = screen.getByRole('button', { name: /Saved for later \(2\)/ })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Denim jacket and 1 more')).toBeInTheDocument()
    expect(screen.queryByText('The saved lines')).toBeNull()
  })
  it('unfolds to the saved lines and folds again', () => {
    wrap(<FoldedRow title="Saved for later"><p>The saved lines</p></FoldedRow>)
    const button = screen.getByRole('button', { name: 'Saved for later' })
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('The saved lines')).toBeInTheDocument()
    fireEvent.click(button)
    expect(screen.queryByText('The saved lines')).toBeNull()
  })
  it('can start open and has no axe violations', async () => {
    const { container } = wrap(<FoldedRow title="Saved for later" defaultOpen><p>The saved lines</p></FoldedRow>)
    expect(screen.getByText('The saved lines')).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('SetAsideList', () => {
  const items = [
    { id: 'a', node: <div>Rust wrap dress</div>, reason: 'Sold out', tone: 'error' as const, action: { label: 'Find similar', onClick: vi.fn() } },
    { id: 'b', node: <div>Denim jacket</div>, reason: 'Only 1 left', tone: 'warning' as const },
  ]
  it('is a named section with every item, its reason as text and its tone', () => {
    wrap(<SetAsideList title="Cannot be ordered right now" items={items} />)
    const section = screen.getByRole('region', { name: 'Cannot be ordered right now' })
    const rows = within(section).getAllByRole('listitem')
    expect(rows).toHaveLength(2)
    expect(rows[0]).toHaveAttribute('data-tone', 'error')
    expect(rows[1]).toHaveAttribute('data-tone', 'warning')
    expect(within(rows[0]).getByText('Sold out')).toBeInTheDocument()
    expect(within(rows[1]).getByText('Only 1 left')).toBeInTheDocument()
  })
  it('calls the way on, and shows no button for an item without one', () => {
    wrap(<SetAsideList title="T" items={items} />)
    fireEvent.click(screen.getByRole('button', { name: 'Find similar' }))
    expect(items[0].action?.onClick).toHaveBeenCalled()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })
  it('renders nothing when empty', () => {
    const { container } = wrap(<SetAsideList title="T" items={[]} />)
    expect(container).toBeEmptyDOMElement()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<SetAsideList title="Cannot be ordered right now" items={items} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
