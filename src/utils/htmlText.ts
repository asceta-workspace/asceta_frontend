/**
 * Convert stored rich-text HTML (from the admin editor) into clean plain text:
 * strips tags such as <p>, <strong>, etc., and restores paragraph breaks
 * as blank lines so previews can space them out.
 */
export function htmlToPlainText(html: string | null | undefined): string {
  if (!html) return '';

  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>\s*<p[^>]*>/gi, '\n\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Split a description into paragraphs, whether stored as HTML or plain text. */
export function descriptionParagraphs(html: string | null | undefined): string[] {
  const text = htmlToPlainText(html);
  if (!text) return [];
  return text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}
