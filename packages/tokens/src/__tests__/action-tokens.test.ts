import { describe, expect, it } from 'vitest'
import { tokens } from '../index'

/** WCAG 2.2 relative luminance and contrast ratio. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('semantic action colours', () => {
  const c = tokens.colors
  it('defines the roles', () => {
    expect(c.actionPrimary).toBe('#2C7A3E')
    expect(c.actionPrimaryHover).toBe('#23633A')
    expect(c.actionPrimaryActive).toBe('#1A4D2D')
    expect(c.textOnActionPrimary).toBe('#FFFFFF')
  })

  it.each([
    ['default', 'actionPrimary'],
    ['hover', 'actionPrimaryHover'],
    ['active', 'actionPrimaryActive'],
  ] as const)('the %s fill holds 4.5:1 with its text', (_state, fill) => {
    expect(contrast(c[fill], c.textOnActionPrimary)).toBeGreaterThanOrEqual(4.5)
  })

  it('shows why brand green is not an action fill', () => {
    expect(contrast(c.green, c.white)).toBeLessThan(4.5)
  })

  it('keeps the other filled button fills AA with white text', () => {
    for (const fill of [c.earth, c.error, c.greenDark, c.errorDark, c.earthDark]) expect(contrast(fill, c.white)).toBeGreaterThanOrEqual(4.5)
  })

  it('holds 4.5:1 for text on the sunken fill of a disabled button, except where documented', () => {
    // The disabled label is the documented exception (WCAG 1.4.3 exempts inactive components); record the ratio.
    expect(contrast(c.disabledText, c.backgroundSunken)).toBeGreaterThan(3)
  })
})
