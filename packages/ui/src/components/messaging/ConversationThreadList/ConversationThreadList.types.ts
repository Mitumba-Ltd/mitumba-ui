import type { ConversationActor, ConversationThreadCard, MessagingLinkComponent, MessagingLoadState } from '../../../types/messaging-v2';

export interface ConversationThreadListProps {
  /**
   * Stable parent conversation identifier. Every thread must belong to it, else the list shows a mismatch error.
   * Omit it for a list that spans conversations on purpose (an inbox with one row per buyer): no check is made.
   */
  conversationId?: string;
  /** Perspective-safe thread cards supplied by the application. */
  threads: ConversationThreadCard[];
  /** Optional actor that gives the thread list conversation context. */
  contextActor?: ConversationActor;
  /** Currently selected stable thread ID. */
  activeThreadId?: string;
  /** Selects a thread by stable ID. */
  onSelectThread?: (threadId: string) => void;
  /** Returns a semantic destination for a thread card. */
  getThreadHref?: (thread: ConversationThreadCard) => string | undefined;
  /** Optional host-router link renderer. */
  linkComponent?: MessagingLinkComponent;
  /** Controlled load/error state. @default 'ready' */
  state?: MessagingLoadState;
  /** Recoverable error heading. */
  errorTitle?: string;
  /** Recoverable error guidance. */
  errorText?: string;
  /** Retries a recoverable load error. */
  onRetry?: () => void;
  /** Empty-state heading. */
  emptyTitle?: string;
  /** Empty-state guidance. */
  emptyText?: string;
  /** Whether another cursor page exists. */
  hasNextPage?: boolean;
  /** Whether another cursor page is loading. */
  loadingNextPage?: boolean;
  /** Loads the next cursor page. */
  onLoadNextPage?: () => void;
  /**
   * Called when a row is hovered or focused, once per pointer or focus entry, so the app can warm the thread before it is opened.
   * It must be cheap and safe to call repeatedly.
   */
  onPrefetchThread?: (threadId: string) => void;
  /** Thread card to focus when a new restoration request is made. */
  restoreFocusThreadId?: string;
  /** Request identity; change it to repeat restoration for the same thread. */
  restoreFocusRequestKey?: string | number;
  /**
   * Row look. `default` is the card look. `list` is the inbox list, `mini` the side-panel rows and `history` the
   * all-threads rows, each led by the subject's photo. @default 'default'
   */
  rowLook?: 'default' | 'list' | 'mini' | 'history';
  /** `history` look: section labels (for example Open and Earlier) and the thread IDs under each. Threads in no section follow the last one. */
  sections?: { label: string; threadIds: string[] }[];
  /** The thread being read now: its row is tinted and says "Open now" in the `history` look. */
  currentId?: string;
  /** Accessible list label. @default 'Conversation threads' */
  ariaLabel?: string;
}
