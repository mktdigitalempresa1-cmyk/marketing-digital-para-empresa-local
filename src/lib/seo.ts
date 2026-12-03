const MAX_TITLE = 60;

/**
 * Builds a page title that never exceeds 60 characters.
 * Drops the suffix when it doesn't fit, then trims the base at a word boundary.
 */
export function clampTitle(base: string, suffix?: string): string {
  const trimmedBase = base.trim();
  if (suffix) {
    const full = `${trimmedBase} | ${suffix.trim()}`;
    if (full.length <= MAX_TITLE) return full;
  }
  if (trimmedBase.length <= MAX_TITLE) return trimmedBase;
  const cut = trimmedBase.slice(0, MAX_TITLE - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 30 ? cut.slice(0, lastSpace) : cut).replace(/[\s,–-]+$/, "")}…`;
}
