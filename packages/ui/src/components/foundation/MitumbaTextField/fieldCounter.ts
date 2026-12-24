import { useEffect, useRef, useState } from 'react'
import { tokens } from '@mitumba/tokens'
import type { TextFieldCounter } from './MitumbaTextField.types'

const { colors } = tokens

/** A prefix, a suffix or a counter inside a console field: 600, `textSecondary`. */
export const affixSx = {
  fontFamily: tokens.typography.fontFamilies.body,
  fontSize: 14,
  fontWeight: 600,
  color: colors.textSecondary,
} as const

export const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const

/** The number of grapheme clusters in a string: an emoji or an accented letter counts as one. */
export function countGraphemes(text: string): number {
  const Segmenter = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => { segment: (s: string) => Iterable<unknown> } }).Segmenter
  if (Segmenter) {
    let n = 0
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    for (const _ of new Segmenter(undefined, { granularity: 'grapheme' }).segment(text)) n += 1
    return n
  }
  return Array.from(text).length
}

type CounterLevel = 'under' | 'ok' | 'over'

export interface CounterView {
  placement: 'suffix' | 'below'
  text: string
  color: string
  announcement: string
}

/**
 * The text, colour and polite announcement of a counter. It announces only when the count crosses `min` or
 * `max`, never on each key.
 */
export function useCounter(counter: TextFieldCounter | undefined, fieldValue: string): CounterView | null {
  const count = counter ? counter.value ?? countGraphemes(fieldValue) : 0
  let level: CounterLevel = 'ok'
  if (counter?.max !== undefined && count > counter.max) level = 'over'
  else if (counter?.min !== undefined && count < counter.min) level = 'under'
  const last = useRef<CounterLevel>(level)
  const [announcement, setAnnouncement] = useState('')
  const minLabel = counter?.minReachedLabel ?? 'Minimum reached'
  const maxLabel = counter?.maxPassedLabel ?? 'Limit passed'
  useEffect(() => {
    if (last.current === level) return
    const before = last.current
    last.current = level
    if (level === 'over') setAnnouncement(maxLabel)
    else if (before === 'under' && level === 'ok') setAnnouncement(minLabel)
    else setAnnouncement('')
  }, [level, minLabel, maxLabel])
  if (!counter) return null
  const placement = counter.placement ?? 'suffix'
  let color: string = colors.textSecondary
  if (level === 'over') color = colors.errorDark
  else if (placement === 'below' && counter.min !== undefined && level === 'ok') color = colors.greenDark
  let text = counter.max !== undefined ? `${count}/${counter.max}` : String(count)
  if (placement === 'below') {
    text = counter.text ?? (counter.min !== undefined ? `${count} characters \u00b7 at least ${counter.min}` : `${count} characters`)
  }
  return { placement, text, color, announcement }
}
