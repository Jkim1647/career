/** Escape text, then turn `**bold**` markers into `<strong>`. */
export function richText(value: string): string {
  const normalized = value.replace(/\s*\n\s*/g, ' ').trim();
  const escaped = normalized
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

/** Lines starting with ※ are scope/measurement caveats and render as small notes. */
export const NOTE_PREFIX = '※';

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\//, '')}`;
}
