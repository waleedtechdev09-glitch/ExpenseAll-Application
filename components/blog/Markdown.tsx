import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import BlogFAQ, { type BlogFAQItem } from "@/components/blog/BlogFAQ";

const components = {
  h1: (p: React.ComponentPropsWithoutRef<"h1">) => <h2 className="font-manrope text-3xl md:text-4xl font-semibold text-white pt-4" {...p} />,
  h2: (p: React.ComponentPropsWithoutRef<"h2">) => <h2 className="font-manrope text-2xl md:text-3xl font-semibold text-white pt-4" {...p} />,
  h3: (p: React.ComponentPropsWithoutRef<"h3">) => <h3 className="font-manrope text-xl md:text-2xl font-semibold text-white pt-2" {...p} />,
  h4: (p: React.ComponentPropsWithoutRef<"h4">) => <h4 className="font-manrope text-lg font-semibold text-white" {...p} />,
  a: (p: React.ComponentPropsWithoutRef<"a">) => <a className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300" target={p.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...p} />,
  ul: (p: React.ComponentPropsWithoutRef<"ul">) => <ul className="list-disc pl-6 space-y-2" {...p} />,
  ol: (p: React.ComponentPropsWithoutRef<"ol">) => <ol className="list-decimal pl-6 space-y-2" {...p} />,
  blockquote: (p: React.ComponentPropsWithoutRef<"blockquote">) => <blockquote className="border-l-4 border-cyan-400/60 pl-4 italic text-slate-200" {...p} />,
  strong: (p: React.ComponentPropsWithoutRef<"strong">) => <strong className="text-white font-semibold" {...p} />,
  code: (p: React.ComponentPropsWithoutRef<"code">) => <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-cyan-200" {...p} />,
  pre: (p: React.ComponentPropsWithoutRef<"pre">) => <pre className="overflow-x-auto rounded-xl bg-black/40 p-4 text-sm" {...p} />,
  hr: () => <hr className="border-white/10 my-8" />,
  table: (p: React.ComponentPropsWithoutRef<"table">) => <div className="overflow-x-auto"><table className="w-full text-left text-sm border-collapse" {...p} /></div>,
  th: (p: React.ComponentPropsWithoutRef<"th">) => <th className="border-b border-white/20 px-3 py-2 text-white" {...p} />,
  td: (p: React.ComponentPropsWithoutRef<"td">) => <td className="border-b border-white/10 px-3 py-2" {...p} />,
  // eslint-disable-next-line @next/next/no-img-element
  img: ({ src, alt }: React.ComponentPropsWithoutRef<"img">) => <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" className="w-full rounded-2xl border border-white/10" />,
};

type Segment =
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
function splitFaqs(md: string): Segment[] {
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

/** Renders blog Markdown with the site's dark theme. Raw HTML is not rendered. */
export default function Markdown({ children }: { children: string }) {
  const segments = splitFaqs(children);

  return (
    <div className="font-lato text-slate-300 text-[15px] md:text-[17px] leading-relaxed space-y-5">
      {segments.map((segment, index) => {
        if (segment.type === "md") {
          return (
            <ReactMarkdown key={index} remarkPlugins={[remarkGfm]} components={components}>
              {segment.text}
            </ReactMarkdown>
          );
        }

        const faqItems: BlogFAQItem[] = segment.items.map((item) => ({
          question: item.question,
          answer: (
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
              {item.answer}
            </ReactMarkdown>
          ),
        }));
        return <BlogFAQ key={index} items={faqItems} />;
      })}
    </div>
  );
}
