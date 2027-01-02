import { tokens } from '@mitumba/tokens'

const { colors } = tokens

const TONES: ReadonlyArray<{ background: string; foreground: string }> = [
  { background: colors.greenLight, foreground: colors.greenDark },
  { background: colors.infoLight, foreground: colors.infoDark },
  { background: colors.warningLight, foreground: colors.warningDark },
  { background: colors.errorLight, foreground: colors.errorDark },
  { background: colors.earthLight, foreground: colors.earthDark },
]

/** A stable tone for an id: the same id always gets the same pair. */
export function networkMarkTone(id: string): { background: string; foreground: string } {
  const hash = Array.from(id.trim().toLowerCase()).reduce((h, ch) => (h * 31 + (ch.codePointAt(0) ?? 0)) % 1_000_003, 7)
  return TONES[hash % TONES.length]
}

/** The text of a mark: the label when it is 8 characters or fewer, else its first word when that fits, else the initials (at most 3), upper-case. */
export function networkMarkText(label: string): string {
  const text = label.trim().replace(/\s+/g, ' ')
  if (text.length <= 8) return text
  const first = text.split(' ')[0]
  if (first.length <= 8) return first
  return text.split(' ').map((w) => Array.from(w)[0] ?? '').slice(0, 3).join('').toUpperCase()
}
