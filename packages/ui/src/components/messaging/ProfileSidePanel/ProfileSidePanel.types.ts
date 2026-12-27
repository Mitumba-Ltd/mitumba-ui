import type { ReactNode } from 'react';

export interface ProfileSidePanelProps {
  /** The other person's name, drawn as the panel's heading. */
  name: string;
  /** Initials drawn in the avatar. */
  initials: string;
  /** Profile photo. It replaces the initials, and the initials stay when it is absent or fails to load. */
  avatarUrl?: string;
  /** Line under the name. Example: "Lakeside · buying since 2024". */
  meta?: string;
  /** Text of the verified badge. Example: "Phone verified". No badge when absent. */
  verifiedLabel?: string;
  /** Up to three small figures. Example: Orders, Spent, Disputes. Values arrive formatted. */
  figures?: { label: string; value: string }[];
  /** The current subject: a subject card. */
  subject?: ReactNode;
  /** Label above the subject. Example: "This thread". */
  subjectLabel?: string;
  /** Label above the other threads. Example: "Also with Achieng". */
  otherThreadsLabel?: string;
  /** Up to three mini thread rows. The section is left out when absent. */
  otherThreads?: ReactNode;
  /** How many more threads there are. Shows "+N more · View all" when above 0. */
  moreCount?: number;
  /** Called from "View all". */
  onViewAll?: () => void;
  /** Called from the Report button. The button is left out when absent. */
  onReport?: () => void;
  /** Text of the Report button. @default 'Report' */
  reportLabel?: string;
  /** "+N more" text with `{count}`. @default '+{count} more' */
  moreLabel?: string;
  /** Text of the View all link. @default 'View all' */
  viewAllLabel?: string;
  /** Accessible name of the panel. @default `About ${name}` */
  ariaLabel?: string;
  /** Draws skeleton blocks in the same places. */
  loading?: boolean;
  /** Width of the panel in px. @default 300 */
  width?: number;
}
