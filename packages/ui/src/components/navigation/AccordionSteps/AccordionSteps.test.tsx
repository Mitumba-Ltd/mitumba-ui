// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { AccordionSteps } from './AccordionSteps'
import type { AccordionStep, AccordionStepsProps } from './AccordionSteps.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const steps: AccordionStep[] = [
  { id: 'business', title: 'Business', status: 'done', summary: 'Registered business' },
  { id: 'store', title: 'Store', status: 'done', summary: 'Sells bales' },
  { id: 'depot', title: 'Depot', status: 'done', summary: 'Gikomba main depot · Gikomba, Nairobi' },
  { id: 'proof', title: 'Proof of stock', status: 'open' },
  { id: 'agree', title: 'Agree and submit', status: 'todo' },
]

function ui(over: Partial<AccordionStepsProps> = {}) {
  return (
    <MitumbaThemeProvider>
      <AccordionSteps
        eyebrow="Apply to sell bales"
        steps={over.steps ?? steps}
        editLabel="Edit"
        addLabel="Add"
        moreDoneLabel={(n) => `${n} more done`}
        onEdit={over.onEdit ?? vi.fn()}
        collapseDoneAt={over.collapseDoneAt}
        headingLevel={over.headingLevel}
      >
        <button type="button">Save and continue</button>
      </AccordionSteps>
    </MitumbaThemeProvider>
  )
}

describe('AccordionSteps', () => {
  it('is an ordered list with the eyebrow above', () => {
    render(ui())
    expect(screen.getByText('Apply to sell bales')).toBeInTheDocument()
    expect(screen.getByRole('list').tagName).toBe('OL')
  })

  it('folds done parts into "N more done" at the threshold, above the last done row', () => {
    render(ui())
    expect(screen.getByText('2 more done')).toBeInTheDocument()
    expect(screen.queryByText('Business')).not.toBeInTheDocument()
    expect(screen.queryByText('Store')).not.toBeInTheDocument()
    expect(screen.getByText('Depot')).toBeInTheDocument()
    const items = screen.getAllByRole('listitem')
    expect(items[0]).toHaveTextContent('2 more done')
    expect(items[1]).toHaveTextContent('Depot')
  })

  it('does not fold below the threshold', () => {
    render(ui({ steps: steps.map((s) => (s.id === 'depot' ? { ...s, status: 'todo' as const } : s)) }))
    expect(screen.queryByText(/more done/)).not.toBeInTheDocument()
    expect(screen.getByText('Business')).toBeInTheDocument()
    expect(screen.getByText('Store')).toBeInTheDocument()
  })

  it('folds at a custom collapseDoneAt', () => {
    render(ui({ collapseDoneAt: 2, steps: steps.map((s) => (s.id === 'depot' ? { ...s, status: 'todo' as const } : s)) }))
    expect(screen.getByText('1 more done')).toBeInTheDocument()
    expect(screen.queryByText('Business')).not.toBeInTheDocument()
  })

  it('never folds a done part that has a problem', () => {
    render(ui({ steps: steps.map((s) => (s.id === 'business' ? { ...s, problem: 'Add your registration number' } : s)) }))
    expect(screen.getByText('Business')).toBeInTheDocument()
    expect(screen.getByText('1 more done')).toBeInTheDocument()
  })

  it('calls onEdit with the id from Edit, and names the link after its part', () => {
    const onEdit = vi.fn()
    render(ui({ onEdit }))
    fireEvent.click(screen.getByRole('button', { name: 'Edit Depot' }))
    expect(onEdit).toHaveBeenCalledWith('depot')
  })

  it('shows Add and the problem for a done part with a problem, and calls onEdit', () => {
    const onEdit = vi.fn()
    render(ui({ onEdit, steps: [{ id: 'proof', title: 'Proof of stock', status: 'done', problem: 'Photos are blurred' }, { id: 'agree', title: 'Agree and submit', status: 'open' }] }))
    expect(screen.getByText(/Photos are blurred/)).toHaveStyle({ color: tokens.colors.errorDark })
    fireEvent.click(screen.getByRole('button', { name: 'Add Proof of stock' }))
    expect(onEdit).toHaveBeenCalledWith('proof')
    expect(screen.getByText('error')).toHaveStyle({ color: tokens.colors.errorDark })
  })

  it('says the status in text for each row', () => {
    render(ui())
    expect(screen.getByText(/^Done\./)).toBeInTheDocument()
    expect(screen.getByText(/^To do\./)).toBeInTheDocument()
  })

  it('says "Needs attention" for a row with a problem', () => {
    render(ui({ steps: [{ id: 'a', title: 'A', status: 'done', problem: 'Fix it' }, { id: 'b', title: 'B', status: 'open' }] }))
    expect(screen.getByText(/^Needs attention\./)).toBeInTheDocument()
  })

  it('shows the open part with its number, a heading and the children', () => {
    render(ui())
    const heading = screen.getByRole('heading', { level: 2, name: 'Proof of stock' })
    expect(heading).toBeInTheDocument()
    expect(screen.getByText('4')).toHaveStyle({ width: '28px', backgroundColor: tokens.colors.greenDark })
    expect(screen.getByRole('button', { name: 'Save and continue' })).toBeInTheDocument()
  })

  it('uses the heading level the page asks for', () => {
    render(ui({ headingLevel: 3 }))
    expect(screen.getByRole('heading', { level: 3, name: 'Proof of stock' })).toBeInTheDocument()
  })

  it('draws the to-do row with its number and a divider border', () => {
    render(ui())
    const row = screen.getByText('Agree and submit').closest('li') as HTMLElement
    expect(row).toHaveStyle({ borderRadius: `${tokens.radius.control}px`, borderStyle: 'solid', borderColor: tokens.colors.divider })
    expect(within(row).getByText('5')).toHaveStyle({ width: '26px' })
  })

  it('draws the done row on the background fill', () => {
    render(ui())
    expect(screen.getByText('Depot').closest('li')).toHaveStyle({ backgroundColor: tokens.colors.background, borderRadius: `${tokens.radius.control}px` })
  })

  it('moves focus to the heading of the part that opens, not on first render', () => {
    function Host() {
      const [open, setOpen] = useState('proof')
      const list: AccordionStep[] = [
        { id: 'depot', title: 'Depot', status: open === 'depot' ? 'open' : 'done', summary: 'Gikomba' },
        { id: 'proof', title: 'Proof of stock', status: open === 'proof' ? 'open' : 'done', summary: '4 photos' },
      ]
      return (
        <MitumbaThemeProvider>
          <AccordionSteps steps={list} editLabel="Edit" onEdit={setOpen}>
            <span>fields</span>
          </AccordionSteps>
        </MitumbaThemeProvider>
      )
    }
    render(<Host />)
    expect(screen.getByRole('heading', { name: 'Proof of stock' })).not.toHaveFocus()
    fireEvent.click(screen.getByRole('button', { name: 'Edit Depot' }))
    expect(screen.getByRole('heading', { name: 'Depot' })).toHaveFocus()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('AccordionSteps cards look', () => {
  it('draws done steps with a plain Change link and the open step content', () => {
    const onEdit = vi.fn()
    render(<MitumbaThemeProvider><AccordionSteps look="cards" steps={[{ id: 'a', title: 'Address', status: 'done', summary: 'Home' }, { id: 'd', title: 'Delivery', status: 'open' }]} editLabel="Change" onEdit={onEdit}><p>fields</p></AccordionSteps></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Change Address' })); expect(onEdit).toHaveBeenCalledWith('a')
    expect(screen.getByText('fields')).toBeInTheDocument()
  })
})
