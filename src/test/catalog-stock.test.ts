import { describe, expect, it } from "vitest";
import { categories, categoryStock, itemMatches, type StockProduct } from "@/lib/catalog";

const basic = categories.find((c) => c.slug === "basic-electronics")!;
const boards = categories.find((c) => c.slug === "development-boards")!;
const p = (over: Partial<StockProduct>): StockProduct => ({
  id: Math.random().toString(36),
  title: "",
  category: "basic-electronics",
  level: null,
  stock: null,
  price: null,
  ...over,
});

describe("catalogue stock", () => {
  it("matches singular product titles to plural item names", () => {
    expect(itemMatches("Resistors", p({ title: "Resistor 220Ω 1/4W" }))).toBe(true);
    expect(itemMatches("Integrated Circuits", p({ title: "Integrated circuit NE555" }))).toBe(true);
    expect(itemMatches("LED", p({ title: "LED 5mm red" }))).toBe(true);
    expect(itemMatches("Diodes", p({ title: "Resistor pack" }))).toBe(false);
  });

  it("uses the item type (level) chosen in admin first", () => {
    expect(itemMatches("Capacitors", p({ title: "100µF 25V", level: "Capacitors" }))).toBe(true);
  });

  it("reports in stock, out of stock and on order", () => {
    const rows = categoryStock(basic, [
      p({ title: "Resistor 1k", stock: 120 }),
      p({ title: "Resistor 10k", stock: 30 }),
      p({ title: "Diode 1N4007", stock: 0 }),
      p({ title: "Transistor BC547", stock: null }),
    ]);
    const by = Object.fromEntries(rows.map((r) => [r.item, r]));
    expect(by["Resistors"]).toMatchObject({ status: "in", quantity: 150 });
    expect(by["Diodes"]!.status).toBe("out");
    expect(by["Transistors"]!.status).toBe("in");
    expect(by["Inductors"]!.status).toBe("order");
  });

  it("accepts the category by slug, Swahili or English name", () => {
    for (const category of ["development-boards", "Bodi za Maendeleo", "Development Boards"]) {
      const rows = categoryStock(boards, [p({ title: "ESP32 DevKit", category, stock: 4 })]);
      expect(rows.find((r) => r.item === "ESP32")!.status).toBe("in");
    }
    const other = categoryStock(boards, [p({ title: "ESP32 DevKit", category: "prototyping" })]);
    expect(other.find((r) => r.item === "ESP32")!.status).toBe("order");
  });
});
