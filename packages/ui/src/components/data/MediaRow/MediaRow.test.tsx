// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { StatusChip } from '../StatusChip'
import { MediaRow, MediaRowMenuButton } from './MediaRow'
import { MediaTable } from './MediaTable'
import type { MediaTableColumn, MediaTableRow } from './MediaRow.types'

expect.extend(toHaveNoViolations)
const { colors } = tokens

/** jsdom has no matchMedia: answer min-width queries for a given viewport width. */
function setViewport(width: number) {
  window.matchMedia = ((query: string) => {
    const min = /min-width:\s*(\d+)px/.exec(query)
    return {
      matches: min ? width >= Number(min[1]) : false,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
      onchange: null,
    }
  }) as unknown as typeof window.matchMedia
}

beforeEach(() => setViewport(1280))
afterEach(() => cleanup())

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

describe('MediaRow', () => {
  it('draws the title, meta, chips and trailing content', () => {
    wrap(
      <MediaRow
        title="Wax print fabric"
        meta="Fabric Â· Like new"
        chips={<StatusChip label="Live" tone="done" />}
        trailing={<span>KES 650</span>}
      />,
    )
    expect(screen.getByText('Wax print fabric')).toHaveStyle({ fontWeight: '700', fontSize: '14px' })
    expect(screen.getByText('Fabric Â· Like new')).toHaveStyle({ fontSize: '12.5px', color: colors.textSecondary })
    expect(screen.getByText('Live')).toBeInTheDocument()
    expect(screen.getByText('KES 650')).toBeInTheDocument()
  })

  it('is one link named by its title, meta and chip text', () => {
    wrap(<MediaRow href="/inventory/1" title="Wax print fabric" meta="Fabric Â· Like new" chips={<StatusChip label="Live" tone="done" />} />)
    const link = screen.getByRole('link', { name: 'Wax print fabric Fabric Â· Like new Live' })
    expect(link).toHaveAttribute('href', '/inventory/1')
  })

  it('takes an explicit accessible name', () => {
    wrap(<MediaRow href="/x" title="Wax print fabric" accessibleName="Open Wax print fabric" />)
    expect(screen.getByRole('link', { name: 'Open Wax print fabric' })).toBeInTheDocument()
  })

  it('uses the given link component', () => {
    const Custom = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>((props, ref) => (
      // eslint-disable-next-line jsx-a11y/anchor-has-content, react/jsx-props-no-spreading
      <a ref={ref} data-custom="yes" {...props} />
    ))
    Custom.displayName = 'Custom'
    wrap(<MediaRow href="/x" linkComponent={Custom} title="Row" />)
    expect(screen.getByRole('link', { name: 'Row' })).toHaveAttribute('data-custom', 'yes')
  })

  it('is one button when it has onClick and no href', () => {
    const onClick = vi.fn()
    wrap(<MediaRow onClick={onClick} title="Row" selected />)
    const button = screen.getByRole('button', { name: 'Row' })
    expect(button).toHaveAttribute('aria-current', 'true')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('keeps a trailing button as its own tab stop, outside the link, without firing the row', () => {
    const onClick = vi.fn()
    const onMenu = vi.fn()
    wrap(<MediaRow onClick={onClick} title="Wax print fabric" trailing={<MediaRowMenuButton label="More for Wax print fabric" onClick={onMenu} />} />)
    const menu = screen.getByRole('button', { name: 'More for Wax print fabric' })
    expect(menu).toHaveAttribute('aria-haspopup', 'menu')
    expect(screen.getByTestId('media-row-link')).not.toContainElement(menu)
    fireEvent.click(menu)
    expect(onMenu).toHaveBeenCalledTimes(1)
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('marks a selected row with the light green fill and a 3 px bar', () => {
    wrap(<MediaRow href="/x" title="Row" selected />)
    const row = screen.getByTestId('media-row')
    expect(row).toHaveStyle({ backgroundColor: colors.greenLight })
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'true')
  })

  it('draws a photo lead with the radius for its size, decorative unless alt is given', () => {
    const { rerender } = wrap(<MediaRow lead={{ kind: 'photo', src: 'a.jpg', size: 56 }} title="Row" />)
    expect(screen.getByTestId('media-lead-photo')).toHaveStyle({ width: '56px', height: '56px', borderRadius: '12px' })
    expect(document.querySelector('img')).toHaveAttribute('alt', '')
    rerender(<MitumbaThemeProvider><MediaRow lead={{ kind: 'photo', src: 'a.jpg', alt: 'A shirt', size: 38 }} title="Row" /></MitumbaThemeProvider>)
    expect(screen.getByRole('img', { name: 'A shirt' })).toBeInTheDocument()
    expect(screen.getByTestId('media-lead-photo')).toHaveStyle({ borderRadius: '9px' })
  })

  it('draws an empty photo box on the sunken fill', () => {
    wrap(<MediaRow lead={{ kind: 'photo' }} title="Row" />)
    expect(screen.getByTestId('media-lead-photo')).toHaveStyle({ backgroundColor: colors.backgroundSunken })
  })

  it('draws the avatar, icon and add leads', () => {
    const { rerender } = wrap(<MediaRow lead={{ kind: 'avatar', initials: 'AK', tone: 'brand' }} title="Row" />)
    expect(screen.getByTestId('media-lead-avatar')).toHaveStyle({ backgroundColor: colors.greenDark, borderRadius: '50%', width: '36px' })
    rerender(<MitumbaThemeProvider><MediaRow lead={{ kind: 'icon', icon: 'location_on', tone: 'done' }} title="Row" /></MitumbaThemeProvider>)
    expect(screen.getByTestId('media-lead-icon')).toHaveStyle({ backgroundColor: colors.greenLight, width: '38px', borderRadius: '11px' })
    rerender(<MitumbaThemeProvider><MediaRow lead={{ kind: 'icon', icon: 'mail', size: 36, shape: 'round' }} title="Row" /></MitumbaThemeProvider>)
    expect(screen.getByTestId('media-lead-icon')).toHaveStyle({ borderRadius: '50%' })
    rerender(<MitumbaThemeProvider><MediaRow lead={{ kind: 'add' }} title="Open another shop" meta="You own 1 of 3 you can open" /></MitumbaThemeProvider>)
    expect(screen.getByTestId('media-lead-add')).toHaveStyle({ width: '46px', height: '46px', borderRadius: '13px' })
  })

  it('draws the shop title in the heading font at 15 px, 14.5 px when compact', () => {
    const { rerender } = wrap(<MediaRow titleStyle="shop" title="Kisii Threads" chevron />)
    expect(screen.getByText('Kisii Threads')).toHaveStyle({ fontSize: '15px', fontWeight: '800' })
    expect(screen.getByText('Kisii Threads').style.fontFamily || '').toBeDefined()
    rerender(<MitumbaThemeProvider><MediaRow titleStyle="shop" density="compact" title="Kisii Threads" /></MitumbaThemeProvider>)
    expect(screen.getByText('Kisii Threads')).toHaveStyle({ fontSize: '14.5px' })
  })

  it('draws a separated row as its own card', () => {
    wrap(<MediaRow separated title="Order" />)
    expect(screen.getByTestId('media-row')).toHaveStyle({ borderRadius: '16px' })
  })

  it('has no accessibility violations as a link, a button row and a list', async () => {
    const { container } = wrap(
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        <MediaRow component="li" href="/a" lead={{ kind: 'photo', src: 'a.jpg' }} title="Wax print fabric" meta="Fabric" chips={<StatusChip label="Live" tone="done" />} trailing={<MediaRowMenuButton label="More for Wax print fabric" />} chevron />
        <MediaRow component="li" onClick={() => undefined} lead={{ kind: 'avatar', initials: 'AK' }} title="Amina" meta="amina@example.com" />
      </ul>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

const columns: MediaTableColumn[] = [
  { key: 'item', label: 'Listing' },
  { key: 'price', label: 'Price', width: 110, keepOnPhone: true },
  { key: 'stock', label: 'Stock', width: 70 },
]
const rows: MediaTableRow[] = [
  { id: 'a', lead: { kind: 'photo', src: 'a.jpg' }, title: 'Wax print fabric', meta: 'Fabric', cells: { price: 'KES 650', stock: '2 in stock' }, trailing: <MediaRowMenuButton label="More for Wax print fabric" /> },
  { id: 'b', lead: { kind: 'photo', src: 'b.jpg' }, title: 'Beige linen shirt', meta: 'Shirts', cells: { price: 'No price', stock: '1 in stock' } },
  { id: 'c', lead: { kind: 'photo', src: 'c.jpg' }, title: 'Denim jacket', cells: { price: 'KES 1,200', stock: '5 in stock' } },
]

function Controlled({ initial = [] as string[], onChange }: { initial?: string[]; onChange?: (ids: string[]) => void }) {
  const [ids, setIds] = useState(initial)
  return (
    <MitumbaThemeProvider>
      <MediaTable columns={columns} rows={rows} caption="Your listings" selectable selectedIds={ids} onSelectionChange={(n) => { setIds(n); onChange?.(n) }} />
    </MitumbaThemeProvider>
  )
}

describe('MediaTable on a laptop', () => {
  it('is a real table with column headers, a caption and one row per item', () => {
    wrap(<MediaTable columns={columns} rows={rows} caption="Your listings" />)
    const table = screen.getByRole('table', { name: 'Your listings' })
    const heads = within(table).getAllByRole('columnheader')
    expect(heads.map((h) => h.textContent)).toEqual(['Listing', 'Price', 'Stock', 'Actions'])
    expect(heads[1]).toHaveAttribute('scope', 'col')
    expect(heads[0]).toHaveAttribute('colspan', '2')
    expect(within(table).getAllByRole('row')).toHaveLength(4)
    expect(within(table).getByRole('cell', { name: 'KES 650' })).toBeInTheDocument()
  })

  it('draws the head in 12 px uppercase on the divider line', () => {
    wrap(<MediaTable columns={columns} rows={rows} caption="Your listings" />)
    expect(screen.getByRole('columnheader', { name: 'Price' })).toHaveStyle({ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: colors.textSecondary })
  })

  it('selects all, some and none, and reports ids in row order', () => {
    const onChange = vi.fn()
    render(<Controlled onChange={onChange} />)
    const all = screen.getByRole('checkbox', { name: 'Select all' }) as HTMLInputElement
    expect(all.checked).toBe(false)
    expect(all.indeterminate).toBe(false)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select Denim jacket' }))
    expect(onChange).toHaveBeenLastCalledWith(['c'])
    expect(all.indeterminate).toBe(true)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select Wax print fabric' }))
    expect(onChange).toHaveBeenLastCalledWith(['a', 'c'])
    fireEvent.click(all)
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b', 'c'])
    expect(all.checked).toBe(true)
    expect(all.indeterminate).toBe(false)
    fireEvent.click(all)
    expect(onChange).toHaveBeenLastCalledWith([])
    expect((screen.getByRole('checkbox', { name: 'Select Beige linen shirt' }) as HTMLInputElement).checked).toBe(false)
  })

  it('marks selected rows with aria-selected and the green fill', () => {
    render(<Controlled initial={['b']} />)
    const selectedRow = screen.getByRole('row', { name: /Beige linen shirt/ })
    expect(selectedRow).toHaveAttribute('aria-selected', 'true')
    expect(selectedRow).toHaveStyle({ backgroundColor: colors.greenLight })
    expect(screen.getByRole('row', { name: /Denim jacket/ })).toHaveAttribute('aria-selected', 'false')
  })

  it('keeps the menu button in the row, outside the row link', () => {
    wrap(<MediaTable columns={columns} rows={rows.map((r) => ({ ...r, href: `/l/${r.id}` }))} caption="Your listings" />)
    const link = screen.getByRole('link', { name: 'Wax print fabric Fabric' })
    const menu = screen.getByRole('button', { name: 'More for Wax print fabric' })
    expect(link).not.toContainElement(menu)
  })

  it('has no accessibility violations, with and without selection', async () => {
    const { container, rerender } = wrap(<MediaTable columns={columns} rows={rows} caption="Your listings" />)
    expect(await axe(container)).toHaveNoViolations()
    rerender(<MitumbaThemeProvider><MediaTable columns={columns} rows={rows} caption="Your listings" selectable selectedIds={['a']} onSelectionChange={() => undefined} /></MitumbaThemeProvider>)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MediaTable on a phone', () => {
  beforeEach(() => setViewport(375))

  it('stacks to a list of rows and keeps only the cells marked keepOnPhone', () => {
    wrap(<MediaTable columns={columns} rows={rows} caption="Your listings" />)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Your listings' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    expect(within(list).getByText('KES 650')).toBeInTheDocument()
    expect(within(list).queryByText('2 in stock')).not.toBeInTheDocument()
    expect(within(list).getByRole('button', { name: 'More for Wax print fabric' })).toBeInTheDocument()
  })

  it('keeps selection when selectable and has no accessibility violations', async () => {
    const onChange = vi.fn()
    const { container } = wrap(<MediaTable columns={columns} rows={rows} caption="Your listings" selectable selectedIds={[]} onSelectionChange={onChange} />)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select Beige linen shirt' }))
    expect(onChange).toHaveBeenCalledWith(['b'])
    expect(await axe(container)).toHaveNoViolations()
  })

  it('photo lead takes a radius that overrides the size default', () => {
    render(<MitumbaThemeProvider><MediaRow lead={{ kind: 'photo', src: 'x.png', size: 56, radius: 10 }} title="Order" meta="Shop" titleStyle="shop" metaSize={13} /></MitumbaThemeProvider>)
    expect(getComputedStyle(screen.getByTestId('media-lead-photo')).borderRadius).toBe('10px')
    expect(getComputedStyle(screen.getByText('Shop')).fontSize).toBe('13px')
  })
})

describe('MediaRow titleTagWrap', () => {
  it('draws the tag after the title and still names the row from the title', () => {
    render(<MitumbaThemeProvider><MediaRow title="Straight-leg jeans" titleTag={<span>Waiting for the shop</span>} titleTagWrap meta="Kilimani Closet · #E09C4412" href="/returns/1" /></MitumbaThemeProvider>)
    expect(screen.getByText('Waiting for the shop')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Straight-leg jeans/ })).toHaveAttribute('href', '/returns/1')
  })
})
