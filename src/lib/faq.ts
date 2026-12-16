// Wyciąga pytania i odpowiedzi z sekcji „## FAQ…” w treści Markdown,
// żeby dodać do strony dane strukturalne FAQPage bez dublowania treści.
// Obsługuje dwa formaty pytań: „**Pytanie?**” oraz „### Pytanie?”.

export type FaqItem = { q: string; a: string };

const stripMd = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // linki → sam tekst
    .replace(/(\*\*|__|\*|_|`)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export function extractFaq(body: string | undefined): FaqItem[] {
  if (!body) return [];
  const lines = body.split('\n');
  const start = lines.findIndex((l) => /^##\s+(FAQ|Najczęstsze pytania)/i.test(l));
  if (start === -1) return [];

  const items: FaqItem[] = [];
  let current: FaqItem | null = null;

  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line) || /^---\s*$/.test(line)) break; // koniec sekcji
    const bold = line.match(/^\*\*(.+?)\*\*\s*$/);
    const h3 = line.match(/^###\s+(.+)$/);
    const q = bold?.[1] ?? h3?.[1];
    if (q) {
      if (current && current.a) items.push(current);
      current = { q: stripMd(q), a: '' };
    } else if (current && line.trim()) {
      current.a = current.a ? `${current.a} ${stripMd(line)}` : stripMd(line);
    }
  }
  if (current && current.a) items.push(current);
  return items;
}
