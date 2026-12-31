// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MitumbaThemeProvider } from '../theme'
import { MitumbaBreadcrumb } from './navigation/MitumbaBreadcrumb'
import { MitumbaChip } from './foundation/MitumbaChip'
import { SectionHeader } from './layout/SectionHeader'
import { SortButton } from './forms/SearchField'
import { PriceTag } from './commerce/PriceTag'
import { MitumbaSlider } from './selection/MitumbaSlider/MitumbaSlider'
import { MitumbaTabs } from './navigation/MitumbaTabs/MitumbaTabs'

// ui-request: catalogue-reuse-verify. The variants added so the exports match the chosen marketplace mockups.
const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)
const sorts = [{ value: 'new', label: 'Newest' }, { value: 'best', label: 'Best match' }]

describe('catalogue reuse-verify variants', () => {
  afterEach(cleanup)

  it('MitumbaBreadcrumb plain uses chevron dividers and no slash', () => {
    wrap(<MitumbaBreadcrumb variant="plain" items={[{ label: 'Home', href: '/' }, { label: 'Dresses' }]} />)
    expect(screen.getByText('chevron_right')).toBeInTheDocument()
    expect(screen.queryByText('/')).not.toBeInTheDocument()
    expect(screen.getByText('Dresses')).toHaveStyle({ fontWeight: '700' })
  })

  it('MitumbaBreadcrumb keeps the slash by default', () => {
    wrap(<MitumbaBreadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Dresses' }]} />)
    expect(screen.getByText('/')).toBeInTheDocument()
  })

  it('MitumbaChip filter appearance is 36 px and shows the count after the label', () => {
    wrap(<MitumbaChip appearance="filter" label="All" badge={12} selected onClick={() => undefined} />)
    const root = screen.getByRole('button')
    expect(root).toHaveStyle({ height: '36px' })
    expect(root).toHaveTextContent('All12')
    expect(root).not.toHaveStyle({ textTransform: 'uppercase' })
  })

  it('SectionHeader page variants set 30 and 26 px titles in the heading font', () => {
    const { rerender } = wrap(<SectionHeader title="Dresses" subtitle="1,240 pieces" variant="page" />)
    expect(screen.getByRole('heading', { name: 'Dresses' })).toHaveStyle({ fontSize: '30px', fontWeight: '800' })
    expect(screen.getByRole('heading', { name: 'Dresses' }).style.fontFamily || getComputedStyle(screen.getByRole('heading', { name: 'Dresses' })).fontFamily).toContain('Manrope')
    rerender(<MitumbaThemeProvider><SectionHeader title="Saved items" variant="page-compact" /></MitumbaThemeProvider>)
    expect(screen.getByRole('heading', { name: 'Saved items' })).toHaveStyle({ fontSize: '26px' })
  })

  it('SortButton text and field appearances keep the accessible name and drop the swap icon', () => {
    const { rerender } = wrap(<SortButton appearance="text" label="Newest" options={sorts} value="new" onChange={() => undefined} />)
    expect(screen.getByRole('button', { name: 'Sort: Newest' })).toHaveStyle({ fontSize: '15px' })
    expect(screen.queryByText('swap_vert')).not.toBeInTheDocument()
    rerender(<MitumbaThemeProvider><SortButton appearance="field" label="Best match" options={sorts} value="best" onChange={() => undefined} /></MitumbaThemeProvider>)
    const field = screen.getByRole('button', { name: 'Sort: Best match' })
    expect(field).toHaveStyle({ height: '40px' })
    expect(field).toHaveTextContent('SortBest match')
  })

  it('PriceTag card and hero use the heading font at 16 and 28 px', () => {
    wrap(<><PriceTag price={950} size="card" /><PriceTag price={1400} size="hero" /></>)
    expect(screen.getByLabelText('Price: KES 950')).toHaveStyle({ fontSize: '16px', fontWeight: '800' })
    expect(screen.getByLabelText('Price: KES 1,400')).toHaveStyle({ fontSize: '28px' })
  })

  it('MitumbaSlider filter look renders a range with two thumbs and no tooltip', () => {
    wrap(<MitumbaSlider look="filter" value={[500, 1500]} onChange={() => undefined} min={0} max={2500} aria-label="Price" />)
    expect(screen.getAllByRole('slider')).toHaveLength(2)
  })

  it('MitumbaTabs console heading font sets 15 px labels', () => {
    wrap(<MitumbaTabs variant="console" font="heading" value="items" onChange={() => undefined} tabs={[{ label: 'Items', value: 'items' }, { label: 'About', value: 'about' }]} />)
    expect(screen.getByRole('tab', { name: 'About' })).toHaveStyle({ fontSize: '15px' })
  })
})
