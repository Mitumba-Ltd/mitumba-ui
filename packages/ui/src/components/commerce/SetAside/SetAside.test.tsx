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

describe('marketplace looks', () => {
  it('FoldedRow folded: a 3-line header with an icon, the count and a stack of photos; unfolds to the lines', () => {
    wrap(<FoldedRow look="marketplace" title="Saved for later" count={2} photos={[{ url: 'https://placehold.co/1' }, { url: 'https://placehold.co/2' }]}><p>The saved lines</p></FoldedRow>)
    const button = screen.getByRole('button', { name: /Saved for later \(2\)/ })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button.querySelectorAll('img')).toHaveLength(2)
    fireEvent.click(button)
    expect(screen.getByText('The saved lines')).toBeInTheDocument()
    expect(button.querySelectorAll('img')).toHaveLength(0)
  })
  it('SetAsideList: count in the title, Save all for later fires, each row has a pill, a message and an action, no stepper', () => {
    const onSaveAll = vi.fn()
    const onRemove = vi.fn()
    wrap(<SetAsideList look="marketplace" title="Can't order right now" onSaveAll={onSaveAll} items={[
      { id: 'a', tone: 'error', reason: 'Sold out', line: { imageUrl: 'https://placehold.co/1', title: 'Jeans', priceLabel: 'KSh 1,100', message: 'Sold to another buyer.' }, action: { label: 'Remove', onClick: onRemove } },
      { id: 'b', tone: 'warning', reason: 'Only 1 left', line: { imageUrl: 'https://placehold.co/2', title: 'Jacket', priceLabel: 'KSh 4,400' } },
    ]} />)
    expect(screen.getByRole('heading', { name: "Can't order right now (2)" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Save all for later' }))
    expect(onSaveAll).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Sold out')).toBeInTheDocument()
    expect(screen.getByText('Sold to another buyer.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('spinbutton')).toBeNull()
  })
  it('SetAsideList without onSaveAll draws no Save all control', () => {
    wrap(<SetAsideList look="marketplace" title="Cannot order" items={[{ id: 'a', tone: 'error', reason: 'Sold out', line: { imageUrl: 'x', title: 'J', priceLabel: '1' } }]} />)
    expect(screen.queryByText('Save all for later')).toBeNull()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<div><FoldedRow look="marketplace" title="Saved for later" count={1} photos={[{ url: 'https://placehold.co/1' }]}><p>x</p></FoldedRow><SetAsideList look="marketplace" title="Cannot order" onSaveAll={() => {}} items={[{ id: 'a', tone: 'error', reason: 'Sold out', line: { imageUrl: 'x', title: 'J', priceLabel: '1', message: 'm' }, action: { label: 'Remove', onClick: () => {} } }]} /></div>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
