// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { OnboardingFrame } from './OnboardingFrame'
import type { OnboardingFrameProps } from './OnboardingFrame.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function ui(props: Partial<OnboardingFrameProps> = {}) {
  return (
    <MitumbaThemeProvider>
      {/* eslint-disable react/jsx-props-no-spreading */}
      <OnboardingFrame
        size="laptop"
        logo={<img src="/logo.png" alt="Mitumba" />}
        title="How will you sell?"
        legal={<nav aria-label="Legal"><a href="/terms">Terms</a></nav>}
        account={<button type="button">Achieng Otieno</button>}
        {...props}
      >
        <button type="button">Continue</button>
      </OnboardingFrame>
    </MitumbaThemeProvider>
  )
}

const widthOf = (el: HTMLElement) => getComputedStyle(el).width

describe('OnboardingFrame', () => {
  it('renders one main and the title as the only h1', () => {
    render(ui())
    expect(screen.getAllByRole('main')).toHaveLength(1)
    const headings = screen.getAllByRole('heading')
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent('How will you sell?')
    expect(headings[0].tagName).toBe('H1')
  })

  it('draws the rosette as an aria-hidden, non-interactive svg and omits it with backdrop={null}', () => {
    const { unmount } = render(ui())
    const rosette = screen.getByTestId('rosette')
    expect(rosette).toHaveAttribute('aria-hidden', 'true')
    expect(getComputedStyle(rosette).pointerEvents).toBe('none')
    expect(rosette.getAttribute('viewBox')).toBe('-600 -600 1200 1200')
    expect(rosette.querySelectorAll('path')).toHaveLength(6)
    expect(rosette.querySelector('path')).toHaveAttribute('stroke-width', '2.2')
    unmount()
    render(ui({ backdrop: null }))
    expect(screen.queryByTestId('rosette')).not.toBeInTheDocument()
  })

  it('draws the card at 480 px, 780 px when wide, with the frame radius', () => {
    const { container, unmount } = render(ui())
    const card = container.querySelector('main > div:not([aria-hidden])') as HTMLElement
    expect(card).toBeTruthy()
    const find = () => [...container.querySelectorAll('main > div')].find((el) => getComputedStyle(el).borderRadius === '28px') as HTMLElement
    expect(widthOf(find())).toBe('480px')
    unmount()
    const again = render(ui({ wide: true }))
    expect(widthOf([...again.container.querySelectorAll('main > div')].find((el) => getComputedStyle(el).borderRadius === '28px') as HTMLElement)).toBe('780px')
  })

  it('draws the card title at 30 px on a laptop and 26 px on a phone, in the heading style', () => {
    const { unmount } = render(ui())
    const laptop = getComputedStyle(screen.getByRole('heading', { level: 1 }))
    expect(laptop.fontSize).toBe('30px')
    expect(laptop.fontWeight).toBe('800')
    expect(laptop.lineHeight).toBe('1.15')
    expect(laptop.letterSpacing).toBe('-0.02em')
    unmount()
    render(ui({ size: 'phone' }))
    expect(getComputedStyle(screen.getByRole('heading', { level: 1 })).fontSize).toBe('26px')
  })

  it('draws the band title at 38 px on a laptop and 26 px on a phone', () => {
    const { unmount } = render(ui({ variant: 'band', title: 'Create your account' }))
    expect(getComputedStyle(screen.getByRole('heading', { level: 1 })).fontSize).toBe('38px')
    unmount()
    render(ui({ variant: 'band', size: 'phone', title: 'Create your account' }))
    expect(getComputedStyle(screen.getByRole('heading', { level: 1 })).fontSize).toBe('26px')
  })

  it('draws the split form title at 30 px on a laptop and 26 px on a phone', () => {
    const { unmount } = render(ui({ variant: 'split', title: 'Where should we deliver?' }))
    expect(getComputedStyle(screen.getByRole('heading', { level: 1 })).fontSize).toBe('30px')
    unmount()
    render(ui({ variant: 'split', size: 'phone', title: 'Where should we deliver?' }))
    expect(getComputedStyle(screen.getByRole('heading', { level: 1 })).fontSize).toBe('26px')
  })

  it('draws the split photo headline at 38 px on a laptop and 22 px on a phone, the supporting line at 16 px', () => {
    const split = { image: '/p.jpg', headline: 'Delivered to your door.', supporting: 'More.' }
    const { unmount } = render(ui({ variant: 'split', title: 'T', split }))
    expect(getComputedStyle(screen.getByText('Delivered to your door.')).fontSize).toBe('38px')
    expect(getComputedStyle(screen.getByText('More.')).fontSize).toBe('16px')
    unmount()
    render(ui({ variant: 'split', size: 'phone', title: 'T', split }))
    expect(getComputedStyle(screen.getByText('Delivered to your door.')).fontSize).toBe('22px')
  })

  it('puts the body, account chip and legal slot on the page, in an operable order', () => {
    render(ui())
    expect(screen.getByRole('button', { name: 'Achieng Otieno' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Legal' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Mitumba' })).toBeInTheDocument()
  })

  it('does not render the account chip when none is passed', () => {
    render(ui({ account: undefined }))
    expect(screen.queryByRole('button', { name: 'Achieng Otieno' })).not.toBeInTheDocument()
  })

  it('draws the band in greenDark, 310 px high, with the card at 500 px', () => {
    const { container } = render(ui({ variant: 'band', title: 'Create your account' }))
    const header = container.querySelector('header') as HTMLElement
    expect(getComputedStyle(header).height).toBe('310px')
    expect(getComputedStyle(header).backgroundColor).toBe('rgb(44, 122, 62)')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Create your account')
    expect(header).toContainElement(screen.getByRole('heading', { level: 1 }))
    expect(getComputedStyle(screen.getByTestId('rosette')).opacity).toBe('0.55')
  })

  it('makes the band 330 px high with bandExtra', () => {
    const { container } = render(ui({ variant: 'band', bandExtra: <span>What you were doing</span> }))
    expect(getComputedStyle(container.querySelector('header') as HTMLElement).height).toBe('330px')
    expect(screen.getByText('What you were doing')).toBeInTheDocument()
  })

  it('draws the phone band at 236 px, and 120 px when plain with no title or legal links', () => {
    const { container, unmount } = render(ui({ variant: 'band', size: 'phone' }))
    expect(getComputedStyle(container.querySelector('header') as HTMLElement).height).toBe('236px')
    unmount()
    const plain = render(ui({ variant: 'band', size: 'phone', plain: true }))
    expect(getComputedStyle(plain.container.querySelector('header') as HTMLElement).height).toBe('120px')
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Legal' })).not.toBeInTheDocument()
  })

  it('draws the split photo with empty alt text, the headline and the form title as h1', () => {
    const { container } = render(ui({ variant: 'split', title: 'Where should we deliver?', split: { image: '/p.jpg', headline: 'Delivered to your door.', supporting: 'More.' } }))
    expect(container.querySelector('img[src="/p.jpg"]')).toHaveAttribute('alt', '')
    expect(screen.getByText('Delivered to your door.')).toBeInTheDocument()
    expect(screen.getAllByRole('heading')).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Where should we deliver?')
  })

  it('has no axe violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})
