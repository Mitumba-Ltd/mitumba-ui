// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { StatusChip } from '../StatusChip'
import { MediaTile, MediaTileMenuButton } from './MediaTile'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (el: React.ReactElement) => render(<MitumbaThemeProvider>{el}</MitumbaThemeProvider>)

describe('MediaTile own stock', () => {
  it('draws radius 18, a 190 px photo, the title, price and views', () => {
    wrap(<MediaTile title="Linen blouse" price="KES 1,800" stat={{ icon: 'visibility', text: '214' }} photo={{ src: 'a.jpg' }} />)
    expect(screen.getByRole('article')).toHaveStyle({ borderRadius: `${tokens.radius.card}px`, backgroundColor: colors.white, overflow: 'hidden' })
    expect(screen.getByTestId('media-tile-photo')).toHaveStyle({ height: '190px' })
    expect(screen.getByText('Linen blouse')).toHaveStyle({ fontSize: '13.5px', fontWeight: '700' })
    expect(screen.getByText('KES 1,800')).toHaveStyle({ fontSize: '14px', fontWeight: '800', color: colors.textPrimary })
    expect(screen.getByText('214')).toHaveStyle({ fontSize: '12px', fontWeight: '600', color: colors.textSecondary })
  })

  it('shows the empty price label in the accessible secondary colour', () => {
    wrap(<MediaTile title="Linen blouse" emptyPriceLabel="No price" />)
    expect(screen.getByText('No price')).toHaveStyle({ color: colors.textSecondary, fontWeight: '800' })
  })

  it('draws the chips over the photo at their corners', () => {
    wrap(
      <MediaTile
        title="Linen blouse"
        topLeft={<StatusChip label="Live" tone="done" />}
        bottomLeft={<StatusChip label="2 left" tone="warn" onImage />}
        topRight={<StatusChip label="Good fit" tone="info" />}
      />,
    )
    const photo = screen.getByTestId('media-tile-photo')
    expect(photo).toHaveTextContent('Live')
    expect(photo).toHaveTextContent('2 left')
    expect(photo).toHaveTextContent('Good fit')
  })

  it('shows a sunken placeholder with an image icon when there is no photo, and a decorative photo otherwise', () => {
    const { container, unmount } = wrap(<MediaTile title="Linen blouse" />)
    expect(screen.getByTestId('media-tile-photo')).toHaveStyle({ backgroundColor: colors.backgroundSunken })
    expect(container.querySelector('[data-icon="image"]')).not.toBeNull()
    unmount()
    const withPhoto = wrap(<MediaTile title="Linen blouse" photo={{ src: 'a.jpg' }} />)
    expect(withPhoto.container.querySelector('img')).toHaveAttribute('alt', '')
    withPhoto.unmount()
    wrap(<MediaTile title="Linen blouse" photo={{ src: 'a.jpg', alt: 'Front of the blouse' }} />)
    expect(screen.getByAltText('Front of the blouse')).toBeInTheDocument()
  })
})

describe('MediaTile stock to buy', () => {
  const buy = {
    path: 'Women · Tops',
    title: 'Mixed tops, grade A',
    price: 'From 9,800',
    priceNote: '≈ 210 a kg',
    seller: { name: 'Mama Thrift', place: 'Kisii', verified: true },
  }

  it('draws radius 16, a 110 px photo, the path, title, price in green, note and seller', () => {
    wrap(<MediaTile {...buy} />)
    expect(screen.getByRole('article')).toHaveStyle({ borderRadius: `${tokens.radius.xl}px` })
    expect(screen.getByTestId('media-tile-photo')).toHaveStyle({ height: '110px' })
    expect(screen.getByText('Women · Tops')).toHaveStyle({ fontSize: '11.5px', fontWeight: '600', color: colors.textSecondary })
    expect(screen.getByText('Mixed tops, grade A')).toHaveStyle({ fontSize: '14px', fontWeight: '800' })
    expect(screen.getByText('From 9,800')).toHaveStyle({ color: colors.greenDark, fontWeight: '800' })
    expect(screen.getByText('≈ 210 a kg')).toHaveStyle({ fontSize: '12px', fontWeight: '500' })
    expect(screen.getByText('Mama Thrift')).toBeInTheDocument()
    expect(screen.getByText('Verified')).toBeInTheDocument()
    expect(screen.getByText('· Kisii')).toBeInTheDocument()
  })

  it('takes the photo height it is given', () => {
    wrap(<MediaTile {...buy} photoHeight={84} />)
    expect(screen.getByTestId('media-tile-photo')).toHaveStyle({ height: '84px' })
  })
})

describe('MediaTile link, menu and action', () => {
  it('is one link named by its title, price and chips', () => {
    wrap(<MediaTile href="/listings/1" title="Linen blouse" price="KES 1,800" topLeft={<StatusChip label="Live" tone="done" />} bottomLeft={<StatusChip label="2 left" tone="warn" onImage />} />)
    const link = screen.getByRole('link', { name: /Linen blouse/ })
    expect(link).toHaveAttribute('href', '/listings/1')
    expect(link).toHaveAccessibleName('Linen blouse KES 1,800 Live 2 left')
  })

  it('has no link when there is no href', () => {
    wrap(<MediaTile title="Linen blouse" price="KES 1,800" />)
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('keeps the menu a separate button that does not follow the link', () => {
    const onMenu = vi.fn()
    wrap(<MediaTile href="/listings/1" title="Linen blouse" price="KES 1,800" menu={<MediaTileMenuButton aria-label="More for Linen blouse" onClick={onMenu} />} />)
    const menu = screen.getByRole('button', { name: 'More for Linen blouse' })
    expect(menu).toHaveAttribute('aria-haspopup', 'menu')
    expect(menu.closest('a')).toBeNull()
    fireEvent.click(menu)
    expect(onMenu).toHaveBeenCalledTimes(1)
  })

  it('keeps the action a separate button outside the link', () => {
    const onAsk = vi.fn()
    wrap(<MediaTile href="/stock/1" title="Mixed tops" price="From 9,800" seller={{ name: 'Mama Thrift' }} action={<button type="button" onClick={onAsk}>Ask for a price</button>} />)
    const action = screen.getByRole('button', { name: 'Ask for a price' })
    expect(action.closest('a')).toBeNull()
    fireEvent.click(action)
    expect(onAsk).toHaveBeenCalledTimes(1)
  })

  it('is exported from the package entry', () => {
    expect(typeof (ui as Record<string, unknown>).MediaTile).toBe('function')
    expect(typeof (ui as Record<string, unknown>).MediaTileMenuButton).toBe('function')
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(
      <>
        <MediaTile href="/a" title="Linen blouse" price="KES 1,800" stat={{ icon: 'visibility', text: '214' }} topLeft={<StatusChip label="Live" tone="done" />} menu={<MediaTileMenuButton aria-label="More for Linen blouse" />} />
        <MediaTile title="Mixed tops" path="Women · Tops" price="From 9,800" priceNote="≈ 210 a kg" seller={{ name: 'Mama Thrift', place: 'Kisii', verified: true }} action={<button type="button">Ask for a price</button>} />
      </>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})