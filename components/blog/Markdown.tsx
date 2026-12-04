import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Renders blog Markdown with the site's dark theme. Raw HTML is not rendered. */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="font-lato text-slate-300 text-[15px] md:text-[17px] leading-relaxed space-y-5">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (p) => <h2 className="font-manrope text-3xl md:text-4xl font-semibold text-white pt-4" {...p} />,
          h2: (p) => <h2 className="font-manrope text-2xl md:text-3xl font-semibold text-white pt-4" {...p} />,
          h3: (p) => <h3 className="font-manrope text-xl md:text-2xl font-semibold text-white pt-2" {...p} />,
          h4: (p) => <h4 className="font-manrope text-lg font-semibold text-white" {...p} />,
          a: (p) => <a className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300" target={p.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...p} />,
          ul: (p) => <ul className="list-disc pl-6 space-y-2" {...p} />,
          ol: (p) => <ol className="list-decimal pl-6 space-y-2" {...p} />,
          blockquote: (p) => <blockquote className="border-l-4 border-cyan-400/60 pl-4 italic text-slate-200" {...p} />,
          strong: (p) => <strong className="text-white font-semibold" {...p} />,
          code: (p) => <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-cyan-200" {...p} />,
          pre: (p) => <pre className="overflow-x-auto rounded-xl bg-black/40 p-4 text-sm" {...p} />,
          hr: () => <hr className="border-white/10 my-8" />,
          table: (p) => <div className="overflow-x-auto"><table className="w-full text-left text-sm border-collapse" {...p} /></div>,
          th: (p) => <th className="border-b border-white/20 px-3 py-2 text-white" {...p} />,
          td: (p) => <td className="border-b border-white/10 px-3 py-2" {...p} />,
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt }) => <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" className="w-full rounded-2xl border border-white/10" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
