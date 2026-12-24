// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { EmptyState } from './EmptyState'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

describe('EmptyState console looks', () => {
  it('draws the card with photos, a 21 px h2 title and two actions in order', () => {
    wrap(
      <EmptyState
        variant="card"
        titleSize="lg"
        media={{ kind: 'photos', srcs: ['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg'] }}
        title="List your first piece"
        subtitle="Take three photos."
        action={<button type="button">New listing</button>}
        secondaryAction={<button type="button">Import</button>}
      />,
    )
    const heading = screen.getByRole('heading', { level: 2, name: 'List your first piece' })
    expect(heading).toHaveStyle({ fontSize: '21px', fontWeight: '800', marginTop: '20px' })
    expect(screen.getByTestId('empty-state')).toHaveStyle({ backgroundColor: colors.white, borderRadius: '18px', padding: '48px 32px' })
    const imgs = screen.getByTestId('empty-state-media').querySelectorAll('img')
    expect(imgs).toHaveLength(3)
    expect(imgs[0]).toHaveStyle({ width: '84px', height: '104px', transform: 'rotate(-6deg)' })
    expect(imgs[2]).toHaveStyle({ transform: 'rotate(6deg)' })
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.textContent)).toEqual(['New listing', 'Import'])
  })

  it('hides the decorative photos and tile from assistive tech', () => {
    const { unmount } = wrap(<EmptyState variant="card" media={{ kind: 'photos', srcs: ['a.jpg'] }} title="T" subtitle="S" />)
    expect(screen.getByTestId('empty-state-media')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).toBeNull()
    unmount()
    wrap(<EmptyState variant="card" cardPadding="snug" media={{ kind: 'tile', icon: 'task_alt' }} title="Nothing needs you" subtitle="S" />)
    const tile = screen.getByTestId('empty-state-media')
    expect(tile).toHaveAttribute('aria-hidden', 'true')
    expect(tile).toHaveStyle({ width: '64px', height: '64px', borderRadius: '20px', backgroundColor: colors.greenLight })
    expect(screen.getByTestId('empty-state')).toHaveStyle({ padding: '44px 32px' })
    expect(screen.getByRole('heading', { level: 2 })).toHaveStyle({ fontSize: '20px', marginTop: '16px' })
  })

  it('uses the caller heading level and the phone padding and photo size', () => {
    wrap(<EmptyState variant="card" cardPadding="phone" titleLevel={3} media={{ kind: 'photos', srcs: ['a.jpg', 'b.jpg', 'c.jpg'] }} title="T" subtitle="S" />)
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(screen.getByTestId('empty-state')).toHaveStyle({ padding: '28px 20px' })
    expect(screen.getByTestId('empty-state-media').querySelector('img')).toHaveStyle({ width: '64px', height: '80px' })
  })

  it('keeps the one-action object API in the console looks', () => {
    const onClick = vi.fn()
    wrap(<EmptyState variant="plain" title="No messages yet" subtitle="S" action={{ label: 'Share', onClick }} />)
    fireEvent.click(screen.getByRole('button', { name: /Share/ }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('empty-state')).toHaveStyle({ maxWidth: '380px' })
  })

  it('leaves the standard look unchanged: a paragraph title and the library button', () => {
    const onClick = vi.fn()
    const { container } = wrap(<EmptyState title="No data" subtitle="Try again later" action={{ label: 'Retry', onClick }} />)
    expect(screen.queryByRole('heading')).toBeNull()
    expect(container.querySelector('p')).toHaveTextContent('No data')
    fireEvent.click(screen.getByRole('button', { name: /Retry/ }))
    expect(onClick).toHaveBeenCalled()
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(
      <>
        <EmptyState variant="card" media={{ kind: 'photos', srcs: ['a.jpg', 'b.jpg', 'c.jpg'] }} title="List your first piece" subtitle="Take three photos." action={<button type="button">New listing</button>} secondaryAction={<button type="button">Import</button>} />
        <EmptyState variant="plain" titleLevel={3} media={{ kind: 'tile', icon: 'forum' }} title="No messages yet" subtitle="S" action={<button type="button">Share</button>} />
      </>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
