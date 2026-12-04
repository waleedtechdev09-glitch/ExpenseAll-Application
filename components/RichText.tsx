import React from "react";

/**
 * Renders admin-editable text while keeping the design's styling:
 *   *word*    -> highlighted span (className `hl`, e.g. the cyan gradient)
 *   **word**  -> emphasised span (className `strong`, e.g. bold white)
 *   new lines -> <br />
 */
export default function RichText({
  text,
  hl = "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-bold",
  strong = "font-semibold text-white",
}: {
  text: string;
  hl?: string;
  strong?: string;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part === "\n") return <br key={i} />;
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
          return <span key={i} className={strong}>{part.slice(2, -2)}</span>;
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2)
          return <span key={i} className={hl}>{part.slice(1, -1)}</span>;
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}
