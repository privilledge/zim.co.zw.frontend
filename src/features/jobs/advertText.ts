/**
 * Turns the plain text of an advert section into blocks to render.
 *
 * The server sends text rather than HTML on purpose, so nothing from the
 * source page is ever injected into this one. The text keeps just enough shape
 * to rebuild the advert: a blank line between paragraphs, single line breaks
 * inside them, and "• " at the start of each list item. Consecutive list items
 * become one list; any other lines become a paragraph with its breaks kept.
 */

export type AdvertBlock =
  { kind: 'paragraph'; text: string } | { kind: 'list'; items: string[] };

const BULLET = '• ';

export function parseAdvertText(body: string): AdvertBlock[] {
  const blocks: AdvertBlock[] = [];

  for (const chunk of body.split(/\n{2,}/)) {
    let lines: string[] = [];
    let items: string[] = [];

    const flushLines = () => {
      if (lines.length > 0) blocks.push({ kind: 'paragraph', text: lines.join('\n') });
      lines = [];
    };
    const flushItems = () => {
      if (items.length > 0) blocks.push({ kind: 'list', items });
      items = [];
    };

    for (const raw of chunk.split('\n')) {
      const line = raw.trim();
      if (!line) continue;

      if (line.startsWith(BULLET)) {
        flushLines();
        const item = line.slice(BULLET.length).trim();
        if (item) items.push(item);
      } else {
        flushItems();
        lines.push(line);
      }
    }

    flushLines();
    flushItems();
  }

  return blocks;
}
