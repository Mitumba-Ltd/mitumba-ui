// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { ActionBar, ACTION_BAR_HEIGHT_VAR } from './ActionBar'
import type { ActionBarProps } from './ActionBar.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
const { colors } = tokens

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  document.documentElement.style.removeProperty(ACTION_BAR_HEIGHT_VAR)
})

const wrap = (props: ActionBarProps) => render(<MitumbaThemeProvider><ActionBar {...props} /></MitumbaThemeProvider>)
const back = <MitumbaPrimaryButton label="Back" variant="outline" height={44} />
const next = <MitumbaPrimaryButton label="Continue" variant="greenDark" height={44} startIcon="arrow_forward" />

describe('ActionBar light', () => {
  it('is a region named Page actions with the start button before the end button', () => {
    wrap({ layout: 'laptop', start: back, end: next })
    const region = screen.getByRole('region', { name: 'Page actions' })
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.textContent)).toEqual([expect.stringContaining('Back'), expect.stringContaining('Continue')])
    expect(region).toContainElement(buttons[0])
    expect(buttons[0].compareDocumentPosition(buttons[1]) === Node.DOCUMENT_POSITION_FOLLOWING).toBe(true)
  })

  it('draws the laptop bar 76 px high on white with a divider line on top', () => {
    wrap({ layout: 'laptop', start: back, end: next })
    expect(screen.getByRole('region')).toHaveStyle({ height: '76px', backgroundColor: colors.white, borderTop: `1px solid ${colors.divider}`, position: 'fixed', bottom: '0px' })
  })

  it('draws the phone bar with the action-bar shadow and shares the width 1 to 1.4', () => {
    wrap({ layout: 'phone', start: back, end: next })
    const region = screen.getByRole('region')
    expect(region).toHaveStyle({ boxShadow: tokens.shadows.actionBar, paddingLeft: '14px' })
    const [startBox, endBox] = Array.from(region.children) as HTMLElement[]
    expect(startBox).toHaveStyle({ flex: '1 1 0' })
    expect(endBox).toHaveStyle({ flex: '1.4 1 0' })
  })

  it('takes custom shares on a phone', () => {
    wrap({ layout: 'phone', flex: [1, 1.3], start: back, end: next })
    expect((screen.getByRole('region').children[1] as HTMLElement)).toHaveStyle({ flex: '1.3 1 0' })
  })

  it('lets a single phone button take the full width', () => {
    wrap({ layout: 'phone', end: <MitumbaPrimaryButton label="Parcel is ready" variant="greenDark" height={48} /> })
    const region = screen.getByRole('region')
    expect(region.children).toHaveLength(1)
    expect(region.children[0]).toHaveStyle({ flex: '1 1 0' })
  })

  it('can sit inside a sheet with position absolute', () => {
    wrap({ layout: 'phone', position: 'absolute', end: next })
    expect(screen.getByRole('region')).toHaveStyle({ position: 'absolute' })
  })

  it('keeps its own busy button disabled while the other stays enabled', () => {
    wrap({ layout: 'laptop', start: <MitumbaPrimaryButton label="Save as draft" variant="outline" height={44} />, end: <MitumbaPrimaryButton label="Publish" variant="greenDark" height={44} loading /> })
    expect(screen.getByRole('button', { name: 'Save as draft' })).toBeEnabled()
    expect(screen.getByRole('button', { name: /Publish/ })).toHaveAttribute('aria-busy', 'true')
  })
})

describe('ActionBar dark', () => {
  const props: ActionBarProps = {
    tone: 'dark',
    layout: 'laptop',
    message: 'You changed the tagline and 2 counties',
    start: <MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} />,
    end: <MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} />,
  }

  it('is a region named Unsaved changes on the primary text colour with the message and icon', () => {
    wrap(props)
    const region = screen.getByRole('region', { name: 'Unsaved changes' })
    expect(region).toHaveStyle({ backgroundColor: colors.textPrimary, color: colors.white })
    expect(region).toHaveTextContent('You changed the tagline and 2 counties')
    expect(region.querySelector('[data-icon="edit_note"]')).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Discard' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument()
  })

  it('announces the message once when it opens and not when the text changes', () => {
    const { rerender } = render(<MitumbaThemeProvider><ActionBar {...props} open={false} /></MitumbaThemeProvider>)
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('')
    rerender(<MitumbaThemeProvider><ActionBar {...props} open /></MitumbaThemeProvider>)
    expect(status).toHaveTextContent('You changed the tagline and 2 counties')
    rerender(<MitumbaThemeProvider><ActionBar {...props} open message="You changed 5 things" /></MitumbaThemeProvider>)
    expect(status).toHaveTextContent('You changed the tagline and 2 counties')
    expect(screen.getByRole('region')).toHaveTextContent('You changed 5 things')
  })

  it('does not save by itself: only the caller buttons act', () => {
    const onSave = vi.fn()
    const onDiscard = vi.fn()
    wrap({ ...props, start: <MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} onClick={onDiscard} />, end: <MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} onClick={onSave} /> })
    fireEvent.click(screen.getByRole('button', { name: 'Discard' }))
    expect(onDiscard).toHaveBeenCalledTimes(1)
    expect(onSave).not.toHaveBeenCalled()
  })

  it('uses a custom message icon', () => {
    wrap({ ...props, messageIcon: 'warning' })
    expect(screen.getByRole('region').querySelector('[data-icon="warning"]')).not.toBeNull()
  })
})

describe('ActionBar open and closed', () => {
  it('publishes its height in --action-bar-height while open and clears it when hidden', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ height: 76, width: 800, top: 0, left: 0, right: 800, bottom: 76, x: 0, y: 0, toJSON: () => ({}) })
    const { rerender } = render(<MitumbaThemeProvider><ActionBar layout="laptop" end={next} /></MitumbaThemeProvider>)
    expect(document.documentElement.style.getPropertyValue(ACTION_BAR_HEIGHT_VAR)).toBe('76px')
    rerender(<MitumbaThemeProvider><ActionBar layout="laptop" end={next} open={false} /></MitumbaThemeProvider>)
    expect(document.documentElement.style.getPropertyValue(ACTION_BAR_HEIGHT_VAR)).toBe('')
  })

  it('removes the variable on unmount', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ height: 74, width: 375, top: 0, left: 0, right: 375, bottom: 74, x: 0, y: 0, toJSON: () => ({}) })
    const { unmount } = wrap({ layout: 'phone', end: next })
    expect(document.documentElement.style.getPropertyValue(ACTION_BAR_HEIGHT_VAR)).toBe('74px')
    unmount()
    expect(document.documentElement.style.getPropertyValue(ACTION_BAR_HEIGHT_VAR)).toBe('')
  })

  it('hides a closed bar from the tab order and from assistive technology', () => {
    wrap({ layout: 'laptop', start: back, end: next, open: false })
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    const region = screen.getByTestId('action-bar')
    expect(region).toHaveStyle({ visibility: 'hidden', transform: 'translateY(100%)' })
    expect(region).toHaveAttribute('aria-hidden', 'true')
  })

  it('has no accessibility violations when light', async () => {
    const { container } = wrap({ layout: 'laptop', start: back, end: next })
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations when dark', async () => {
    const { container } = wrap({ tone: 'dark', layout: 'phone', message: 'You changed the tagline', start: <MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} />, end: <MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} /> })
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations when closed', async () => {
    const { container } = wrap({ layout: 'phone', end: next, open: false })
    expect(await axe(container)).toHaveNoViolations()
  })

  it('the light laptop bar with a message draws the message at the left and both actions at the right', () => {
    wrap({ layout: 'laptop', message: '1 unsaved change', start: back, end: <MitumbaPrimaryButton label="Save changes" variant="greenDark" height={44} /> })
    const bar = screen.getByTestId('action-bar')
    expect(bar).toHaveAttribute('data-tone', 'light')
    expect(bar).toHaveTextContent('1 unsaved change')
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.textContent)).toEqual(['Back', 'Save changes'])
  })
})