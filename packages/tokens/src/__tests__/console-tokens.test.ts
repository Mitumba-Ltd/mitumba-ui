import { describe, expect, it } from 'vitest'
import { tokens } from '../index'

describe('seller console tokens', () => {
  it('defines the console colours the designs draw', () => {
    expect(tokens.colors.errorBorder).toBe('#F2B8B2')
    expect(tokens.colors.overdueBorder).toBe('#F3B8B2')
    expect(tokens.colors.chipSold).toBe('#ECECE8')
    expect(tokens.colors.chipRemoved).toBe('#F1F1ED')
    expect(tokens.colors.segmentTrack).toBe('#EAEAE5')
  })

  it('defines the console shadows the designs draw', () => {
    expect(tokens.shadows.thumb).toBe('0 1px 3px rgba(26,26,24,0.12)')
    expect(tokens.shadows.thumbPhone).toBe('0 1px 2px rgba(0,0,0,0.1)')
    expect(tokens.shadows.cardSoft).toBe('0 1px 2px rgba(26,26,24,0.05)')
    expect(tokens.shadows.currentStep).toBe('0 10px 30px rgba(26,26,24,0.08)')
    expect(tokens.shadows.dialogConsole).toBe('0 30px 80px rgba(18,18,16,0.35)')
    expect(tokens.shadows.drawer).toBe('-18px 0 48px rgba(26,26,24,0.2)')
  })
})
