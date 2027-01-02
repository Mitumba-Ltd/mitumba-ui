// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme'
import { MitumbaPrimaryButton } from './MitumbaPrimaryButton'
import type { MitumbaPrimaryButtonProps } from './MitumbaPrimaryButton.types'

expect.extend(toHaveNoViolations)

const HOST_FONT = '"Comic Sans MS", cursive'

function renderButton(props: Partial<MitumbaPrimaryButtonProps> = {}) {
  const buttonProps = {
    disabled: false,
    fullWidth: true,
    icon: undefined,
    label: 'Sell now',
    loading: false,
    onClick: undefined,
    size: 'medium',
    variant: 'primary',
    ...props,
  } satisfies MitumbaPrimaryButtonProps

  return render(
    <MitumbaThemeProvider>
      <MitumbaPrimaryButton
        disabled={buttonProps.disabled}
        fullWidth={buttonProps.fullWidth}
        icon={buttonProps.icon}
        label={buttonProps.label}
        loading={buttonProps.loading}
        onClick={buttonProps.onClick}
        size={buttonProps.size}
        variant={buttonProps.variant}
      />
    </MitumbaThemeProvider>,
  )
}

afterEach(() => {
  cleanup()
})

describe('MitumbaPrimaryButton', () => {
  it('renders the label as an accessible button name', () => {
    renderButton()

    expect(screen.getByRole('button', { name: 'Sell now' })).toBeInTheDocument()
  })

  it('calls onClick when enabled', () => {
    const onClick = vi.fn()
    renderButton({ onClick })

    fireEvent.click(screen.getByRole('button', { name: 'Sell now' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn()
    renderButton({ disabled: true, onClick })

    fireEvent.click(screen.getByRole('button', { name: 'Sell now' }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('shows a loading spinner and prevents clicks while loading', () => {
    const onClick = vi.fn()
    renderButton({ loading: true, onClick })

    const button = screen.getByRole('button', { name: /sell now/i })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('progressbar', { name: 'Sell now loading' })).toBeInTheDocument()

    fireEvent.click(button)

    expect(onClick).not.toHaveBeenCalled()
  })

  it('renders an optional leading icon', () => {
    renderButton({ icon: <span data-testid="button-icon">+</span> })

    expect(screen.getByTestId('button-icon')).toBeInTheDocument()
  })

  it('supports non-full-width rendering', () => {
    renderButton({ fullWidth: false })

    expect(screen.getByRole('button', { name: 'Sell now' })).toBeInTheDocument()
  })

  it('inherits the host theme typography.fontFamily (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } })
    render(
      <ThemeProvider theme={hostTheme}>
        <MitumbaPrimaryButton label="Sell now" />
      </ThemeProvider>,
    )

    expect(screen.getByRole('button', { name: 'Sell now' }).style.fontFamily).toBe('')
  })

  it('has no axe violations', async () => {
    const { container } = renderButton()

    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })
  describe('pill look', () => {
    const submitted = vi.fn()
    afterEach(() => submitted.mockReset())

    function renderPill(props: Partial<MitumbaPrimaryButtonProps> = {}) {
      return render(
        <MitumbaThemeProvider>
          <form data-testid="form" onSubmit={(e) => { e.preventDefault(); submitted() }}>
            {/* eslint-disable-next-line react/jsx-props-no-spreading */}
                        <MitumbaPrimaryButton variant="greenDark" label="Continue" {...props} />
          </form>
        </MitumbaThemeProvider>,
      )
    }

    it('defaults to 52 px with a pill radius and the greenDark fill', () => {
      renderPill()
      const button = screen.getByRole('button', { name: 'Continue' })
      const style = getComputedStyle(button)
      expect(style.height).toBe('52px')
      expect(style.borderRadius).toBe('26px')
      expect(style.backgroundColor).toBe('rgb(44, 122, 62)')
      expect(style.color).toBe('rgb(255, 255, 255)')
    })

    it.each([42, 44, 48, 52] as const)('draws height %i with radius half of it', (height) => {
      renderPill({ height })
      const style = getComputedStyle(screen.getByRole('button', { name: 'Continue' }))
      expect(style.height).toBe(`${height}px`)
      expect(style.borderRadius).toBe(`${height / 2}px`)
    })

    it('draws the second look for outline with a height', () => {
      renderPill({ variant: 'outline', height: 52, label: 'Keep shopping' })
      const style = getComputedStyle(screen.getByRole('button', { name: 'Keep shopping' }))
      expect(style.backgroundColor).toBe('rgb(255, 255, 255)')
      expect(style.color).toBe('rgb(26, 26, 24)')
    })

    it('calls onClick once per press', () => {
      const onClick = vi.fn()
      renderPill({ onClick })
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
      expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('stays focusable when disabled, uses aria-disabled and ignores presses', () => {
      const onClick = vi.fn()
      renderPill({ disabled: true, onClick })
      const button = screen.getByRole('button', { name: 'Continue' })
      expect(button).not.toBeDisabled()
      expect(button).toHaveAttribute('aria-disabled', 'true')
      button.focus()
      expect(button).toHaveFocus()
      fireEvent.click(button)
      expect(onClick).not.toHaveBeenCalled()
      expect(getComputedStyle(button).backgroundColor).toBe('rgb(239, 239, 234)')
      expect(getComputedStyle(button).color).toBe('rgb(119, 119, 111)')
    })

    it('keeps the label while busy, sets aria-busy and ignores presses', () => {
      const onClick = vi.fn()
      renderPill({ loading: true, onClick })
      const button = screen.getByRole('button', { name: 'Continue' })
      expect(button).toHaveAttribute('aria-busy', 'true')
      expect(screen.getByTestId('pill-spinner')).toHaveAttribute('aria-hidden', 'true')
      fireEvent.click(button)
      expect(onClick).not.toHaveBeenCalled()
    })

    it('does not submit a form unless type="submit"', () => {
      renderPill()
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
      expect(submitted).not.toHaveBeenCalled()
      expect(screen.getByRole('button', { name: 'Continue' })).toHaveAttribute('type', 'button')
    })

    it('submits its form with type="submit"', () => {
      renderPill({ type: 'submit' })
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
      expect(submitted).toHaveBeenCalledTimes(1)
    })

    it('does not submit while disabled, even with type="submit"', () => {
      renderPill({ type: 'submit', disabled: true })
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
      expect(submitted).not.toHaveBeenCalled()
    })

    it('is a native button, so Enter and Space activate it', () => {
      renderPill()
      expect(screen.getByRole('button', { name: 'Continue' }).tagName).toBe('BUTTON')
    })

    it('renders an anchor when href is set', () => {
      renderPill({ href: '/start', label: 'Start selling' })
      const link = screen.getByRole('link', { name: 'Start selling' })
      expect(link).toHaveAttribute('href', '/start')
    })

    it('places a trailing icon after the label', () => {
      renderPill({ icon: <span data-testid="trail">i</span>, iconPosition: 'right' })
      const button = screen.getByRole('button', { name: /continue/i })
      expect(button.lastElementChild).toBe(screen.getByTestId('trail'))
    })

    it('has no axe violations', async () => {
      const { container } = renderPill({ disabled: true })
      expect(await axe(container)).toHaveNoViolations()
    })
  })

  it('the default primary fill is the AA action colour, not the brand green', () => {
    renderButton()
    const style = getComputedStyle(screen.getByRole('button', { name: 'Sell now' }))
    expect(style.backgroundColor).toBe('rgb(44, 122, 62)')
    expect(style.color).toBe('rgb(255, 255, 255)')
  })

  it('the success fill uses the same action colour', () => {
    renderButton({ variant: 'success' })
    expect(getComputedStyle(screen.getByRole('button', { name: 'Sell now' })).backgroundColor).toBe('rgb(44, 122, 62)')
  })
})
