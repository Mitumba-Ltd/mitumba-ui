// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { LayoutPicker, ViewMenuButton } from './ViewMenu'
import type { ViewOption } from './ViewMenu.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (el: React.ReactElement) => render(<MitumbaThemeProvider>{el}</MitumbaThemeProvider>)

const OPTIONS: ViewOption[] = ['Numbers', 'Board', 'Agenda', 'Focus'].map((label) => ({ value: label.toLowerCase(), label, thumbnail: <span /> }))
const CURRENT = { value: 'numbers', label: 'Numbers', icon: 'monitoring' }

describe('ViewMenuButton', () => {
  it('names the view and says Auto in its accessible name, and declares the dialog it opens', () => {
    const onOpen = vi.fn()
    wrap(<ViewMenuButton current={CURRENT} auto onOpen={onOpen} expanded={false} />)
    const b = screen.getByRole('button', { name: 'View: Numbers, Auto' })
    expect(b).toHaveAttribute('aria-haspopup', 'dialog')
    expect(b).toHaveAttribute('aria-expanded', 'false')
    expect(b).toHaveStyle({ height: '38px', borderRadius: '12px' })
    expect(screen.getByTestId('auto-tag')).toHaveStyle({ height: '22px', backgroundColor: colors.greenLight, color: colors.greenDark, fontSize: '11px' })
    fireEvent.click(b)
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it('reports expanded', () => {
    wrap(<ViewMenuButton current={CURRENT} auto onOpen={() => {}} expanded />)
    expect(screen.getByRole('button', { name: /View: Numbers/ })).toHaveAttribute('aria-expanded', 'true')
  })

  it('drops the Auto tag and shows Back to auto when a view is kept', () => {
    const back = vi.fn()
    wrap(<ViewMenuButton current={CURRENT} auto={false} onOpen={() => {}} onBackToAuto={back} expanded={false} />)
    expect(screen.queryByTestId('auto-tag')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'View: Numbers' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Back to auto' }))
    expect(back).toHaveBeenCalledTimes(1)
  })

  it('does not show Back to auto while the page picks', () => {
    wrap(<ViewMenuButton current={CURRENT} auto onOpen={() => {}} onBackToAuto={() => {}} expanded={false} />)
    expect(screen.queryByRole('button', { name: 'Back to auto' })).not.toBeInTheDocument()
  })

  it('is a 44 px full-width row on a phone', () => {
    wrap(<ViewMenuButton current={CURRENT} auto onOpen={() => {}} expanded={false} density="phone" />)
    expect(screen.getByRole('button', { name: 'View: Numbers, Auto' })).toHaveStyle({ height: '44px', borderRadius: '14px' })
  })

  it('takes its words from labels', () => {
    wrap(<ViewMenuButton current={CURRENT} auto onOpen={() => {}} expanded={false} labels={{ view: 'Layout', auto: 'Automatic' }} />)
    expect(screen.getByRole('button', { name: 'Layout: Numbers, Automatic' })).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<ViewMenuButton current={CURRENT} auto={false} onOpen={() => {}} onBackToAuto={() => {}} expanded={false} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

function Harness({ presentation = 'popover', initialAuto = true, onAuto, onValue }: { presentation?: 'popover' | 'sheet'; initialAuto?: boolean; onAuto?: (a: boolean) => void; onValue?: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const [auto, setAuto] = useState(initialAuto)
  const [value, setValue] = useState('numbers')
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <div>
      <div ref={setAnchor}>
        <ViewMenuButton current={{ ...CURRENT, label: OPTIONS.find((o) => o.value === value)?.label ?? 'Numbers' }} auto={auto} expanded={open} onOpen={() => setOpen(true)} />
      </div>
      <LayoutPicker
        open={open}
        onClose={() => setOpen(false)}
        anchor={anchor}
        presentation={presentation}
        auto={auto}
        onAutoChange={(a) => {
          setAuto(a)
          onAuto?.(a)
        }}
        autoTitle="Let Home pick for me"
        autoRule="Numbers when orders need you, Agenda when nothing’s due."
        options={OPTIONS}
        value={value}
        onChange={(v) => {
          setValue(v)
          onValue?.(v)
        }}
        footer="Saved to your account, so every device opens on it."
      />
    </div>
  )
}

describe('LayoutPicker', () => {
  it('is a dialog named by its title, with the rule, a switch, four layouts and the footer', () => {
    wrap(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    const dialog = screen.getByRole('dialog', { name: 'Let Home pick for me' })
    expect(within(dialog).getByText('Numbers when orders need you, Agenda when nothing’s due.')).toBeInTheDocument()
    expect(within(dialog).getByRole('switch', { name: 'Let Home pick for me' })).toBeChecked()
    ;['Numbers', 'Board', 'Agenda', 'Focus'].forEach((name) => expect(within(dialog).getByRole('radio', { name })).toBeInTheDocument())
    expect(within(dialog).getByText('Saved to your account, so every device opens on it.')).toBeInTheDocument()
    expect(dialog).toHaveStyle({ width: '460px', borderRadius: '18px' })
  })

  it('marks the current layout and moves focus to it on open', () => {
    wrap(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    const numbers = screen.getByRole('radio', { name: 'Numbers' })
    expect(numbers).toHaveAttribute('aria-checked', 'true')
    expect(numbers).toHaveFocus()
    expect(numbers).toHaveStyle({ backgroundColor: colors.greenLight })
    expect(screen.getByRole('radio', { name: 'Board' })).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByRole('radio', { name: 'Board' })).toHaveAttribute('tabindex', '-1')
  })

  it('draws a thumbnail on the 196 x 104 canvas in the popover and 154 x 82 on the sheet', () => {
    const { unmount } = wrap(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    expect(screen.getAllByTestId('view-thumbnail')[0]).toHaveStyle({ width: '196px', height: '104px', borderRadius: '12px' })
    unmount()
    wrap(<Harness presentation="sheet" />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    expect(screen.getAllByTestId('view-thumbnail')[0]).toHaveStyle({ width: '154px', height: '82px' })
  })

  it('picking a layout keeps it and turns Auto off', () => {
    const onAuto = vi.fn()
    const onValue = vi.fn()
    wrap(<Harness onAuto={onAuto} onValue={onValue} />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    fireEvent.click(screen.getByRole('radio', { name: 'Agenda' }))
    expect(onValue).toHaveBeenCalledWith('agenda')
    expect(onAuto).toHaveBeenCalledWith(false)
    expect(screen.getByRole('switch', { name: 'Let Home pick for me' })).not.toBeChecked()
    expect(screen.getByRole('radio', { name: 'Agenda' })).toHaveAttribute('aria-checked', 'true')
  })

  it('moves between layouts with the arrow keys, keeping one tab stop', () => {
    const onValue = vi.fn()
    wrap(<Harness onValue={onValue} />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Numbers' }), { key: 'ArrowRight' })
    expect(screen.getByRole('radio', { name: 'Board' })).toHaveFocus()
    expect(onValue).toHaveBeenLastCalledWith('board')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Board' }), { key: 'ArrowLeft' })
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Numbers' }), { key: 'ArrowLeft' })
    expect(screen.getByRole('radio', { name: 'Focus' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Focus' }), { key: 'Home' })
    expect(screen.getByRole('radio', { name: 'Numbers' })).toHaveFocus()
    expect(screen.getAllByRole('radio').filter((r) => r.getAttribute('tabindex') === '0')).toHaveLength(1)
  })

  it('the switch turns Auto on and off without changing the layout', () => {
    const onAuto = vi.fn()
    const onValue = vi.fn()
    wrap(<Harness initialAuto={false} onAuto={onAuto} onValue={onValue} />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    const sw = screen.getByRole('switch', { name: 'Let Home pick for me' })
    expect(sw).not.toBeChecked()
    fireEvent.click(sw)
    expect(onAuto).toHaveBeenCalledWith(true)
    expect(onValue).not.toHaveBeenCalled()
  })

  it('closes on Escape and returns focus to the button', async () => {
    wrap(<Harness />)
    const b = screen.getByRole('button', { name: /View: Numbers/ })
    b.focus()
    fireEvent.click(b)
    const dialog = screen.getByRole('dialog')
    fireEvent.keyDown(dialog, { key: 'Escape' })
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(b).toHaveFocus()
  })

  it('the sheet is a dialog too, closes on Escape and has the handle and scrim', async () => {
    wrap(<Harness presentation="sheet" />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    const dialog = screen.getByRole('dialog', { name: 'Let Home pick for me' })
    expect(dialog).toHaveStyle({ borderRadius: '22px 22px 0 0' })
    fireEvent.keyDown(dialog, { key: 'Escape' })
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('has no axe violations as a popover or a sheet', async () => {
    const { unmount } = wrap(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
    unmount()
    wrap(<Harness presentation="sheet" />)
    fireEvent.click(screen.getByRole('button', { name: /View: Numbers/ }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('package entry', () => {
  it('exports ViewMenuButton and LayoutPicker', () => {
    expect(ui.ViewMenuButton).toBe(ViewMenuButton)
    expect(ui.LayoutPicker).toBe(LayoutPicker)
  })
})