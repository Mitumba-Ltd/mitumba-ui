// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { CaptureTips } from './CaptureTips'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const tips = ['Good light, no hat or glasses', 'Look straight at the camera', 'It takes about 10 seconds']
const ui = (props: { tips?: string[]; label?: string } = {}) => (
  <MitumbaThemeProvider>
    <CaptureTips tips={props.tips ?? tips} aria-label={props.label ?? 'Before your selfie'} />
  </MitumbaThemeProvider>
)

describe('CaptureTips', () => {
  it('lists the tips as a ul with one li each, in order', () => {
    render(ui())
    const list = screen.getByRole('list')
    const items = within(list).getAllByRole('listitem')
    expect(items.map((i) => i.textContent?.replace('check', ''))).toEqual(tips)
  })

  it('names the box', () => {
    render(ui())
    expect(screen.getByRole('group', { name: 'Before your selfie' })).toBeInTheDocument()
  })

  it('hides the oval and the icons from assistive tech', () => {
    render(ui())
    const face = screen.getByText('face')
    expect(face).toHaveAttribute('aria-hidden', 'true')
    screen.getAllByText('check').forEach((c) => expect(c).toHaveAttribute('aria-hidden', 'true'))
    expect(face.parentElement).toHaveAttribute('aria-hidden', 'true')
  })

  it('draws the 64 x 78 dashed oval with a 36 px face and 18 px ticks', () => {
    render(ui())
    const oval = screen.getByText('face').parentElement as HTMLElement
    expect(oval).toHaveStyle({ width: '64px', height: '78px', borderRadius: '50%', borderStyle: 'dashed', borderWidth: '3px', borderColor: tokens.colors.green })
    expect(screen.getByText('face')).toHaveStyle({ width: '36px', color: tokens.colors.greenDark })
    screen.getAllByText('check').forEach((c) => expect(c).toHaveStyle({ width: '18px', color: tokens.colors.greenDark }))
  })

  it('draws the box', () => {
    render(ui())
    expect(screen.getByRole('group')).toHaveStyle({
      backgroundColor: tokens.colors.background,
      borderRadius: `${tokens.radius.card}px`,
      padding: `${tokens.spacing.lg}px ${tokens.spacing.lgPlus}px`,
      gap: `${tokens.spacing.lg}px`,
    })
    expect(screen.getByRole('list')).toHaveStyle({ gap: `${tokens.spacing.sm}px` })
    expect(screen.getByText(tips[0]).parentElement).toHaveStyle({ gap: `${tokens.spacing.md}px`, color: tokens.colors.textPrimary })
  })

  it('renders an empty list for no tips', () => {
    render(ui({ tips: [] }))
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})
