// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme'
import { StoreCard } from './StoreCard'
import type { HeadingLevel } from '../../../types/semantic'

expect.extend(toHaveNoViolations)

const HOST_FONT = '"Comic Sans MS", cursive'

afterEach(cleanup)

describe('StoreCard', () => {
  it('renders store name', () => {
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" /></MitumbaThemeProvider>)
    expect(screen.getByText('KisumuKicks')).toBeInTheDocument()
  })

  it('renders subtitle', () => {
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" subtitle="24 listings" /></MitumbaThemeProvider>)
    expect(screen.getByText('24 listings')).toBeInTheDocument()
  })

  it('renders initials in avatar', () => {
    render(<MitumbaThemeProvider><StoreCard name="Kisumu Kicks" /></MitumbaThemeProvider>)
    expect(screen.getByText('KK')).toBeInTheDocument()
  })

  it('calls onClick when clicked (button surface)', () => {
    const onClick = vi.fn()
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" onClick={onClick} /></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: /KisumuKicks/ }))
    expect(onClick).toHaveBeenCalled()
  })

  it('renders a link surface with unique accessible name when href is provided', () => {
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" subtitle="24 listings" href="/stores/kk" /></MitumbaThemeProvider>)
    expect(screen.getByRole('link', { name: 'KisumuKicks, 24 listings' })).toHaveAttribute('href', '/stores/kk')
  })

  it('renders a noninteractive article when neither href nor onClick provided', () => {
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" /></MitumbaThemeProvider>)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('article')).toBeInTheDocument()
  })

  it('exposes the surface as a native, keyboard-operable button', () => {
    const onClick = vi.fn()
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" onClick={onClick} /></MitumbaThemeProvider>)
    const button = screen.getByRole('button', { name: /KisumuKicks/ })
    expect(button.tagName).toBe('BUTTON')
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('omits titleLevel by default, rendering a non-heading name element', () => {
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" /></MitumbaThemeProvider>)
    expect(screen.getByText('KisumuKicks').tagName).toBe('P')
  })

  it.each([1, 2, 3, 4, 5, 6] as HeadingLevel[])('emits an h%s element when titleLevel is set', (level) => {
    render(<MitumbaThemeProvider><StoreCard name="KisumuKicks" titleLevel={level} /></MitumbaThemeProvider>)
    expect(screen.getByText('KisumuKicks').tagName).toBe(`H${level}`)
  })

  it('inherits the host theme typography.fontFamily on the name (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } })
    render(
      <ThemeProvider theme={hostTheme}>
        <StoreCard name="KisumuKicks" subtitle="24 listings" titleLevel={2} />
      </ThemeProvider>,
    )
    expect(screen.getByText('KisumuKicks').style.fontFamily).toBe('')
    expect(screen.getByText('24 listings').style.fontFamily).toBe('')
  })

  it('has no axe violations as a link', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <StoreCard name="KisumuKicks" subtitle="24 listings" href="/stores/kk" titleLevel={2} />
      </MitumbaThemeProvider>,
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})

describe('StoreCard, shop card with strip and follow', () => {
  const rich = { name: 'Wanjiru Vintage', cityLabel: 'Nairobi', ratingLabel: '4.9 (212)', followerCountLabel: '1.2k followers', coverImages: ['/a.jpg', '/b.jpg', '/c.jpg', '/d.jpg'], href: '/shop/wv' };
  const show = (extra = {}) => render(<MitumbaThemeProvider><StoreCard {...rich} {...extra} /></MitumbaThemeProvider>);

  it('shows at most three pieces in the strip and the facts line', () => {
    show();
    expect(screen.getByTestId('store-card-strip').querySelectorAll('img')).toHaveLength(3);
    expect(screen.getByText('Nairobi · 4.9 (212) · 1.2k followers')).toBeInTheDocument();
  });

  it('has no strip without cover images', () => {
    show({ coverImages: undefined });
    expect(screen.queryByTestId('store-card-strip')).toBeNull();
  });

  it('names the verified tick for assistive technology', () => {
    show({ verified: true, verifiedLabel: 'Verified shop' });
    expect(screen.getByRole('img', { name: 'Verified shop' })).toBeInTheDocument();
  });

  it('keeps the follow control outside the link, so nothing is nested', () => {
    show({ followSlot: <button type="button">Follow</button> });
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/shop/wv');
    expect(link).not.toContainElement(screen.getByRole('button', { name: 'Follow' }));
  });

  it('keeps today\'s card when none of the new props is set', () => {
    render(<MitumbaThemeProvider><StoreCard name="Old shop" subtitle="12 listings" /></MitumbaThemeProvider>);
    expect(screen.getByText('12 listings')).toBeInTheDocument();
    expect(screen.queryByTestId('store-card-strip')).toBeNull();
  });

  it('look="marketplace" draws the footer line under the row', () => {
    render(<MitumbaThemeProvider><StoreCard look="marketplace" name="Wanjiru Vintage" cityLabel="Nairobi" ratingLabel="4.9 (214)" footerLabel="42 pieces · Replies in about an hour" coverImages={['/a.jpg', '/b.jpg', '/c.jpg']} /></MitumbaThemeProvider>)
    expect(screen.getByTestId('store-card-footer')).toHaveTextContent('42 pieces · Replies in about an hour')
    expect(screen.getByText('Nairobi · 4.9 (214)')).toBeInTheDocument()
    expect(screen.getByTestId('store-card-strip')).toBeInTheDocument() // 96 px on a phone, 120 px on a laptop: media queries are not resolved in jsdom
  })

  it('draws no footer line without look="marketplace"', () => {
    render(<MitumbaThemeProvider><StoreCard name="A B" cityLabel="Nairobi" footerLabel="x" /></MitumbaThemeProvider>)
    expect(screen.queryByTestId('store-card-footer')).not.toBeInTheDocument()
  })

  describe('photo looks', () => {
    const photos = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((n) => `https://example.test/${n}.jpg`)
    const follow = <button type="button">Follow</button>

    it('inset shows at most three photos, the shop line, Follow outside the link and the footer', () => {
      const { container } = render(<MitumbaThemeProvider><StoreCard look="inset" name="Wanjiru Vintage" cityLabel="Nairobi" ratingLabel="4.9 (214)" footerLabel="42 pieces · Replies in about an hour" coverImages={photos} href="/shops/wv" followSlot={follow} /></MitumbaThemeProvider>)
      expect(container.querySelectorAll('[data-testid="store-card-photos"] img')).toHaveLength(3)
      expect(screen.getByText('Nairobi · 4.9 (214)')).toBeInTheDocument()
      expect(screen.getByTestId('store-card-footer')).toHaveTextContent('42 pieces')
      expect(screen.getByRole('link', { name: 'Wanjiru Vintage' })).not.toContainElement(screen.getByRole('button', { name: 'Follow' }))
    })

    it('latest shows six photos, the badge and the menu beside the name', () => {
      const { container } = render(<MitumbaThemeProvider><StoreCard look="latest" name="Kilimani Closet" cityLabel="Nairobi" badge="2 new" menuSlot={<button type="button" aria-label="More">...</button>} coverImages={photos} href="/shops/kc" /></MitumbaThemeProvider>)
      expect(container.querySelectorAll('[data-testid="store-card-photos"] img')).toHaveLength(6)
      expect(screen.getByText('2 new')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Kilimani Closet' })).toBeInTheDocument()
    })

    it('has no axe violations in either look, as a list of cards with headings', async () => {
      const { container } = render(
        <MitumbaThemeProvider>
          <StoreCard look="inset" titleLevel={2} name="Wanjiru Vintage" cityLabel="Nairobi" coverImages={photos} href="/a" followSlot={follow} />
          <StoreCard look="latest" titleLevel={2} name="Kilimani Closet" badge="2 new" menuSlot={<button type="button" aria-label="More about Kilimani Closet">...</button>} coverImages={photos} href="/b" />
        </MitumbaThemeProvider>,
      )
      expect(await axe(container)).toHaveNoViolations()
    })
  })
});
