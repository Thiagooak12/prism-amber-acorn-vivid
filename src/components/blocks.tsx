import type { Block } from "@/data/types";

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

const noteTone = {
  dica: "border-primary bg-primary-soft",
  prova: "border-accent bg-accent-soft",
  cuidado: "border-danger bg-danger-soft",
  lei: "border-ink bg-sunken",
} as const;

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.kind === "h") {
          return (
            <h2 key={index} className="pt-2 font-serif text-2xl font-semibold tracking-tight text-ink">
              {block.text}
            </h2>
          );
        }
        if (block.kind === "p") {
          return (
            <p key={index} className="text-pretty text-ink/95">
              <Rich text={block.text} />
            </p>
          );
        }
        if (block.kind === "ul" || block.kind === "ol") {
          const Tag = block.kind === "ol" ? "ol" : "ul";
          return (
            <Tag
              key={index}
              className={
                block.kind === "ol"
                  ? "list-decimal space-y-2 pl-5 marker:text-primary"
                  : "list-disc space-y-2 pl-5 marker:text-primary"
              }
            >
              {block.items.map((item) => (
                <li key={item} className="text-pretty pl-1">
                  <Rich text={item} />
                </li>
              ))}
            </Tag>
          );
        }
        if (block.kind === "note") {
          return (
            <aside key={index} className={`border-l-4 px-4 py-3 ${noteTone[block.tone]}`}>
              <p className="text-xs font-semibold tracking-wide uppercase text-ink">{block.title}</p>
              <p className="mt-1 text-pretty text-ink">
                <Rich text={block.text} />
              </p>
            </aside>
          );
        }
        if (block.kind === "table") {
          return (
            <figure key={index} className="space-y-2">
              {block.caption ? <figcaption className="text-sm text-muted">{block.caption}</figcaption> : null}
              <div className="overflow-x-auto border border-line bg-card">
                <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                  <thead className="bg-sunken text-ink">
                    <tr>
                      {block.headers.map((header) => (
                        <th key={header} className="px-3 py-2 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("|")} className="border-t border-line">
                        {row.map((cell, cellIndex) => (
                          <td key={`${cell}-${cellIndex}`} className="px-3 py-2 align-top text-ink">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
          );
        }
        if (block.kind === "code") {
          return (
            <pre
              key={index}
              className="overflow-x-auto border border-line bg-ink px-4 py-3 font-mono text-sm leading-relaxed text-primary-fg"
            >
              {block.text}
            </pre>
          );
        }
        return (
          <dl key={index} className="divide-y divide-line border border-line bg-card">
            {block.items.map((item) => (
              <div key={item.t} className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-semibold text-primary">{item.t}</dt>
                <dd className="text-pretty text-ink">{item.d}</dd>
              </div>
            ))}
          </dl>
        );
      })}
    </div>
  );
}
