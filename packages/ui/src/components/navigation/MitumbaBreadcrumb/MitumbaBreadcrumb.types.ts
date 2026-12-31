export type BreadcrumbItem = {
  /** Display label. */
  label: string
  /** Optional href. If provided, renders as a link. */
  href?: string
}

export interface MitumbaBreadcrumbProps {
  /** Breadcrumb trail items. */
  items: BreadcrumbItem[]
  /**
   * `bold` (default) is today's look: slash dividers, semibold links, extra-bold current page.
   * `plain` is the marketplace look: chevron dividers, regular links, bold current page, 14 px.
   */
  variant?: 'bold' | 'plain'
}
