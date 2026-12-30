// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { CountBadge, DeadlineChip, StatusChip } from './StatusChip'
import type { ChipTone } from './StatusChip.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)
const { colors } = tokens

describe('StatusChip', () => {
  it('draws the label with a dot at md and none at sm or xs', () => {
    const { rerender } = wrap(<StatusChip label="Live" tone="done" />)
    expect(screen.getByText('Live')).toBeInTheDocument()
    expect(screen.getByTestId('status-chip-dot')).toHaveAttribute('aria-hidden', 'true')
    rerender(<MitumbaThemeProvider><StatusChip label="Owner" size="sm" /></MitumbaThemeProvider>)
    expect(screen.queryByTestId('status-chip-dot')).not.toBeInTheDocument()
    rerender(<MitumbaThemeProvider><StatusChip label="Owner" size="sm" dot /></MitumbaThemeProvider>)
    expect(screen.getByTestId('status-chip-dot')).toBeInTheDocument()
  })

  it.each<[ChipTone, string, string]>([
    ['done', colors.greenLight, colors.greenDark],
    ['info', colors.infoLight, colors.infoDark],
    ['warn', colors.warningLight, colors.warningText],
    ['earth', colors.earthLight, colors.earthDark],
    ['muted', colors.backgroundSunken, colors.textSecondary],
    ['error', colors.errorLight, colors.errorDark],
    ['neutral', colors.background, colors.textPrimary],
    ['sold', colors.chipSold, colors.textPrimary],
    ['removed', colors.chipRemoved, colors.textSecondary],
  ])('tone %s uses its token colours', (tone, bg, fg) => {
    wrap(<StatusChip label="State" tone={tone} />)
    const chip = screen.getByText('State')
    expect(chip).toHaveStyle({ backgroundColor: bg, color: fg })
  })

  it('draws Sold and Removed from the console tokens, not a snapped colour', () => {
    expect(colors.chipSold).toBe('#ECECE8')
    expect(colors.chipRemoved).toBe('#F1F1ED')
    wrap(<><StatusChip label="Sold" tone="sold" /><StatusChip label="Removed" tone="removed" /></>)
    expect(screen.getByText('Sold')).toHaveStyle({ backgroundColor: '#ECECE8' })
    expect(screen.getByText('Removed')).toHaveStyle({ backgroundColor: '#F1F1ED' })
  })

  it('draws the heights, the tag corners and the leading icon', () => {
    wrap(
      <>
        <StatusChip label="Md" />
        <StatusChip label="Sm" size="sm" shape="tag" icon="check_circle" tone="done" />
        <StatusChip label="Xs" size="xs" shape="tag" />
      </>,
    )
    expect(screen.getByText('Md')).toHaveStyle({ height: '24px' })
    const sm = screen.getByText('Sm')
    expect(sm).toHaveStyle({ height: '22px', borderRadius: '7px' })
    expect(sm.querySelector('[data-icon="check_circle"]')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Xs')).toHaveStyle({ height: '20px', borderRadius: '6px' })
  })

  it('draws 94% white over a photo', () => {
    wrap(<StatusChip label="2 left" tone="warn" onImage />)
    expect(screen.getByText('2 left')).toHaveStyle({ backgroundColor: 'rgba(255,255,255,0.94)', color: colors.warningText, height: '24px', borderRadius: '12px' })
  })

  it('is display only: no role, no tab stop', () => {
    wrap(<StatusChip label="Live" />)
    const chip = screen.getByText('Live')
    expect(chip).not.toHaveAttribute('role')
    expect(chip).not.toHaveAttribute('tabindex')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('has no axe violations in any tone', async () => {
    const tones: ChipTone[] = ['done', 'info', 'warn', 'earth', 'muted', 'error', 'neutral', 'sold', 'removed']
    const { container } = wrap(<div>{tones.map((t) => <StatusChip key={t} label={`State ${t}`} tone={t} />)}</div>)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('DeadlineChip', () => {
  it('draws overdue solid red with the error icon', () => {
    wrap(<DeadlineChip label="Overdue by 2 h" tone="overdue" />)
    const chip = screen.getByText('Overdue by 2 h')
    expect(chip).toHaveStyle({ backgroundColor: colors.error, color: colors.white, height: '26px' })
    expect(chip.querySelector('[data-icon="error"]')).toBeInTheDocument()
  })

  it('draws urgent and calm with the schedule icon, and calm with a border', () => {
    wrap(<><DeadlineChip label="3 h left" tone="urgent" /><DeadlineChip label="Ends tomorrow" tone="calm" icon="event" /></>)
    const urgent = screen.getByText('3 h left')
    expect(urgent).toHaveStyle({ backgroundColor: colors.warningLight, color: colors.warningText })
    expect(urgent.querySelector('[data-icon="schedule"]')).toBeInTheDocument()
    const calm = screen.getByText('Ends tomorrow')
    expect(calm).toHaveStyle({ backgroundColor: colors.background, color: colors.textPrimary })
    expect(calm.querySelector('[data-icon="event"]')).toBeInTheDocument()
  })

  it('draws quiet as plain text with no icon, at 12.5 px or 12 px when dense', () => {
    wrap(<><DeadlineChip label="Wed 10 am" tone="quiet" /><DeadlineChip label="Thu 9 am" tone="quiet" dense /></>)
    const quiet = screen.getByText('Wed 10 am')
    expect(quiet).toHaveStyle({ fontSize: '12.5px', color: colors.textSecondary })
    expect(quiet.querySelector('[data-icon]')).toBeNull()
    expect(screen.getByText('Thu 9 am')).toHaveStyle({ fontSize: '12px' })
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<div><DeadlineChip label="Overdue by 2 h" tone="overdue" /><DeadlineChip label="3 h left" tone="urgent" /><DeadlineChip label="Ends soon" tone="calm" /><DeadlineChip label="Mon" tone="quiet" /></div>)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CountBadge', () => {
  it('draws nothing at 0 unless showZero is set', () => {
    const { container, rerender } = wrap(<CountBadge count={0} />)
    expect(container).toBeEmptyDOMElement()
    rerender(<MitumbaThemeProvider><CountBadge count={0} showZero /></MitumbaThemeProvider>)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('caps the number at max, 99 by default', () => {
    const { rerender } = wrap(<CountBadge count={140} />)
    expect(screen.getByText('99+')).toBeInTheDocument()
    rerender(<MitumbaThemeProvider><CountBadge count={12} max={9} /></MitumbaThemeProvider>)
    expect(screen.getByText('9+')).toBeInTheDocument()
  })

  it('reads its label as hidden text and hides the bare number', () => {
    wrap(<CountBadge count={3} tone="unread" label="3 unread" />)
    expect(screen.getByText('3 unread')).toBeInTheDocument()
    expect(screen.getByText('3')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('3 unread')).toHaveStyle({ position: 'absolute', width: '1px', height: '1px' })
  })

  it('draws the sizes and tones', () => {
    wrap(<><CountBadge count={2} tone="warn" /><CountBadge count={5} size={18} /></>)
    expect(screen.getByText('2').parentElement).toHaveStyle({ height: '20px', backgroundColor: colors.warning, color: colors.white })
    expect(screen.getByText('5').parentElement).toHaveStyle({ height: '18px', backgroundColor: colors.warningLight })
  })

  it('has no role or tab stop and no axe violations', async () => {
    const { container } = wrap(<div><CountBadge count={3} label="3 orders need you" tone="warn" /><CountBadge count={7} tone="unread" label="7 unread" size={18} /></div>)
    expect(container.querySelector('[tabindex],[role]')).toBeNull()
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CountBadge on an icon', () => {
  it('draws the ring, the heading font and 800 weight only when onIcon is set', () => {
    wrap(<CountBadge count={3} tone="unread" onIcon label="3 unread" />)
    const badge = screen.getByText('3 unread').parentElement as HTMLElement
    const style = getComputedStyle(badge)
    expect(style.border).toContain('2px solid')
    expect(style.fontWeight).toBe('800')
    expect(style.backgroundColor).toBe('rgb(44, 122, 62)')
    cleanup()
    wrap(<CountBadge count={3} tone="unread" label="3 unread" />)
    const plain = getComputedStyle(screen.getByText('3 unread').parentElement as HTMLElement)
    expect(plain.borderWidth).not.toBe('2px')
    expect(plain.fontWeight).toBe('700')
  })
})
