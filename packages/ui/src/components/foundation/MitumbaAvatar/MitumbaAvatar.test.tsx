// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme'
import { MitumbaAvatar, MitumbaAvatarGroup } from './MitumbaAvatar'
import type { MitumbaAvatarProps } from './MitumbaAvatar.types'

const HOST_FONT = '"Comic Sans MS", cursive'

function renderAvatar(props: MitumbaAvatarProps) {
  return render(
    <MitumbaThemeProvider>
      <MitumbaAvatar
        name={props.name}
        imageUrl={props.imageUrl}
        size={props.size}
        badge={props.badge}
        status={props.status}
        actionIcon={props.actionIcon}
        notificationCount={props.notificationCount}
        notificationColor={props.notificationColor}
        subtitle={props.subtitle}
        textAlignment={props.textAlignment}
        hasNewEvent={props.hasNewEvent}
        progress={props.progress}
        selected={props.selected}
        isStacked={props.isStacked}
        isCTA={props.isCTA}
        overflowCount={props.overflowCount}
        onClick={props.onClick}
      />
    </MitumbaThemeProvider>,
  )
}

afterEach(() => {
  cleanup()
})

describe('MitumbaAvatar', () => {
  it('renders initials from name when no image is provided', () => {
    renderAvatar({ name: 'John Doe' })
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders first two letters for single word', () => {
    renderAvatar({ name: 'Bob' })
    expect(screen.getByText('BO')).toBeInTheDocument()
  })

  it('renders at most two initials', () => {
    renderAvatar({ name: 'Isaac Stanley Blik' })
    expect(screen.getByText('IS')).toBeInTheDocument()
  })

  it('renders an image when imageUrl is provided', () => {
    renderAvatar({ name: 'John Doe', imageUrl: 'https://example.com/avatar.jpg' })
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', 'https://example.com/avatar.jpg')
  })

  it('supports presence status', () => {
    renderAvatar({ name: 'Online', status: 'online' })
    // Presence dot is a decorative box, but we can verify it doesn't crash
    expect(screen.getByText('ON')).toBeInTheDocument()
  })

  it('renders a notification count', () => {
    renderAvatar({ name: 'Alert', notificationCount: 5 })
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('renders a legacy badge when provided', () => {
    renderAvatar({ name: 'John Doe', badge: '99' })
    expect(screen.getByText('99')).toBeInTheDocument()
  })

  it('renders name and subtitle in side-alignment mode', () => {
    renderAvatar({ name: 'Isaac', subtitle: 'Leading...', textAlignment: 'side' })
    expect(screen.getByText('Isaac')).toBeInTheDocument()
    expect(screen.getByText('Leading...')).toBeInTheDocument()
  })

  it('renders progress text in bottom-alignment mode', () => {
    renderAvatar({ name: 'Isaac', progress: 85, textAlignment: 'bottom' })
    expect(screen.getByText('85% complete')).toBeInTheDocument()
  })

  it('renders selected state tick', () => {
    const { container } = renderAvatar({ name: 'Selected', selected: true })
    // Tick is an SVG
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('inherits the host theme typography.fontFamily on the initials (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } })
    render(
      <ThemeProvider theme={hostTheme}>
        <MitumbaAvatar name="John Doe" />
      </ThemeProvider>,
    )

    expect(screen.getByText('JD').style.fontFamily).toBe('')
  })

  it('inherits the host theme typography.fontFamily on the side-alignment name (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } })
    render(
      <ThemeProvider theme={hostTheme}>
        <MitumbaAvatar name="Isaac" subtitle="Leading..." textAlignment="side" />
      </ThemeProvider>,
    )

    expect(screen.getByText('Isaac').style.fontFamily).toBe('')
    expect(screen.getByText('Leading...').style.fontFamily).toBe('')
  })
})

describe('MitumbaAvatarGroup', () => {
  it('renders a stack of avatars', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaAvatarGroup>
          <MitumbaAvatar name="User 1" />
          <MitumbaAvatar name="User 2" />
        </MitumbaAvatarGroup>
      </MitumbaThemeProvider>
    )
    expect(screen.getByText('U1')).toBeInTheDocument()
    expect(screen.getByText('U2')).toBeInTheDocument()
  })

  it('renders overflow badge for large groups', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaAvatarGroup max={2}>
          <MitumbaAvatar name="User 1" />
          <MitumbaAvatar name="User 2" />
          <MitumbaAvatar name="User 3" />
          <MitumbaAvatar name="User 4" />
        </MitumbaAvatarGroup>
      </MitumbaThemeProvider>
    )
    expect(screen.getByText('+2')).toBeInTheDocument()
  })
})

describe('MitumbaAvatar soft appearance', () => {
  const avatar = (props: Partial<MitumbaAvatarProps> = {}) => render(
    <MitumbaThemeProvider><MitumbaAvatar name="Achieng Njeri" size={36} {...props} /></MitumbaThemeProvider>,
  )

  it('is a light green circle with dark green initials, no shadow', () => {
    const { container } = avatar({ appearance: 'soft' })
    const root = container.querySelector('.MuiAvatar-root') as HTMLElement
    const style = getComputedStyle(root)
    expect(style.backgroundColor).toBe('rgb(234, 245, 236)')
    expect(style.color).toBe('rgb(44, 122, 62)')
    expect(style.boxShadow).toBe('none')
    expect(root).toHaveTextContent('AN')
  })

  it('keeps the solid green look by default', () => {
    const { container } = avatar()
    expect(getComputedStyle(container.querySelector('.MuiAvatar-root') as HTMLElement).backgroundColor).toBe('rgb(61, 154, 82)')
  })
})
