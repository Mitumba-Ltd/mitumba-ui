// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SecurityCheckup } from '.'
import type { SecurityCheckupProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const base: SecurityCheckupProps = {
  summary: { tone: 'attention', title: 'Two things to do', text: 'Add a second step to protect your account.' },
  rows: [
    { id: 'pw', title: 'Password', state: 'Changed 3 months ago', tone: 'good', action: { label: 'Change', onClick: () => {} }, children: <p>Password form</p> },
    { id: '2fa', title: 'Second step', state: 'Not set up', tone: 'attention', action: { label: 'Set up', href: '/settings/2fa' } },
  ],
}
const show = (extra: Partial<SecurityCheckupProps> = {}) => render(<MitumbaThemeProvider><SecurityCheckup {...base} {...extra} /></MitumbaThemeProvider>)

describe('SecurityCheckup', () => {
  it('shows the summary as a status with its tone, and each row state as text', () => {
    show()
    expect(screen.getByRole('status')).toHaveAttribute('data-tone', 'attention')
    expect(screen.getByText('Two things to do')).toBeInTheDocument()
    expect(screen.getByText('Not set up')).toBeInTheDocument()
  })
  it('shows the good summary', () => {
    show({ summary: { tone: 'good', title: 'Your account is well protected', text: 'Nothing to do.' } })
    expect(screen.getByRole('status')).toHaveAttribute('data-tone', 'good')
  })
  it('rows are disclosure buttons that open and close their content', () => {
    show()
    const row = screen.getByRole('button', { name: /Password/ })
    expect(row).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Password form')).toBeNull()
    fireEvent.click(row)
    expect(row).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Password form')).toBeInTheDocument()
    fireEvent.click(row)
    expect(screen.queryByText('Password form')).toBeNull()
  })
  it('can start with a row open', () => {
    show({ defaultOpenId: 'pw' })
    expect(screen.getByText('Password form')).toBeInTheDocument()
  })
  it('runs a button action and links a href action', () => {
    const onClick = vi.fn()
    show({ rows: [{ ...base.rows[0], action: { label: 'Change', onClick } }, base.rows[1]] })
    fireEvent.click(screen.getByRole('button', { name: 'Change' }))
    expect(onClick).toHaveBeenCalled()
    expect(screen.getByRole('link', { name: 'Set up' })).toHaveAttribute('href', '/settings/2fa')
  })
  it('has no axe violations', async () => {
    const { container } = show({ defaultOpenId: 'pw' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
