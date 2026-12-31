import React from 'react'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { MitumbaBreadcrumbProps } from './MitumbaBreadcrumb.types'

/**
 * Premium "Living" Breadcrumb primitive.
 * Fulfills high-end hierarchy standards with systematic dividers and tactile hover states.
 */
export function MitumbaBreadcrumb({ items, variant = 'bold' }: MitumbaBreadcrumbProps) {
  const plain = variant === 'plain'
  return (
    <Breadcrumbs
      separator={plain ? (
        <MaterialSymbol name="chevron_right" size={18} color={tokens.colors.textSecondary} />
      ) : (
        <Typography 
          sx={{ 
            color: tokens.colors.divider, 
            mx: 0.5, 
            fontWeight: 400, 
            fontSize: 16,
          }}
        >
          /
        </Typography>
      )}
      sx={{
        '& .MuiBreadcrumbs-ol': {
          flexWrap: 'nowrap',
        },
        ...(plain ? { '& .MuiBreadcrumbs-separator': { mx: '2px' } } : {}),
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        if (isLast) {
          return (
            <Typography
              key={item.label}
              sx={{
                color: tokens.colors.textPrimary,
                fontSize: plain ? tokens.typography.fontSizes.base : tokens.typography.fontSizes.sm,
                fontWeight: plain ? 700 : 800,
                whiteSpace: 'nowrap',
              }}
            >
              {item.label}
            </Typography>
          )
        }

        return (
          <Link
            key={item.label}
            href={item.href || '#'}
            sx={{
              color: tokens.colors.textSecondary,
              fontSize: plain ? tokens.typography.fontSizes.base : tokens.typography.fontSizes.sm,
              fontWeight: plain ? 400 : 600,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
              '&:hover': {
                color: tokens.colors.green,
                transform: 'translateY(-1px)',
              },
            }}
          >
            {item.label}
          </Link>
        )
      })}
    </Breadcrumbs>
  )
}

export default MitumbaBreadcrumb
