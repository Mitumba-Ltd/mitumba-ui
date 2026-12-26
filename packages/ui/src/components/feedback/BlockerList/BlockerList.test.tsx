// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as entry from '../../../index'
import { BlockerList } from './BlockerList'
import type { Blocker } from './BlockerList.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const blockers: Blocker[] = [
  { id: 'a', title: '5 orders in progress', hint: 'Finish or cancel them first.', href: '/orders' },
  { id: 'b', title: '1 open dispute', hint: 'A decision is due Friday.' },
]

const ui = (extra: Partial<React.ComponentProps<typeof BlockerList>> = {}) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <BlockerList blockers={blockers} heading="Before you can close it" {...extra} />
  </MitumbaThemeProvider>
)

describe('BlockerList', () => {
  it('is exported from the package entry', () => {
    expect(typeof (entry as Record<string, unknown>).BlockerList).toBe('function')
  })

  it('is a list named by its heading, one item per blocker', () => {
    render(ui())
    const list = screen.getByRole('list', { name: 'Before you can close it' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
  })

  it('draws a linked blocker as a real link named by its title and plain text otherwise', () => {
    render(ui())
    expect(screen.getByRole('link', { name: /5 orders in progress/ })).toHaveAttribute('href', '/orders')
    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByText('1 open dispute')).toBeInTheDocument()
    expect(screen.getByText('A decision is due Friday.')).toBeInTheDocument()
  })

  it('uses a given link component', () => {
    function Link({ href, children }: { href: string; children?: React.ReactNode }) {
      return <a data-router="yes" href={href}>{children}</a>
    }
    render(ui({ linkComponent: Link }))
    expect(screen.getByRole('link')).toHaveAttribute('data-router', 'yes')
  })

  it('works without a heading', () => {
    render(ui({ heading: undefined }))
    expect(screen.getByRole('list')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})
