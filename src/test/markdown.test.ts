import { describe, expect, it } from "vitest";
import { markdownText, parseInline, parseMarkdown } from "@/lib/markdown";

describe("news markdown", () => {
  it("splits paragraphs, headings, lists and quotes", () => {
    const blocks = parseMarkdown(
      "Aya ya kwanza\ninaendelea.\n\n## Kichwa\n- moja\n- mbili\n\n1. kwanza\n2. pili\n> nukuu",
    );
    expect(blocks.map((b) => b.type)).toEqual(["p", "h2", "ul", "ol", "quote"]);
    expect(blocks[0]).toEqual({
      type: "p",
      inline: [{ type: "text", value: "Aya ya kwanza inaendelea." }],
    });
    expect(blocks[2]).toMatchObject({
      type: "ul",
      items: [[{ value: "moja" }], [{ value: "mbili" }]],
    });
  });

  it("parses bold, italic and safe links", () => {
    expect(parseInline("Ni **muhimu** na *haraka* [hapa](https://dit.ac.tz).")).toEqual([
      { type: "text", value: "Ni " },
      { type: "strong", value: "muhimu" },
      { type: "text", value: " na " },
      { type: "em", value: "haraka" },
      { type: "text", value: " " },
      { type: "link", value: "hapa", href: "https://dit.ac.tz" },
      { type: "text", value: "." },
    ]);
  });

  it("never turns unsafe links into links", () => {
    expect(parseInline("[bofya](javascript:alert(1))")).not.toContainEqual(
      expect.objectContaining({ type: "link" }),
    );
    expect(parseInline("[x](//evil.com)")).toEqual([{ type: "text", value: "x" }]);
    expect(parseInline("[ndani](/academy)")).toEqual([
      { type: "link", value: "ndani", href: "/academy" },
    ]);
  });

  it("keeps HTML as plain text", () => {
    expect(parseMarkdown("<script>alert(1)</script>")).toEqual([
      { type: "p", inline: [{ type: "text", value: "<script>alert(1)</script>" }] },
    ]);
  });

  it("gives plain text for reading time", () => {
    expect(markdownText("## Hi\n**a** b\n- c")).toBe("Hi a b c");
    expect(parseMarkdown(null)).toEqual([]);
  });
});
