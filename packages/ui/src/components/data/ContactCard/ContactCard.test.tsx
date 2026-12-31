// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as entry from '../../../index'
import { ContactCard } from './ContactCard'
import type { ContactCardProps } from './ContactCard.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const base: ContactCardProps = {
  title: 'Buyer and delivery',
  name: 'Achieng',
  line: 'Kisumu',
  initials: 'A',
  message: { href: '#chat' },
  place: { icon: 'directions_bus', name: 'Easy Coach', address: 'Accra Road' },
}

const ui = (props: Partial<ContactCardProps> = {}) => (
  <MitumbaThemeProvider>
    <ContactCard {...base} {...props} />
  </MitumbaThemeProvider>
)

describe('ContactCard', () => {
  it('is exported from the package entry', () => {
    expect(typeof (entry as Record<string, unknown>).ContactCard).toBe('function')
  })

  it('is a section named by its title, with a heading of the given level', () => {
    const { rerender } = render(ui())
    expect(screen.getByRole('region', { name: 'Buyer and delivery' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    rerender(ui({ titleLevel: 3 }))
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  it('names the Message link with the person', () => {
    render(ui())
    const link = screen.getByRole('link', { name: 'Message Achieng' })
    expect(link).toHaveAttribute('href', '#chat')
  })

  it('draws a button that calls onClick when there is no href, and uses a given label', () => {
    const onClick = vi.fn()
    render(ui({ message: { onClick, label: 'Chat' } }))
    fireEvent.click(screen.getByRole('button', { name: 'Chat Achieng' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('draws no Message control when none is given', () => {
    render(ui({ message: undefined }))
    expect(screen.queryByRole('link')).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('shows the place with its address, and leaves the block out when absent', () => {
    const { rerender } = render(ui())
    expect(screen.getByText('Easy Coach')).toBeInTheDocument()
    expect(screen.getByText('Accra Road')).toBeInTheDocument()
    rerender(ui({ place: undefined }))
    expect(screen.queryByText('Easy Coach')).toBeNull()
  })

  it('hides the avatar from assistive tech and shows only what the caller passes', () => {
    render(ui({ line: undefined }))
    expect(screen.getByText('A')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByText('Kisumu')).toBeNull()
  })

  it('draws a business avatar as a rounded square', () => {
    render(ui({ initials: 'KK', avatar: { shape: 'square', tone: 'info' } }))
    expect(screen.getByText('KK')).toHaveStyle({ width: '40px', height: '40px' })
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('ContactCard look="details"', () => {
  it('draws the title, the bold name and its lines, with no Message control', async () => {
    const { container } = render(<MitumbaThemeProvider><ContactCard look="details" title="Delivery" name="Collect from a pickup point" lines={['Pickup Mtaani · Kilimani Mall', 'Open 8:00 to 20:00']} /></MitumbaThemeProvider>)
    expect(screen.getByRole('heading', { name: 'Delivery' })).toBeInTheDocument()
    expect(screen.getByText('Collect from a pickup point')).toBeInTheDocument()
    expect(screen.getByText('Open 8:00 to 20:00')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
    expect(await axe(container)).toHaveNoViolations()
  })
})
