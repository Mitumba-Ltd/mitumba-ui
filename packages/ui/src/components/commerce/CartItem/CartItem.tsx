import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import CheckIcon from '@mui/icons-material/Check'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { formatMoney, useMitumbaFormat } from '../../../format'
import type { CartItemProps } from './CartItem.types'
import { MitumbaSelect } from '../../foundation/MitumbaSelect'
import { SemanticTitle } from '../../../internal/SemanticTitle'

/**
 * Cart Item — responsive, overflow-safe at any container width.
 * Image + details always side by side. Selectors below details on narrow, inline on wide.
 */
export function CartItem({
  imageUrl,
  title,
  subtitle,
  status = 'IN STOCK',
  price,
  priceKes,
  size = 'M',
  availableSizes,
  quantity = 1,
  maxQuantity = 10,
  onRemove,
  onQuantityChange,
  onSizeChange,
  selected = true,
  onSelectedChange,
  sx,
  titleLevel,
  menu,
  onMenuSelect,
  menuLabel = 'More',
  estimateLabel,
  quantityControl = 'select',
  atLimitLabel,
  state = 'default',
  stateLabel,
  onUndo,
  undoLabel = 'Undo',
  dimmed: dimmedProp,
  look = 'default',
  unitPriceLabel,
}: CartItemProps) {
  const { money } = useMitumbaFormat()
  const [menuAnchor, setMenuAnchor] = React.useState<HTMLElement | null>(null)
  const formattedPrice = formatMoney(price ?? priceKes ?? 0, money)
  const selectable = onSelectedChange !== undefined
  const dimmed = (selectable && !selected) || Boolean(dimmedProp)
  /** A line that cannot be ordered shows no stepper and no remove control. */
  const readOnly = Boolean(dimmedProp)
  if (state !== 'default') {
    return (
      <Box
        role="status"
        aria-live="polite"
        data-state={state}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: `${tokens.spacing.base}px`, boxSizing: 'border-box', width: '100%', minHeight: 56, px: `${tokens.spacing.lg}px`, borderRadius: `${tokens.radius.lg}px`, border: `1px solid ${tokens.colors.divider}`, bgcolor: tokens.colors.background, fontSize: tokens.typography.fontSizes.base, color: tokens.colors.textPrimary }}
      >
        <span>{stateLabel ?? title}</span>
        {onUndo && (
          <Box component="button" type="button" onClick={onUndo} sx={{ minHeight: 44, px: `${tokens.spacing.base}px`, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontWeight: 700, fontSize: tokens.typography.fontSizes.base, color: tokens.colors.greenDark, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}>{undoLabel}</Box>
        )}
      </Box>
    )
  }
  if (look === 'marketplace') {
    const { colors: c, spacing: sp } = tokens
    const { heading } = tokens.typography.fontFamilies
    const ring = { '&:focus-visible': { outline: `2px solid ${c.greenDark}`, outlineOffset: 2 } }
    const stepBtn = (label: string, icon: string, disabled: boolean, onClick: () => void) => (
      <Box component="button" type="button" aria-label={label} disabled={disabled} onClick={onClick} sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', color: c.textPrimary, '&:disabled': { opacity: 0.4, cursor: 'default' }, ...ring }}><MaterialSymbol name={icon} size={18} /></Box>
    )
    return (
      <Box sx={[{ display: 'flex', alignItems: 'flex-start', gap: { xs: `${sp.base}px`, sm: `${sp.lg}px` }, boxSizing: 'border-box', width: '100%', minWidth: 0, p: { xs: `${sp.base}px`, sm: `${sp.md}px ${sp.base}px` }, bgcolor: c.surface, borderRadius: `${tokens.radius.xl}px`, border: `1px solid ${c.divider}`, opacity: dimmed ? 0.55 : 1 }, ...(Array.isArray(sx) ? sx : [sx])]}>
        <Box sx={{ width: { xs: 72, sm: 110 }, height: { xs: 72, sm: 110 }, flex: 'none', overflow: 'hidden', borderRadius: `${tokens.radius.lg}px`, bgcolor: c.background }}>
          <Box component="img" src={imageUrl} alt={title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '6px', alignSelf: 'stretch', alignContent: 'start' }}>
          <Box sx={{ display: 'flex', gap: `${sp.base}px`, alignItems: 'flex-start' }}>
            <Box sx={{ flex: 1, minWidth: 0, display: 'grid', gap: '4px' }}>
              <SemanticTitle titleLevel={titleLevel} sx={{ fontSize: 15, fontWeight: 600, color: c.textPrimary, lineHeight: 1.3 }}>{title}</SemanticTitle>
              {subtitle ? <Typography sx={{ fontSize: tokens.typography.fontSizes.xs, color: c.textSecondary }}>{subtitle}</Typography> : null}
            </Box>
            <Box sx={{ textAlign: 'right', flex: 'none' }}>
              <Typography aria-label={`Price: ${formattedPrice}`} sx={{ fontFamily: heading, fontSize: 16, fontWeight: 800, color: c.textPrimary }}>{formattedPrice}</Typography>
              {unitPriceLabel && quantity > 1 ? <Typography sx={{ fontSize: tokens.typography.fontSizes.xs, color: c.textSecondary }}>{unitPriceLabel}</Typography> : null}
            </Box>
          </Box>
          {status ? <Box component="span" role="status" sx={{ justifySelf: 'start', px: '10px', py: '3px', borderRadius: `${tokens.radius.full}px`, bgcolor: c.greenLight, color: c.greenDark, fontFamily: heading, fontWeight: 700, fontSize: tokens.typography.fontSizes.xs, textTransform: 'uppercase' }}>{status}</Box> : null}
          {estimateLabel ? <Box data-testid="cart-estimate" sx={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: tokens.typography.fontSizes.sm, color: c.textSecondary }}><MaterialSymbol name="local_shipping" size={16} />{estimateLabel}</Box> : null}
          {readOnly ? null : (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: `${sp.base}px`, flexWrap: 'wrap' }}>
            <Box role="group" aria-label={`Quantity for ${title}`} sx={{ display: 'inline-flex', alignItems: 'center', border: `1px solid ${c.border}`, borderRadius: `${tokens.radius.full}px` }}>
              {stepBtn(`Decrease quantity of ${title}`, 'remove', quantity <= 1, () => onQuantityChange?.(quantity - 1))}
              <Box component="span" aria-live="polite" sx={{ minWidth: 24, textAlign: 'center', fontFamily: heading, fontWeight: 700, fontSize: tokens.typography.fontSizes.base }}>{quantity}</Box>
              {stepBtn(`Increase quantity of ${title}`, 'add', quantity >= maxQuantity, () => onQuantityChange?.(Math.min(maxQuantity, quantity + 1)))}
            </Box>
            {atLimitLabel && quantity >= maxQuantity ? <Box component="span" data-testid="cart-at-limit" sx={{ fontSize: tokens.typography.fontSizes.sm, color: c.warningDark }}>{atLimitLabel}</Box> : null}
            {menu && menu.length > 0 ? (
              <>
                <IconButton aria-label={`${menuLabel}: ${title}`} aria-haspopup="menu" aria-expanded={Boolean(menuAnchor)} onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ width: 44, height: 44, color: c.textPrimary }}><MaterialSymbol name="more_vert" size={22} /></IconButton>
                <Menu open={Boolean(menuAnchor)} anchorEl={menuAnchor} onClose={() => setMenuAnchor(null)}>
                  {menu.map((item) => <MenuItem key={item.id} onClick={() => { setMenuAnchor(null); onMenuSelect?.(item.id) }} sx={{ minHeight: 44, color: item.id === 'remove' ? c.error : undefined }}>{item.label}</MenuItem>)}
                </Menu>
              </>
            ) : (
              <IconButton aria-label={`Remove ${title} from cart`} onClick={onRemove} sx={{ width: 44, height: 44, color: c.textPrimary }}><MaterialSymbol name="close" size={22} /></IconButton>
            )}
          </Box>
          )}
        </Box>
      </Box>
    )
  }
  return (
    <Box
      sx={[
        {
          display: 'flex',
          alignItems: 'flex-start',
          boxSizing: 'border-box',
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          overflow: 'hidden',
          backgroundColor: tokens.colors.surface,
          borderRadius: `${tokens.radius.lg}px`,
          p: selectable
            ? { xs: `${tokens.spacing.base}px`, sm: `${tokens.spacing.lg}px` }
            : `${tokens.spacing.lg}px`,
          boxShadow: tokens.shadows.card,
          position: 'relative',
          border: `1px solid ${selectable && selected ? tokens.colors.green : tokens.colors.divider}`,
          transition: tokens.motion.transitions.interaction,
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: tokens.shadows.elevated,
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* Selection — a circle on the left, outside the image */}
      {selectable && (
        <Box
          component="button"
          type="button"
          role="checkbox"
          aria-checked={selected}
          aria-label={`Include ${title} in this order`}
          onClick={() => onSelectedChange(!selected)}
          sx={{
            alignSelf: 'center',
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            width: tokens.spacing.xxl,
            height: tokens.spacing.xxl,
            mr: { xs: `${tokens.spacing.sm}px`, sm: `${tokens.spacing.base}px` },
            p: 0,
            borderRadius: '50%',
            border: `${tokens.spacing.xxs}px solid ${selected ? tokens.colors.green : tokens.colors.textDisabled}`,
            bgcolor: selected ? tokens.colors.green : 'transparent',
            color: tokens.colors.surface,
            cursor: 'pointer',
            transition: tokens.motion.transitions.interaction,
            '&:focus-visible': { outline: `${tokens.spacing.xxs}px solid ${tokens.colors.green}`, outlineOffset: `${tokens.spacing.xxs}px` },
          }}
        >
          {selected && <CheckIcon sx={{ fontSize: tokens.spacing.lg }} />}
        </Box>
      )}

      {/* Image */}
      <Box
        sx={{
          width: { xs: selectable ? 64 : 80, sm: 120, md: 140 },
          height: { xs: selectable ? 64 : 80, sm: 120, md: 140 },
          borderRadius: `${tokens.radius.md}px`,
          overflow: 'hidden',
          bgcolor: tokens.colors.background,
          flexShrink: 0,
          opacity: dimmed ? 0.45 : 1,
          transition: tokens.motion.transitions.interaction,
        }}
      >
        <Box
          component="img"
          src={imageUrl}
          alt={title}
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, minWidth: 0, ml: `${tokens.spacing.base}px` }}>
        {/* Title row */}
        <SemanticTitle
          titleLevel={titleLevel}
          sx={{
            fontSize: tokens.typography.fontSizes.base,
            fontWeight: tokens.typography.fontWeights.bold,
            color: tokens.colors.textPrimary,
            lineHeight: 1.2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            pr: 3,
          }}
        >
          {title}
        </SemanticTitle>

        {subtitle && (
          <Typography
            sx={{
              fontSize: tokens.typography.fontSizes.xs,
              color: tokens.colors.textSecondary,
              mt: '2px',
            }}
          >
            {subtitle}
          </Typography>
        )}

        <Typography
          role="status"
          sx={{
            fontSize: 10,
            fontWeight: tokens.typography.fontWeights.bold,
            color: tokens.colors.green,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            mt: '4px',
          }}
        >
          {status}
        </Typography>
        {estimateLabel && (
          <Typography data-testid="cart-estimate" sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, mt: '4px' }}>{estimateLabel}</Typography>
        )}

        {/* Details row — always inline, wraps naturally */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: `${tokens.spacing.base}px`, sm: `${tokens.spacing.lg}px` },
            flexWrap: 'wrap',
            mt: `${tokens.spacing.base}px`,
          }}
        >
          {readOnly ? null : (<>
          {/* Size — labelled group; MitumbaSelect renders the "SIZE" field label. */}
          <Box role="group" aria-label={`Size for ${title}`}>
            <MitumbaSelect
              label="SIZE"
              value={size}
              size="small"
              onChange={(val) => onSizeChange?.(val as string)}
              options={(availableSizes || [size]).map((s) => ({ label: s, value: s }))}
              rounding="rounded"
              sx={{ minWidth: 52 }}
            />
          </Box>

          {/* Qty — labelled group; MitumbaSelect renders the "QTY" field label. */}
          {quantityControl === 'stepper' ? (
            <Box role="group" aria-label={`Quantity for ${title}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: `${tokens.spacing.xs}px` }}>
              <Box component="button" type="button" aria-label={`Decrease quantity of ${title}`} disabled={quantity <= 1} onClick={() => onQuantityChange?.(quantity - 1)} sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', p: 0, borderRadius: '50%', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.surface, cursor: 'pointer', '&:disabled': { opacity: 0.4, cursor: 'default' }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}><MaterialSymbol name="remove" size={18} /></Box>
              <Box component="span" aria-live="polite" sx={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>{quantity}</Box>
              <Box component="button" type="button" aria-label={`Increase quantity of ${title}`} disabled={quantity >= maxQuantity} onClick={() => onQuantityChange?.(Math.min(maxQuantity, quantity + 1))} sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', p: 0, borderRadius: '50%', border: `1px solid ${tokens.colors.border}`, bgcolor: tokens.colors.surface, cursor: 'pointer', '&:disabled': { opacity: 0.4, cursor: 'default' }, '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 } }}><MaterialSymbol name="add" size={18} /></Box>
              {atLimitLabel && quantity >= maxQuantity ? <Box component="span" data-testid="cart-at-limit" sx={{ ml: `${tokens.spacing.md}px`, fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.warningDark }}>{atLimitLabel}</Box> : null}
            </Box>
          ) : (
            <Box role="group" aria-label={`Quantity for ${title}`}>
              <MitumbaSelect
                label="QTY"
                value={quantity}
                size="small"
                onChange={(val) => onQuantityChange?.(Number(val))}
                options={Array.from({ length: maxQuantity }, (_, i) => ({ label: `${i + 1}`, value: i + 1 }))}
                rounding="rounded"
                sx={{ minWidth: 52 }}
              />
            </Box>
          )}

          </>)}
          {/* Price — pushed right */}
          <Box sx={{ ml: 'auto', textAlign: 'right' }}>
            <Typography aria-label={`Price: ${formattedPrice}`} sx={{ fontSize: tokens.typography.fontSizes.md, fontWeight: 900, color: tokens.colors.textPrimary }}>
              {formattedPrice}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Remove, or the menu when one is given */}
      {!readOnly && menu && menu.length > 0 ? (
        <>
          <IconButton aria-label={`${menuLabel}: ${title}`} aria-haspopup="menu" aria-expanded={Boolean(menuAnchor)} onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ position: 'absolute', top: 4, right: 4, width: 44, height: 44, color: tokens.colors.textSecondary }}>
            <MaterialSymbol name="more_vert" size={22} />
          </IconButton>
          <Menu open={Boolean(menuAnchor)} anchorEl={menuAnchor} onClose={() => setMenuAnchor(null)}>
            {menu.map((item) => (
              <MenuItem key={item.id} onClick={() => { setMenuAnchor(null); onMenuSelect?.(item.id) }} sx={{ minHeight: 44, color: item.id === 'remove' ? tokens.colors.error : undefined }}>{item.label}</MenuItem>
            ))}
          </Menu>
        </>
      ) : readOnly ? null : (
        <IconButton
          aria-label={`Remove ${title} from cart`}
          onClick={onRemove}
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            color: tokens.colors.textDisabled,
            transition: 'all 0.3s ease',
            '&:hover': {
              color: tokens.colors.error,
              bgcolor: tokens.colors.errorLight,
              transform: 'rotate(90deg)',
            },
          }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      )}
    </Box>
  )
}

export default CartItem
