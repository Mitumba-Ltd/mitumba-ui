import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { MetricTile } from '../../data/MetricTile';
import { MitumbaSkeleton } from '../../feedback/MitumbaSkeleton';
import type { ProfileSidePanelProps } from './ProfileSidePanel.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies, textStyles } = tokens.typography;

/*
 * Plain dimensions from the chosen design (seller inbox, family B): the 60 px avatar and its 24 px initials, the 12.5 px
 * meta line and the 15 px verified icon. The section labels are drawn in textTertiary (2.8:1); textSecondary is used.
 */
const AVATAR = 60;

const focusRing = { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } as const;
const hitArea = { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' } as const;

const sectionLabel = {
  fontFamily: textStyles.eyebrow.fontFamily,
  fontSize: textStyles.eyebrow.fontSize,
  fontWeight: textStyles.eyebrow.fontWeight,
  letterSpacing: textStyles.eyebrow.letterSpacing,
  textTransform: 'uppercase',
  lineHeight: 1.2,
  color: colors.textSecondary,
  m: 0,
} as const;

/** The column beside a conversation about the other person: who they are, three figures, the subject, other threads and Report. */
export function ProfileSidePanel({
  name,
  initials,
  avatarUrl,
  meta,
  verifiedLabel,
  figures,
  subject,
  subjectLabel = 'This thread',
  otherThreadsLabel,
  otherThreads,
  moreCount = 0,
  onViewAll,
  onReport,
  reportLabel = 'Report',
  moreLabel = '+{count} more',
  viewAllLabel = 'View all',
  ariaLabel,
  loading = false,
  width = 300,
}: ProfileSidePanelProps): React.ReactElement {
  const headingId = React.useId();
  const [avatarFailed, setAvatarFailed] = React.useState(false);
  React.useEffect(() => setAvatarFailed(false), [avatarUrl]);
  const shownFigures = (figures ?? []).slice(0, 3);
  return (
    <Box
      component="aside"
      aria-label={ariaLabel ?? `About ${name}`}
      aria-busy={loading || undefined}
      sx={{ width, maxWidth: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', overflowY: 'auto', p: `${spacing.lgPlus}px`, bgcolor: colors.white, borderLeft: `1px solid ${colors.divider}` }}
    >
      {loading ? (
        <Box role="status" aria-label="Loading" sx={{ display: 'grid', gap: `${spacing.base}px`, justifyItems: 'center' }}>
          <MitumbaSkeleton tone="default" variant="circular" />
          <MitumbaSkeleton tone="default" width="60%" height={20} />
          <MitumbaSkeleton tone="default" width="80%" height={14} />
          <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: `${spacing.sm}px` }}>
            {[0, 1, 2].map((n) => <MitumbaSkeleton key={n} tone="default" width="100%" height={48} />)}
          </Box>
          <MitumbaSkeleton tone="default" width="100%" height={56} />
        </Box>
      ) : (
        <>
          <Box sx={{ textAlign: 'center' }}>
            <Box aria-hidden component="span" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: AVATAR, height: AVATAR, borderRadius: '50%', overflow: 'hidden', bgcolor: colors.backgroundSunken, color: colors.textPrimary, fontFamily: fontFamilies.body, fontSize: AVATAR * 0.4, fontWeight: 700, lineHeight: 1 }}>
              {avatarUrl && !avatarFailed ? <Box component="img" src={avatarUrl} alt="" loading="lazy" decoding="async" onError={() => setAvatarFailed(true)} sx={{ width: AVATAR, height: AVATAR, objectFit: 'cover', display: 'block' }} /> : initials}
            </Box>
            <Box id={headingId} component="h2" sx={{ m: `${spacing.mdPlus}px 0 0`, fontFamily: fontFamilies.heading, fontSize: textStyles.titleSm.fontSize, fontWeight: 800, lineHeight: 1.2, color: colors.textPrimary }}>{name}</Box>
            {meta && <Box sx={{ mt: `${spacing.xs}px`, fontFamily: fontFamilies.body, fontSize: 12.5, fontWeight: 500, lineHeight: 1.4, color: colors.textSecondary }}>{meta}</Box>}
            {verifiedLabel && (
              <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, mt: `${spacing.mdPlus}px`, p: '5px 10px', borderRadius: `${radius.full}px`, bgcolor: colors.greenLight, color: colors.greenDark, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1 }}>
                <MaterialSymbol name="verified" size={15} filled />
                {verifiedLabel}
              </Box>
            )}
          </Box>

          {shownFigures.length > 0 && (
            <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${shownFigures.length}, 1fr)`, gap: `${spacing.sm}px`, m: `${spacing.basePlus}px 0 ${spacing.lg}px` }}>
              {shownFigures.map((f) => <MetricTile key={f.label} look="flat" align="centre" label={f.label} value={f.value} />)}
            </Box>
          )}

          {subject && (
            <Box component="section" aria-label={subjectLabel} sx={{ mt: shownFigures.length > 0 ? 0 : `${spacing.lg}px` }}>
              <Box sx={{ ...sectionLabel, mb: `${spacing.md}px` }}>{subjectLabel}</Box>
              {subject}
            </Box>
          )}

          {otherThreads && (
            <Box component="section" aria-label={otherThreadsLabel} sx={{ mt: `${spacing.lg}px` }}>
              {otherThreadsLabel && <Box sx={{ ...sectionLabel, mb: `${spacing.md}px` }}>{otherThreadsLabel}</Box>}
              {otherThreads}
              {moreCount > 0 && (
                <Box
                  component="button"
                  type="button"
                  onClick={onViewAll}
                  sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, mt: `${spacing.mdPlus}px`, p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', color: colors.greenDark, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, lineHeight: 1.2, '&::after': hitArea, '&:focus-visible': { ...focusRing, borderRadius: `${radius.xs}px` } }}
                >
                  {`${moreLabel.replace('{count}', String(moreCount))} · ${viewAllLabel}`}
                  <MaterialSymbol name="chevron_right" size={16} />
                </Box>
              )}
            </Box>
          )}

          {onReport && (
            <Box sx={{ mt: 'auto', pt: `${spacing.lg}px` }}>
              <Box
                component="button"
                type="button"
                onClick={onReport}
                sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: `${spacing.sm}px`, height: 36, px: `${spacing.md}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: 'transparent', cursor: 'pointer', color: colors.textSecondary, fontFamily: fontFamilies.body, fontSize: 13, fontWeight: 700, '&:hover': { bgcolor: colors.background }, '&::after': hitArea, '&:focus-visible': focusRing }}
              >
                <MaterialSymbol name="flag" size={18} />
                {reportLabel}
              </Box>
            </Box>
          )}
        </>
      )}
    </Box>
  );
}

export default ProfileSidePanel;
