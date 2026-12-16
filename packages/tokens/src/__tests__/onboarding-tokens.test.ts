import { describe, expect, it } from 'vitest'
import { tokens } from '../index'

// WCAG 2.1 relative luminance and contrast ratio.
const channel = (v: number): number => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('onboarding and console tokens', () => {
  it('names the heading and body fonts', () => {
    expect(tokens.typography.fontFamilies.heading).toMatch(/^"Manrope"/)
    expect(tokens.typography.fontFamilies.body).toMatch(/^"Open Sans"/)
  })

  it('defines every text style completely, with a known family', () => {
    const families: string[] = Object.values(tokens.typography.fontFamilies)
    Object.entries(tokens.typography.textStyles).forEach(([key, s]) => {
      expect(families, `textStyles.${key}.fontFamily`).toContain(s.fontFamily)
      expect(s.fontSize, `textStyles.${key}.fontSize`).toBeGreaterThan(0)
      expect([400, 500, 600, 700, 800], `textStyles.${key}.fontWeight`).toContain(s.fontWeight)
      expect(s.lineHeight, `textStyles.${key}.lineHeight`).toBeGreaterThanOrEqual(1)
      expect(s.letterSpacing, `textStyles.${key}.letterSpacing`).toMatch(/^-?\d+(\.\d+)?em$/)
    })
  })

  it('keeps reading text at 13 px or more', () => {
    const { body, bodySm, bodyLg, caption, input } = tokens.typography.textStyles
    ;[body, bodySm, bodyLg, caption, input].forEach((s) => expect(s.fontSize).toBeGreaterThanOrEqual(13))
  })

  it('keeps warning text readable (AA) on white and on warningLight', () => {
    expect(contrast(tokens.colors.warningText, tokens.colors.white)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(tokens.colors.warningText, tokens.colors.warningLight)).toBeGreaterThanOrEqual(4.5)
  })

  it('documents textTertiary as below AA, so it is not used for text', () => {
    expect(contrast(tokens.colors.textTertiary, tokens.colors.white)).toBeLessThan(4.5)
  })

  it('keeps unchecked control outlines at 3:1 on white', () => {
    expect(contrast(tokens.colors.controlBorder, tokens.colors.white)).toBeGreaterThanOrEqual(3)
  })

  it('orders the named radii from controls to page frames', () => {
    const named = [tokens.radius.control, tokens.radius.card, tokens.radius.cardLg, tokens.radius.dialog, tokens.radius.frame]
    expect(named).toEqual([...named].sort((a, b) => a - b))
  })
})
