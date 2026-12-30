import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { MitumbaTextField } from '../../foundation/MitumbaTextField'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import type { RatingSummaryProps, ReviewRowProps, StarRatingProps } from './ReviewRow.types'

const { colors, spacing, radius } = tokens
const { fontFamilies } = tokens.typography

/*
 * Plain values from the chosen design (seller shop, D reviews) with no token: the star colour #E8A317 (a request for
 * `colors.rating` is filed), the 40 and 30 px averages, the 7 px bars and the 11.5 px bar labels.
 */
const STAR = '#E8A317'

const fill = (template: string, values: Record<string, string>) => template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m)

/** Five stars on their own. The label carries the value; the colour is decorative. */
export function StarRating({ value, size = 14, label }: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, value))
  const text = label ?? `${Number.isInteger(clamped) ? clamped : clamped.toFixed(1)} out of 5 stars`
  return (
    <Box role="img" aria-label={text} component="span" sx={{ display: 'inline-flex', gap: '1px', flex: 'none' }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const part = Math.max(0, Math.min(1, clamped - i))
        return (
          <Box key={i} aria-hidden component="span" sx={{ position: 'relative', display: 'inline-flex', width: size, height: size, color: colors.border }}>
            <MaterialSymbol name="star" size={size} filled />
            {part > 0 && (
              <Box component="span" sx={{ position: 'absolute', inset: 0, width: `${part * 100}%`, overflow: 'hidden', color: STAR, display: 'inline-flex' }}>
                <MaterialSymbol name="star" size={size} filled />
              </Box>
            )}
          </Box>
        )
      })}
    </Box>
  )
}

/** The average, the count and five bars. */
export function RatingSummary({ average, count, distribution, density = 'laptop', value, rowLabel = '{stars} stars, {count} reviews', listLabel = 'Ratings', onSelectRating, selectedRating }: RatingSummaryProps) {
  const phone = density === 'phone'
  const max = Math.max(1, ...distribution.map((d) => d.count))
  const rows = [5, 4, 3, 2, 1].map((stars) => ({ stars, count: distribution.find((d) => d.stars === stars)?.count ?? 0 }))
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: phone ? 'auto 1fr' : '140px 1fr', gap: `${spacing.lgPlus}px`, alignItems: 'center' }}>
      <Box>
        <Box sx={{ fontFamily: fontFamilies.heading, fontSize: phone ? 30 : 40, fontWeight: 800, lineHeight: 1, color: colors.textPrimary }}>{average}</Box>
        <Box sx={{ mt: `${spacing.sm}px` }}><StarRating value={value ?? (Number.parseFloat(average) || 0)} size={16} /></Box>
        <Box sx={{ mt: `${spacing.xs}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{count}</Box>
      </Box>
      <Box component="ul" aria-label={listLabel} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: `${spacing.sm}px` }}>
        {rows.map((r) => (
          <Box key={r.stars} component="li" aria-label={onSelectRating ? undefined : fill(rowLabel, { stars: String(r.stars), count: String(r.count) })} sx={{ display: 'grid', gridTemplateColumns: '14px 1fr 26px', gap: `${spacing.md}px`, alignItems: 'center', fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 600, color: colors.textSecondary }}>
            <Box component="span" aria-hidden>{r.stars}</Box>
            <Box aria-hidden component="span" sx={{ position: 'relative', height: 7, borderRadius: `${radius.xs}px`, bgcolor: colors.backgroundSunken, overflow: 'hidden' }}>
              <Box component="span" sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(r.count / max) * 100}%`, borderRadius: `${radius.xs}px`, bgcolor: STAR }} />
            </Box>
            <Box component="span" aria-hidden sx={{ textAlign: 'right' }}>{r.count}</Box>
            {onSelectRating && (
              <Box
                component="button"
                type="button"
                aria-pressed={selectedRating === r.stars}
                aria-label={fill(rowLabel, { stars: String(r.stars), count: String(r.count) })}
                onClick={() => onSelectRating(selectedRating === r.stars ? null : r.stars)}
                sx={{ gridColumn: '1 / -1', gridRow: 1, position: 'relative', m: 0, p: 0, height: 24, border: 0, borderRadius: `${radius.sm}px`, bgcolor: selectedRating === r.stars ? 'rgba(61,154,82,0.14)' : 'transparent', cursor: 'pointer', '&:hover': { bgcolor: colors.greenLight }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 1 }, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' } }}
              />
            )}
          </Box>
        ))}
      </Box>
    </Box>
  )
}

/** One review: buyer, stars, date, piece, text, and the shop's reply or a box to reply. */
export function ReviewRow({ author, rating, date, piece, body, reply, composer, density = 'laptop', photos, onOpenPhoto, boughtLabel, helpful, replyHeading = 'Your reply · {when}', editLabel = 'Edit until {until}', replyLabel = 'Reply from the shop' }: ReviewRowProps) {
  const phone = density === 'phone'
  const submit = () => { if (composer && !composer.submitting && composer.value.trim()) composer.onSubmit() }
  return (
    <Box component="article" sx={{ p: phone ? `${spacing.basePlus}px` : `${spacing.lg}px ${spacing.lgPlus}px`, borderTop: `1px solid ${colors.divider}`, display: 'grid', gap: `${spacing.mdPlus}px` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.mdPlus}px` }}>
        <Box aria-hidden component="span" sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: '50%', bgcolor: colors.backgroundSunken, color: colors.textPrimary, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700 }}>{author.initials}</Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 700, color: colors.textPrimary }}>{author.name}</Box>
            <StarRating value={rating} size={13} />
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, color: colors.textSecondary }}>{date}</Box>
          </Box>
        </Box>
        {piece && !phone && (
          <Box sx={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, maxWidth: '40%' }}>
            {piece.photo && <Box component="img" src={piece.photo} alt="" sx={{ width: 30, height: 30, borderRadius: `${radius.md}px`, objectFit: 'cover' }} />}
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, color: colors.textSecondary, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{piece.title}</Box>
          </Box>
        )}
      </Box>
      <Box sx={{ m: 0, fontFamily: fontFamilies.body, fontSize: 13.5, fontWeight: 500, lineHeight: 1.5, color: colors.textPrimary }}>{body}</Box>
      {boughtLabel && <Box data-testid="review-bought" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, color: colors.textSecondary }}>{boughtLabel}</Box>}
      {photos && photos.length > 0 && (
        <Box component="ul" aria-label={undefined} sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
          {photos.map((photo, i) => (
            <Box component="li" key={photo.url}>
              <Box component="button" type="button" aria-label={photo.alt ?? `Photo ${i + 1} of ${photos.length}`} onClick={() => onOpenPhoto?.(i)} sx={{ display: 'block', width: 72, height: 72, p: 0, border: 0, borderRadius: `${radius.lg}px`, overflow: 'hidden', cursor: onOpenPhoto ? 'zoom-in' : 'default', bgcolor: colors.backgroundSunken, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>
                <Box component="img" src={photo.url} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </Box>
            </Box>
          ))}
        </Box>
      )}
      {reply && (
        <Box role="group" aria-label={replyLabel} sx={{ p: `${spacing.mdPlus}px ${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background, borderLeft: `3px solid ${colors.green}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${spacing.base}px`, mb: `${spacing.xs}px` }}>
            <Box component="span" sx={{ fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, color: colors.textPrimary }}>{reply.storeName ? `${reply.storeName} · ${reply.createdAtLabel ?? reply.when ?? ''}` : fill(replyHeading, { when: reply.when ?? reply.createdAtLabel ?? '' })}</Box>
            {reply.editableUntil && (
              <Box component="button" type="button" onClick={reply.onEdit} sx={{ position: 'relative', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 500, color: colors.greenDark, textDecoration: 'underline', '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>{fill(editLabel, { until: reply.editableUntil })}</Box>
            )}
          </Box>
          <Box component={reply.storeName ? 'blockquote' : 'div'} sx={{ m: 0, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 500, lineHeight: 1.45, color: colors.textPrimary }}>{reply.body}</Box>
        </Box>
      )}
      {helpful && (
        <Box component="button" type="button" aria-pressed={helpful.marked} onClick={helpful.onToggle} sx={{ justifySelf: 'start', position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, minHeight: 32, px: `${spacing.base}px`, borderRadius: `${radius.full}px`, border: `1px solid ${helpful.marked ? colors.greenDark : colors.border}`, bgcolor: helpful.marked ? colors.greenLight : colors.surface, color: helpful.marked ? colors.greenDark : colors.textPrimary, cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 600, '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 44, transform: 'translateY(-50%)' }, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}>
          <MaterialSymbol name="thumb_up" size={14} filled={helpful.marked} />{helpful.label ?? 'Helpful'} · {helpful.count}
        </Box>
      )}
      {!reply && composer && (
        <Box
          onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); submit() } }}
          sx={{ display: 'grid', gap: `${spacing.md}px` }}
        >
          <MitumbaTextField
            size="compact"
            label={composer.label ?? 'Reply as the shop'}
            hint=""
            multiline
            minHeight={56}
            value={composer.value}
            onChange={composer.onChange}
            error={composer.error}
            helperText={composer.hint}
            counter={composer.max ? { max: composer.max, placement: 'suffix' } : undefined}
          />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <MitumbaPrimaryButton variant="greenDark" height={36} label={composer.submitLabel ?? 'Reply'} loading={composer.submitting} disabled={!composer.value.trim()} onClick={submit} />
          </Box>
        </Box>
      )}
    </Box>
  )
}

export default ReviewRow
