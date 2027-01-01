import type { ReactNode, Ref } from 'react';
import type { ConversationActor, ConversationSubject, MessagingConnectionState, MessagingLinkComponent, MessagingLoadState, ThreadMessageAttachmentV2, ThreadMessageViewModel, ThreadPolicyState, ThreadTimelineItem } from '../../../types/messaging-v2';
import type { HeadingLevel } from '../../../types/semantic';

export interface ChatThreadV2SendInput {
  /** Stable parent conversation ID. */
  conversationId: string;
  /** Stable active thread ID. */
  threadId: string;
  /** Trimmed message body. */
  body: string;
  /** Optional quoted message ID in the same thread. */
  quotedMessageId?: string;
}

export interface ChatThreadV2Props {
  /** Stable parent conversation ID currently selected by the workspace. */
  conversationId: string;
  /** Conversation ID carried by the supplied active thread record. */
  threadConversationId: string;
  /** Stable active thread ID. */
  threadId: string;
  /** General, Listing, or Order thread context. */
  subject: ConversationSubject;
  /** Identity represented by the active inbox perspective. */
  actingAs: ConversationActor;
  /** Recipient-facing conversation counterparty. */
  counterparty: ConversationActor;
  /** Stable message/system-event timeline. */
  timeline: ThreadTimelineItem[];
  /** Controlled composer draft, keyed by the parent to threadId. */
  draft: string;
  /** Updates the controlled composer draft. */
  onDraftChange: (value: string) => void;
  /** Sends into the active stable thread. */
  onSend: (input: ChatThreadV2SendInput) => void;
  /** Controlled load/error state. @default 'ready' */
  state?: MessagingLoadState;
  /** Recoverable error heading. */
  errorTitle?: string;
  /** Recoverable error guidance. */
  errorText?: string;
  /** Retries a recoverable timeline error. */
  onRetry?: () => void;
  /** Whether older timeline items exist. */
  hasOlder?: boolean;
  /** Whether older timeline items are loading. */
  loadingOlder?: boolean;
  /** Loads the next older cursor page. */
  onLoadOlder?: () => void;
  /** Controlled connection state. @default 'online' */
  connectionState?: MessagingConnectionState;
  /** Controlled active-thread policy state. @default 'active' */
  policyState?: ThreadPolicyState;
  /** Actors currently typing in this thread. */
  typingActors?: ConversationActor[];
  /** Controlled polite announcement. */
  announcement?: string;
  /** Emits thread-scoped typing state. */
  onTyping?: (threadId: string, isTyping: boolean) => void;
  /** Whether a send is in progress. */
  sending?: boolean;
  /** Parent-controlled quoted message ID. */
  quotedMessageId?: string;
  /** Clears the selected quote. */
  onClearQuote?: () => void;
  /** Selects a human message to quote. */
  onReplyToMessage?: (messageId: string) => void;
  /** Retries a failed outgoing message. */
  onRetryMessage?: (message: ThreadMessageViewModel) => void;
  /** Opens a related thread from a system timeline event. */
  onOpenLinkedThread?: (threadId: string) => void;
  /** Optional router-aware renderer for system-event links. */
  linkComponent?: MessagingLinkComponent;
  /** Shows an attachment action when implemented by the application. */
  onAttach?: () => void;
  /** Activates an authorized attachment. */
  onAttachmentClick?: (attachment: ThreadMessageAttachmentV2) => void;
  /** Whether to render the built-in subject/acting-identity header. @default true */
  showHeader?: boolean;
  /** Emits an h1-h6 thread title without changing visual size. */
  titleLevel?: HeadingLevel;
  /** Changing this key explicitly focuses the thread header. */
  focusRequestKey?: string | number;
  /** Accessible region label override. Defaults to "Preview" when `readOnly`. */
  ariaLabel?: string;
  /** Controls drawn before the attach button in the composer, such as a Replies button. They come first in focus order. */
  composerStart?: ReactNode;
  /** The right side of the header, such as icon buttons on a laptop or a PersonChip on a phone. */
  headerActions?: ReactNode;
  /** A read-only preview: no composer, only the last `previewCount` timeline items. */
  readOnly?: boolean;
  /** How many of the last timeline items a read-only preview shows. @default 3 */
  previewCount?: number;
  /** Ref of the composer's text field, so the caller can focus it and place the caret at the end after filling the draft. */
  composerRef?: Ref<HTMLTextAreaElement>;
  /** `console` draws the header and composer as the seller console does. `marketplace` is the chosen private thread: a card with a header (initial, name, optional tick, `counterpartyStatus` line, `headerActions` on the right), dark green own bubbles with the time inside, system lines with a send icon, a rounded composer and a round green send button. `default` keeps today's look. @default 'default' */
  look?: 'default' | 'console' | 'marketplace';
  /** `console` look: `laptop` shows the counterparty avatar, name and status; `phone` shows the subject photo, title and line. @default 'laptop' */
  density?: 'laptop' | 'phone';
  /** `console` and `marketplace` looks: the line under the name, such as "Online now". */
  counterpartyStatus?: string;
  /** `console` look, laptop header: draws the status in green. */
  counterpartyOnline?: boolean;
  /** `marketplace` look: draws a tick after the counterparty's name in the header. */
  counterpartyVerified?: boolean
  /** Short questions in chips above the composer (any look). Each sends nothing by itself: the caller fills the draft or sends in `onQuickReply`. */
  quickReplies?: { id: string; label: string }[]
  /** Called with the chip's `id`. */
  onQuickReply?: (id: string) => void
}
