import type { ReactNode } from 'react';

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
  /** Max images allowed. Defaults to 6, and to 8 for `cover`. */
  maxImages?: number;
  /** Layout variant: 'grid' for listings (default), 'single' for profile/logo, 'files' for a list of file rows with a dashed add row, 'banner' for a store's wide banner and 'logo' for its logo (one image each, with an overlay action; the first image is shown), 'cover' for the listing photos (a drop zone, then a grid with a cover badge, keyboard and pointer reorder, a dashed add tile and a tips line) */
  variant?: 'grid' | 'single' | 'files' | 'cover' | 'banner' | 'logo';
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
  /** `grid`: the plain look of the chosen onboarding design: square photos with a round remove button and a dashed Add tile, no cover badge and no reordering. */
  plain?: boolean;
  /** `grid` + `plain`: columns of the grid, a number or `{ base, md }` (`md` from 600 px). Defaults to 3 on a phone and 5 from 600 px. */
  columns?: number | { base: number; md: number };
  /** `grid` + `plain`: the line under the grid, for example "4 of 8 photos � at least 3". Announced politely when it changes. */
  countLabel?: string;
  /** `grid` + `plain`: below this many photos the count line is `warningText` (`errorDark` once `submitted`). */
  min?: number;
  /** `grid` + `plain`: the chosen review and return photo row: 72 px round photos with a dark remove badge, a percent and bar tile while uploading, and a dashed icon-only Add tile (its name stays `addLabel`). */
  round?: boolean;
  /** `grid` + `plain`: the form has been submitted, so a count below `min` shows as an error. */
  submitted?: boolean;
  /** `cover`: columns and height of the tiles. Laptop 4 × 130, phone 3 × 92. Defaults to 4 columns and 130 px. */
  tileHeight?: number;
  /**
   * `cover`: the empty state before any photo, a drop zone of this height (default 260) that opens the file picker
   * and takes dropped files. Without it the empty grid shows only the add tile.
   */
  dropZone?: { height?: number; title: string; hint: string; buttonLabel: string };
  /** `cover`: a line under the grid, drawn with a lightbulb. */
  tip?: ReactNode;
  /** `cover`: the text of the badge on the first photo, and the word in each photo's name. Defaults to "Cover". */
  coverLabel?: string;
  /** `cover`: called with the files `maxImages` left out, so the caller can say why. `onAdd` gets only the files that fit. */
  onReject?: (files: File[]) => void;
  /** `cover`: the words announced while a photo is moved (lifted, moved, dropped, cancelled). */
  announceLabels?: {
    lifted?: (position: number) => string;
    moved?: (position: number) => string;
    dropped?: string;
    cancelled?: string;
  };
  /** `banner`: the recommended size shown on the image, for example "1200 × 300". */
  sizeHint?: string;
  /** `banner`, `logo`: the action label, for example "Change banner" or "Change logo". */
  actionLabel?: string;
  /** `logo`: the initials drawn until an image exists, with a tone. */
  fallback?: { initials: string; tone?: 'earth' | 'green' | 'info' | 'ink' };
  /** `banner`: the height on screen in px. Defaults to 92. */
  displayHeight?: number;
  /** `banner`, `logo`: the current image's description. Empty when omitted (decorative). */
  alt?: string;
  /** `banner`: the word before the size in the action's name, "recommended" by default: "Change banner, recommended 1200 × 300". */
  recommendedLabel?: string;
}
