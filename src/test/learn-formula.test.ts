import { describe, expect, it } from "vitest";
import { Engine, display, shiftFormula } from "@/lib/learn/formula";

const sheet = {
  A1: "Item",
  B1: "Qty",
  C1: "Price",
  D1: "Region",
  A2: "Pen",
  B2: "10",
  C2: "500",
  D2: "Dar",
  A3: "Book",
  B3: "4",
  C3: "2500",
  D3: "Arusha",
  A4: "Bag",
  B4: "2",
  C4: "15000",
  D4: "Dar",
  E1: "18%",
  F2: "=B2*C2",
  F3: "=B3*C3",
  F4: "=B4*C4",
  G1: "=SUM(F2:F4)",
  G2: "=AVERAGE(B2:B4)",
  G3: "=MAX(C2:C4)",
  G4: "=COUNT(B1:B4)",
  H1: '=COUNTIF(D2:D4,"Dar")',
  H2: '=SUMIF(D2:D4,"Dar",F2:F4)',
  H3: '=IF(G1>=50000,"High","Low")',
  H4: '=VLOOKUP("Book",A2:C4,3,FALSE)',
  H5: '=XLOOKUP("Bag",A2:A4,C2:C4)',
  H6: '=A2&" - "&D2',
  H7: "=ROUND(10/3,2)",
  H8: "=1/0",
  H9: "=H9+1",
  H10: "=F2*$E$1",
  H11: '=COUNTIF(B2:B4,">3")',
  H12: "=-2^2",
  H13: '=PROPER("juma ali")',
  H14: "=2+3*4",
  H15: '=IFERROR(1/0,"none")',
  H16: "=INDEX(A2:C4,2,1)",
  H17: '=MATCH("Bag",A2:A4,0)',
  H18: "=UPPER(LEFT(A3,2))",
  H19: "=SUM(5;5)",
};

describe("learn formula engine", () => {
  const e = new Engine(sheet);
  const v = (a: string) => display(e.value(a));
  it("does arithmetic and functions", () => {
    expect(v("F2")).toBe("5000");
    expect(v("G1")).toBe("45000");
    expect(v("G2")).toBe(String(16 / 3).slice(0, 12));
    expect(v("G3")).toBe("15000");
    expect(v("G4")).toBe("3");
    expect(v("H14")).toBe("14");
    expect(v("H12")).toBe("4");
    expect(v("H19")).toBe("10");
  });
  it("handles conditions and lookups", () => {
    expect(v("H1")).toBe("2");
    expect(v("H2")).toBe("35000");
    expect(v("H3")).toBe("Low");
    expect(v("H4")).toBe("2500");
    expect(v("H5")).toBe("15000");
    expect(v("H11")).toBe("2");
    expect(v("H16")).toBe("Book");
    expect(v("H17")).toBe("3");
  });
  it("handles text, rounding, percent and errors", () => {
    expect(v("H6")).toBe("Pen - Dar");
    expect(v("H7")).toBe("3.33");
    expect(v("H8")).toBe("#DIV/0!");
    expect(v("H9")).toBe("#CYCLE!");
    expect(v("H10")).toBe("900");
    expect(v("H13")).toBe("Juma Ali");
    expect(v("H15")).toBe("none");
    expect(v("H18")).toBe("BO");
    expect(display(new Engine({ A1: "=FOO(1)" }).value("A1"))).toBe("#NAME?");
  });
  it("shifts relative references only", () => {
    expect(shiftFormula("=B2*C2", 1, 0)).toBe("=B3*C3");
    expect(shiftFormula("=F2*$E$1", 2, 0)).toBe("=F4*$E$1");
    expect(shiftFormula("=SUM(A$1:A2)", 1, 1)).toBe("=SUM(B$1:B3)");
    expect(shiftFormula('=COUNTIF(D2:D4,"A1")', 1, 0)).toBe('=COUNTIF(D3:D5,"A1")');
    expect(shiftFormula("=SUM(B2:B4)", 0, 0)).toBe("=SUM(B2:B4)");
  });
});
