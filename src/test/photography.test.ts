import { describe, expect, it } from "vitest";
import { categoryPhotos, photos } from "@/lib/photography";

describe("Photography uses SwiftTech Tz's own pictures", () => {
  it("credits own photos to SwiftTech Tz and Unsplash photos to Unsplash with its licence", () => {
    const all = Object.values(photos);
    expect(all.length).toBeGreaterThan(0);
    for (const photo of all) {
      if (photo.credit === "Mobitech") {
        // A supplier's example photo: allowed only when labelled as an example.
        expect(photo.license).toBe("Picha ya mfano");
        expect(photo.src).toMatch(/^\/photos\//);
      } else if (photo.credit === "Unsplash") {
        // Licensed stock photos must link to their source and the licence.
        expect(photo.source).toMatch(/^https:\/\/unsplash\.com\//);
        expect(photo.licenseUrl).toBe("https://unsplash.com/license");
        expect(photo.src).toMatch(/^\/photos\//);
      } else {
        expect(photo.credit).toBe("SwiftTech Tz");
        expect(photo.source).toBeUndefined();
        expect(photo.licenseUrl).toBeUndefined();
        expect(photo.src).toMatch(/^(\/__l5e\/assets-v1\/|\/photos\/)/);
      }
      expect(photo.alt.length).toBeGreaterThan(10);
      expect(photo.width).toBeGreaterThan(0);
      expect(photo.height).toBeGreaterThan(0);
    }
  });

  it("shows a different photo for every shop category", () => {
    const srcs = Object.values(categoryPhotos).map((p) => p.src);
    expect(srcs.length).toBe(6);
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  it("never assigns the Arduino Uno photo to the ESP32", () => {
    expect(photos.esp32.src).not.toBe(photos.arduino.src);
  });
});
