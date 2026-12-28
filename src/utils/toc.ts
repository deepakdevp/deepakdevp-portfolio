// Heading ids and the "On this page" list. The ids are made twice: here from the markdown
// source (for the list) and in the rehype plugin in `components/mdx.tsx` (for the headings).
// Both walk the top-level headings in document order through the same slugger, so they
// agree. A heading inside a quote or a list is not read here; the plugin gives those their
// ids last, so they cannot change a section's id.

export type TocItem = {
  id: string;
  text: string;
};

// Returns a function that turns heading text into an id unique within one document.
// Spaces become hyphens and punctuation is dropped ("What's next" is `whats-next`,
// "Node.js" is `nodejs`), as the site did before the redesign, so old links to an English
// heading still land. Letters of every script are kept.
export function createSlugger() {
  const used = new Set<string>();

  return (text: string) => {
    const base =
      text
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/\s+/g, "-")
        .replace(/[^\p{L}\p{N}_-]+/gu, "")
        .replace(/-{2,}/g, "-")
        .replace(/^-+|-+$/g, "") || "section";

    // A repeated heading gets "-2", "-3" and so on; a number already taken by another
    // heading ("Step", "Step", "Step 2") is passed over.
    let id = base;
    for (let count = 2; used.has(id); count += 1) id = `${base}-${count}`;
    used.add(id);
    return id;
  };
}

// `_word_` and `__word__`: underscores that open and close emphasis. Those inside a word
// (`snake_case`) are text.
const underscoreEmphasis = /(^|[^\p{L}\p{N}_])(_{1,3})(?=\S)(.+?)(?<=\S)\2(?=[^\p{L}\p{N}_]|$)/gu;

// Markdown heading text as a reader sees it: links keep their label, a picture adds
// nothing, emphasis markers go, and code keeps its text as written.
function plainText(markdown: string) {
  const code: string[] = [];

  return markdown
    .replace(/(`+)(.+?)\1(?!`)/g, (_span, _ticks, text: string) => {
      code.push(text);
      return `\uE000${code.length - 1}\uE000`;
    })
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*~]/g, "")
    .replace(underscoreEmphasis, "$1$3")
    .replace(/\uE000(\d+)\uE000/g, (_mark, index: string) => code[Number(index)])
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
