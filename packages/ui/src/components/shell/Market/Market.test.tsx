// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MarketChooser, MarketPill, MarketSettingsCard, TravellingBanner } from '.'
import type { MarketChooserProps } from '.'
import { chooserLabels, kenya, markets, testland } from './Market.fixtures'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })
const ui = (node: React.ReactElement) => <MitumbaThemeProvider>{node}</MitumbaThemeProvider>

function Chooser(props: Partial<MarketChooserProps>) {
  const [el, setEl] = React.useState<HTMLElement | null>(null)
  return ui(
    <>
      <button type="button" ref={setEl}>pill</button>
      <MarketChooser open onClose={() => {}} anchorEl={el} markets={markets} currentCode="KE" onSelect={() => {}} labels={chooserLabels} {...props} />
    </>,
  )
}

describe('MarketPill', () => {
  it('is a dialog-opening button showing the market, and calls onClick', () => {
    const onClick = vi.fn()
    render(ui(<MarketPill market={kenya} label="Kenya · KSh" onClick={onClick} />))
    const pill = screen.getByRole('button', { name: 'Kenya' })
    expect(pill).toHaveAttribute('aria-haspopup', 'dialog')
    expect(pill).toHaveAttribute('aria-expanded', 'false')
    expect(pill).toHaveTextContent('Kenya · KSh')
    fireEvent.click(pill)
    expect(onClick).toHaveBeenCalled()
  })

  it('shows the code when compact, and aria-expanded when open', () => {
    render(ui(<MarketPill market={kenya} compact open onClick={() => {}} />))
    expect(screen.getByRole('button', { name: 'Kenya' })).toHaveTextContent('KE')
    expect(screen.getByRole('button', { name: 'Kenya' })).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('MarketChooser', () => {
  it('lists every market in a listbox, marks the current one and the one that is not orderable', () => {
    render(<Chooser />)
    const list = screen.getByRole('listbox', { name: 'Choose your market' })
    const options = within(list).getAllByRole('option')
    expect(options).toHaveLength(3)
    expect(options[0]).toHaveAttribute('aria-selected', 'true')
    expect(options[2]).toHaveTextContent('Not orderable')
    expect(options[0]).toHaveTextContent('Current market')
  })

  it('selects with a click and with Enter', () => {
    const onSelect = vi.fn()
    render(<Chooser onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('option', { name: /Testland/ }))
    expect(onSelect).toHaveBeenCalledWith('XX')
    fireEvent.keyDown(screen.getByRole('option', { name: /Kenya/ }), { key: 'Enter' })
    expect(onSelect).toHaveBeenLastCalledWith('KE')
  })

  it('moves between options with the arrow keys, Home and End', () => {
    render(<Chooser />)
    const [first, second, third] = screen.getAllByRole('option')
    first.focus()
    fireEvent.keyDown(first, { key: 'ArrowDown' })
    expect(second).toHaveFocus()
    fireEvent.keyDown(second, { key: 'End' })
    expect(third).toHaveFocus()
    fireEvent.keyDown(third, { key: 'ArrowUp' })
    expect(second).toHaveFocus()
    fireEvent.keyDown(second, { key: 'Home' })
    expect(first).toHaveFocus()
  })

  it('searches by name or code and says when nothing matches', () => {
    render(<Chooser searchable />)
    const field = screen.getByRole('searchbox', { name: 'Search markets' })
    fireEvent.change(field, { target: { value: 'test' } })
    expect(screen.getAllByRole('option')).toHaveLength(1)
    fireEvent.change(field, { target: { value: 'zzz' } })
    expect(screen.queryAllByRole('option')).toHaveLength(0)
    expect(screen.getByRole('status')).toHaveTextContent('No market matches')
  })

  it('shows the footer note', () => {
    render(<Chooser note="Prices follow your market." />)
    expect(screen.getByText('Prices follow your market.')).toBeInTheDocument()
  })

  it('puts the note under the title, before the list, with notePlacement="header"', () => {
    render(<Chooser note="Prices follow your market." notePlacement="header" searchable />)
    const note = screen.getByText('Prices follow your market.')
    const list = screen.getByRole('listbox')
    expect(note.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(note.compareDocumentPosition(screen.getByRole('searchbox')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Choose your market' }).compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-describedby', note.id)
  })

  it('keeps the note after the list by default, and still describes the dialog', () => {
    render(<Chooser note="Prices follow your market." />)
    const note = screen.getByText('Prices follow your market.')
    expect(screen.getByRole('listbox').compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-describedby', note.id)
  })

  it('moves the close control into the title row on a sheet with notePlacement="header"', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: true, media: query, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {} }))
    const onClose = vi.fn()
    render(<Chooser onClose={onClose} note="Prices follow your market." notePlacement="header" />)
    const close = screen.getByRole('button', { name: 'Close' })
    expect(screen.getAllByRole('button', { name: 'Close' })).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Choose your market' }).parentElement).toContainElement(close)
    fireEvent.click(close)
    expect(onClose).toHaveBeenCalled()
  })

  it('has no accessibility violations with the note in the header', async () => {
    render(<Chooser searchable note="Prices follow your market." notePlacement="header" />)
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })

  it('is a sheet with a close button on a phone', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: true, media: query, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {} }))
    const onClose = vi.fn()
    render(<Chooser onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('has no accessibility violations', async () => {
    render(<Chooser searchable />)
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('TravellingBanner', () => {
  it('is a region with the message and two buttons', () => {
    const onSwitch = vi.fn()
    const onKeep = vi.fn()
    render(ui(<TravellingBanner detected={testland} current={kenya} onSwitch={onSwitch} onKeep={onKeep} labels={{ message: 'You seem to be in Testland.', switch: 'Switch to Testland', keep: 'Keep Kenya' }} />))
    expect(screen.getByRole('region', { name: 'You seem to be in Testland.' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Switch to Testland' }))
    fireEvent.click(screen.getByRole('button', { name: 'Keep Kenya' }))
    expect(onSwitch).toHaveBeenCalled()
    expect(onKeep).toHaveBeenCalled()
  })
})

describe('MarketSettingsCard', () => {
  const labels = { title: 'Your market', change: 'Change' }
  it('shows the market, why, and Change', () => {
    const onChange = vi.fn()
    render(ui(<MarketSettingsCard market={kenya} whyText="Set by your verified phone number." onChange={onChange} labels={labels} />))
    expect(screen.getByRole('region', { name: 'Your market' })).toBeInTheDocument()
    expect(screen.getByText('Set by your verified phone number.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Change' }))
    expect(onChange).toHaveBeenCalled()
  })

  it('lists second markets only when given', () => {
    const { rerender } = render(ui(<MarketSettingsCard market={kenya} whyText="x" onChange={() => {}} labels={labels} />))
    expect(screen.queryByText('Testland (sample)')).toBeNull()
    rerender(ui(<MarketSettingsCard market={kenya} secondary={[testland]} whyText="x" onChange={() => {}} labels={labels} />))
    expect(screen.getByText('Testland (sample)')).toBeInTheDocument()
  })
})
