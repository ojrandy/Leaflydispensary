import Link from "next/link";

/** Turns [text](/path) into links. Only site paths and https addresses are linked; no HTML is read. */
function inline(text: string) {
  return text.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]*\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(((?:\/(?!\/)|https:\/\/)[^)\s]*)\)$/.exec(part);
    return link ? (
      <Link key={i} href={link[2]} className="font-medium text-leaf underline underline-offset-2 hover:text-primary">
        {link[1]}
      </Link>
    ) : (
      part
    );
  });
}

export const headingId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function RichText({ body }: { body: string }) {
  return (
    <div className="space-y-4 leading-relaxed">
      {body.split(/\n{2,}/).map((block, i) => {
        if (block.startsWith("## ")) {
          const title = block.slice(3);
          return (
            <h2 key={i} id={headingId(title)} className="scroll-mt-40 pt-4 font-heading text-2xl text-primary">
              {title}
            </h2>
          );
        }
        if (block.startsWith("- ")) {
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-leaf">
              {block.split("\n").map((line) => (
                <li key={line}>{inline(line.slice(2))}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}
