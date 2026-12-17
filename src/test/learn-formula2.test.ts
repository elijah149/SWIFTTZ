import { describe, expect, it } from "vitest";
import {
  display,
  Engine,
  evaluateSheetFull,
  formatNumberAs,
  parseDateLiteral,
} from "@/lib/learn/formula";

const data = {
  A1: "Region",
  B1: "Rep",
  C1: "Amount",
  D1: "Date",
  A2: "Dar",
  B2: "Asha",
  C2: "120000",
  D2: "2026-01-15",
  A3: "Arusha",
  B3: "Juma",
  C3: "80000",
  D3: "2026-02-03",
  A4: "Dar",
  B4: "Neema",
  C4: "45000",
  D4: "2026-02-20",
  A5: "Mwanza",
  B5: "Asha",
  C5: "60000",
  D5: "2026-03-01",
  A6: "Dar",
  B6: "Juma",
  C6: "30000",
  D6: "2026-03-15",
};

describe("engine: more functions", () => {
  const v = (extra: Record<string, string>, a: string) =>
    display(new Engine({ ...data, ...extra }).value(a));
  it("multi-condition aggregates", () => {
    expect(v({ F1: '=SUMIFS(C2:C6,A2:A6,"Dar",C2:C6,">40000")' }, "F1")).toBe("165000");
    expect(v({ F1: '=COUNTIFS(A2:A6,"Dar",B2:B6,"Juma")' }, "F1")).toBe("1");
    expect(v({ F1: '=AVERAGEIFS(C2:C6,B2:B6,"Asha")' }, "F1")).toBe("90000");
    expect(v({ F1: '=MAXIFS(C2:C6,A2:A6,"Dar")' }, "F1")).toBe("120000");
  });
  it("logic, stats and maths", () => {
    expect(v({ F1: '=IFS(C2>=100000,"A",C2>=50000,"B",TRUE,"C")' }, "F1")).toBe("A");
    expect(v({ F1: '=SWITCH(A3,"Dar","DSM","Arusha","ARS","Other")' }, "F1")).toBe("ARS");
    expect(v({ F1: "=MEDIAN(C2:C6)" }, "F1")).toBe("60000");
    expect(v({ F1: "=LARGE(C2:C6,2)" }, "F1")).toBe("80000");
    expect(v({ F1: "=RANK(C4,C2:C6)" }, "F1")).toBe("4");
    expect(v({ F1: "=MOD(17,5)" }, "F1")).toBe("2");
    expect(v({ F1: "=ROUND(PMT(0.18/12,12,1000000),0)" }, "F1")).toBe("-91680");
    expect(v({ F1: '=SUMPRODUCT((A2:A6="Dar")*C2:C6)' }, "F1")).toBe("195000");
  });
  it("dates", () => {
    expect(parseDateLiteral("15/12/2026")).toBe(parseDateLiteral("2026-12-15"));
    expect(v({ F1: '=DATEDIF(D2,D6,"D")' }, "F1")).toBe("59");
    expect(v({ F1: "=MONTH(D4)" }, "F1")).toBe("2");
    expect(v({ F1: '=TEXT(EOMONTH(D2,0),"dd/mm/yyyy")' }, "F1")).toBe("31/01/2026");
    expect(v({ F1: "=NETWORKDAYS(DATE(2026,12,1),DATE(2026,12,31))" }, "F1")).toBe("23");
    expect(v({ F1: '=TEXT(D2,"dddd")' }, "F1")).toBe("Thursday");
    expect(formatNumberAs(1234567.891, "#,##0.00")).toBe("1,234,567.89");
    expect(formatNumberAs(0.256, "0.0%")).toBe("25.6%");
  });
  it("text", () => {
    expect(v({ F1: '=SUBSTITUTE("0712-345-678","-","")' }, "F1")).toBe("0712345678");
    expect(v({ F1: '=TEXTBEFORE("asha@swifttech.co.tz","@")' }, "F1")).toBe("asha");
    expect(v({ F1: '=SEARCH("tech","SwiftTech")' }, "F1")).toBe("6");
  });
  it("spills dynamic arrays", () => {
    const r = evaluateSheetFull({
      ...data,
      F1: '=FILTER(B2:C6,A2:A6="Dar")',
      I1: "=UNIQUE(A2:A6)",
      K1: "=SORT(C2:C6,1,-1)",
      M1: "=SEQUENCE(3)",
    });
    expect(display(r.values["F1"])).toBe("Asha");
    expect(display(r.values["G1"])).toBe("120000");
    expect(display(r.values["F3"])).toBe("Juma");
    expect(display(r.values["I3"])).toBe("Mwanza");
    expect(r.values["I4"]).toBeUndefined();
    expect(display(r.values["K1"])).toBe("120000");
    expect(display(r.values["K5"])).toBe("30000");
    expect(display(r.values["M3"])).toBe("3");
    expect(r.spilled.has("G1")).toBe(true);
    const blocked = evaluateSheetFull({ A1: "=SEQUENCE(3)", A2: "x" });
    expect(display(blocked.values["A1"])).toBe("#SPILL!");
    const dep = evaluateSheetFull({ A1: "=SEQUENCE(4)", B1: "=SUM(A1:A4)" });
    expect(display(dep.values["B1"])).toBe("10");
  });
});
