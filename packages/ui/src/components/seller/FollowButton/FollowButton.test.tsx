// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { FollowButton } from '.'
import type { FollowButtonProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const labels = { follow: 'Follow', following: 'Following', unfollow: 'Unfollow' }
const menu = [{ id: 'new', label: 'New pieces only', selected: true }, { id: 'all', label: 'All alerts' }]
const show = (props: Partial<FollowButtonProps> = {}) => render(
  <MitumbaThemeProvider><FollowButton following={false} onFollow={() => {}} onUnfollow={() => {}} labels={labels} {...props} /></MitumbaThemeProvider>,
)

describe('FollowButton', () => {
  it('reads Follow, is not pressed, and reports intent', () => {
    const onFollow = vi.fn()
    show({ onFollow, shopName: 'Wanjiru Vintage' })
    const button = screen.getByRole('button', { name: 'Follow Wanjiru Vintage' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(button)
    expect(onFollow).toHaveBeenCalledTimes(1)
  })

  it('reads Following and is pressed; without a menu a click unfollows', () => {
    const onUnfollow = vi.fn()
    show({ following: true, onUnfollow })
    const button = screen.getByRole('button', { name: 'Following' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).not.toHaveAttribute('aria-haspopup')
    fireEvent.click(button)
    expect(onUnfollow).toHaveBeenCalled()
  })

  it('opens a menu on Following, marks the chosen option, selects and unfollows', () => {
    const onMenuSelect = vi.fn()
    const onUnfollow = vi.fn()
    show({ following: true, menu, onMenuSelect, onUnfollow })
    fireEvent.click(screen.getByRole('button', { name: 'Following' }))
    expect(screen.getByRole('menu')).toBeInTheDocument()
    expect(screen.getByRole('menuitemradio', { name: 'New pieces only' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('menuitemradio', { name: 'All alerts' })).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'All alerts' }))
    expect(onMenuSelect).toHaveBeenCalledWith('all')
    fireEvent.click(screen.getByRole('button', { name: 'Following' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Unfollow' }))
    expect(onUnfollow).toHaveBeenCalled()
  })

  it('closes the menu with Escape', async () => {
    show({ following: true, menu })
    fireEvent.click(screen.getByRole('button', { name: 'Following' }))
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })
    await vi.waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  })

  it('moves between menu items with the arrow keys', () => {
    show({ following: true, menu })
    fireEvent.click(screen.getByRole('button', { name: 'Following' }))
    const first = screen.getByRole('menuitemradio', { name: 'New pieces only' })
    fireEvent.keyDown(first, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitemradio', { name: 'All alerts' })).toHaveFocus()
  })

  it('calls signedOutPrompt instead of onFollow when signed out', () => {
    const onFollow = vi.fn()
    const signedOutPrompt = vi.fn()
    show({ onFollow, signedOutPrompt })
    fireEvent.click(screen.getByRole('button', { name: 'Follow' }))
    expect(signedOutPrompt).toHaveBeenCalled()
    expect(onFollow).not.toHaveBeenCalled()
  })

  it('ignores clicks while pending and says it is busy', () => {
    const onFollow = vi.fn()
    show({ onFollow, pending: true })
    const button = screen.getByRole('button', { name: 'Follow' })
    expect(button).toHaveAttribute('aria-busy', 'true')
    fireEvent.click(button)
    expect(onFollow).not.toHaveBeenCalled()
  })

  it('is 36 px high at size sm and 44 px at md', () => {
    show({ size: 'sm' })
    expect(getComputedStyle(screen.getByRole('button')).height).toBe('36px')
    cleanup()
    show()
    expect(getComputedStyle(screen.getByRole('button')).height).toBe('44px')
  })

  it('has no axe violations', async () => {
    const { container } = show({ following: true, menu })
    expect(await axe(container)).toHaveNoViolations()
  })

  it('compact is 36 px high, at least 73 px wide, with 13 px text, and Sm keeps its size', () => {
    const { rerender } = show({ size: 'compact' })
    const compact = getComputedStyle(screen.getByRole('button', { name: 'Follow' }))
    expect(compact.minWidth).toBe('73px')
    expect(compact.height).toBe('36px')
    expect(compact.fontSize).toBe('13px')
    rerender(<MitumbaThemeProvider><FollowButton following={false} onFollow={() => {}} onUnfollow={() => {}} labels={labels} size="sm" /></MitumbaThemeProvider>)
    const sm = getComputedStyle(screen.getByRole('button', { name: 'Follow' }))
    expect(sm.minWidth).toBe('96px')
    expect(sm.fontSize).toBe('14px')
  })

  it('compact Following has no tick and passes axe', async () => {
    const { container } = show({ size: 'compact', following: true })
    expect(screen.getByRole('button', { name: 'Following' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Following' }).textContent).toBe('Following')
    expect(await axe(container)).toHaveNoViolations()
  })
})
