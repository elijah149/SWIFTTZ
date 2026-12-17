import { describe, expect, it } from "vitest";
import { MEETING_URL_RE, meetingPlatform } from "@/lib/classroom";
import { courseMeetingState } from "@/components/classroom/ClassroomParts";
import type { CourseMeeting } from "@/lib/classroom";

describe("classroom meeting links", () => {
  it("accepts the supported platforms", () => {
    for (const url of [
      "https://meet.google.com/abc-defg-hij",
      "https://us02web.zoom.us/j/8123456789",
      "https://zoom.us/j/1",
      "https://teams.microsoft.com/l/meetup-join/x",
      "https://meet.jit.si/SwiftTechClass",
    ])
      expect(MEETING_URL_RE.test(url), url).toBe(true);
  });
  it("rejects other links", () => {
    for (const url of [
      "http://meet.google.com/abc",
      "https://evil.com/meet.google.com/",
      "https://meet.google.com.evil.com/x",
      "javascript:alert(1)",
    ])
      expect(MEETING_URL_RE.test(url), url).toBe(false);
  });
  it("names the platform", () => {
    expect(meetingPlatform("https://us02web.zoom.us/j/1")).toBe("Zoom");
    expect(meetingPlatform("https://meet.google.com/x")).toBe("Google Meet");
  });
});

describe("classroom meeting state", () => {
  const base = Date.parse("2026-12-14T15:00:00Z");
  const m = (over: Partial<CourseMeeting> = {}): CourseMeeting => ({
    id: "1",
    course_id: "c",
    title: "Class",
    description: null,
    meet_url: "https://meet.google.com/x",
    starts_at: new Date(base).toISOString(),
    ends_at: new Date(base + 3600_000).toISOString(),
    status: "scheduled",
    created_by: null,
    created_at: new Date(base).toISOString(),
    ...over,
  });
  it("opens the join button 10 minutes early and closes it at the end", () => {
    expect(courseMeetingState(m(), base - 11 * 60_000)).toBe("upcoming");
    expect(courseMeetingState(m(), base - 9 * 60_000)).toBe("soon");
    expect(courseMeetingState(m(), base + 60_000)).toBe("live");
    expect(courseMeetingState(m(), base + 3600_000)).toBe("ended");
    expect(courseMeetingState(m({ status: "cancelled" }), base + 60_000)).toBe("cancelled");
  });
});

describe("built-in simulators", () => {
  it("adds the multimeter and network labs when the database lacks them", async () => {
    const { withBuiltins, builtinByKey } = await import("@/lib/sim-builtins");
    const list = withBuiltins([]);
    expect(list.map((s) => s.builtin_key).sort()).toEqual(["multimeter", "network"]);
    expect(builtinByKey("multimeter-lab")?.kind).toBe("builtin");
    expect(list.every((s) => s.status === "approved")).toBe(true);
  });
  it("lets the database row win when it exists", async () => {
    const { withBuiltins, BUILTIN_SIMULATIONS } = await import("@/lib/sim-builtins");
    const db = { ...BUILTIN_SIMULATIONS[1]!, id: "db-row", title: "From DB" };
    const list = withBuiltins([db]);
    expect(list.filter((s) => s.builtin_key === db.builtin_key)).toHaveLength(1);
    expect(list.find((s) => s.builtin_key === db.builtin_key)?.title).toBe("From DB");
  });
});
