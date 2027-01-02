// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaSearchBar } from './MitumbaSearchBar'

afterEach(() => {
  cleanup()
})

describe('MitumbaSearchBar', () => {
  it('renders with placeholder', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value="" onChange={() => {}} onSubmit={() => {}} placeholder="Search items" />
      </MitumbaThemeProvider>
    )
    expect(screen.getByPlaceholderText('Search items')).toBeInTheDocument()
  })

  it('calls onChange when typing', () => {
    const onChange = vi.fn()
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value="" onChange={onChange} onSubmit={() => {}} />
      </MitumbaThemeProvider>
    )
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'shoes' } })
    expect(onChange).toHaveBeenCalledWith('shoes')
  })

  it('calls onSubmit on Enter key', () => {
    const onSubmit = vi.fn()
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value="shoes" onChange={() => {}} onSubmit={onSubmit} />
      </MitumbaThemeProvider>
    )
    const input = screen.getByRole('textbox')
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onSubmit).toHaveBeenCalledWith('shoes')
  })

  it('shows suggestions when focused', () => {
    const suggestions = ['Shoes', 'Shirts', 'Shorts']
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar
          value=""
          onChange={() => {}}
          onSubmit={() => {}}
          suggestions={suggestions}
        />
      </MitumbaThemeProvider>
    )
    const input = screen.getByRole('textbox')
    fireEvent.focus(input)
    suggestions.forEach((s) => {
      expect(screen.getByText(s)).toBeInTheDocument()
    })
  })

  it('calls onSuggestionClick when suggestion is clicked', () => {
    const onSuggestionClick = vi.fn()
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar
          value=""
          onChange={() => {}}
          onSubmit={() => {}}
          suggestions={['Shoes', 'Shirts']}
          onSuggestionClick={onSuggestionClick}
        />
      </MitumbaThemeProvider>
    )
    const input = screen.getByRole('textbox')
    fireEvent.focus(input)
    fireEvent.click(screen.getByText('Shoes'))
    expect(onSuggestionClick).toHaveBeenCalledWith('Shoes')
  })

  it('clears value when clear icon clicked', () => {
    const onChange = vi.fn()
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value="shoes" onChange={onChange} onSubmit={() => {}} />
      </MitumbaThemeProvider>
    )
    const clearBtn = screen.getByLabelText('Clear search')
    fireEvent.click(clearBtn)
    expect(onChange).toHaveBeenCalledWith('')
  })
})

describe('MitumbaSearchBar shell variant', () => {
  const field = (variant?: 'default' | 'shell') => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value="" onChange={() => {}} onSubmit={() => {}} variant={variant} placeholder="Search Mitumba" />
      </MitumbaThemeProvider>
    )
    return screen.getByPlaceholderText('Search Mitumba').parentElement as HTMLElement
  }

  it('is 44 px high, fully round, on the page background with no visible border', () => {
    const style = getComputedStyle(field('shell'))
    expect(style.height).toBe('44px')
    expect(style.borderRadius).toBe('9999px')
    expect(style.backgroundColor).toBe('rgb(247, 247, 245)')
    expect(style.borderColor).toBe('transparent')
  })

  it('shows a 2 px dark green ring on focus', () => {
    const box = field('shell')
    fireEvent.focus(screen.getByPlaceholderText('Search Mitumba'))
    expect(getComputedStyle(box).border).toContain('2px solid')
    expect(getComputedStyle(box).borderColor).toBe('rgb(44, 122, 62)')
  })

  it('keeps the default look when no variant is given', () => {
    const style = getComputedStyle(field())
    expect(style.borderRadius).not.toBe('9999px')
    expect(style.backgroundColor).toBe('rgb(255, 255, 255)')
  })
})

describe('MitumbaSearchBar hero variant', () => {
  const setup = (onSubmit = vi.fn(), value = 'denim') => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value={value} onChange={() => {}} onSubmit={onSubmit} variant="hero" placeholder="Search dresses" />
      </MitumbaThemeProvider>
    )
    return { onSubmit, field: screen.getByPlaceholderText('Search dresses').parentElement as HTMLElement }
  }

  it('is a 56 px white pill with a 2 px dark green border and a 640 px limit', () => {
    const { field } = setup()
    const style = getComputedStyle(field)
    expect(style.height).toBe('56px')
    expect(style.borderRadius).toBe('9999px')
    expect(style.border).toContain('2px solid')
    expect(style.borderColor).toBe('rgb(44, 122, 62)')
    expect(style.backgroundColor).toBe('rgb(255, 255, 255)')
    expect(getComputedStyle(field.parentElement as HTMLElement).maxWidth).toBe('640px')
  })

  it('has an inner Search button that submits the query, and Enter submits too', () => {
    const { onSubmit } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))
    expect(onSubmit).toHaveBeenCalledWith('denim')
    fireEvent.keyDown(screen.getByPlaceholderText('Search dresses'), { key: 'Enter' })
    expect(onSubmit).toHaveBeenCalledTimes(2)
  })

  it('names the button from submitLabel and draws it 40 px high', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaSearchBar value="" onChange={() => {}} onSubmit={() => {}} variant="hero" submitLabel="Tafuta" />
      </MitumbaThemeProvider>
    )
    expect(getComputedStyle(screen.getByRole('button', { name: 'Tafuta' })).height).toBe('40px')
  })
})
