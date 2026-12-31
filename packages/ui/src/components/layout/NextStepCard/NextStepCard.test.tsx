// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { DeadlineChip } from '../../data/StatusChip'
import * as entry from '../../../index'
import { NextStepCard } from './NextStepCard'
import type { NextStepCardProps } from './NextStepCard.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const ui = (props: Partial<NextStepCardProps> = {}) => (
  <MitumbaThemeProvider>
    <NextStepCard
      icon="task_alt"
      title={'Confirm it\u2019s available'}
      deadline={<DeadlineChip label="3 h left" tone="urgent" />}
      description="The buyer has paid."
      actions={<button type="button">Go ahead</button>}
      {...props}
    />
  </MitumbaThemeProvider>
)

describe('NextStepCard', () => {
  it('is exported from the package entry', () => {
    expect(typeof (entry as Record<string, unknown>).NextStepCard).toBe('function')
  })

  it('is a section named by its title and deadline, in that order', () => {
    render(ui())
    expect(screen.getByRole('region', { name: 'Confirm it\u2019s available 3 h left' })).toBeInTheDocument()
  })

  it('names the section by the title alone when there is no deadline', () => {
    render(ui({ deadline: undefined }))
    expect(screen.getByRole('region', { name: 'Confirm it\u2019s available' })).toBeInTheDocument()
  })

  it('uses the heading level given, 2 by default', () => {
    const { rerender } = render(ui())
    expect(screen.getByRole('heading', { level: 2, name: 'Confirm it\u2019s available' })).toBeInTheDocument()
    rerender(ui({ titleLevel: 3 }))
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
  })

  it('reads the title before the deadline', () => {
    render(ui())
    const heading = screen.getByRole('heading')
    const chip = screen.getByText('3 h left')
    // eslint-disable-next-line no-bitwise
    expect(heading.compareDocumentPosition(chip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('draws the actions once on a laptop and on a phone', () => {
    const { rerender } = render(ui())
    expect(screen.getAllByRole('button', { name: 'Go ahead' })).toHaveLength(1)
    rerender(ui({ density: 'phone' }))
    expect(screen.getAllByRole('button', { name: 'Go ahead' })).toHaveLength(1)
  })

  it('draws no actions row when the caller moves the actions to an action bar', () => {
    render(ui({ density: 'phone', actions: undefined }))
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('shows the info row with its link', () => {
    render(ui({ info: { icon: 'local_shipping', text: 'Delivered to the Nyeri point', action: <a href="#track">Track</a> } }))
    expect(screen.getByText('Delivered to the Nyeri point')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Track' })).toBeInTheDocument()
  })

  it('shows its children between the description and the actions', () => {
    render(ui({ children: <p>Body</p> }))
    const text = screen.getByRole('region').textContent ?? ''
    expect(text.indexOf('The buyer has paid.')).toBeLessThan(text.indexOf('Body'))
    expect(text.indexOf('Body')).toBeLessThan(text.indexOf('Go ahead'))
  })

  it.each(['laptop', 'phone'] as const)('has no accessibility violations at %s density', async (density) => {
    const { container } = render(ui({ density, elevation: 'raised', info: { icon: 'info', text: 'More' } }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('NextStepCard look="panel"', () => {
  it('draws the title, the description, the actions and the foot line, named by its title', () => {
    const { container } = render(<MitumbaThemeProvider><NextStepCard look="panel" tone="info" icon="local_shipping" title="On its way" description="Reaches the pickup point on Wed." actions={<button type="button">Track</button>} foot="We tell you when it is ready." /></MitumbaThemeProvider>)
    expect(screen.getByRole('region', { name: 'On its way' })).toBeInTheDocument()
    expect(screen.getByText('Reaches the pickup point on Wed.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Track' })).toBeInTheDocument()
    expect(screen.getByText('We tell you when it is ready.')).toBeInTheDocument()
    return axe(container).then((r) => expect(r).toHaveNoViolations())
  })
})
