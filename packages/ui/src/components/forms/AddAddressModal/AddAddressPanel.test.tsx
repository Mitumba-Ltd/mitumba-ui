// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { AddAddressModal } from './AddAddressModal'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const values = { label: 'Mum, Kisumu', fullName: 'Grace Njoroge', line1: 'Milimani Road', city: 'Kisumu', county: 'Kisumu', phone: '0712345678' }
const setup = (props: Partial<Parameters<typeof AddAddressModal>[0]> = {}) => {
  const onClose = vi.fn()
  const onSave = vi.fn()
  const view = render(
    <MitumbaThemeProvider>
      <AddAddressModal open onClose={onClose} onSave={onSave} look="panel" {...props} />
    </MitumbaThemeProvider>,
  )
  return { onClose, onSave, ...view }
}

describe('AddAddressModal look="panel"', () => {
  it('is a labelled dialog named "Add an address" with the chosen fields and help lines', () => {
    setup()
    const dialog = screen.getByRole('dialog', { name: 'Add an address' })
    expect(dialog).toHaveAttribute('data-look', 'panel')
    ;['Label', 'Full name', 'Address line 1', 'Address line 2 (optional)', 'City or town', 'Phone for the rider'].forEach((name) => {
      expect(screen.getByLabelText(name)).toBeInTheDocument()
    })
    expect(screen.getByText('For you only, like Home or Work.')).toBeInTheDocument()
    expect(screen.getByText('Riders call this number.')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Use as my default address' })).not.toBeChecked()
  })

  it('draws 48 px fields', () => {
    setup()
    expect(getComputedStyle(screen.getByLabelText('Full name').parentElement as HTMLElement).height).toBe('48px')
  })

  it('is 480 px wide on a laptop and Cancel closes it', () => {
    const { onClose } = setup()
    const paper = screen.getByRole('dialog', { name: 'Add an address' })
    expect(getComputedStyle(paper).width).toBe('480px')
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('shows the required fields as errors and does not save when empty', () => {
    const { onSave } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Save address' }))
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByText('Label is required')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid phone number')).toBeInTheDocument()
  })

  it('saves the prefilled values, with the default flag the user ticked', () => {
    const { onSave } = setup({ initialValues: values })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Use as my default address' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save address' }))
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ ...values, isDefault: true }))
  })

  it('takes its texts from labels and shows a failed save', () => {
    setup({ labels: { title: 'Nyongeza ya anwani', save: 'Hifadhi' }, error: 'Could not save.' })
    expect(screen.getByRole('dialog', { name: 'Nyongeza ya anwani' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hifadhi' })).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Could not save.')
  })

  it('keeps the centred dialog by default', () => {
    render(<MitumbaThemeProvider><AddAddressModal open onClose={() => {}} onSave={() => {}} /></MitumbaThemeProvider>)
    expect(screen.getByText('Add Delivery Address')).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Add an address' })).toBeNull()
  })

  it('has no accessibility violations', async () => {
    setup({ initialValues: values })
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
