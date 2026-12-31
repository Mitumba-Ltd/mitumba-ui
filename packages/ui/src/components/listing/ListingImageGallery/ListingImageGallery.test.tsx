// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { ListingImageGallery } from './ListingImageGallery'

const images = [
  'https://example.com/1.jpg',
  'https://example.com/2.jpg',
  'https://example.com/3.jpg',
]

const title = 'Test Listing'

describe('ListingImageGallery', () => {
  afterEach(cleanup)

  it('renders the primary image', () => {
    render(
      <MitumbaThemeProvider>
        <ListingImageGallery images={images} title={title} />
      </MitumbaThemeProvider>,
    )

    const primary = screen.getByAltText('Test Listing — image 1 of 3')
    expect(primary).toBeInTheDocument()
    expect(primary).toHaveAttribute('src', 'https://example.com/1.jpg')
  })

  it('clicking a thumbnail swaps the primary image', () => {
    render(
      <MitumbaThemeProvider>
        <ListingImageGallery images={images} title={title} />
      </MitumbaThemeProvider>,
    )

    const thumb2 = screen.getByRole('button', { name: 'View image 2 of 3' })
    fireEvent.click(thumb2)

    const primary = screen.getByAltText('Test Listing — image 2 of 3')
    expect(primary).toBeInTheDocument()
    expect(primary).toHaveAttribute('src', 'https://example.com/2.jpg')
  })

  it('keyboard left/right arrows cycle images', () => {
    render(
      <MitumbaThemeProvider>
        <ListingImageGallery images={images} title={title} />
      </MitumbaThemeProvider>,
    )

    const primary = () => screen.getByAltText(/Test Listing — image/)

    expect(primary()).toHaveAttribute('src', 'https://example.com/1.jpg')

    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(primary()).toHaveAttribute('src', 'https://example.com/2.jpg')

    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    expect(primary()).toHaveAttribute('src', 'https://example.com/1.jpg')
  })

  it('shows empty state when no images', () => {
    render(
      <MitumbaThemeProvider>
        <ListingImageGallery images={[]} title={title} />
      </MitumbaThemeProvider>,
    )

    expect(screen.getByText('No images available')).toBeInTheDocument()
  })
})

describe('ListingImageGallery, redesigned product page', () => {
  const imgs = ['/1.jpg', '/2.jpg', '/3.jpg']
  const show = (props = {}) => render(<MitumbaThemeProvider><ListingImageGallery images={imgs} title="Rust wrap dress" {...props} /></MitumbaThemeProvider>)
  const phoneOn = () => vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))
  afterEach(() => { cleanup(); vi.unstubAllGlobals() })

  it('puts the thumbnail strip beside the photo, marks the selected one with aria-current, and moves on a click', () => {
    show({ layout: 'strip-beside' })
    const strip = screen.getByRole('group', { name: 'Rust wrap dress' })
    const thumbs = within(strip).getAllByRole('button')
    expect(thumbs).toHaveLength(3)
    expect(thumbs[0]).toHaveAttribute('aria-current', 'true')
    fireEvent.click(thumbs[2])
    expect(thumbs[2]).toHaveAttribute('aria-current', 'true')
    expect(screen.getByAltText('Rust wrap dress — image 3 of 3')).toBeInTheDocument()
  })

  it('shows a Flaw badge on the flagged thumbnails only', () => {
    show({ flawIndexes: [1] })
    expect(screen.getAllByTestId('flaw-badge')).toHaveLength(1)
    expect(within(screen.getByRole('button', { name: 'View image 2 of 3' })).getByText('Flaw')).toBeInTheDocument()
  })

  it('shows the count when asked', () => {
    show({ showCount: true })
    expect(screen.getByTestId('gallery-count')).toHaveTextContent('1 of 3')
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(screen.getByTestId('gallery-count')).toHaveTextContent('2 of 3')
  })

  it('opens a full-screen viewer on zoom, moves with the arrow keys and closes with Escape', async () => {
    show({ zoomable: true })
    fireEvent.click(screen.getByRole('button', { name: 'Zoom the photo' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('status')).toHaveTextContent('1 of 3')
    fireEvent.keyDown(dialog, { key: 'ArrowRight' })
    expect(within(dialog).getByRole('status')).toHaveTextContent('2 of 3')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Previous photo' }))
    expect(within(dialog).getByRole('status')).toHaveTextContent('1 of 3')
    fireEvent.keyDown(dialog, { key: 'Escape' })
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('closes the viewer with the close button, and zooms a photo on double click', async () => {
    show({ zoomable: true })
    fireEvent.click(screen.getByRole('button', { name: 'Zoom the photo' }))
    const photo = within(screen.getByRole('dialog')).getByRole('img')
    fireEvent.doubleClick(photo)
    expect(photo.style.transform || getComputedStyle(photo).transform).toContain('2.5')
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('has no zoom button when not zoomable, and no strip for one photo', () => {
    show({ images: ['/1.jpg'], layout: 'strip-beside' })
    expect(screen.queryByRole('button', { name: 'Zoom the photo' })).toBeNull()
    expect(screen.queryByRole('group')).toBeNull()
  })

  it('is a swipe gallery with dots on a phone', () => {
    phoneOn()
    show({ layout: 'strip-beside', flawIndexes: [0] })
    expect(screen.getByTestId('gallery-swipe')).toBeInTheDocument()
    expect(screen.getAllByTestId('gallery-dot')).toHaveLength(3)
    expect(screen.getAllByTestId('flaw-badge')).toHaveLength(1)
  })

  it('shows a placeholder while loading', () => {
    show({ loading: true })
    expect(screen.getByTestId('gallery-skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
  })

  it('uses the labels it is given', () => {
    show({ zoomable: true, labels: { zoom: 'Agrandir', close: 'Fermer', flaw: 'Défaut', countOf: (i: number, n: number) => `${i} sur ${n}`, previous: 'Précédent', next: 'Suivant' }, showCount: true })
    expect(screen.getByRole('button', { name: 'Agrandir' })).toBeInTheDocument()
    expect(screen.getByTestId('gallery-count')).toHaveTextContent('1 sur 3')
  })
})

describe('marketplace look', () => {
  it('shows the zoom hint with the count in the pill on a laptop', () => {
    render(<MitumbaThemeProvider><ListingImageGallery images={['a.png', 'b.png']} title="Dress" layout="strip-beside" look="marketplace" showCount labels={{ zoomHint: 'Tap to zoom' }} /></MitumbaThemeProvider>)
    expect(screen.getByTestId('gallery-count')).toHaveTextContent('Tap to zoom · 1 of 2')
  })
})
