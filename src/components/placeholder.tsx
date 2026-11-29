// A fact the owner has not supplied yet is written in the message files as "[address]". In previews
// it shows as a visible marked label, never as if it were real, and tells.mjs lists every one left.
// In a public build (NEXT_PUBLIC_SITE_URL is an https origin and NEXT_PUBLIC_SHOW_PLACEHOLDERS is not
// "1") it is left out entirely, and so is the line that would hold it (see isPlaceholder).
// Delete this file when no placeholder remains.

import { isPublicBuild } from '@/site/env';

const BRACKETED = /^\[(.+)\]$/s;
// shown only in local previews (no public https origin) or when asked for explicitly
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === '1' || !isPublicBuild;

/** True when the text is still a "[…]" placeholder. */
export function isPlaceholder(text: string): boolean {
  return BRACKETED.test(text.trim()) || /\[[A-Z][A-Z ,]+\]/.test(text);
}

/** Renders copy; a placeholder becomes a marked label in previews and nothing in a public build. */
export function Ph({ text }: { text: string }) {
  if (!isPlaceholder(text)) return <>{text}</>;
  if (!showPlaceholders) return null;
  return (
    <mark className="placeholder" data-placeholder>
      {text}
    </mark>
  );
}

/** Wraps a whole line that only makes sense once its fact is supplied. */
export function WhenSupplied({ text, children }: { text: string; children: React.ReactNode }) {
  return !isPlaceholder(text) || showPlaceholders ? <>{children}</> : null;
}
