import { describe, expect, it } from 'vitest'
import { tokens } from '../index'

describe('dark theme tokens', () => {
  it('defines the account console dark set', () => {
    const c = tokens.colors
    expect(c.sunkenDark).toBe('#181816')
    expect(c.textOnDark).toBe('#F4F4F1')
    expect(c.textSecondaryOnDark).toBe('#A8A8A2')
    expect(c.dividerDark).toBe('#2E2E2B')
    expect(c.borderDark).toBe('#46463F')
    expect(c.accentOnDark).toBe('#5CBF72')
    expect(c.accentBgDark).toBe('#3D9A522E')
    expect(c.errorOnDark).toBe('#FF8A80')
    expect(c.errorBgDark).toBe('#D9302529')
    expect(c.warningOnDark).toBe('#F2A65A')
    expect(c.checkCardDark).toBe('#1F3A27')
  })

  it('defines the status page dark tints and hero bands', () => {
    const c = tokens.colors
    expect(c.statusTextDark).toBe('#F2F2EE')
    expect(c.statusTextSecondaryDark).toBe('#A9A9A2')
    expect(c.statusBorderDark).toBe('#3A3A36')
    expect(c.statusOkDark).toBe('#5FBF75')
    expect(c.statusWarnDark).toBe('#F0A050')
    expect(c.statusBadDark).toBe('#F2766B')
    expect(c.statusInfoDark).toBe('#6FB4E6')
    expect(c.statusOkBgDark).toBe('#1C2B20')
    expect(c.statusWarnBgDark).toBe('#33261A')
    expect(c.statusBadBgDark).toBe('#3A1E1B')
    expect(c.statusInfoBgDark).toBe('#18283A')
    expect(c.statusMuteBgDark).toBe('#262623')
    expect(c.heroMute).toBe('#55554F')
    expect(c.heroOkDark).toBe('#1F4A2B')
    expect(c.heroWarnDark).toBe('#6B3A0C')
    expect(c.heroBadDark).toBe('#6E1F17')
    expect(c.heroMuteDark).toBe('#3A3A36')
  })

  it('defines the uptime bar colours on dark and the text on the dark primary button', () => {
    const c = tokens.colors
    expect(c.statusBarBadDark).toBe('#E5554A')
    expect(c.statusBarInfoDark).toBe('#4A9AD4')
    expect(c.textOnActionPrimaryDark).toBe('#0E1A11')
  })
})
