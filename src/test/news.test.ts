import { describe, expect, it } from "vitest";
import { asVideos, localizeNews, readingMinutes, videoEmbed, videoThumb } from "@/lib/news";
import type { NewsRow } from "@/lib/db";

describe("news videos", () => {
  it("turns every common YouTube link into a privacy-friendly embed", () => {
    for (const url of [
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "https://youtu.be/dQw4w9WgXcQ?si=abc",
      "https://m.youtube.com/watch?v=dQw4w9WgXcQ&t=10",
      "https://youtube.com/shorts/dQw4w9WgXcQ",
      "https://www.youtube.com/live/dQw4w9WgXcQ",
    ]) {
      expect(videoEmbed(url)).toEqual({
        type: "iframe",
        provider: "youtube",
        src: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0",
      });
    }
  });

  it("supports Vimeo and direct video files, rejects the rest", () => {
    expect(videoEmbed("https://vimeo.com/76979871")?.type).toBe("iframe");
    expect(videoEmbed("https://cdn.example.com/clip.mp4")).toEqual({
      type: "file",
      src: "https://cdn.example.com/clip.mp4",
    });
    expect(videoEmbed("javascript:alert(1)")).toBeNull();
    expect(videoEmbed("https://example.com/page")).toBeNull();
    expect(videoEmbed("not a url")).toBeNull();
  });

  it("gives YouTube thumbnails only", () => {
    expect(videoThumb({ kind: "link", url: "https://youtu.be/dQw4w9WgXcQ" })).toBe(
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    );
    expect(videoThumb({ kind: "upload", path: "a/b.mp4" })).toBeNull();
  });

  it("drops malformed video entries", () => {
    expect(
      asVideos([
        { kind: "upload", path: "u/1.mp4", title: "Demo" },
        { kind: "link", url: "https://youtu.be/x" },
        { kind: "upload" },
        "junk",
        null,
      ]),
    ).toEqual([
      { kind: "upload", path: "u/1.mp4", title: "Demo" },
      { kind: "link", url: "https://youtu.be/x", title: null },
    ]);
    expect(asVideos("nope")).toEqual([]);
  });
});

describe("news text", () => {
  const row = {
    title: "Habari",
    title_en: "News",
    summary: "Fupi",
    summary_en: "  ",
    body: "a b c",
    body_en: null,
  } as NewsRow;

  it("uses English when present and falls back to Swahili", () => {
    expect(localizeNews(row, "en")).toEqual({ title: "News", summary: "Fupi", body: "a b c" });
    expect(localizeNews(row, "sw").title).toBe("Habari");
  });

  it("estimates reading time", () => {
    expect(readingMinutes(null)).toBe(1);
    expect(readingMinutes(Array(1000).fill("neno").join(" "))).toBe(5);
  });
});
