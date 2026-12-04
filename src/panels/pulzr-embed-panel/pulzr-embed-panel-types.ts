import type { PanelProps } from '@perses-dev/plugin-system';

export interface PulzrEmbedPanelOptions {
  /** The page to show: `https://`, or `http://localhost` while developing. */
  url: string;
  /** Keep the frame at this ratio within the card, `16 / 9` or `1.5`. It fills the card unless set. */
  aspectRatio?: string;
  /** Let the page go full screen, autoplay and picture-in-picture. On unless false. */
  allowFullscreen?: boolean;
  /** Add `theme=light` or `theme=dark` to the URL, the dashboard's mode, so the page can match it. On unless false. */
  theme?: boolean;
}

export type PulzrEmbedPanelProps = PanelProps<PulzrEmbedPanelOptions>;
