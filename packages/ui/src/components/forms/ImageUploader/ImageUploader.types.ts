/**
 * Represents an uploaded image in the uploader.
 */
export interface UploadedImage {
  /** Unique identifier */
  id: string;
  /** Preview URL (local blob) or CDN URL after upload */
  url: string;
  /** Upload status */
  status: 'uploading' | 'done' | 'error';
  /** Whether this is the cover/primary photo (first slot) */
  isPrimary: boolean;
  /** `files`: the file name shown in the row (the id is shown when omitted). */
  name?: string;
  /** `files`: size text such as "1.2 MB"; the app formats it. */
  sizeLabel?: string;
  /** `files`: 0 to 100 while `status` is `uploading`. */
  progress?: number;
  /** `files`: the MIME type; `application/pdf` (or a `.pdf` name) draws the PDF icon. */
  mimeType?: string;
  /** `files`: shown instead of the size when `status` is `error`. */
  errorMessage?: string;
}

export interface ImageUploaderProps {
  /** Current images — managed externally */
  images: UploadedImage[];
  /** Called when user selects files to upload */
  onAdd: (files: File[]) => void;
  /** Called when an image is removed */
  onRemove: (imageId: string) => void;
  /** Called when images are reordered (returns new ID order) */
  onReorder?: (newOrder: string[]) => void;
  /** Max images allowed — defaults to 6 */
  maxImages?: number;
  /** Layout variant: 'grid' for listings (default), 'single' for profile/logo, 'files' for a list of file rows with a dashed add row */
  variant?: 'grid' | 'single' | 'files';
  /** Aspect ratio for image slots — defaults to '1 / 1' */
  aspectRatio?: string;
  /** Hint text shown on empty slots */
  hint?: string;
  /** `files`: accepted types for the file picker. Defaults to "image/*,application/pdf". */
  accept?: string;
  /** `files`: text of the add row. Defaults to "Add a photo or PDF". */
  addLabel?: string;
  /** `files`: name of each remove button; `{name}` is the file name. Defaults to "Remove {name}". */
  removeLabel?: string;
  /** `files`: text of the retry button on a failed row. Defaults to "Retry". */
  retryLabel?: string;
  /** `files`: called when Retry is pressed on a failed row. The button is drawn only when this is given. */
  onRetry?: (imageId: string) => void;
  /** `files`: announced politely when a row finishes uploading; `{name}` is the file name. Defaults to "{name} uploaded". */
  uploadedLabel?: string;
  /** `files`: shown as an error line when `maxImages` is reached or more files than allowed were chosen. */
  maxReachedMessage?: string;
}
