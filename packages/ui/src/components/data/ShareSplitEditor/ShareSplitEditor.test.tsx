// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { ShareSplitEditor } from './ShareSplitEditor'
import type { ShareRow, ShareSplitLabels } from './ShareSplitEditor.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const three: ShareRow[] = [
  { id: 'a', label: 'Blouses', share: 50 },
  { id: 'b', label: 'Skirts', share: 30 },
  { id: 'c', label: 'Dresses', share: 20 },
]

interface HarnessProps {
  initial?: ShareRow[]
  onSpy?: (id: string, share: number) => void
  onAdd?: () => void
  onRemove?: (id: string) => void
  maxRows?: number
  labels?: ShareSplitLabels
}

function Harness({ initial = three, onSpy, onAdd, onRemove, maxRows, labels }: HarnessProps) {
  const [rows, setRows] = useState(initial)
  return (
    <MitumbaThemeProvider>
      <ShareSplitEditor
        label="What's inside"
        rows={rows}
        onChange={(id, share) => {
          onSpy?.(id, share)
          setRows((prev) => prev.map((r) => (r.id === id ? { ...r, share } : r)))
        }}
        onAdd={onAdd}
        onRemove={onRemove}
        maxRows={maxRows}
        labels={labels}
      />
    </MitumbaThemeProvider>
  )
}

describe('ShareSplitEditor', () => {
  it('says the shares add up when they total 100', () => {
    render(<Harness />)
    const total = screen.getByTestId('share-total')
    expect(total).toHaveTextContent('Adds up to 100%')
    expect(total).toHaveStyle({ color: colors.greenDark, fontSize: '12.5px', fontWeight: '700' })
    expect(total.querySelector('[data-icon="check_circle"]')).not.toBeNull()
  })

  it('says how far off it is when under or over 100', () => {
    const { unmount } = render(<Harness initial={[{ id: 'a', label: 'Blouses', share: 50 }, { id: 'b', label: 'Skirts', share: 40 }]} />)
    expect(screen.getByTestId('share-total')).toHaveTextContent('Adds up to 90%. Make it 100%.')
    expect(screen.getByTestId('share-total')).toHaveStyle({ color: colors.errorDark })
    expect(screen.getByTestId('share-total').querySelector('[data-icon="error"]')).not.toBeNull()
    unmount()
    render(<Harness initial={[{ id: 'a', label: 'Blouses', share: 70 }, { id: 'b', label: 'Skirts', share: 50 }]} />)
    expect(screen.getByTestId('share-total')).toHaveTextContent('Adds up to 120%. Make it 100%.')
  })

  it('uses the words it is given', () => {
    render(<Harness initial={[{ id: 'a', label: 'Blouses', share: 10 }]} labels={{ under: (t) => `Only ${t}`, add: 'More' }} onAdd={() => {}} />)
    expect(screen.getByTestId('share-total')).toHaveTextContent('Only 10')
    expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument()
  })

  it('draws the bar from the shares, in the fixed colours, and the gap as a sunken track', () => {
    render(<Harness initial={[{ id: 'a', label: 'A', share: 50 }, { id: 'b', label: 'B', share: 30 }, { id: 'c', label: 'C', share: 10 }]} />)
    const bar = screen.getByTestId('share-bar')
    expect(bar).toHaveAttribute('aria-hidden', 'true')
    expect(bar).toHaveStyle({ height: '12px', borderRadius: `${tokens.radius.sm}px`, backgroundColor: colors.backgroundSunken })
    const segs = screen.getAllByTestId('share-segment')
    expect(segs.map((s) => (s as HTMLElement).style.width || getComputedStyle(s).width)).toEqual(['50%', '30%', '10%'])
    expect(segs[0]).toHaveStyle({ backgroundColor: colors.green })
    expect(segs[1]).toHaveStyle({ backgroundColor: colors.earth })
    expect(segs[2]).toHaveStyle({ backgroundColor: colors.info })
  })

  it('colours rows four to six with the deep hues', () => {
    const six = ['a', 'b', 'c', 'd', 'e', 'f'].map((id, i) => ({ id, label: id.toUpperCase(), share: i === 0 ? 20 : 16 }))
    render(<Harness initial={six} />)
    const segs = screen.getAllByTestId('share-segment')
    expect(segs[3]).toHaveStyle({ backgroundColor: colors.greenDark })
    expect(segs[4]).toHaveStyle({ backgroundColor: colors.earthDark })
    expect(segs[5]).toHaveStyle({ backgroundColor: colors.infoDark })
  })

  it('names every input by its row and keeps the values whole numbers from 0 to 100', () => {
    const spy = vi.fn()
    render(<Harness onSpy={spy} />)
    const blouses = screen.getByRole('textbox', { name: 'Blouses, share in percent' })
    expect(blouses).toHaveValue('50')
    fireEvent.change(blouses, { target: { value: '7a5' } })
    expect(spy).toHaveBeenLastCalledWith('a', 75)
    fireEvent.change(blouses, { target: { value: '250' } })
    expect(spy).toHaveBeenLastCalledWith('a', 100)
    fireEvent.change(blouses, { target: { value: '' } })
    expect(spy).toHaveBeenLastCalledWith('a', 0)
  })

  it('never rebalances the other rows', () => {
    const spy = vi.fn()
    render(<Harness onSpy={spy} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Skirts, share in percent' }), { target: { value: '10' } })
    expect(spy).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('textbox', { name: 'Blouses, share in percent' })).toHaveValue('50')
  })

  it('announces only when the shares start or stop adding up', () => {
    render(<Harness />)
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('')
    fireEvent.change(screen.getByRole('textbox', { name: 'Skirts, share in percent' }), { target: { value: '20' } })
    expect(status).toHaveTextContent('Adds up to 90%. Make it 100%.')
    fireEvent.change(screen.getByRole('textbox', { name: 'Skirts, share in percent' }), { target: { value: '15' } })
    expect(status).toHaveTextContent('Adds up to 90%. Make it 100%.')
    act(() => {
      fireEvent.change(screen.getByRole('textbox', { name: 'Skirts, share in percent' }), { target: { value: '30' } })
    })
    expect(status).toHaveTextContent('Adds up to 100%')
  })

  it('adds a row until the most, then hides the add button', () => {
    const onAdd = vi.fn()
    const { unmount } = render(<Harness onAdd={onAdd} />)
    fireEvent.click(screen.getByRole('button', { name: 'Add a row' }))
    expect(onAdd).toHaveBeenCalledTimes(1)
    unmount()
    render(<Harness onAdd={onAdd} maxRows={3} />)
    expect(screen.queryByRole('button', { name: 'Add a row' })).toBeNull()
  })

  it('removes a row by its own button, and has none without onRemove', () => {
    const onRemove = vi.fn()
    const { unmount } = render(<Harness onRemove={onRemove} />)
    fireEvent.click(screen.getByRole('button', { name: 'Remove Skirts' }))
    expect(onRemove).toHaveBeenCalledWith('b')
    unmount()
    render(<Harness />)
    expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull()
  })

  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).ShareSplitEditor).toBe('function')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness onAdd={() => {}} onRemove={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
    const under = render(<Harness initial={[{ id: 'a', label: 'Blouses', share: 50 }]} onAdd={() => {}} />)
    expect(await axe(under.container)).toHaveNoViolations()
  })
})
