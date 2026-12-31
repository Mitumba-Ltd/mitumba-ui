import type { ThreadMessageAttachmentV2, ThreadMessageViewModel } from '../../../types/messaging-v2';

export interface MessageBubbleV2Props {
  /** Stable normalized message view model. */
  message: ThreadMessageViewModel;
  /** Retries a failed outgoing message with its existing client identity. */
  onRetry?: (message: ThreadMessageViewModel) => void;
  /** Selects a message as the current quoted reply. */
  onReply?: (messageId: string) => void;
  /** Activates an authorized attachment. */
  /** `marketplace`: no author line; a dark green bubble for yours and a white bordered one for theirs, 16 px corners with a 4 px tail, the time inside. @default 'default' */
  look?: 'default' | 'marketplace';
  onAttachmentClick?: (attachment: ThreadMessageAttachmentV2) => void;
}
