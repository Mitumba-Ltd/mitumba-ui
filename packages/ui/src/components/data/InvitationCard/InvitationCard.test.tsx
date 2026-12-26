// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as ui from '../../../index'
import { InvitationCard } from './InvitationCard'
import type { InvitationCardProps } from './InvitationCard.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const base: InvitationCardProps = {
  mark: <span>CS</span>,
  name: 'Corner Stall',
  line: 'Hassan Abdi invited you as Manager · expires in 3 days',
  allows: <>As <b>Manager</b> you can list items.</>,
  onAccept: () => {},
  onDecline: () => {},
}
const view = (props: Partial<InvitationCardProps> = {}) => render(
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <InvitationCard {...base} {...props} />
  </MitumbaThemeProvider>,
)

describe('InvitationCard', () => {
  it('is an article named by the team with the line and the role strip', () => {
    view()
    const article = screen.getByRole('article', { name: 'Corner Stall' })
    expect(within(article).getByText(/invited you as Manager/)).toBeInTheDocument()
    expect(within(article).getByText('Manager').tagName).toBe('B')
  })

  it('names its buttons after the team and calls back', () => {
    const onAccept = vi.fn()
    const onDecline = vi.fn()
    view({ onAccept, onDecline })
    fireEvent.click(screen.getByRole('button', { name: 'Accept the invitation to Corner Stall' }))
    fireEvent.click(screen.getByRole('button', { name: 'Decline the invitation to Corner Stall' }))
    expect(onAccept).toHaveBeenCalledTimes(1)
    expect(onDecline).toHaveBeenCalledTimes(1)
  })

  it('disables Accept while the step-up shows and moves focus to its button', () => {
    const onAccept = vi.fn()
    const onAction = vi.fn()
    view({ onAccept, stepUp: { text: 'Confirm it’s you first.', actionLabel: 'Confirm it’s you', onAction } })
    const accept = screen.getByRole('button', { name: /Accept the invitation/ })
    expect(accept).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(accept)
    expect(onAccept).not.toHaveBeenCalled()
    const step = screen.getByRole('button', { name: 'Confirm it’s you' })
    expect(step).toHaveFocus()
    fireEvent.click(step)
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('announces the step-up as a status', () => {
    view({ stepUp: { text: 'Confirm it’s you first.', actionLabel: 'Confirm', onAction: () => {} } })
    expect(screen.getByRole('status')).toHaveTextContent('Confirm it’s you first.')
  })

  it('shows the busy button working and disables both', () => {
    const onDecline = vi.fn()
    view({ busy: 'accept', onDecline })
    expect(screen.getByRole('button', { name: /Accept the invitation/ })).toHaveAttribute('aria-busy', 'true')
    fireEvent.click(screen.getByRole('button', { name: /Decline the invitation/ }))
    expect(onDecline).not.toHaveBeenCalled()
  })

  it('shows an error as an alert', () => {
    view({ error: 'We couldn’t accept.' })
    expect(screen.getByRole('alert')).toHaveTextContent('We couldn’t accept.')
  })

  it('puts the buttons under the head in the compact density', () => {
    view({ density: 'compact', labels: { accept: 'Join', decline: 'No thanks' } })
    expect(screen.getByRole('button', { name: /Accept the invitation/ })).toHaveTextContent('Join')
    expect(screen.getByRole('button', { name: /Decline the invitation/ })).toHaveTextContent('No thanks')
  })

  it('has no axe violations', async () => {
    const regular = view({ stepUp: { text: 'Confirm it’s you first.', actionLabel: 'Confirm', onAction: () => {} }, error: 'Failed.' })
    expect(await axe(regular.container)).toHaveNoViolations()
    regular.unmount()
    const compact = view({ density: 'compact', busy: 'decline' })
    expect(await axe(compact.container)).toHaveNoViolations()
  })

  it('is exported from the package entry', () => {
    expect(ui.InvitationCard).toBe(InvitationCard)
  })
})
