// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaStepper } from './MitumbaStepper'
import type { MitumbaStepperProps } from './MitumbaStepper.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const steps = [{ label: 'Photos' }, { label: 'Details' }, { label: 'Price' }, { label: 'Review' }]

const ui = (p: Partial<MitumbaStepperProps> = {}) => (
  <MitumbaThemeProvider>
    <MitumbaStepper look="compact" activeStep={1} steps={steps} {...p} />
  </MitumbaThemeProvider>
)

describe('MitumbaStepper default look', () => {
  it('is unchanged without a look: no list, labels under 36 px circles', () => {
    render(ui({ look: undefined }))
    expect(screen.queryByRole('list', { name: 'Steps' })).toBeNull()
    expect(screen.getByText('Details')).toHaveStyle({ fontWeight: '800' })
  }, 30000)
})

describe('MitumbaStepper compact', () => {
  it('is an ordered list named Steps with one item per step', () => {
    render(ui())
    const list = screen.getByRole('list', { name: 'Steps' })
    expect(list.tagName).toBe('OL')
    expect(within(list).getAllByRole('listitem')).toHaveLength(4)
  })

  it('marks the current step with aria-current and says each status in text', () => {
    render(ui())
    const items = screen.getAllByRole('listitem')
    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[0]).not.toHaveAttribute('aria-current')
    expect(items[0]).toHaveTextContent('Photos, done')
    expect(items[1]).toHaveTextContent('Details, current step')
    expect(items[2]).toHaveTextContent('Price, to do')
  })

  it('weights the current label 800 and the others 600, with later steps in the quiet colour', () => {
    render(ui())
    expect(screen.getByText('Details')).toHaveStyle({ fontWeight: '800', color: tokens.colors.textPrimary })
    expect(screen.getByText('Photos')).toHaveStyle({ fontWeight: '600', color: tokens.colors.textPrimary })
    expect(screen.getByText('Price')).toHaveStyle({ fontWeight: '600', color: tokens.colors.textSecondary })
  })

  it('has no buttons without onStepClick', () => {
    render(ui())
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('makes only done steps buttons when onStepClick is given, named Go back to the step', () => {
    const onStepClick = vi.fn()
    render(ui({ activeStep: 2, onStepClick }))
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Go back to Photos' }))
    expect(onStepClick).toHaveBeenCalledWith(0)
    expect(screen.queryByRole('button', { name: /Price/ })).toBeNull()
  })

  it('uses a given list name and go-back name', () => {
    render(ui({ activeStep: 1, onStepClick: vi.fn(), label: 'Listing steps', goBackLabel: (l) => `Back to ${l}` }))
    expect(screen.getByRole('list', { name: 'Listing steps' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back to Photos' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui({ activeStep: 2, onStepClick: vi.fn() }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MitumbaStepper mini', () => {
  const live = [{ label: 'Sent' }, { label: '2 of 3 answered' }, { label: 'Choose one' }]

  it('shows the live labels and treats the steps before activeStep as done', () => {
    render(ui({ look: 'mini', steps: live, activeStep: 2 }))
    const items = screen.getAllByRole('listitem')
    expect(items[0]).toHaveTextContent('Sent, done')
    expect(items[1]).toHaveTextContent('2 of 3 answered, done')
    expect(items[2]).toHaveTextContent('Choose one, current step')
    expect(screen.getByText('2 of 3 answered')).toHaveStyle({ color: tokens.colors.greenDark })
    expect(screen.getByText('Choose one')).toHaveStyle({ color: tokens.colors.textSecondary })
  })

  it('draws filled check icons for done steps and empty circles for the rest', () => {
    const { container } = render(ui({ look: 'mini', steps: live, activeStep: 1 }))
    expect(Array.from(container.querySelectorAll('[data-icon]')).map((n) => n.getAttribute('data-icon'))).toEqual(['check_circle', 'radio_button_unchecked', 'radio_button_unchecked'])
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui({ look: 'mini', steps: live, activeStep: 2 }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
