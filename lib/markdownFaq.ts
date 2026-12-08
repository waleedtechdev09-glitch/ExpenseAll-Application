export type Segment =
  | { type: "md"; text: string }
  | { type: "faq"; items: { question: string; answer: string }[] };

const FAQ_HEADING = /^(#{1,6})\s+.*\b(frequently asked|faqs?)\b/i;
const HEADING = /^(#{1,6})\s+(.*)$/;

/**
 * Splits Markdown into normal blocks and FAQ blocks. A FAQ block starts at a
 * heading containing "Frequently Asked" or "FAQ"; each sub-heading below it
 * (one level deeper, up to the next heading of the same level) is a question.
 * Sections without sub-headings stay normal Markdown.
 */
export function splitFaqs(md: string): Segment[] {
  const lines = md.split("\n");
  const segments: Segment[] = [];
  let buffer: string[] = [];
  const flush = () => {
    if (buffer.length) segments.push({ type: "md", text: buffer.join("\n") });
    buffer = [];
  };

  let i = 0;
  while (i < lines.length) {
    const heading = lines[i].match(FAQ_HEADING);
    if (!heading) {
      buffer.push(lines[i]);
      i++;
      continue;
    }

    const level = heading[1].length;
    const questionLevel = level + 1;
    const questionPrefix = new RegExp(`^#{${questionLevel}}\\s+(.*)$`);

    // Section runs until the next heading of the same or a higher level.
    let end = i + 1;
    while (end < lines.length) {
      const h = lines[end].match(HEADING);
      if (h && h[1].length <= level) break;
      end++;
    }

    const items: { question: string; answer: string }[] = [];
    let current: { question: string; lines: string[] } | null = null;
    const intro: string[] = [];
    for (let j = i + 1; j < end; j++) {
      const q = lines[j].match(questionPrefix);
      if (q) {
        if (current) items.push({ question: current.question, answer: current.lines.join("\n").trim() });
        current = { question: q[1].trim(), lines: [] };
      } else if (current) {
        current.lines.push(lines[j]);
      } else {
        intro.push(lines[j]);
      }
    }
    if (current) items.push({ question: current.question, answer: current.lines.join("\n").trim() });

    if (items.length === 0) {
      buffer.push(lines[i]);
      i++;
      continue;
    }

    buffer.push(lines[i]);
    buffer.push(...intro);
    flush();
    segments.push({ type: "faq", items });
    i = end;
  }
  flush();
  return segments;
}

/** Plain-text FAQ questions and answers from a Markdown body (for FAQPage schema). */
export function extractFaqs(md: string): { question: string; answer: string }[] {
  return splitFaqs(md)
    .flatMap((segment) => (segment.type === "faq" ? segment.items : []))
    .map((item) => ({ question: stripMarkdown(item.question), answer: stripMarkdown(item.answer) }))
    .filter((item) => item.question && item.answer);
}

/** Removes common Markdown syntax so text can go into structured data. */
export function stripMarkdown(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
