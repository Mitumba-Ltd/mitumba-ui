import type { HeadingLevel } from '../../../types/semantic';

export interface FilterState {
  categories: string[];
  conditions: string[];
  priceRange: [number, number] | null;
  city: string | null;
  sort: 'relevant' | 'newest' | 'price_asc' | 'price_desc';
  vaziOnly?: boolean;
}

/** One choice of a facet group, with how many results it has. */
export interface FilterFacetOption {
  /** The value reported in `selectedFacets`. */
  value: string;
  /** What the chip reads. */
  label: string;
  /** How many results have it; shown after the label. */
  count?: number;
  /** A colour swatch shown on the chip, as a hex code from the host's data. */
  swatch?: string | null;
}

/** An extra filter section, such as brands, colours or sizes, with counts for the current results. */
export interface FilterFacetGroup {
  /** The key used in `selectedFacets`. */
  id: string;
  /** The section header, e.g. "Brand". */
  title: string;
  options: FilterFacetOption[];
  /** When false, choosing an option replaces the group's selection. Defaults to true. */
  multiple?: boolean;
}

export interface SearchFilterSheetProps {
  /** Current filter selections. */
  filters: FilterState;
  /** Called whenever a control changes the filter state. */
  onFiltersChange: (filters: FilterState) => void;
  /** Called when the user applies the current filters. */
  onApply: () => void;
  /** Called when the user clears all filters. */
  onClear: () => void;
  /** Called when the mobile drawer requests to close. */
  onClose: () => void;
  /** Whether the mobile drawer is open (ignored in the desktop inline layout). */
  open: boolean;
  /** Optional result count shown on the mobile apply button. */
  resultCount?: number;
  /** When false, the "VAZI Eligible Only" toggle is not rendered. Defaults to true. */
  showVaziFilter?: boolean;
  /**
   * Optional visible sheet title. When provided it is also used as the region's
   * accessible name; when omitted the region falls back to a "Search filters"
   * label and no visible title is rendered (layout unchanged).
   */
  title?: string;
  /**
   * Emits h1-h6 for the optional sheet `title` when provided; omitting it
   * preserves the current non-heading title element. Has no effect when `title`
   * is not supplied. Visual size/weight are unaffected.
   */
  titleLevel?: HeadingLevel;
  /**
   * Emits h1-h6 for each section header ("Sort By", "Categories", etc.) when
   * provided; omitting it preserves the current non-heading section labels.
   * Visual size/weight are unaffected.
   */
  sectionTitleLevel?: HeadingLevel;
  /**
   * Cities offered in the Location section, in display order. An "All" option is always appended.
   * Defaults to Nairobi, Mombasa, Kisumu, Eldoret, Nakuru and Kisii.
   */
  cities?: string[];
  /**
   * Categories offered in the Categories section, in display order. `filters.categories` holds the
   * selected entries from this list. Defaults to Tops, Bottoms, Dresses, Outerwear, Shoes, Bags,
   * Accessories and Kids.
   */
  categories?: string[];
  /**
   * How the sheet appears on desktop. `inline` (default) renders the panel in place, for a sidebar;
   * `dialog` opens it as a centred modal dialog while `open` is true. On mobile it is always a
   * bottom drawer.
   */
  desktopPresentation?: 'inline' | 'dialog';
  /** Extra sections after Condition, such as brands, colours and sizes, each option with its count. */
  facets?: FilterFacetGroup[];
  /** The chosen options of each facet group, by group id. */
  selectedFacets?: Record<string, string[]>;
  /** Called when a facet option is toggled, with every group's selection. */
  onFacetsChange?: (selected: Record<string, string[]>) => void;
  /** Hides the Location section when false. Defaults to true. */
  showLocation?: boolean;
}
