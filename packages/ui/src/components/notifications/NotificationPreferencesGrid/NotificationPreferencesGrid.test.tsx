// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading -- test helpers pass props through */
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { NotificationPreferencesGrid } from './NotificationPreferencesGrid'
import type { NotificationPreferenceRow, NotificationPreferencesGridProps } from './NotificationPreferencesGrid.types'

expect.extend(toHaveNoViolations)

const CATEGORIES: NotificationPreferenceRow[] = [
  {
    id: 'account', label: 'Account and security', description: 'Sign-ins and changes to your account.', required: true,
    channels: [{ channel: 'in_app', enabled: true }, { channel: 'email', enabled: true }, { channel: 'push', enabled: false }],
  },
  {
    id: 'orders', label: 'Orders', description: 'Orders you placed or received.',
    channels: [{ channel: 'in_app', enabled: true }, { channel: 'email', enabled: false }, { channel: 'whatsapp', enabled: true }],
  },
]

function renderGrid({
  categories = CATEGORIES, columns, unavailable, pending, requiredHint, unavailableHint, loading, ...rest
}: Partial<NotificationPreferencesGridProps> = {}) {
  const onChange = vi.fn()
  const view = render(
    <MitumbaThemeProvider>
      <NotificationPreferencesGrid
        categories={categories}
        columns={columns}
        unavailable={unavailable}
        pending={pending}
        requiredHint={requiredHint}
        unavailableHint={unavailableHint}
        loading={loading}
        onChange={onChange}
        {...rest}
      />
    </MitumbaThemeProvider>,
  )
  return { onChange, ...view }
}

/** Both layouts are in the DOM under jsdom (CSS breakpoints decide which shows), so each switch appears twice. */
const switches = (name: string) => screen.getAllByLabelText(name)

afterEach(() => { cleanup() })

describe('NotificationPreferencesGrid', () => {
  it('names each switch "<category> by <channel>" and shows its state', () => {
    renderGrid()
    expect(switches('Orders by Email')).toHaveLength(2)
    switches('Orders by Email').forEach((toggle) => expect(toggle).not.toBeChecked())
    switches('Orders by WhatsApp').forEach((toggle) => expect(toggle).toBeChecked())
    expect(screen.getAllByText('Orders you placed or received.')).toHaveLength(2)
  })

  it('reports each change once, with the category id and channel', () => {
    const { onChange } = renderGrid()
    fireEvent.click(switches('Orders by Email')[0]!)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith({ category: 'orders', channel: 'email', enabled: true })
    fireEvent.click(switches('Account and security by Push')[1]!)
    expect(onChange).toHaveBeenLastCalledWith({ category: 'account', channel: 'push', enabled: true })
  })

  it('gives a switch only for the channels a category uses, and hides columns nobody uses', () => {
    renderGrid()
    expect(screen.queryByLabelText('Orders by Push')).toBeNull()
    expect(screen.queryByLabelText('Account and security by WhatsApp')).toBeNull()
    const table = screen.getByRole('table')
    const headers = within(table).getAllByRole('columnheader').map((header) => header.textContent)
    expect(headers).toEqual(['Category', 'In-app', 'Email', 'Push', 'WhatsApp'])
    expect(within(table).getAllByRole('rowheader').map((header) => header.textContent)).toEqual([
      expect.stringContaining('Account and security'), expect.stringContaining('Orders'),
    ])
  })

  it('follows the given column order and labels', () => {
    renderGrid({ columns: [{ channel: 'whatsapp', label: 'WA' }, { channel: 'in_app', label: 'App' }] })
    const headers = within(screen.getByRole('table')).getAllByRole('columnheader').map((header) => header.textContent)
    expect(headers).toEqual(['Category', 'WA', 'App'])
    expect(switches('Orders by WA')).toHaveLength(2)
    expect(screen.queryByLabelText('Orders by Email')).toBeNull()
  })

  it('shows the lock text on required rows', () => {
    renderGrid({ requiredHint: 'Security alerts always arrive.' })
    expect(screen.getAllByText('Security alerts always arrive.')).toHaveLength(2)
    cleanup()
    renderGrid({ categories: [CATEGORIES[1]!], requiredHint: 'Security alerts always arrive.' })
    expect(screen.queryAllByText('Security alerts always arrive.')).toHaveLength(0)
  })

  it('disables an unavailable channel without hiding its value', () => {
    const { onChange } = renderGrid({ unavailable: ['whatsapp'], unavailableHint: 'Connect WhatsApp first' })
    switches('Orders by WhatsApp').forEach((toggle) => {
      expect(toggle).toBeDisabled()
      expect(toggle).toBeChecked()
    })
    fireEvent.click(switches('Orders by WhatsApp')[0]!)
    expect(onChange).not.toHaveBeenCalled()
    expect(screen.getAllByText('Connect WhatsApp first')).toHaveLength(2)
    switches('Orders by Email').forEach((toggle) => expect(toggle).toBeEnabled())
  })

  it('shows a spinner on a cell being saved and ignores input there', () => {
    const { onChange } = renderGrid({ pending: [{ category: 'orders', channel: 'email' }] })
    expect(screen.getAllByLabelText('Saving Orders by Email')).toHaveLength(2)
    switches('Orders by Email').forEach((toggle) => expect(toggle).toBeDisabled())
    fireEvent.click(switches('Orders by Email')[0]!)
    expect(onChange).not.toHaveBeenCalled()
    switches('Orders by In-app').forEach((toggle) => expect(toggle).toBeEnabled())
  })

  it('shows skeletons while loading', () => {
    renderGrid({ loading: true })
    expect(screen.getByLabelText('Loading notification settings')).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.queryByLabelText('Orders by Email')).toBeNull()
  })

  describe('channels-first', () => {
    const channelProps = { layout: 'channels-first' as const, channelSummary: { email: 'amina@example.com' } }

    it('with onOpenCategory each category is a navigation row listing the channels it reaches, not a card of switches', () => {
      const onOpenCategory = vi.fn()
      renderGrid({ ...channelProps, onOpenCategory, categoryHref: (id) => `/settings/notifications/${id}`, channelIcons: { in_app: <span>i</span> } })
      const row = screen.getByRole('link', { name: /Account and security/ })
      expect(row).toHaveAttribute('href', '/settings/notifications/account')
      expect(row).toHaveTextContent('In-app, Email')
      expect(row).toHaveTextContent('Always on')
      expect(screen.getByRole('link', { name: /Orders/ })).toHaveTextContent('In-app')
      expect(screen.queryByRole('switch', { name: /Orders by/ })).toBeNull()
      fireEvent.click(row)
      expect(onOpenCategory).toHaveBeenCalledWith('account')
    })

    function renderFirst(extra: Partial<NotificationPreferencesGridProps> = {}) {
      const onChannelChange = vi.fn()
      const view = renderGrid({ ...channelProps, ...extra, onChannelChange } as Partial<NotificationPreferencesGridProps>)
      return { onChannelChange, ...view }
    }

    it('lists the channels with a master switch each, then the categories', () => {
      renderFirst()
      expect(screen.getByText('Where we can reach you')).toBeInTheDocument()
      expect(screen.getByText('What you hear about')).toBeInTheDocument()
      expect(screen.getByText('amina@example.com')).toBeInTheDocument()
      expect(screen.getByRole('switch', { name: 'Email channel' })).toBeChecked()
      expect(screen.queryByRole('table')).toBeNull()
    })

    it('reports a master change and nothing else', () => {
      const { onChannelChange, onChange } = renderFirst({ channelEnabled: { email: true } })
      fireEvent.click(screen.getByRole('switch', { name: 'Email channel' }))
      expect(onChannelChange).toHaveBeenCalledWith({ channel: 'email', enabled: false })
      expect(onChange).not.toHaveBeenCalled()
    })

    it('greys the category switches of an off channel and keeps their values', () => {
      const { onChange } = renderFirst({ channelEnabled: { in_app: false } })
      expect(screen.getByRole('switch', { name: 'In-app channel' })).not.toBeChecked()
      const orders = screen.getByRole('switch', { name: 'Orders by In-app' })
      expect(orders).toBeDisabled()
      expect(orders).toBeChecked()
      fireEvent.click(orders)
      expect(onChange).not.toHaveBeenCalled()
      expect(screen.getAllByText('Channel is off').length).toBeGreaterThan(0)
      expect(screen.getByRole('switch', { name: 'Orders by Email' })).toBeEnabled()
    })

    it('has the same category switch values after the channel is switched off and on', () => {
      const { rerender } = renderFirst()
      const before = screen.getAllByRole('switch').filter((el) => /^(Orders|Account and security) by/.test(el.getAttribute('aria-label') ?? '')).map((el) => (el as HTMLInputElement).checked)
      rerender(
        <MitumbaThemeProvider>
          <NotificationPreferencesGrid categories={CATEGORIES} onChange={() => undefined} {...channelProps} channelEnabled={{ email: false }} />
        </MitumbaThemeProvider>,
      )
      rerender(
        <MitumbaThemeProvider>
          <NotificationPreferencesGrid categories={CATEGORIES} onChange={() => undefined} {...channelProps} channelEnabled={{ email: true }} />
        </MitumbaThemeProvider>,
      )
      const after = screen.getAllByRole('switch').filter((el) => /^(Orders|Account and security) by/.test(el.getAttribute('aria-label') ?? '')).map((el) => (el as HTMLInputElement).checked)
      expect(after).toEqual(before)
    })

    it('disables the master of an unavailable channel', () => {
      renderFirst({ unavailable: ['whatsapp'] })
      expect(screen.getByRole('switch', { name: 'WhatsApp channel' })).toBeDisabled()
      expect(screen.getAllByText('Not connected').length).toBeGreaterThan(0)
    })

    it('has no axe violations', async () => {
      const { container } = renderFirst({ channelEnabled: { email: false } })
      expect(await axe(container)).toHaveNoViolations()
    }, 15_000)
  })

  // Both layouts are checked at once, so this scan is larger than most; slow runners need more than 5 s.
  it('has no axe violations', async () => {
    const { container } = renderGrid({ unavailable: ['push'], pending: [{ category: 'orders', channel: 'in_app' }] })
    expect(await axe(container)).toHaveNoViolations()
  }, 15_000)
})
