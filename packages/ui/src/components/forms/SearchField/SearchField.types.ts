export interface SearchFieldProps {
  /** The text in the field. */
  value: string
  /** Called as the text changes, after `debounceMs` when it is set. */
  onChange: (value: string) => void
  /** Accessible name, for example "Search your listings". It is the placeholder unless `placeholder` is set. */
  label: string
  /** Placeholder text. Defaults to `label`. */
  placeholder?: string
  /** Height in px: 36, 38, 40 (default) or 42. */
  size?: 36 | 38 | 40 | 42
  /** 'surface' is white (default); 'muted' sits on the page background. */
  tone?: 'surface' | 'muted'
  /** Width in px or as a CSS length. Defaults to 100%. */
  width?: number | string
  /** The most characters the field accepts. Defaults to 80. */
  maxLength?: number
  /** Wait this many ms before calling `onChange`. Defaults to 0: the caller debounces if it wants. */
  debounceMs?: number
  /** Accessible name of the clear button. Defaults to "Clear search". */
  clearLabel?: string
}

export interface SortOption {
  value: string
  label: string
}

export interface SortButtonProps {
  /** The current sort, shown on the button, for example "Newest". */
  label: string
  /** The sorts to choose from. */
  options: SortOption[]
  /** The chosen option's value. */
  value: string
  /** Called with the picked option's value. */
  onChange: (value: string) => void
  /** Height in px. 40 is the only size. */
  size?: 40
  /**
   * The look. `pill` (default) is the bordered pill with a swap icon. `text` is the plain label with a chevron, 15 px, for a result-count row.
   * `field` is a 40 px outlined select with the word "Sort" set on its border, for a results head.
   */
  appearance?: 'pill' | 'text' | 'field'
  /** The word before the current sort in the accessible name ("Sort: Newest"). Defaults to "Sort". */
  nameLabel?: string
}
