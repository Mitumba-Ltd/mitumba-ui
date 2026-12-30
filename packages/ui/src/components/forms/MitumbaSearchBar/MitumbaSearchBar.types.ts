/**
 * Props for the MitumbaSearchBar component.
 */
export interface MitumbaSearchBarProps {
  /** The current search query value. */
  value: string
  /** Called when the search query changes. */
  onChange: (value: string) => void
  /** Called when the search is submitted. */
  onSubmit: (query: string) => void
  /** Placeholder text for the input. */
  placeholder?: string
  /** Optional list of search suggestions. */
  suggestions?: string[]
  /** Called when a suggestion is clicked. */
  onSuggestionClick?: (suggestion: string) => void
  /**
   * `shell` is the field of the marketplace header: 44 px high, fully round, on the page background with no border until focused
   * (then a 2 px dark green ring). @default 'default'
   */
  variant?: 'default' | 'shell'
}
