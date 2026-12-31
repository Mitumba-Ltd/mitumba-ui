// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ConditionScale, FlawNote } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const steps = ['New with tags', 'Like new', 'Good', 'Fair', 'Worn'].map((label, i) => ({ id: `s${i}`, label }))
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)

describe('ConditionScale', () => {
  it.each(steps.map((s, i) => [s, i] as const))('marks %j as the current step in text', (step, i) => {
    wrap(<ConditionScale steps={steps} value={step.id} labels={{ title: 'Condition' }} />)
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(5)
    expect(items[i]).toHaveAttribute('aria-current', 'step')
    expect(items.filter((el) => el.getAttribute('aria-current'))).toHaveLength(1)
    expect(items[i]).toHaveTextContent(step.label)
  })

  it('shows the meaning line and the title', () => {
    wrap(<ConditionScale steps={steps} value="s2" description="Worn a few times, no marks." labels={{ title: 'Condition' }} />)
    expect(screen.getByText('Worn a few times, no marks.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Condition' })).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<ConditionScale steps={steps} value="s1" description="Like new." labels={{ title: 'Condition' }} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('FlawNote', () => {
  const labels = { title: 'Flaws', viewPhoto: 'View the flaw photo' }
  it('shows the shop words and opens the photo through a named button', () => {
    const onOpenPhoto = vi.fn()
    wrap(<FlawNote text="A small mark on the left cuff." photoUrl="/f.jpg" onOpenPhoto={onOpenPhoto} labels={labels} />)
    expect(screen.getByText('A small mark on the left cuff.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'View the flaw photo' }))
    expect(onOpenPhoto).toHaveBeenCalled()
  })

  it('has no photo button without a photo', () => {
    wrap(<FlawNote text="A small mark." labels={labels} />)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('says no flaws noted when there is no text, and draws no photo', () => {
    wrap(<FlawNote text="  " photoUrl="/f.jpg" labels={labels} />)
    expect(screen.getByText('No flaws noted')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<FlawNote text="A mark." photoUrl="/f.jpg" labels={labels} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('marketplace look', () => {
  it('marks the step, shows the flaw summary and opens the photo', () => {
    const onOpen = vi.fn()
    render(<><ConditionScale look="marketplace" steps={[{ id: 'a', label: 'New' }, { id: 'b', label: 'Good' }]} value="b" labels={{ title: 'Condition: Good' }} /><FlawNote look="marketplace" summary="1 flaw." text="A patch." photoUrl="x.png" onOpenPhoto={onOpen} labels={{ title: 'Flaws', viewPhoto: 'View photo' }} /></>)
    expect(screen.getByText('Good').closest('li')).toHaveAttribute('aria-current', 'step')
    expect(screen.getByText('1 flaw.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'View photo' })); expect(onOpen).toHaveBeenCalled()
  })
})
