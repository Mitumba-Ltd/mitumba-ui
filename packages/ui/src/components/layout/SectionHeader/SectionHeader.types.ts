import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { SemanticTitleProps } from '../../../types/semantic'

export interface SectionHeaderProps extends SemanticTitleProps {
  /** Main section title. */
  title: string
  /** Supporting descriptive text. */
  subtitle?: string
  /** Secondary small label displayed above the title. */
  overline?: string
  /** Primary action element (e.g., "See All" button). */
  action?: ReactNode
  
  /** Horizontal alignment. Defaults to 'left'. */
  align?: 'left' | 'center'
  /** Visual scale. Defaults to 'standard' (22 px). `large` is 32 px. `page` is a page title in the heading font: 30 px, extra-bold, no tracking (category and route pages). `page-compact` is the same at 26 px (search results, saved items). */
  variant?: 'standard' | 'large' | 'page' | 'page-compact'
  
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  
  /** Legacy props for backward compatibility. */
  actionLabel?: string
  onAction?: () => void
}
