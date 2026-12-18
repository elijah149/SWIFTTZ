import { Fragment } from "react";
import { parseMarkdown, type Inline } from "@/lib/markdown";
import { cn } from "@/lib/utils";

function Inlines({ items }: { items: Inline[] }) {
  return (
    <>
      {items.map((i, k) => {
        if (i.type === "strong") return <strong key={k}>{i.value}</strong>;
        if (i.type === "em") return <em key={k}>{i.value}</em>;
        if (i.type === "link") {
          const external = /^https?:/i.test(i.href);
          return (
            <a
              key={k}
              href={i.href}
              className="font-medium text-primary underline underline-offset-2 hover:no-underline"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {i.value}
            </a>
          );
        }
        return <Fragment key={k}>{i.value}</Fragment>;
      })}
    </>
  );
}

/** Renders the safe Markdown subset from lib/markdown as styled article text. */
export function SimpleMarkdown({
  source,
  className,
}: {
  source: string | null;
  className?: string;
}) {
  const blocks = parseMarkdown(source);
  return (
    <div className={cn("space-y-5 text-[1.05rem] leading-relaxed text-foreground/90", className)}>
      {blocks.map((b, k) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={k} className="pt-2 font-display text-2xl font-bold text-foreground">
                <Inlines items={b.inline} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={k} className="pt-1 font-display text-xl font-semibold text-foreground">
                <Inlines items={b.inline} />
              </h3>
            );
          case "ul":
          case "ol": {
            const List = b.type;
            return (
              <List
                key={k}
                className={cn(
                  "space-y-1.5 pl-6",
                  b.type === "ul"
                    ? "list-disc marker:text-primary"
                    : "list-decimal marker:font-semibold",
                )}
              >
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Inlines items={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "quote":
            return (
              <blockquote
                key={k}
                className="border-l-4 border-primary bg-primary/5 py-2 pl-4 pr-3 italic text-foreground"
              >
                <Inlines items={b.inline} />
              </blockquote>
            );
          default:
            return (
              <p key={k}>
                <Inlines items={b.inline} />
              </p>
            );
        }
      })}
    </div>
  );
}
