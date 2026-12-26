// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { ListingCard } from './ListingCard'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

const base = { id: 'p1', title: 'Linen blouse', price: 1800, media: ['https://example.com/a.jpg'] }

describe('ListingCard preview', () => {
  it('is a figure with a visually hidden caption', () => {
    wrap(<ListingCard id={base.id} title={base.title} price={base.price} media={base.media} preview />)
    const figure = screen.getByRole('figure')
    expect(figure).toHaveAccessibleName('Preview: how buyers see it')
    expect(screen.queryByRole('article')).toBeNull()
  })

  it('has nothing to focus or press, even when handlers are passed', () => {
    const onClick = vi.fn()
    const onSave = vi.fn()
    const onCart = vi.fn()
    const { container } = wrap(
      <ListingCard id="p1" title="Linen blouse" price={1800} media={['a.jpg', 'b.jpg']} preview onClick={onClick} onSaveToggle={onSave} onAddToCart={onCart} href="/x" />,
    )
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    expect(screen.queryAllByRole('link')).toHaveLength(0)
    expect(container.querySelectorAll('a, button, [tabindex]')).toHaveLength(0)
    fireEvent.click(screen.getByRole('figure'))
    expect(onClick).not.toHaveBeenCalled()
    expect(onSave).not.toHaveBeenCalled()
    expect(onCart).not.toHaveBeenCalled()
  })

  it('draws the card at 240 px with a photo 1.15 times as tall, radius 18 and the step shadow', () => {
    wrap(<ListingCard id="p1" title="Linen blouse" price={1800} media={[]} preview />)
    const figure = screen.getByRole('figure')
    expect(figure).toHaveStyle({ width: '240px', borderRadius: `${tokens.radius.card}px`, backgroundColor: colors.white, overflow: 'hidden' })
    expect(screen.getByTestId('listing-preview-photo')).toHaveStyle({ height: '276px' })
  })

  it.each([
    [220, '253px'],
    [260, '299px'],
  ])('scales the photo at width %i', (width, height) => {
    wrap(<ListingCard id="p1" title="Linen blouse" price={1800} media={[]} preview width={width} />)
    expect(screen.getByRole('figure')).toHaveStyle({ width: `${width}px` })
    expect(screen.getByTestId('listing-preview-photo')).toHaveStyle({ height })
  })

  it('shows a sunken placeholder with an image icon when there is no photo', () => {
    wrap(<ListingCard id="p1" title="Linen blouse" price={1800} media={[]} preview />)
    const photo = screen.getByTestId('listing-preview-photo')
    expect(photo).toHaveStyle({ backgroundColor: colors.backgroundSunken })
    expect(photo.querySelector('[data-icon="image"]')).not.toBeNull()
    expect(photo.querySelector('img')).toBeNull()
  })

  it('shows the photo when there is one, and a heart that is not interactive', () => {
    wrap(<ListingCard id="p1" title="Linen blouse" price={1800} media={['a.jpg']} preview />)
    expect(screen.getByTestId('listing-preview-photo').querySelector('img')).toHaveAttribute('src', 'a.jpg')
    const heart = screen.getByTestId('listing-preview-heart')
    expect(heart).toHaveAttribute('aria-hidden', 'true')
    expect(heart).toHaveStyle({ width: '32px', height: '32px', top: '10px', right: '10px' })
  })

  it('shows the formatted price in the heading font', () => {
    wrap(<ListingCard id="p1" title="Linen blouse" price={1800} media={[]} preview />)
    expect(screen.getByTestId('listing-preview-price')).toHaveTextContent('KES 1,800')
    expect(screen.getByTestId('listing-preview-price')).toHaveStyle({ fontSize: '17px', fontWeight: '800', color: colors.textPrimary })
  })

  it('says the price is missing in words, in the error text colour', () => {
    wrap(<ListingCard id="p1" title="Linen blouse" price={0} media={[]} preview missingPriceLabel="Add a price" />)
    const price = screen.getByTestId('listing-preview-price')
    expect(price).toHaveTextContent('Add a price')
    expect(price).toHaveStyle({ color: colors.errorDark, fontSize: '15px', fontWeight: '700' })
  })

  it('shows the title, the meta line and the shop row with its tile and verified tick', () => {
    wrap(
      <ListingCard
        id="p1"
        title="Linen blouse"
        price={1800}
        media={[]}
        preview
        meta="S · Like new"
        shop={{ name: 'Mama Thrift', initials: 'MT', verified: true }}
      />,
    )
    expect(screen.getByText('Linen blouse')).toHaveStyle({ fontSize: '13px', fontWeight: '600' })
    expect(screen.getByText('S · Like new')).toHaveStyle({ fontSize: '12px', color: colors.textSecondary })
    expect(screen.getByText('Mama Thrift')).toBeInTheDocument()
    const tile = screen.getByTestId('listing-preview-shop-tile')
    expect(tile).toHaveAttribute('aria-hidden', 'true')
    expect(tile).toHaveStyle({ width: '20px', height: '20px', backgroundColor: colors.earthLight, color: colors.earthDark })
    expect(screen.getByText('Verified')).toBeInTheDocument()
  })

  it('leaves the interactive card unchanged', () => {
    const onClick = vi.fn()
    wrap(<ListingCard id="p1" title="Linen blouse" price={1800} media={['a.jpg']} onClick={onClick} onSaveToggle={() => {}} onAddToCart={() => {}} />)
    expect(screen.getByRole('article', { name: 'Linen blouse' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save to wishlist' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Linen blouse' }))
    expect(onClick).toHaveBeenCalledWith('p1')
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(
      <>
        <ListingCard id="p1" title="Linen blouse" price={1800} media={['a.jpg']} preview meta="S · Like new" shop={{ name: 'Mama Thrift', initials: 'MT', verified: true }} />
        <ListingCard id="p2" title="Linen blouse" price={0} media={[]} preview missingPriceLabel="Add a price" />
      </>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})