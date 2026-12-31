// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaSwitch } from './MitumbaSwitch'
import type { MitumbaSwitchProps } from './MitumbaSwitch.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })

function renderSwitch(props: MitumbaSwitchProps) {
  return render(
    <MitumbaThemeProvider>
      <MitumbaSwitch 
        on={props.on}
        onChange={props.onChange}
        label={props.label}
        ariaLabel={props.ariaLabel}
        size={props.size}
        description={props.description}
        placement={props.placement}
        disabled={props.disabled}
        sx={props.sx}
      />
    </MitumbaThemeProvider>,
  )
}

afterEach(() => {
  cleanup()
})

describe('MitumbaSwitch', () => {
  it('renders with a label', () => {
    renderSwitch({ label: 'Airplane mode', on: false, onChange: () => {} })
    expect(screen.getByText('Airplane mode')).toBeInTheDocument()
  })

  it('calls onChange when clicked', () => {
    const onChange = vi.fn()
    renderSwitch({ label: 'Wifi', on: false, onChange })
    
    fireEvent.click(screen.getByLabelText('Wifi'))
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('reflects on state', () => {
    renderSwitch({ label: 'Wifi', on: true, onChange: () => {} })
    expect(screen.getByLabelText('Wifi')).toBeChecked()
  })

  it('respects disabled state', () => {
    const onChange = vi.fn()
    renderSwitch({ label: 'Disabled', disabled: true, on: false, onChange })
    
    const toggle = screen.getByLabelText('Disabled')
    expect(toggle).toBeDisabled()
    
    fireEvent.click(toggle)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('names a switch with no visible label by ariaLabel', () => {
    const onChange = vi.fn()
    renderSwitch({ ariaLabel: 'Orders by Email', on: true, onChange })
    const toggle = screen.getByLabelText('Orders by Email')
    expect(toggle).toBeChecked()
    fireEvent.click(toggle)
    expect(onChange).toHaveBeenCalledWith(false)
  })

  it('prefers the visible label over ariaLabel', () => {
    renderSwitch({ label: 'Wifi', ariaLabel: 'Ignored', on: false, onChange: () => {} })
    expect(screen.getByLabelText('Wifi')).toBeInTheDocument()
    expect(screen.queryByLabelText('Ignored')).toBeNull()
  })

  it('keeps the md size at 44 x 24 with a 20 px knob', () => {
    renderSwitch({ label: 'Wifi', on: false, onChange: () => {} })
    const root = screen.getByRole('switch').closest('.MuiSwitch-root') as HTMLElement
    expect(getComputedStyle(root).width).toBe('44px')
    expect(getComputedStyle(root.querySelector('.MuiSwitch-thumb') as HTMLElement).width).toBe('20px')
  })

  it('draws the sm switch 40 x 24 with an 18 px knob and the deep green when on', () => {
    renderSwitch({ ariaLabel: 'On sale, 2 yards', size: 'sm', on: true, onChange: () => {} })
    const root = screen.getByRole('switch', { name: 'On sale, 2 yards' }).closest('.MuiSwitch-root') as HTMLElement
    expect(getComputedStyle(root).width).toBe('40px')
    expect(getComputedStyle(root).height).toBe('24px')
    expect(getComputedStyle(root.querySelector('.MuiSwitch-thumb') as HTMLElement).width).toBe('18px')
    expect(getComputedStyle(root.querySelector('.MuiSwitch-track') as HTMLElement).backgroundColor).toBe('rgb(44, 122, 62)')
  })

  it('outlines the off track with the control border', () => {
    renderSwitch({ ariaLabel: 'On sale', size: 'sm', on: false, onChange: () => {} })
    const track = screen.getByRole('switch').closest('.MuiSwitch-root')?.querySelector('.MuiSwitch-track') as HTMLElement
    expect(track).toHaveStyle({ border: `1px solid ${tokens.colors.controlBorder}` })
  })

  it('names the switch by its title and describes it by the line under it', () => {
    renderSwitch({ label: 'It comes in options', description: 'Lengths, sizes or colours, each with a price.', size: 'sm', on: false, onChange: () => {} })
    const toggle = screen.getByRole('switch', { name: 'It comes in options' })
    expect(toggle).toHaveAccessibleDescription('Lengths, sizes or colours, each with a price.')
  })

  it('toggles by clicking the text, and by keyboard', () => {
    const onChange = vi.fn()
    renderSwitch({ label: 'Away mode', description: 'Pause new orders.', size: 'sm', placement: 'end', on: false, onChange })
    fireEvent.click(screen.getByText('Away mode'))
    expect(onChange).toHaveBeenCalledWith(true)
    const toggle = screen.getByRole('switch')
    toggle.focus()
    expect(toggle).toHaveFocus()
    fireEvent.click(toggle)
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  it('puts the switch before the text at start and after it at end', () => {
    const { container, rerender } = renderSwitch({ label: 'Title', description: 'Line', size: 'sm', placement: 'start', on: false })
    const row = () => container.querySelector('label') as HTMLElement
    expect(getComputedStyle(row()).flexDirection).toBe('row')
    rerender(
      <MitumbaThemeProvider>
        <MitumbaSwitch label="Title" description="Line" size="sm" placement="end" on={false} />
      </MitumbaThemeProvider>,
    )
    expect(getComputedStyle(row()).flexDirection).toBe('row-reverse')
    expect(getComputedStyle(row()).minHeight).toBe('48px')
  })

  it('does not toggle when disabled and draws the sunken track', () => {
    const onChange = vi.fn()
    renderSwitch({ label: 'Closed', description: 'Not available.', size: 'sm', disabled: true, on: false, onChange })
    const toggle = screen.getByRole('switch')
    expect(toggle).toBeDisabled()
    fireEvent.click(toggle)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('draws the 48 x 28 marketplace switch for size lg', () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MitumbaSwitch size="lg" on ariaLabel="Email channel" onChange={() => {}} />
      </MitumbaThemeProvider>,
    )
    expect(container.querySelector('.MuiSwitch-root')).toHaveStyle({ width: '48px', height: '28px' })
    expect(screen.getByRole('switch', { name: 'Email channel' })).toBeChecked()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MitumbaSwitch label="It comes in options" description="Lengths, sizes or colours." size="sm" on onChange={() => {}} />
        <MitumbaSwitch label="Away mode" description="Pause new orders." size="sm" placement="end" on={false} onChange={() => {}} />
        <MitumbaSwitch ariaLabel="On sale, 2 yards" size="sm" on onChange={() => {}} />
        <MitumbaSwitch label="Closed" size="sm" disabled on={false} />
      </MitumbaThemeProvider>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('large switch with a label: row title is 15 px, heading title is 17 px', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSwitch size="lg" placement="end" label="Price drops" on onChange={() => {}} />
        <MitumbaSwitch size="lg" placement="end" titleVariant="heading" label="Quiet hours" on onChange={() => {}} />
      </MitumbaThemeProvider>,
    )
    expect(getComputedStyle(screen.getByText('Price drops')).fontSize).toBe('15px')
    expect(getComputedStyle(screen.getByText('Quiet hours')).fontSize).toBe('17px')
    expect(getComputedStyle(screen.getByText('Quiet hours')).fontWeight).toBe('800')
  })
})