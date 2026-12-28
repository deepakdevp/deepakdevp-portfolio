// Heading ids and the "On this page" list. The ids are made twice: here from the markdown
// source (for the list) and in the rehype plugin in `components/mdx.tsx` (for the headings).
// Both walk the headings in document order through the same slugger, so they agree.

export type TocItem = {
  id: string;
  text: string;
};

// Returns a function that turns heading text into an id unique within one document.
// Spaces become hyphens and punctuation is dropped ("What's next" is `whats-next`,
// "Node.js" is `nodejs`), as the site did before the redesign, so old links to an English
// heading still land. Letters of every script are kept.
export function createSlugger() {
  const seen = new Map<string, number>();

  return (text: string) => {
    const base =
      text
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/\s+/g, "-")
        .replace(/[^\p{L}\p{N}_-]+/gu, "")
        .replace(/-{2,}/g, "-")
        .replace(/^-+|-+$/g, "") || "section";

    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };
}

// Markdown heading text as a reader sees it: links keep their label, markers go.
function plainText(markdown: string) {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*`~]/g, "")
    .trim();
}

// Top-level sections of a markdown document (levels 1 and 2), skipping fenced code.
// Fences follow CommonMark: a block closes on a fence of the same character, at least as
// long as the one that opened it, with nothing after it. So a four-backtick block can
// hold three-backtick examples.
export function extractToc(source: string): TocItem[] {
  const slug = createSlugger();
  const items: TocItem[] = [];
  let fence: { char: string; length: number } | null = null;

  for (const line of source.split("\n")) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);

    if (fence) {
      const closes =
        marker &&
        marker[1][0] === fence.char &&
        marker[1].length >= fence.length &&
        marker[2].trim() === "";
      if (closes) fence = null;
      continue;
    }

    if (marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      continue;
    }

    const match = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (!match) continue;

    const text = plainText(match[2]);
    const id = slug(text);
    if (match[1].length <= 2) items.push({ id, text });
  }

  return items;
}
