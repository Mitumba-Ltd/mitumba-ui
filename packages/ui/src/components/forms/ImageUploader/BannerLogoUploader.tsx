import React, { useRef } from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import { MitumbaAvatar } from '../../foundation/MitumbaAvatar';
import type { ImageUploaderProps } from './ImageUploader.types';

const { colors, spacing, radius } = tokens;
const { fontFamilies } = tokens.typography;

/*
 * Plain values from the chosen design (seller shop, D store section) with no token: the 72 px logo, the 30 px overlay
 * button with 15 px corners, the white at .94, the 11 px size hint (as drawn, under the 12 px floor) and the 40% crop centre.
 */
const LOGO_SIZE = 72;

interface BannerLogoUploaderProps extends Pick<ImageUploaderProps, 'images' | 'onAdd' | 'onRetry' | 'accept' | 'sizeHint' | 'actionLabel' | 'retryLabel' | 'fallback' | 'displayHeight' | 'alt' | 'recommendedLabel'> {
  kind: 'banner' | 'logo';
}

/** The banner and logo looks of ImageUploader: one image, an overlay action, a size hint and an initials fallback. */
export function BannerLogoUploader({ kind, images, onAdd, onRetry, accept = 'image/*', sizeHint, actionLabel, retryLabel = 'Try again', fallback, displayHeight = 92, alt = '', recommendedLabel = 'recommended' }: BannerLogoUploaderProps): React.ReactElement {
  const inputRef = useRef<HTMLInputElement>(null);
  const image = images[0];
  const uploading = image?.status === 'uploading';
  const failed = image?.status === 'error';
  const open = () => inputRef.current?.click();
  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) {
      onAdd(files.slice(0, 1));
      if (inputRef.current) inputRef.current.value = '';
    }
  };
  const onDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer?.files ?? []).filter((f) => (accept === 'image/*' ? f.type.startsWith('image/') : true));
    if (files.length > 0) onAdd(files.slice(0, 1));
  };
  const label = actionLabel ?? (kind === 'banner' ? 'Change banner' : 'Change logo');
  const input = <input ref={inputRef} type="file" accept={accept} hidden aria-hidden tabIndex={-1} onChange={onFiles} data-testid="file-input" />;
  const hitArea = { content: '""', position: 'absolute', left: 0, right: 0, top: '50%', height: 48, transform: 'translateY(-50%)' } as const;

  if (kind === 'logo') {
    return (
      <Box sx={{ display: 'inline-grid', justifyItems: 'center', gap: `${spacing.md}px` }}>
        <Box onDragOver={(e) => e.preventDefault()} onDrop={onDrop} sx={{ position: 'relative', width: LOGO_SIZE, height: LOGO_SIZE, borderRadius: `${radius.cardLg}px`, overflow: 'hidden', outline: failed ? `2px solid ${colors.error}` : 'none' }}>
          {image ? (
            <Box component="img" src={image.url} alt={alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <MitumbaAvatar shape="square" size={LOGO_SIZE} tone={fallback?.tone ?? 'earth'} name={fallback?.initials} />
          )}
          {uploading && <Box aria-hidden sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, bgcolor: colors.greenDark }} />}
        </Box>
        {input}
        <Box
          component="button"
          type="button"
          onClick={failed && onRetry ? () => onRetry(image.id) : open}
          disabled={uploading}
          sx={{ position: 'relative', p: 0, m: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 600, color: failed ? colors.errorDark : colors.greenDark, textDecoration: 'underline', '&::after': hitArea, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
        >
          {failed ? retryLabel : label}
        </Box>
      </Box>
    );
  }

  const buttonName = `${failed ? retryLabel : label}${sizeHint ? `, ${recommendedLabel} ${sizeHint}` : ''}`;
  return (
    <Box
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      sx={{ position: 'relative', width: '100%', height: displayHeight, borderRadius: `${radius.control}px`, overflow: 'hidden', bgcolor: colors.backgroundSunken, outline: failed ? `2px solid ${colors.error}` : 'none', outlineOffset: -2 }}
    >
      {image && <Box component="img" src={image.url} alt={alt} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%', display: 'block' }} />}
      {sizeHint && (
        <Box component="span" aria-hidden sx={{ position: 'absolute', left: 10, bottom: 10, fontFamily: fontFamilies.body, fontSize: 11, fontWeight: 600, lineHeight: 1, color: image ? colors.white : colors.textSecondary, textShadow: image ? '0 1px 3px rgba(0, 0, 0, 0.6)' : 'none' }}>{sizeHint}</Box>
      )}
      {input}
      <Box
        component="button"
        type="button"
        aria-label={buttonName}
        onClick={failed && onRetry ? () => onRetry(image.id) : open}
        disabled={uploading}
        sx={{ position: 'absolute', right: 10, bottom: 10, display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, height: 30, p: '0 12px', m: 0, border: 0, borderRadius: `${radius.full}px`, bgcolor: 'rgba(255, 255, 255, 0.94)', color: colors.textPrimary, fontFamily: fontFamilies.body, fontSize: 12, fontWeight: 700, lineHeight: 1, cursor: 'pointer', '&::after': hitArea, '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2 } }}
      >
        <MaterialSymbol name="photo_camera" size={15} />
        {failed ? retryLabel : label}
      </Box>
      {uploading && <Box aria-hidden sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, bgcolor: colors.greenDark }} />}
    </Box>
  );
}

export default BannerLogoUploader;
