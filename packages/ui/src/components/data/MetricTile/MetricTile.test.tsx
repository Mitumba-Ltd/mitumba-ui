// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MetricTile, MetricTileGroup } from './MetricTile'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

function Switcher({ onChange }: { onChange?: (k: string) => void }) {
  const [value, setValue] = useState('proceeds')
  return (
    <MitumbaThemeProvider>
      <MetricTileGroup layout="tabs" value={value} onChange={(k) => { setValue(k); onChange?.(k) }} label="Metric" tabPanelId="chart">
        <MetricTile look="tab" tabKey="proceeds" label="Proceeds" value="KES 14,957" note="+12%" />
        <MetricTile look="tab" tabKey="orders" label="Orders" value="38" note="+4" />
        <MetricTile look="tab" tabKey="views" label="Views" value="2,474" note="-3%" />
      </MetricTileGroup>
      <div id="chart" role="tabpanel" aria-label="Chart">Chart</div>
    </MitumbaThemeProvider>
  )
}

describe('MetricTile', () => {
  it('is a description list: the label a term, the value and the note descriptions', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MetricTile label="Sales this week" value="KES 12,400" note="18% on last week" tone="up" icon="trending_up" sparkline={[1, 3, 2, 4]} />
      </MitumbaThemeProvider>,
    )
    const dl = container.querySelector('dl')
    expect(dl).not.toBeNull()
    expect(dl?.querySelector('dt')).toHaveTextContent('Sales this week')
    const dds = Array.from(dl?.querySelectorAll('dd') ?? [])
    expect(dds[0]).toHaveTextContent('KES 12,400')
    expect(dds[1]).toHaveTextContent('18% on last week')
    expect(dds[0]).toHaveStyle({ fontSize: '26px', color: colors.textPrimary })
    expect(dds[1]).toHaveStyle({ color: colors.greenDark })
    expect(dds[1].querySelector('[data-icon="arrow_upward"]')).not.toBeNull()
  })

  it('hides the sparkline from assistive tech', () => {
    render(
      <MitumbaThemeProvider>
        <MetricTile label="Orders" value="9" note="5 need you" tone="warn" sparkline={[1, 0, 2, 1]} />
      </MitumbaThemeProvider>,
    )
    const svg = screen.getByTestId('metric-sparkline')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg.closest('[aria-hidden="true"]')).not.toBeNull()
    expect(svg.querySelector('circle')).toHaveAttribute('fill', colors.warning)
  })

  it('draws only the card look with a sparkline, and colours held and failed values', () => {
    render(
      <MitumbaThemeProvider>
        <MetricTile look="compact" label="A" value="1" sparkline={[1, 2, 3]} />
        <MetricTile look="strip" label="On hold" value="KES 1,452" valueTone="warn" valueSize={24} />
        <MetricTile look="strip" label="Failed" value="KES 640" valueTone="error" />
      </MitumbaThemeProvider>,
    )
    expect(screen.queryByTestId('metric-sparkline')).toBeNull()
    expect(screen.getByText('KES 1,452')).toHaveStyle({ color: colors.warningText, fontSize: '24px' })
    expect(screen.getByText('KES 640')).toHaveStyle({ color: colors.errorDark })
  })

  it('keeps the 12 px floor on the centred tiles and puts the value above the label', () => {
    render(
      <MitumbaThemeProvider>
        <MetricTile look="flat" align="centre" label="Orders" value="3" />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('Orders')).toHaveStyle({ fontSize: '12px', order: '2' })
    expect(screen.getByText('3')).toHaveStyle({ fontSize: '14px', order: '1' })
  })

  it('makes a tablist of tab tiles: click, Enter, Space and arrow keys select', () => {
    const onChange = vi.fn()
    render(<Switcher onChange={onChange} />)
    expect(screen.getByRole('tablist', { name: 'Metric' })).toBeInTheDocument()
    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(3)
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveAttribute('aria-controls', 'chart')
    expect(tabs[0]).toHaveAttribute('tabindex', '0')
    expect(tabs[1]).toHaveAttribute('tabindex', '-1')
    expect(tabs[0]).toHaveStyle({ backgroundColor: colors.greenLight })
    fireEvent.click(tabs[1])
    expect(onChange).toHaveBeenLastCalledWith('orders')
    tabs[1].focus()
    fireEvent.keyDown(tabs[1], { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('views')
    expect(tabs[2]).toHaveFocus()
    fireEvent.keyDown(tabs[2], { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('proceeds')
    fireEvent.keyDown(tabs[0], { key: 'End' })
    expect(onChange).toHaveBeenLastCalledWith('views')
    fireEvent.keyDown(tabs[2], { key: 'Home' })
    expect(onChange).toHaveBeenLastCalledWith('proceeds')
    onChange.mockClear()
    fireEvent.keyDown(tabs[1], { key: 'Enter' })
    expect(onChange).toHaveBeenLastCalledWith('orders')
    fireEvent.keyDown(tabs[2], { key: ' ' })
    expect(onChange).toHaveBeenLastCalledWith('views')
  })

  it('colours a switcher delta green-dark only when it starts with +', () => {
    render(<Switcher />)
    expect(screen.getByText('+12%')).toHaveStyle({ color: colors.greenDark })
    expect(screen.getByText('-3%')).toHaveStyle({ color: colors.textSecondary })
  })

  it('has no accessibility violations: cards, a strip, centred tiles and the tablist', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MetricTileGroup columns={2}>
          <MetricTile label="Sales" value="KES 12,400" note="18% on last week" tone="up" icon="trending_up" sparkline={[1, 3, 2, 4]} />
          <MetricTile look="compact" label="Orders" value="9" note="5 need you" tone="warn" />
        </MetricTileGroup>
        <MetricTileGroup layout="strip">
          <MetricTile look="strip" label="Next payout" value="KES 3,085" note="Thursday" />
          <MetricTile look="strip" label="On hold" value="KES 1,452" note="1 dispute" valueTone="warn" />
        </MetricTileGroup>
        <MetricTileGroup columns={3} gap={6}>
          <MetricTile look="flat" align="centre" label="Orders" value="3" />
          <MetricTile look="flat" label="Views" value="86" note="Most from search" />
        </MetricTileGroup>
      </MitumbaThemeProvider>,
    )
    expect(await axe(container)).toHaveNoViolations()
    cleanup()
    const r = render(<Switcher />)
    expect(await axe(r.container)).toHaveNoViolations()
  })
})
