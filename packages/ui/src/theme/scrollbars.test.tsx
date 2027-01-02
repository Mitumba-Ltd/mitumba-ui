// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { tokens } from '@mitumba/tokens'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { describe, expect, it } from 'vitest'
import { FINE_POINTER_QUERY, MitumbaScrollbars, scrollbarStyles } from './scrollbars'
import { mitumbaTheme } from './theme'
import * as entry from '../index'

const inner = (styles: Record<string, unknown>) => styles[FINE_POINTER_QUERY] as Record<string, Record<string, unknown>>
const css = () => Array.from(document.querySelectorAll('style')).map((s) => s.textContent).join('\n')

describe('scrollbarStyles', () => {
  it('styles inner scroll areas thin and token-coloured, and leaves the page scroll alone', () => {
    const rules = inner(scrollbarStyles())
    expect(rules['*:not(html):not(body)']).toEqual({ scrollbarWidth: 'thin', scrollbarColor: 'var(--scroll-thumb) transparent' })
    expect(rules[':root']).toEqual({ '--scroll-thumb': tokens.colors.border, '--scroll-thumb-hover': tokens.colors.textDisabled, '--scroll-thumb-active': tokens.colors.textSecondary })
    expect(rules['*:not(html):not(body):hover']).toEqual({ scrollbarColor: 'var(--scroll-thumb-hover) transparent' })
  })

  it('adds an app scroll element to what keeps the native bar', () => {
    const rules = inner(scrollbarStyles({ exclude: ['#console-main'] }))
    const selectors = [...Object.keys(rules), ...Object.keys(rules['@supports not (scrollbar-color: auto)'])].filter((s) => s.startsWith('*'))
    expect(selectors.length).toBeGreaterThan(5)
    for (const selector of selectors) expect(selector.startsWith('*:not(html):not(body):not(#console-main)')).toBe(true)
  })

  it('gives WebKit without scrollbar-color an 8px bar with a 2px inset pill thumb', () => {
    const webkit = inner(scrollbarStyles())['@supports not (scrollbar-color: auto)']
    expect(webkit['*:not(html):not(body)::-webkit-scrollbar']).toEqual({ width: 8, height: 8 })
    expect(webkit['*:not(html):not(body)::-webkit-scrollbar-thumb']).toMatchObject({ borderRadius: 9999, border: '2px solid transparent', backgroundClip: 'content-box' })
  })

  it('keeps native scrollbars on touch devices unless asked to style them too', () => {
    expect(Object.keys(scrollbarStyles())).toEqual([FINE_POINTER_QUERY])
    expect(scrollbarStyles({ touch: 'all' })).toHaveProperty(['*:not(html):not(body)'])
  })

  it('has dark thumb colours from the same tokens', () => {
    expect(inner(scrollbarStyles({ mode: 'dark' }))[':root']['--scroll-thumb']).toBe(tokens.colors.textSecondary)
  })

  it('never animates', () => {
    expect(JSON.stringify(scrollbarStyles())).not.toMatch(/transition|animation/i)
  })
})

describe('MitumbaScrollbars', () => {
  it('injects the global rule, following the theme mode', () => {
    render(<ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}><MitumbaScrollbars exclude={['#main']} /></ThemeProvider>)
    const text = css()
    expect(text).toContain('*:not(html):not(body):not(#main)')
    expect(text).toContain('scrollbar-width:thin')
    expect(text).toContain(`--scroll-thumb:${tokens.colors.textSecondary}`)
  })

  it('uses the light colours under the Mitumba theme', () => {
    render(<ThemeProvider theme={mitumbaTheme}><MitumbaScrollbars /></ThemeProvider>)
    expect(css()).toContain(`--scroll-thumb:${tokens.colors.border}`)
  })

  it('is exported from the package entry', () => {
    expect(entry.MitumbaScrollbars).toBeTypeOf('function')
    expect(entry.scrollbarStyles).toBeTypeOf('function')
  })
})
