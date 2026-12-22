// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaCheckbox } from './MitumbaCheckbox'
import type { MitumbaCheckboxProps } from './MitumbaCheckbox.types'

function renderCheckbox(props: MitumbaCheckboxProps) {
  return render(
    <MitumbaThemeProvider>
      <MitumbaCheckbox 
        checked={props.checked}
        onChange={props.onChange}
        label={props.label}
        disabled={props.disabled}
        indeterminate={props.indeterminate}
        sx={props.sx}
      />
    </MitumbaThemeProvider>,
  )
}

afterEach(() => {
  cleanup()
})

describe('MitumbaCheckbox', () => {
  it('renders with a label', () => {
    renderCheckbox({ label: 'Remember me', checked: false, onChange: () => {} })
    expect(screen.getByText('Remember me')).toBeInTheDocument()
  })

  it('calls onChange when clicked', () => {
    const onChange = vi.fn()
    renderCheckbox({ label: 'Accept', checked: false, onChange })
    
    fireEvent.click(screen.getByLabelText('Accept'))
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('reflects checked state', () => {
    renderCheckbox({ label: 'Accept', checked: true, onChange: () => {} })
    expect(screen.getByLabelText('Accept')).toBeChecked()
  })

  it('supports indeterminate state', () => {
    renderCheckbox({ label: 'Select All', indeterminate: true, onChange: () => {} })
    const checkbox = screen.getByLabelText('Select All')
    expect((checkbox as HTMLInputElement).indeterminate).toBe(true)
  })

  it('respects disabled state', () => {
    const onChange = vi.fn()
    renderCheckbox({ label: 'Disabled', disabled: true, checked: false, onChange })
    
    const checkbox = screen.getByLabelText('Disabled')
    expect(checkbox).toBeDisabled()
    
    fireEvent.click(checkbox)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('renders without a label as an accessible checkbox', () => {
    renderCheckbox({ checked: false, onChange: () => {} })
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
  })
})

describe('MitumbaCheckbox appearance="card"', () => {
  const label = (
    <>
      I agree that the provider scans my face. <a href="/privacy">Privacy notice</a>
    </>
  )

  function renderCard({ checked = false, onChange = () => {}, ...rest }: Partial<MitumbaCheckboxProps> = {}) {
    return render(
      <MitumbaThemeProvider>
        <MitumbaCheckbox appearance="card" label={label} checked={checked} onChange={onChange} disabled={rest.disabled} error={rest.error} id={rest.id} />
      </MitumbaThemeProvider>,
    )
  }

  it('is a real checkbox named by the paragraph', () => {
    renderCard()
    const box = screen.getByRole('checkbox', { name: /I agree that the provider scans my face/ })
    expect(box).toHaveAttribute('type', 'checkbox')
    expect(box).not.toBeChecked()
  })

  it('never checks itself and reports the new value on click', () => {
    const onChange = vi.fn()
    renderCard({ onChange })
    const box = screen.getByRole('checkbox')
    fireEvent.click(box)
    expect(onChange).toHaveBeenCalledWith(true)
    expect(box).not.toBeChecked()
  })

  it('toggles from anywhere on the card', () => {
    const onChange = vi.fn()
    renderCard({ onChange })
    fireEvent.click(screen.getByText(/I agree that the provider/))
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('does not toggle when a link in the label is used', () => {
    const onChange = vi.fn()
    renderCard({ onChange })
    const link = screen.getByRole('link', { name: 'Privacy notice' })
    link.addEventListener('click', (e) => e.preventDefault())
    fireEvent.click(link)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('reflects checked and shows the tick', () => {
    renderCard({ checked: true })
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(document.body.textContent).toContain('check')
  })

  it('shows no tick when unchecked', () => {
    renderCard({ checked: false })
    expect(document.body.textContent).not.toContain('check')
  })

  it('shows the error under the card and links it to the input', () => {
    renderCard({ error: 'Tick this box to continue' })
    const box = screen.getByRole('checkbox')
    expect(box).toHaveAttribute('aria-invalid', 'true')
    const message = screen.getByText('Tick this box to continue')
    expect(box.getAttribute('aria-describedby')).toBe(message.closest('[id]')?.id)
  })

  it('is not invalid without an error', () => {
    renderCard()
    expect(screen.getByRole('checkbox')).not.toHaveAttribute('aria-invalid')
  })

  it('uses the given id on the input', () => {
    renderCard({ id: 'consent' })
    expect(screen.getByRole('checkbox')).toHaveAttribute('id', 'consent')
  })

  it('respects disabled', () => {
    const onChange = vi.fn()
    renderCard({ disabled: true, onChange })
    const box = screen.getByRole('checkbox')
    expect(box).toBeDisabled()
    fireEvent.click(box)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('keeps the plain appearance by default', () => {
    renderCheckbox({ label: 'Plain', checked: false })
    expect(screen.getByLabelText('Plain')).toBeInTheDocument()
    expect(document.body.textContent).not.toContain('check')
  })
})
