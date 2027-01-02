import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CheckIcon from '@mui/icons-material/Check';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { tokens } from '@mitumba/tokens';
import { ConditionBadge } from '../ConditionBadge';
import { SemanticSurface } from '../../../internal/SemanticSurface';
import { SemanticTitle } from '../../../internal/SemanticTitle';
import type { ListingCardProps } from './ListingCard.types';
import { ListingCardPreview } from './ListingCardPreview';
import { formatMoney, useMitumbaFormat } from '../../../format';

function isVideo(url: string): boolean {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url);
}

/**
 * Listing card — Pinterest/Depop-style. Supports multi-image + video media,
 * wishlist toggle, add-to-cart, condition chip. No fixed height — image takes
 * natural aspect ratio. Works in CSS grid/masonry.
 */
function InteractiveListingCard({
  id,
  title,
  price,
  media,
  storeName,
  condition,
  isSaved = false,
  onSaveToggle,
  onClick,
  onAddToCart,
  aspectRatio = '4/5',
  titleLevel,
  href,
  linkComponent,
  shop,
  flagText,
  wasPriceLabel,
  dropPercentLabel,
  metaLine,
  status = 'available',
  statusLabel,
  saveState,
  look = 'card',
}: ListingCardProps): React.ReactElement {
  const plain = look === 'plain';
  const { money } = useMitumbaFormat();
  const saved = saveState ? saveState === 'saved' : isSaved;
  const showHeart = Boolean(onSaveToggle) && saveState !== 'hidden';
  const sold = status === 'sold';
  const notOrderable = status === 'not-orderable';
  const statusText = statusLabel ?? (sold ? 'Sold' : undefined);
  const accessibleName = [title, flagText, dropPercentLabel, status === 'available' ? undefined : statusText].filter(Boolean).join(', ');
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [cartAdded, setCartAdded] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const currentMedia = media[activeIndex] ?? media[0];

  // Reset loaded state when media changes
  React.useEffect(() => {
    if (!isVideo(currentMedia)) setImageLoaded(false);
  }, [currentMedia]);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSaveToggle?.(id);
  };

  const handleCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (cartAdded) return;
    setCartAdded(true);
    onAddToCart?.(id);
    setTimeout(() => setCartAdded(false), 1500);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : media.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev < media.length - 1 ? prev + 1 : 0));
  };

  const handleDotClick = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setActiveIndex(idx);
  };

  const hasMultiple = media.length > 1;
  const isInteractive = Boolean(href) || Boolean(onClick);
  const handleActivate = onClick ? () => onClick(id) : undefined;

  return (
    <Box
      component="article"
      aria-label={accessibleName}
      sx={{
        position: 'relative',
        width: '100%',
        ...(plain
          ? { minWidth: 0 }
          : {
            borderRadius: `${tokens.radius.lg}px`,
            border: `1px solid ${tokens.colors.border}`,
            overflow: 'hidden',
            bgcolor: tokens.colors.surface,
            transition: tokens.motion.transitions.interaction,
          }),
        '@keyframes tickPop': {
          '0%': { transform: 'scale(0) rotate(-45deg)' },
          '60%': { transform: 'scale(1.3) rotate(0deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)' },
        },
        '@keyframes shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        '&:hover': isInteractive && !plain ? {
          borderColor: tokens.colors.green,
          transform: 'translateY(-2px)',
        } : {},
      }}
    >
      {/*
        Stretched primary surface. It is an anchor (href), a button (callback
        only), or nothing (noninteractive). Rendered as a sibling overlay so the
        nested save/cart/carousel controls stay valid, non-nested interactives.
      */}
      {isInteractive && (
        <SemanticSurface
          href={href}
          linkComponent={linkComponent}
          onClick={handleActivate}
          aria-label={accessibleName}
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            display: 'block',
            width: '100%',
            height: '100%',
            p: 0,
            m: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            appearance: 'none',
            color: 'inherit',
            textDecoration: 'none',
          }}
        />
      )}

      {/* Media — reserved aspect ratio with shimmer, natural height after load */}
      <Box sx={{ position: 'relative', width: '100%', ...(plain ? { aspectRatio: '1 / 1', borderRadius: `${tokens.radius.lg}px` } : !imageLoaded && !isVideo(currentMedia) ? { aspectRatio } : {}), overflow: 'hidden', bgcolor: plain ? tokens.colors.greenLight : tokens.colors.background }}>
        {/* Shimmer placeholder — visible until image loads */}
        {!isVideo(currentMedia) && !imageLoaded && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(90deg, ${tokens.colors.background} 25%, ${tokens.colors.divider} 50%, ${tokens.colors.background} 75%)`,
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s ease-in-out infinite',
            }}
          />
        )}

        {isVideo(currentMedia) ? (
          <Box
            component="video"
            src={currentMedia}
            muted
            autoPlay
            loop
            playsInline
            sx={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
          />
        ) : (
          <Box
            component="img"
            src={currentMedia}
            alt={title}
            onLoad={() => setImageLoaded(true)}
            sx={{
              width: '100%',
              display: 'block',
              ...(plain
                ? { position: 'absolute', inset: 0, height: '100%', objectFit: 'cover', opacity: imageLoaded ? 1 : 0 }
                : imageLoaded
                ? { position: 'relative', height: 'auto', opacity: 1 }
                : { position: 'absolute', inset: 0, height: '100%', objectFit: 'cover', opacity: 0 }),
              transition: 'opacity 0.4s ease-in-out',
            }}
          />
        )}

        {/* Prev/Next arrows — visible on hover (desktop), always on mobile for multi-media */}
        {hasMultiple && (
          <>
            <IconButton
              aria-label="Previous image"
              onClick={handlePrev}
              size="small"
              sx={{
                position: 'absolute',
                zIndex: 2,
                top: '50%',
                left: `${tokens.spacing.xs}px`,
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(4px)',
                width: 28,
                height: 28,
                opacity: { xs: 0.9, md: 0 },
                transition: tokens.motion.transitions.interaction,
                '.MuiBox-root:hover &': { opacity: 1 },
                '&:hover': { bgcolor: tokens.colors.white },
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton
              aria-label="Next image"
              onClick={handleNext}
              size="small"
              sx={{
                position: 'absolute',
                zIndex: 2,
                top: '50%',
                right: `${tokens.spacing.xs}px`,
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(4px)',
                width: 28,
                height: 28,
                opacity: { xs: 0.9, md: 0 },
                transition: tokens.motion.transitions.interaction,
                '.MuiBox-root:hover &': { opacity: 1 },
                '&:hover': { bgcolor: tokens.colors.white },
              }}
            >
              <ChevronRightIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </>
        )}

        {/* Carousel dots */}
        {hasMultiple && (
          <Box sx={{ position: 'absolute', zIndex: 2, bottom: `${tokens.spacing.sm}px`, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '4px' }}>
            {media.map((_, idx) => (
              <Box
                key={`dot-${String(idx)}`}
                onClick={(e) => handleDotClick(e, idx)}
                sx={{
                  width: activeIndex === idx ? 12 : 6,
                  height: 6,
                  borderRadius: tokens.radius.full,
                  bgcolor: tokens.colors.white,
                  opacity: activeIndex === idx ? 1 : 0.55,
                  transition: tokens.motion.transitions.interaction,
                  cursor: 'pointer',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
                }}
              />
            ))}
          </Box>
        )}

        {sold && (
          <Box aria-hidden data-testid="listing-sold-dim" sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(255,255,255,0.55)' }} />
        )}
        {sold && statusText && (
          <Box
            data-testid="listing-status-chip"
            sx={{ position: 'absolute', zIndex: 2, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', px: `${tokens.spacing.lg}px`, py: `${tokens.spacing.xs}px`, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.textPrimary, color: tokens.colors.white, fontWeight: 700, fontSize: tokens.typography.fontSizes.base }}
          >
            {statusText}
          </Box>
        )}
        {flagText && (
          <Box
            data-testid="listing-flag"
            sx={{ position: 'absolute', zIndex: 2, top: `${tokens.spacing.md}px`, left: `${tokens.spacing.md}px`, px: `${tokens.spacing.md}px`, py: `${tokens.spacing.xxs}px`, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.greenDark, color: tokens.colors.white, fontWeight: 700, fontSize: tokens.typography.fontSizes.sm }}
          >
            {flagText}
          </Box>
        )}

        {/* Wishlist heart — top right */}
        {showHeart && (
          <IconButton
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={saveState ? saved : undefined}
            onClick={handleSave}
            size="small"
            sx={{
              position: 'absolute',
              zIndex: 2,
              top: `${tokens.spacing.sm}px`,
              right: `${tokens.spacing.sm}px`,
              ...(plain ? { width: 36, height: 36 } : {}),
              bgcolor: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(4px)',
              color: saved ? tokens.colors.error : tokens.colors.textSecondary,
              '&:hover': { bgcolor: tokens.colors.white, transform: 'scale(1.1)' },
            }}
          >
            {saved ? <FavoriteIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
          </IconButton>
        )}

        {/* Condition badge — bottom left */}
        {condition && !plain && (
          <Box
            sx={{
              position: 'absolute',
              bottom: hasMultiple ? `${tokens.spacing.xl}px` : `${tokens.spacing.sm}px`,
              left: `${tokens.spacing.sm}px`,
            }}
          >
            <ConditionBadge grade={condition} />
          </Box>
        )}
      </Box>

      {plain ? (
        <Box sx={{ pt: `${tokens.spacing.md}px`, px: '2px', display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0, position: 'relative', zIndex: 0 }}>
          <Typography sx={{ fontFamily: tokens.typography.fontFamilies.heading, fontWeight: 800, fontSize: tokens.typography.fontSizes.md, color: notOrderable || sold ? tokens.colors.textSecondary : tokens.colors.textPrimary, display: 'flex', alignItems: 'baseline', gap: `${tokens.spacing.md}px` }}>
            {formatMoney(price, money)}
            {wasPriceLabel && (
              <Box component="span" sx={{ fontSize: 13, fontWeight: 400, color: tokens.colors.textSecondary, textDecoration: 'line-through' }}>{wasPriceLabel}</Box>
            )}
          </Typography>
          <SemanticTitle
            titleLevel={titleLevel}
            sx={{ fontSize: tokens.typography.fontSizes.base, fontWeight: 600, color: tokens.colors.textPrimary, lineHeight: tokens.typography.lineHeights.snug, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {title}
          </SemanticTitle>
          {(metaLine ?? storeName ?? shop?.name) && (
            <Typography sx={{ fontSize: 13, color: tokens.colors.textSecondary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{metaLine ?? storeName ?? shop?.name}</Typography>
          )}
          {notOrderable && statusText && (
            <Typography sx={{ fontSize: 13, color: tokens.colors.textSecondary }}>{statusText}</Typography>
          )}
        </Box>
      ) : (
      <Box sx={{ p: `${tokens.spacing.base}px`, position: 'relative', zIndex: 0 }}>
        <SemanticTitle
          titleLevel={titleLevel}
          sx={{
            fontSize: tokens.typography.fontSizes.base,
            fontWeight: 600,
            color: tokens.colors.textPrimary,
            lineHeight: tokens.typography.lineHeights.snug,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: `${tokens.spacing.xs}px`,
          }}
        >
          {title}
        </SemanticTitle>
        {metaLine && (
          <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, mb: `${tokens.spacing.xs}px` }}>{metaLine}</Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography
              sx={{
                fontSize: tokens.typography.fontSizes.md,
                fontWeight: 800,
                color: notOrderable || sold ? tokens.colors.textSecondary : tokens.colors.textPrimary,
              }}
            >
              {formatMoney(price, money)}
              {wasPriceLabel && (
                <Box component="span" sx={{ ml: `${tokens.spacing.md}px`, fontSize: tokens.typography.fontSizes.sm, fontWeight: 400, color: tokens.colors.textSecondary, textDecoration: 'line-through' }}>{wasPriceLabel}</Box>
              )}
              {wasPriceLabel && dropPercentLabel && (
                <Box component="span" data-testid="listing-drop-tag" sx={{ ml: `${tokens.spacing.md}px`, px: `${tokens.spacing.md}px`, py: `${tokens.spacing.xxs}px`, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.successLight, color: tokens.colors.success, fontSize: tokens.typography.fontSizes.sm, fontWeight: 700, verticalAlign: 'middle' }}>{dropPercentLabel}</Box>
              )}
            </Typography>
            {notOrderable && statusText && (
              <Typography sx={{ fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary }}>{statusText}</Typography>
            )}
            {shop && (
              <Box
                component={shop.href ? (linkComponent ?? 'a') : 'span'}
                href={shop.href}
                data-testid="listing-shop-line"
                sx={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: `${tokens.spacing.md}px`, mt: `${tokens.spacing.xs}px`, fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.textSecondary, textDecoration: 'none' }}
              >
                <Box component="span" aria-hidden sx={{ width: 20, height: 20, flex: 'none', borderRadius: '50%', overflow: 'hidden', bgcolor: tokens.colors.greenLight, color: tokens.colors.greenDark, display: 'grid', placeItems: 'center', fontSize: tokens.typography.fontSizes.xs, fontWeight: 700 }}>
                  {shop.avatarUrl ? <Box component="img" src={shop.avatarUrl} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (shop.initials ?? shop.name.slice(0, 2).toUpperCase())}
                </Box>
                <span>{shop.name}</span>
                {shop.ratingLabel && <span>· {shop.ratingLabel}</span>}
              </Box>
            )}
            {storeName && !shop && (
              <Typography
                sx={{
                  fontSize: tokens.typography.fontSizes.xs,
                  color: tokens.colors.textSecondary,
                  mt: '2px',
                }}
              >
                {storeName}
              </Typography>
            )}
          </Box>

          {/* Add to cart — animates to tick on click */}
          {onAddToCart && (
            <IconButton
              aria-label={cartAdded ? 'Added to cart' : 'Add to cart'}
              onClick={handleCart}
              size="small"
              sx={{
                position: 'relative',
                zIndex: 2,
                bgcolor: cartAdded ? tokens.colors.green : tokens.colors.green,
                color: tokens.colors.white,
                width: 32,
                height: 32,
                transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s',
                transform: cartAdded ? 'scale(1.15)' : 'scale(1)',
                '&:hover': { bgcolor: tokens.colors.greenDark, transform: cartAdded ? 'scale(1.15)' : 'scale(1.05)' },
              }}
            >
              {cartAdded
                ? <CheckIcon sx={{ fontSize: 18, animation: 'tickPop 0.3s ease' }} />
                : <AddShoppingCartIcon sx={{ fontSize: 16 }} />
              }
            </IconButton>
          )}
        </Box>
      </Box>
      )}
    </Box>
  );
}

/**
 * The listing card. With preview it is a read-only figure of how the piece looks to buyers, with no swipe,
 * save, cart or link; otherwise it is the buyer's interactive card.
 */
export function ListingCard({
  preview = false,
  width,
  missingPriceLabel,
  meta,
  shop,
  previewLabel,
  id,
  title,
  price,
  media,
  storeName,
  condition,
  isSaved,
  onSaveToggle,
  onClick,
  onAddToCart,
  aspectRatio,
  titleLevel,
  href,
  linkComponent,
  flagText,
  wasPriceLabel,
  dropPercentLabel,
  metaLine,
  status,
  statusLabel,
  saveState,
  look,
}: ListingCardProps): React.ReactElement {
  if (preview) {
    return (
      <ListingCardPreview
        title={title}
        price={price}
        media={media}
        width={width}
        missingPriceLabel={missingPriceLabel}
        meta={meta}
        shop={shop}
        storeName={storeName}
        previewLabel={previewLabel}
      />
    );
  }
  return (
    <InteractiveListingCard
      id={id}
      title={title}
      price={price}
      media={media}
      storeName={storeName}
      condition={condition}
      isSaved={isSaved}
      onSaveToggle={onSaveToggle}
      onClick={onClick}
      onAddToCart={onAddToCart}
      aspectRatio={aspectRatio}
      titleLevel={titleLevel}
      href={href}
      linkComponent={linkComponent}
      shop={shop}
      flagText={flagText}
      wasPriceLabel={wasPriceLabel}
      dropPercentLabel={dropPercentLabel}
      metaLine={metaLine}
      status={status}
      statusLabel={statusLabel}
      saveState={saveState}
      look={look}
    />
  );
}

export default ListingCard;
