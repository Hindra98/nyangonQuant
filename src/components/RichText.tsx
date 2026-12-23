import { Fragment } from "react";

type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: { title: string; body: string }[] };

export function parseRichText(raw: string): Block[] {
  const blocks: Block[] = [];
  const re = /<li>([\s\S]*?)<\/li>|<ol>([\s\S]*?)<\/ol>/g;
  let last = 0;
  let m: RegExpExecArray | null;

  const pushText = (s: string) => {
    s.split("\n")
      .map((t) => t.trim())
      .filter(Boolean)
      .forEach((text) => blocks.push({ type: "p", text }));
  };

  while ((m = re.exec(raw)) !== null) {
    pushText(raw.slice(last, m.index));
    const prev = blocks[blocks.length - 1];

    if (m[1] !== undefined) {
      const item = m[1].trim();
      if (prev?.type === "ul") prev.items.push(item);
      else blocks.push({ type: "ul", items: [item] });
    } else {
      const title = (/<h>([\s\S]*?)<\/h>/.exec(m[2])?.[1] ?? "")
        .replace(/^\d+\.\s*/, "")
        .trim();
      const body = (/<t>([\s\S]*?)<\/t>/.exec(m[2])?.[1] ?? "").trim();
      const item = { title, body };
      if (prev?.type === "ol") prev.items.push(item);
      else blocks.push({ type: "ol", items: [item] });
    }
    last = re.lastIndex;
  }

  pushText(raw.slice(last));
  return blocks;
}

export function RichText({ text }: { text: string }) {
  const blocks = parseRichText(text);

  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "ul")
          return (
            <ul key={i} className="mb-4 list-disc space-y-1.5 pl-12">
              {b.items.map((it, j) => (
                <li key={j}>{it}</li>
              ))}
            </ul>
          );
        if (b.type === "ol")
          return (
            <ol key={i} className="mb-4 list-decimal space-y-3 ms-12 font-semibold">
              {b.items.map((it, j) => (
                <li key={j}>
                  {it.title && <div className="underline">{it.title}</div>}
                  {it.body && (
                    <p className="mt-0.5 text-sm opacity-90 font-normal">
                      {it.body}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          );
        return (
          <p className="my-3 leading-relaxed" key={i}>
            {b.text}
          </p>
        );
      })}
    </>
  );
}
