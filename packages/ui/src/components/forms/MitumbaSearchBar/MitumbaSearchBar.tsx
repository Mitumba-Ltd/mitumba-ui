import { useState, useCallback, KeyboardEvent } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import SearchIcon from '@mui/icons-material/Search'
import CloseIcon from '@mui/icons-material/Close'
import { tokens } from '@mitumba/tokens'
import type { MitumbaSearchBarProps } from './MitumbaSearchBar.types'

/**
 * Search bar with optional suggestions dropdown.
 */
export function MitumbaSearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search...',
  suggestions,
  onSuggestionClick,
  variant = 'default',
  submitLabel = 'Search',
}: MitumbaSearchBarProps) {
  const shell = variant === 'shell'
  const hero = variant === 'hero'
  const iconSize = { default: 20, shell: 22, hero: 24 }[variant]
  const inputSize = { default: tokens.typography.fontSizes.base, shell: tokens.typography.fontSizes.basePlus, hero: tokens.typography.fontSizes.md }[variant]
  const [isFocused, setIsFocused] = useState(false)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        onSubmit(value)
      }
    },
    [value, onSubmit]
  )

  const handleClear = useCallback(() => {
    onChange('')
  }, [onChange])

  return (
    <Box sx={{ position: 'relative', width: '100%', ...(hero && { maxWidth: 640, marginInline: 'auto' }) }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          ...(hero && {
              boxSizing: 'border-box',
              height: 56,
              border: `2px solid ${tokens.colors.greenDark}`,
              borderRadius: `${tokens.radius.full}px`,
              backgroundColor: tokens.colors.surface,
              paddingLeft: `${tokens.spacing.lgPlus}px`,
              paddingRight: `${tokens.spacing.md}px`,
              gap: `${tokens.spacing.mdPlus}px`,
              '&:focus-within': { boxShadow: tokens.shadows.focus },
            }),
          ...(shell && {
              boxSizing: 'border-box',
              height: 44,
              border: isFocused ? `2px solid ${tokens.colors.greenDark}` : '1px solid transparent',
              borderRadius: `${tokens.radius.full}px`,
              backgroundColor: tokens.colors.background,
              paddingInline: `${tokens.spacing.basePlus}px`,
              gap: `${tokens.spacing.mdPlus}px`,
            }),
          ...(variant === 'default' && {
              border: '1px solid',
              borderColor: isFocused ? tokens.colors.green : tokens.colors.border,
              borderWidth: isFocused ? '2px' : '1px',
              borderRadius: tokens.radius.lg,
              backgroundColor: tokens.colors.surface,
              paddingInline: tokens.spacing.base,
              paddingBlock: isFocused ? '11px' : '12px',
              gap: tokens.spacing.sm,
              boxShadow: isFocused ? tokens.shadows.focus : 'none',
              '&:hover': {
                borderColor: isFocused ? tokens.colors.green : tokens.colors.textDisabled,
              },
            }),
          transition: 'all 200ms ease',
        }}
      >
        <SearchIcon sx={{ color: shell && isFocused ? tokens.colors.greenDark : tokens.colors.textSecondary, fontSize: iconSize }} />
        <Box
          component="input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder={placeholder}
          aria-label="Search"
          sx={{
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            fontSize: inputSize,
            color: tokens.colors.textPrimary,
            width: '100%',
            height: hero ? '40px' : '24px',
            minWidth: 0,
            flex: 1,
            fontFamily: 'inherit',
            '&::placeholder': {
              color: shell || hero ? tokens.colors.textSecondary : tokens.colors.textDisabled,
              opacity: 1,
            },
          }}
        />
        {value && (
          <Box
            component="button"
            onClick={handleClear}
            aria-label="Clear search"
            sx={{
              cursor: 'pointer',
              color: tokens.colors.textDisabled,
              display: 'flex',
              alignItems: 'center',
              background: 'none',
              border: 'none',
              padding: 0,
              transition: 'all 200ms ease',
              '&:hover': {
                color: tokens.colors.error,
              },
              '&:focus-visible': {
                outline: `2px solid ${tokens.colors.greenLight}`,
                borderRadius: tokens.radius.xs,
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 18 }} />
          </Box>
        )}
        {hero && (
          <Box
            component="button"
            type="button"
            onClick={() => onSubmit(value)}
            aria-label={submitLabel}
            sx={{
              flex: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
              height: 40,
              minWidth: 40,
              px: `${tokens.spacing.lgPlus}px`,
              border: 0,
              borderRadius: `${tokens.radius.full}px`,
              bgcolor: tokens.colors.greenDark,
              color: tokens.colors.white,
              cursor: 'pointer',
              fontFamily: tokens.typography.fontFamilies.heading,
              fontWeight: 700,
              fontSize: tokens.typography.fontSizes.basePlus,
              '&:hover': { bgcolor: tokens.colors.actionPrimaryHover },
              '&:focus-visible': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: 2 },
              '& .search-icon': { display: 'none' },
              '@media (max-width:599.95px)': { px: `${tokens.spacing.mdPlus}px`, '& .search-label': { display: 'none' }, '& .search-icon': { display: 'inline-flex' } },
            }}
          >
            <Box component="span" className="search-label">{submitLabel}</Box>
            <SearchIcon className="search-icon" sx={{ fontSize: 22 }} />
          </Box>
        )}
      </Box>
      {isFocused && suggestions && suggestions.length > 0 && (
        <Box
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            mt: tokens.spacing.xs,
            backgroundColor: tokens.colors.surface,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: tokens.radius.md,
            boxShadow: tokens.shadows.elevated,
            zIndex: 10,
            overflow: 'hidden',
            animation: 'fadeIn 200ms ease',
            '@keyframes fadeIn': {
              from: { opacity: 0, transform: 'translateY(-10px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          {suggestions.map((suggestion) => (
            <Box
              key={suggestion}
              onClick={() => {
                onSuggestionClick?.(suggestion)
                setIsFocused(false)
              }}
              sx={{
                paddingInline: tokens.spacing.base,
                paddingBlock: tokens.spacing.sm,
                cursor: 'pointer',
                transition: 'background-color 200ms ease',
                '&:hover': {
                  backgroundColor: tokens.colors.background,
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: tokens.typography.fontSizes.base,
                  color: tokens.colors.textPrimary,
                }}
              >
                {suggestion}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}

export default MitumbaSearchBar
