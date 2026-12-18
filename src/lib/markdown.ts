/**
 * Tiny, safe Markdown subset for news stories written by admins.
 * Output is plain data rendered as React elements — never raw HTML.
 *
 * Blocks: paragraphs (blank line), "## " / "### " headings, "- " / "* " lists,
 * "1. " numbered lists, "> " quotes.
 * Inline: **bold**, *italic*, [text](https://link).
 */

export type Inline =
  | { type: "text"; value: string }
  | { type: "strong"; value: string }
  | { type: "em"; value: string }
  | { type: "link"; value: string; href: string };

export type Block =
  | { type: "p"; inline: Inline[] }
  | { type: "h2" | "h3"; inline: Inline[] }
  | { type: "ul" | "ol"; items: Inline[][] }
  | { type: "quote"; inline: Inline[] };

const SAFE_URL = /^(https?:\/\/|mailto:|\/(?!\/))/i;

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ type: "text", value: text.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ type: "strong", value: m[1] });
    else if (m[2] !== undefined) out.push({ type: "em", value: m[2] });
    else if (m[3] !== undefined && m[4] !== undefined) {
      if (SAFE_URL.test(m[4])) out.push({ type: "link", value: m[3], href: m[4] });
      else out.push({ type: "text", value: m[3] });
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ type: "text", value: text.slice(last) });
  return out;
}

export function parseMarkdown(source: string | null | undefined): Block[] {
  const lines = (source ?? "").replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let para: string[] = [];
  let list: { type: "ul" | "ol"; items: Inline[][] } | null = null;

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", inline: parseInline(para.join(" ")) });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      flushList();
      continue;
    }
    const heading = /^(#{2,3})\s+(.*)$/.exec(line);
    if (heading) {
      flushPara();
      flushList();
      blocks.push({ type: heading[1] === "##" ? "h2" : "h3", inline: parseInline(heading[2]!) });
      continue;
    }
    const bullet = /^[-*]\s+(.*)$/.exec(line);
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line);
    if (bullet || numbered) {
      flushPara();
      const type = bullet ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push(parseInline((bullet ?? numbered)![1]!));
      continue;
    }
    const quote = /^>\s?(.*)$/.exec(line);
    if (quote) {
      flushPara();
      flushList();
      blocks.push({ type: "quote", inline: parseInline(quote[1]!) });
      continue;
    }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return blocks;
}

/** Plain text (for previews and reading time). */
export function markdownText(source: string | null | undefined) {
  const line = (inline: Inline[]) => inline.map((i) => i.value).join("");
  return parseMarkdown(source)
    .flatMap((b) => ("items" in b ? b.items.map(line) : [line(b.inline)]))
    .join(" ");
}
