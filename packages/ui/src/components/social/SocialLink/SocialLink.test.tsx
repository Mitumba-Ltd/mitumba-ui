// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SocialLink, InstagramLink, FacebookLink, XLink, WhatsAppLink, TikTokLink } from './SocialLink'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

describe('SocialLink', () => {
  it('is an anchor named by its label, opening in a new tab safely', () => {
    render(<MitumbaThemeProvider><SocialLink network="tiktok" href="https://tiktok.com/@mitumba" label="Mitumba on TikTok" /></MitumbaThemeProvider>)
    const link = screen.getByRole('link', { name: 'Mitumba on TikTok' })
    expect(link).toHaveAttribute('href', 'https://tiktok.com/@mitumba')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('hides the mark from assistive technology', () => {
    render(<MitumbaThemeProvider><SocialLink network="x" href="https://x.com/m" label="Mitumba on X" /></MitumbaThemeProvider>)
    expect(screen.getByRole('link').querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('opens in the same tab when external is false', () => {
    render(<MitumbaThemeProvider><SocialLink network="x" href="/x" label="X" external={false} /></MitumbaThemeProvider>)
    expect(screen.getByRole('link')).not.toHaveAttribute('target')
  })

  it('draws a different mark per network', () => {
    const d = (node: React.ReactElement) => {
      const { container, unmount } = render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
      const value = container.querySelector('path')?.getAttribute('d')
      unmount()
      return value
    }
    const marks = [
      d(<InstagramLink href="#" label="i" />),
      d(<FacebookLink href="#" label="f" />),
      d(<XLink href="#" label="x" />),
      d(<WhatsAppLink href="#" label="w" />),
      d(<TikTokLink href="#" label="t" />),
    ]
    expect(new Set(marks).size).toBe(5)
    marks.forEach((m) => expect(m?.length).toBeGreaterThan(100))
  })

  it('sizes the target 44 px by default and 36 px compact', () => {
    render(<MitumbaThemeProvider><SocialLink network="x" href="#" label="A" /><SocialLink network="x" href="#" label="B" size="compact" /></MitumbaThemeProvider>)
    expect(getComputedStyle(screen.getByRole('link', { name: 'A' })).width).toBe('44px')
    expect(getComputedStyle(screen.getByRole('link', { name: 'B' })).width).toBe('36px')
  })

  it('renders on the server as a plain anchor, with no script needed', () => {
    const html = renderToStaticMarkup(<MitumbaThemeProvider><InstagramLink href="https://instagram.com/m" label="Mitumba on Instagram" /></MitumbaThemeProvider>)
    expect(html).toContain('<a ')
    expect(html).toContain('href="https://instagram.com/m"')
    expect(html).toContain('aria-label="Mitumba on Instagram"')
  })

  it('has no axe violations', async () => {
    const { container } = render(<MitumbaThemeProvider><SocialLink network="facebook" href="https://facebook.com/m" label="Mitumba on Facebook" /></MitumbaThemeProvider>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
