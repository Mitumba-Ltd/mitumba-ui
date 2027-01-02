import type React from 'react'
import type { SearchPanelSection } from '../../shell/HeaderPanels/HeaderPanels.types'

export interface SearchSuggestProps {
  /** What is typed. The typed part of each query suggestion is shown in bold. */
  value: string
  onChange: (value: string) => void
  /** Clears the field (the x in it). It shows only when there is text. */
  onClear: () => void
  /** Enter with no suggestion chosen. */
  onSubmit?: (value: string) => void
  /** The accessible name of the field, for example "Search". */
  inputLabel: string
  clearLabel: string
  placeholder?: string
  /** Suggestions in order: `queries` (a search icon and the typed part in bold), `categories` (round photo, name, count), `shops` (round photo or initials, name, place and rating). A section with a `title` gets a small capital heading. */
  sections: SearchPanelSection[]
  /** The item the arrow keys are on. Leave it out to let the component track it. */
  activeItemId?: string
  /** Picks a suggestion. Items with an `href` also navigate through the link. */
  onSelect?: (sectionId: SearchPanelSection['id'], itemId: string) => void
  /** The app's link component for items with an `href`. */
  linkComponent?: React.ElementType
  /** The id of the listbox. */
  id?: string
}
