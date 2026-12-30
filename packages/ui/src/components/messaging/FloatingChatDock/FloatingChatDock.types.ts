import type { ReactNode, RefObject } from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface FloatingChatDockProps {
  /** Whether the dock is rendered at all */
  open: boolean
  /** Partner/store name shown in the header */
  title: string
  /**
   * Emits the header title as an h1-h6 element for document outline wiring.
   * Changes only the emitted element, never its visual styling. When omitted
   * the title keeps its existing non-heading paragraph markup.
   */
  titleLevel?: HeadingLevel
  /**
   * Controlled announcement text surfaced once through a single polite live
   * region (e.g. "3 new messages"). Update this string when a new event should
   * be announced; passing the same value will not re-announce.
   */
  announcement?: string
  /** Status line e.g. "typing…", "online" */
  subtitle?: string
  /** Partner avatar URL */
  avatarUrl?: string
  /**
   * `thread` (default) is the header of a conversation: the partner's avatar, name and status. `inbox` is the shell's Messages
   * dock: a chat-bubble mark, the title in the heading font, the unread count in a white pill at any size, and rounded corners all round.
   * @default 'thread'
   */
  headerStyle?: 'thread' | 'inbox'
  /** Whether the dock is collapsed to just the header bar */
  minimized: boolean
  /** Toggle between minimized and expanded */
  onToggleMinimize: () => void
  /** Close the dock entirely */
  onClose: () => void
  /** Unread message count — shown as badge when minimized */
  unreadCount?: number
  /** When set, shows a back chevron in the header */
  onBack?: () => void
  /** When set, remounts expanded content as the selected thread changes. */
  threadId?: string
  /** Accessible dialog label override. */
  dialogLabel?: string
  /** Trigger that regains focus after the controlled dock closes. */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** Focuses the dock title when threadId changes. @default false */
  focusOnThreadChange?: boolean
  /**
   * Stacking order. Defaults to one below the theme's modal layer (`theme.zIndex.modal - 1`), so the dock is above
   * app bars and drawers and below dialogs.
   */
  zIndex?: number
  /**
   * Height of whatever the app pins to the top of the screen (its top bar), in px or any CSS length. The expanded
   * dock is never taller than the space below it, so its header cannot slide under the bar. @default 0
   */
  topInset?: number | string
  /** The chat UI (e.g. ChatThread) rendered in the expanded body */
  children: ReactNode
}
