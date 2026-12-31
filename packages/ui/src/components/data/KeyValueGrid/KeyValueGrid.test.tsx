// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as entry from '../../../index'
import { KeyValueGrid } from './KeyValueGrid'
import type { KeyValueGridProps } from './KeyValueGrid.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const items: KeyValueGridProps['items'] = [
  { label: 'Quantity', value: '40 pieces' },
  { label: 'Needed by', value: 'Fri 18 Dec' },
  { label: 'Deliver to', value: 'Nairobi' },
]

const ui = (props: Partial<KeyValueGridProps> = {}) => (
  <MitumbaThemeProvider>
    <KeyValueGrid items={items} {...props} />
  </MitumbaThemeProvider>
)

describe('KeyValueGrid', () => {
  it('is exported from the package entry', () => {
    expect(typeof (entry as Record<string, unknown>).KeyValueGrid).toBe('function')
  })

  it('is a description list with a term and a definition per fact, in order', () => {
    const { container } = render(ui())
    expect(container.querySelector('dl')).not.toBeNull()
    expect(screen.getAllByRole('term').map((t) => t.textContent)).toEqual(['Quantity', 'Needed by', 'Deliver to'])
    expect(screen.getAllByRole('definition').map((d) => d.textContent)).toEqual(['40 pieces', 'Fri 18 Dec', 'Nairobi'])
  })

  it('draws one column per item by default, two for tiles, or the given number', () => {
    const { rerender } = render(ui({ stackOnPhone: false }))
    expect(document.querySelector('dl')).toHaveStyle({ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' })
    rerender(ui({ look: 'tiles', stackOnPhone: false }))
    expect(document.querySelector('dl')).toHaveStyle({ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' })
    rerender(ui({ columns: 4, stackOnPhone: false }))
    expect(document.querySelector('dl')).toHaveStyle({ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' })
  })

  it('stacks to one column on a phone unless told not to', () => {
    const css = (stack: boolean) => {
      cleanup()
      render(ui({ stackOnPhone: stack }))
      return Array.from(document.querySelectorAll('style')).map((s) => s.textContent).join('')
    }
    expect(css(true)).toMatch(/grid-template-columns:\s*1fr/)
  })

  it('spells a code out for assistive tech', () => {
    render(ui({ look: 'tiles', items: [{ label: 'Collection code', value: 'K7Q-482', emphasis: 'code' }] }))
    expect(screen.getByRole('img', { name: 'K 7 Q 4 8 2' })).toHaveTextContent('K7Q-482')
  })

  it('shows a detail line under a tile value', () => {
    render(ui({ look: 'tiles', items: [{ label: 'Depot', value: 'Stall 112', detail: 'Mon to Sat' }] }))
    expect(screen.getByText('Mon to Sat')).toBeInTheDocument()
    expect(screen.getByRole('definition')).toHaveTextContent('Stall 112Mon to Sat')
  })

  it.each(['columns', 'tiles'] as const)('has no accessibility violations in the %s look', async (look) => {
    const { container } = render(ui({ look, items: [...items, { label: 'Code', value: 'K7Q-482', emphasis: 'code' }] }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it('icon-tiles look: an icon, the label and the value in each tile', () => {
    render(<KeyValueGrid look="icon-tiles" items={[{ label: 'Weight', value: '50 kg', icon: <span data-testid="icon">i</span> }, { label: 'Lot', value: 'GB-2201' }]} />)
    expect(screen.getByText('Weight').tagName).toBe('DT')
    expect(screen.getByText('50 kg').tagName).toBe('DD')
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('GB-2201')).toBeInTheDocument()
  })
})
