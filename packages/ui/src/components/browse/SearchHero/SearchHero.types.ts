import type React from 'react'

export interface SearchHeroCategory { label: string; href: string; imageUrl?: string; icon?: string }

export interface SearchHeroProps {
  /** The one `h1` of the page. */
  title: string
  subtitle?: string
  /** The search field, the same one as the header. */
  search: React.ReactNode
  /** Popular searches, as chips under the field. Empty or omitted: none are drawn. */
  popular?: Array<{ label: string; href: string }>
  /** The category pills under the chips. On a phone they scroll sideways. */
  categories: SearchHeroCategory[]
  linkComponent?: React.ElementType
  labels: { popular: string; categories: string }
}
