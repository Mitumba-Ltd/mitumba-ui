// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { ListingCardSkeleton } from './ListingCardSkeleton'

describe('ListingCardSkeleton', () => {
  afterEach(cleanup)

  it('renders skeleton elements', () => {
    render(
      <MitumbaThemeProvider>
        <ListingCardSkeleton />
      </MitumbaThemeProvider>,
    )

    // We now use multiple MitumbaSkeleton components, all with the same aria-label
    const skeletons = screen.getAllByLabelText('Loading content...')
    expect(skeletons.length).toBeGreaterThan(0)
  })
})

describe('ListingCardSkeleton plain', () => {
  it('draws no card shadow and hides itself from assistive tech', () => {
    const { container } = render(<MitumbaThemeProvider><ListingCardSkeleton variant="plain" /></MitumbaThemeProvider>)
    const root = container.firstElementChild as HTMLElement
    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(getComputedStyle(root).boxShadow).toBe('')
  })
})

describe('ListingCardSkeleton text', () => {
  afterEach(cleanup)

  it('keeps the photo square empty and shimmers three text lines', () => {
    const { container } = render(<MitumbaThemeProvider><ListingCardSkeleton variant="text" /></MitumbaThemeProvider>)
    const root = container.firstElementChild as HTMLElement
    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByTestId('listing-skeleton-photo-space')).toBeInTheDocument()
    expect(screen.getAllByLabelText('Loading content...').length).toBeGreaterThanOrEqual(3)
  })
})
