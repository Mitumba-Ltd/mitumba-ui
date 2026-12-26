import React from 'react';
import Box from '@mui/material/Box';
import { tokens } from '@mitumba/tokens';
import { MaterialSymbol } from '../../../internal/MaterialSymbol';
import type { ActionTileGroupProps, ActionTileProps } from './ActionTile.types';

const { colors, spacing, radius, shadows } = tokens;
const { fontFamilies } = tokens.typography;

/** A square-ish tile that leads to a next step: an icon over a short label. The main one is filled. */
export function ActionTile({ icon, label, href, onClick, linkComponent, main = false }: ActionTileProps): React.ReactElement {
  const sx = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: `${spacing.md}px`,
    width: '100%',
    minHeight: 48,
    p: `${spacing.lg}px ${spacing.mdPlus}px`,
    m: 0,
    boxSizing: 'border-box',
    textAlign: 'center',
    textDecoration: 'none',
    cursor: 'pointer',
    borderRadius: `${radius.xl}px`,
    border: main ? `1px solid ${colors.greenDark}` : `1px solid ${colors.divider}`,
    bgcolor: main ? colors.greenDark : colors.white,
    color: main ? colors.white : colors.textPrimary,
    fontFamily: fontFamilies.body,
    fontSize: 13,
    fontWeight: 700,
    lineHeight: 1.2,
    transition: tokens.motion.transitions.interaction,
    '& .tile-icon': { color: main ? colors.white : colors.greenDark },
    '&:hover': main ? { bgcolor: colors.greenDeep } : { boxShadow: shadows.raised },
    '&:focus-visible': { outline: `2px solid ${colors.greenDark}`, outlineOffset: 2, ...(main ? { boxShadow: `inset 0 0 0 2px ${colors.white}` } : {}) },
  } as const;
  const inner = (
    <>
      <Box aria-hidden component="span" className="tile-icon" sx={{ display: 'inline-flex' }}><MaterialSymbol name={icon} size={24} /></Box>
      <span>{label}</span>
    </>
  );
  if (href) {
    const Link = linkComponent;
    if (Link) {
      return <Link href={href}><Box component="span" onClick={onClick} sx={sx}>{inner}</Box></Link>;
    }
    return <Box component="a" href={href} onClick={onClick} sx={sx}>{inner}</Box>;
  }
  return <Box component="button" type="button" onClick={onClick} sx={sx}>{inner}</Box>;
}

/** A grid of `ActionTile`s as a list: 3 columns on a laptop, one under the phone breakpoint. */
export function ActionTileGroup({ children, columns = 3, label }: ActionTileGroupProps): React.ReactElement {
  return (
    <Box component="ul" aria-label={label} sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: `repeat(${columns}, 1fr)` }, gap: `${spacing.mdPlus}px` }}>
      {React.Children.toArray(children).map((child, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <Box component="li" key={i} sx={{ display: 'flex' }}>{child}</Box>
      ))}
    </Box>
  );
}

export default ActionTile;
