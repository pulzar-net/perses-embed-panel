/** The URL as one the frame may load: https, or http on localhost while developing. Undefined for anything else. */
export function embeddable(url: string): URL | undefined {
  if (!URL.canParse(url)) return undefined;
  const parsed = new URL(url);
  if (parsed.protocol === 'https:' && parsed.hostname) return parsed;
  if (parsed.protocol === 'http:' && parsed.hostname === 'localhost') return parsed;
  return undefined;
}

/** The frame's src: the URL if embeddable, with `theme=<mode>` in its query when a mode is given. */
export function frameSrc(url: string, mode?: 'light' | 'dark'): string | undefined {
  const parsed = embeddable(url);
  if (!parsed) return undefined;
  if (mode) parsed.searchParams.set('theme', mode);
  return parsed.href;
}

/** `16 / 9`, `16/9` or `1.5` as a number; undefined when not a positive ratio. */
export function ratioOf(aspectRatio?: string): number | undefined {
  const m = aspectRatio?.match(/^\s*(\d+(?:\.\d+)?)\s*(?:\/\s*(\d+(?:\.\d+)?)\s*)?$/);
  if (!m) return undefined;
  const ratio = Number(m[1]) / Number(m[2] ?? 1);
  return ratio > 0 && Number.isFinite(ratio) ? ratio : undefined;
}
