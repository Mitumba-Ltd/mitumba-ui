// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaBanner } from './MitumbaBanner'
import type { MitumbaBannerProps } from './MitumbaBanner.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const strip = (p: Partial<MitumbaBannerProps> = {}) => (
  <MitumbaThemeProvider>
    <MitumbaBanner appearance="strip" severity="error" {...p}>
      Hand in the parcel at the counter
    </MitumbaBanner>
  </MitumbaThemeProvider>
)

const notice = (p: Partial<MitumbaBannerProps> = {}) => (
  <MitumbaThemeProvider>
    <MitumbaBanner appearance="notice" severity="warning" title="Your shop is paused" actionLabel="Turn it back on" {...p}>
      Buyers cannot place orders.
    </MitumbaBanner>
  </MitumbaThemeProvider>
)

describe('MitumbaBanner urgent strip', () => {
  it('is an alert with a bold lead-in before the message', () => {
    render(strip({ lead: 'Overdue by 2 h' }))
    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('Overdue by 2 h \u00b7 Hand in the parcel at the counter')
    expect(screen.getByText('Overdue by 2 h').tagName).toBe('B')
  })

  it('draws the photo as decorative unless it has alt text', () => {
    const { rerender, container } = render(strip({ media: { src: 'a.jpg' } }))
    expect(screen.queryByRole('img')).toBeNull()
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
    rerender(strip({ media: { src: 'a.jpg', alt: 'Linen dress' } }))
    expect(screen.getByRole('img', { name: 'Linen dress' })).toBeInTheDocument()
  })

  it('draws a border in the tone only when bordered', () => {
    const { rerender } = render(strip({ bordered: true }))
    expect(screen.getByRole('alert')).toHaveStyle({ border: `1px solid ${tokens.colors.errorBorder}` })
    rerender(strip({ bordered: false }))
    expect(screen.getByRole('alert')).not.toHaveStyle({ border: `1px solid ${tokens.colors.errorBorder}` })
  })

  it('draws a solid action that calls onAction', () => {
    const onAction = vi.fn()
    render(strip({ actionVariant: 'solid', actionLabel: 'Record the waybill', onAction }))
    fireEvent.click(screen.getByRole('button', { name: 'Record the waybill' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('keeps the underlined action as the default', () => {
    render(strip({ actionLabel: 'Fix it', onAction: vi.fn() }))
    expect(screen.getByRole('button', { name: 'Fix it' })).toHaveStyle({ textDecoration: 'underline' })
  })

  it('has no accessibility violations', async () => {
    const { container } = render(strip({ lead: 'Overdue by 2 h', media: { src: 'a.jpg' }, bordered: true, actionVariant: 'solid', actionLabel: 'Record' }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MitumbaBanner appearance="notice"', () => {
  it('is a status with a level 2 heading by default', () => {
    render(notice())
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Your shop is paused' })).toBeInTheDocument()
    expect(screen.getByText('Buyers cannot place orders.')).toBeInTheDocument()
  })

  it('uses the heading level given', () => {
    render(notice({ titleLevel: 3 }))
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  it('calls onAction from its action', () => {
    const onAction = vi.fn()
    render(notice({ onAction }))
    fireEvent.click(screen.getByRole('button', { name: 'Turn it back on' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('draws the tone: warning fill and border, or info', () => {
    const { rerender } = render(notice())
    expect(screen.getByRole('status')).toHaveStyle({ backgroundColor: tokens.colors.warningLight, border: `1px solid ${tokens.colors.warning}` })
    rerender(notice({ severity: 'info' }))
    expect(screen.getByRole('status')).toHaveStyle({ backgroundColor: tokens.colors.infoLight, border: `1px solid ${tokens.colors.info}` })
  })

  it('has no action when none is given', () => {
    render(notice({ actionLabel: undefined }))
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(notice({ icon: 'pause_circle' }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MitumbaBanner existing looks', () => {
  it('still draws the banner without the new props', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaBanner severity="success" title="Congratulations">Well done.</MitumbaBanner>
      </MitumbaThemeProvider>,
    )
    expect(screen.getByRole('status')).toHaveTextContent('Congratulations')
  })
})
