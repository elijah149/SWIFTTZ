import { excelAdvanced, excelIntermediate } from "@/lib/learn/courses/excel-pro";
import { l, type LearnCourse } from "@/lib/learn/types";

const SALES_DAYS = {
  A1: "Day",
  B1: "Sales",
  A2: "Mon",
  B2: "120000",
  A3: "Tue",
  B3: "95000",
  A4: "Wed",
  B4: "143000",
  A5: "Thu",
  B5: "88000",
  A6: "Fri",
  B6: "160000",
  A7: "Sat",
  B7: "210000",
  A8: "Sun",
  B8: "75000",
  A10: "Total",
  A11: "Average",
  A12: "Highest",
  A13: "Lowest",
  A14: "Days",
};

export const excelCourse: LearnCourse = {
  slug: "microsoft-excel-for-beginners",
  app: "excel",
  title: l("Microsoft Excel kwa Wanaoanza", "Microsoft Excel for Beginners"),
  tagline: l(
    "Kuanzia visanduku vya kwanza hadi fomula, VLOOKUP na kupanga data. Kila somo lina jedwali la kujaribu.",
    "From your first cells to formulas, VLOOKUP and sorting. Every lesson has a live sheet to try.",
  ),
  chapters: [
    {
      title: l("Misingi", "The basics"),
      level: "beginner",
      lessons: [
        {
          id: "excel-interface",
          title: l("Kuifahamu Excel", "Getting to know Excel"),
          minutes: 8,
          intro: l(
            "Excel ni programu ya majedwali (spreadsheet). Inapanga data kwenye mistari na safu, kisha inakufanyia hesabu.",
            "Excel is a spreadsheet program. It organises data in rows and columns and does the calculations for you.",
          ),
          blocks: [
            { k: "h", t: l("Workbook, worksheet na kisanduku", "Workbook, worksheet and cell") },
            {
              k: "list",
              items: [
                l(
                  "Workbook ni faili zima la Excel (.xlsx).",
                  "A workbook is the whole Excel file (.xlsx).",
                ),
                l(
                  "Worksheet (sheet) ni ukurasa mmoja ndani ya workbook. Tabo zake ziko chini kushoto.",
                  "A worksheet (sheet) is one page inside the workbook. Its tabs sit at the bottom left.",
                ),
                l(
                  "Safu (columns) zina herufi: A, B, C… Mistari (rows) ina namba: 1, 2, 3…",
                  "Columns are lettered A, B, C… Rows are numbered 1, 2, 3…",
                ),
                l(
                  "Kisanduku (cell) ni pale safu na mstari vinapokutana. Anwani yake ni herufi + namba, mfano B3.",
                  "A cell is where a column meets a row. Its address is letter + number, for example B3.",
                ),
              ],
            },
            { k: "h", t: l("Sehemu muhimu za skrini", "Key parts of the screen") },
            {
              k: "table",
              head: [l("Sehemu", "Part"), l("Kazi yake", "What it does")],
              rows: [
                [
                  l("Ribbon", "Ribbon"),
                  l(
                    "Vitufe vyote, vimepangwa kwenye tabo: Home, Insert, Formulas, Data…",
                    "All the commands, grouped in tabs: Home, Insert, Formulas, Data…",
                  ),
                ],
                [
                  l("Name Box", "Name Box"),
                  l(
                    "Inaonyesha anwani ya kisanduku ulichochagua, mfano A1.",
                    "Shows the address of the selected cell, e.g. A1.",
                  ),
                ],
                [
                  l("Formula bar (fx)", "Formula bar (fx)"),
                  l(
                    "Inaonyesha kilichoandikwa ndani ya kisanduku, hata kama ni fomula.",
                    "Shows what is really inside the cell, even when it is a formula.",
                  ),
                ],
                [
                  l("Status bar", "Status bar"),
                  l(
                    "Chini kabisa. Ukichagua namba, inaonyesha Sum, Average na Count papo hapo.",
                    "At the very bottom. Select numbers and it shows Sum, Average and Count instantly.",
                  ),
                ],
              ],
            },
            { k: "h", t: l("Kuingiza data", "Entering data") },
            {
              k: "list",
              ordered: true,
              items: [
                l("Bofya kisanduku.", "Click a cell."),
                l("Andika neno au namba.", "Type a word or a number."),
                l(
                  "Bonyeza Enter (kwenda chini) au Tab (kwenda kulia).",
                  "Press Enter (moves down) or Tab (moves right).",
                ),
                l(
                  "Kurekebisha, bonyeza F2 au bofya mara mbili.",
                  "To edit, press F2 or double-click.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Namba hukaa upande wa kulia wa kisanduku, maandishi upande wa kushoto. Kama namba yako iko kushoto, huenda Excel inaiona kama maandishi.",
                "Numbers line up on the right of a cell, text on the left. If your number sits on the left, Excel may be treating it as text.",
              ),
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + S", l("Hifadhi", "Save")],
                ["Ctrl + Z", l("Rudisha ulichofanya", "Undo")],
                ["Ctrl + Home", l("Rudi A1", "Jump to A1")],
                ["F2", l("Rekebisha kisanduku", "Edit the cell")],
              ],
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Kwenye A1 andika Arduino, na kwenye B1 andika bei yake: 25000.",
              "In A1 type Arduino, and in B1 type its price: 25000.",
            ),
            cols: 5,
            rows: 8,
            cells: {},
            checks: [
              {
                cell: "A1",
                value: "Arduino",
                label: l("A1 ina neno Arduino", "A1 contains Arduino"),
              },
              {
                cell: "B1",
                value: 25000,
                label: l("B1 ina namba 25000", "B1 contains the number 25000"),
              },
            ],
            hint: l(
              "Bofya A1, andika, bonyeza Tab. Utahamia B1.",
              "Click A1, type, press Tab. You land in B1.",
            ),
            solution: { A1: "Arduino", B1: "25000" },
          },
          quiz: [
            {
              q: l(
                "Anwani ya kisanduku kilicho safu C, mstari 5 ni ipi?",
                "What is the address of the cell in column C, row 5?",
              ),
              options: [l("5C", "5C"), l("C5", "C5"), l("C:5", "C:5"), l("R5C", "R5C")],
              answer: 1,
              why: l(
                "Anwani huanza na herufi ya safu, kisha namba ya mstari.",
                "An address is the column letter followed by the row number.",
              ),
            },
            {
              q: l(
                "Sehemu ipi inaonyesha fomula halisi iliyo ndani ya kisanduku?",
                "Which part shows the real formula inside a cell?",
              ),
              options: [
                l("Status bar", "Status bar"),
                l("Name Box", "Name Box"),
                l("Formula bar", "Formula bar"),
                l("Ribbon", "Ribbon"),
              ],
              answer: 2,
              why: l(
                "Formula bar (fx) inaonyesha kilichoandikwa, kisanduku kinaonyesha jibu.",
                "The formula bar (fx) shows what was typed; the cell shows the result.",
              ),
            },
            {
              q: l("Faili zima la Excel linaitwaje?", "What is a whole Excel file called?"),
              options: [
                l("Worksheet", "Worksheet"),
                l("Workbook", "Workbook"),
                l("Range", "Range"),
                l("Template", "Template"),
              ],
              answer: 1,
              why: l(
                "Workbook ina worksheet moja au zaidi.",
                "A workbook holds one or more worksheets.",
              ),
            },
          ],
        },
        {
          id: "excel-data",
          title: l("Aina za data na kuchagua eneo", "Data types and ranges"),
          minutes: 7,
          intro: l(
            "Excel inatambua namba, maandishi, tarehe na asilimia. Ukiziandika sawasawa, hesabu zako zitakuwa sahihi.",
            "Excel recognises numbers, text, dates and percentages. Enter them correctly and your calculations will be right.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Aina", "Type"), l("Mfano", "Example"), l("Kumbuka", "Remember")],
              rows: [
                [
                  l("Namba", "Number"),
                  "25000",
                  l(
                    "Usiandike TSh wala koma za ziada. Tumia Number Format.",
                    "Don't type TSh or extra symbols. Use Number Format.",
                  ),
                ],
                [
                  l("Maandishi", "Text"),
                  "Arduino Uno",
                  l("Hayahesabiki.", "Cannot be calculated."),
                ],
                [
                  l("Tarehe", "Date"),
                  "15/12/2026",
                  l(
                    "Ndani yake ni namba, ndiyo maana unaweza kutoa tarehe moja kwa nyingine.",
                    "It is a number inside, so you can subtract one date from another.",
                  ),
                ],
                [
                  l("Asilimia", "Percent"),
                  "18%",
                  l("Excel inaihifadhi kama 0.18.", "Excel stores it as 0.18."),
                ],
              ],
            },
            { k: "h", t: l("Range (eneo)", "Ranges") },
            {
              k: "p",
              t: l(
                "Range ni kundi la visanduku. B2:B6 inamaanisha kuanzia B2 hadi B6. A1:C3 ni mraba wa visanduku 9.",
                "A range is a block of cells. B2:B6 means from B2 down to B6. A1:C3 is a square of 9 cells.",
              ),
            },
            {
              k: "list",
              items: [
                l("Buruta kipanya kuchagua range.", "Drag with the mouse to select a range."),
                l(
                  "Au bofya kisanduku cha kwanza, shikilia Shift, bofya cha mwisho.",
                  "Or click the first cell, hold Shift, click the last one.",
                ),
                l(
                  "Shift + mishale huongeza uchaguzi kwa kibodi.",
                  "Shift + arrow keys extend the selection with the keyboard.",
                ),
                l("Ctrl + A huchagua jedwali lote.", "Ctrl + A selects the whole table."),
              ],
            },
            {
              k: "tip",
              t: l(
                "AutoFill: andika 1 na 2 kwenye visanduku viwili, vichague, kisha buruta kipembe kidogo cha chini kulia. Excel itaendeleza 3, 4, 5… Inafanya kazi pia na Jan, Feb, Mar.",
                "AutoFill: type 1 and 2 in two cells, select both, then drag the small square at the bottom right. Excel continues 3, 4, 5… It also works with Jan, Feb, Mar.",
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Mauzo ya siku tano ni 1200, 950, 1800, 700 na 1500. Yaandike kwa mpangilio huo kwenye B2 hadi B6.",
              "Sales for five days were 1200, 950, 1800, 700 and 1500. Enter them in that order in B2 to B6.",
            ),
            cols: 4,
            rows: 8,
            cells: { A1: "Day", B1: "Sales", A2: "1", A3: "2", A4: "3", A5: "4", A6: "5" },
            checks: [
              { cell: "B2", value: 1200, label: l("B2 = 1200", "B2 = 1200") },
              { cell: "B4", value: 1800, label: l("B4 = 1800", "B4 = 1800") },
              { cell: "B6", value: 1500, label: l("B6 = 1500", "B6 = 1500") },
            ],
            hint: l(
              "Bofya B2, andika 1200, Enter. Utashuka B3 moja kwa moja.",
              "Click B2, type 1200, Enter. You move to B3 automatically.",
            ),
            solution: { B2: "1200", B3: "950", B4: "1800", B5: "700", B6: "1500" },
          },
          quiz: [
            {
              q: l("B2:B6 ina visanduku vingapi?", "How many cells are in B2:B6?"),
              options: [l("4", "4"), l("5", "5"), l("6", "6"), l("2", "2")],
              answer: 1,
              why: l("B2, B3, B4, B5, B6: ni vitano.", "B2, B3, B4, B5, B6: five cells."),
            },
            {
              q: l("Excel inahifadhi 18% kama nini?", "How does Excel store 18%?"),
              options: [l("18", "18"), l("0.18", "0.18"), l("1.8", "1.8"), l("Maandishi", "Text")],
              answer: 1,
              why: l(
                "Asilimia ni sehemu ya mia: 18/100 = 0.18.",
                "A percent is parts of a hundred: 18/100 = 0.18.",
              ),
            },
            {
              q: l(
                "Ukiandika namba ikakaa upande wa kushoto, inaashiria nini?",
                "If a number you type sits on the left, what does it suggest?",
              ),
              options: [
                l("Ni namba kubwa", "It is a big number"),
                l("Excel inaiona kama maandishi", "Excel sees it as text"),
                l("Ni tarehe", "It is a date"),
                l("Ni fomula", "It is a formula"),
              ],
              answer: 1,
              why: l(
                "Namba halisi hukaa kulia. Maandishi hukaa kushoto.",
                "Real numbers align right. Text aligns left.",
              ),
            },
          ],
        },
      ],
    },
    {
      title: l("Fomula na functions", "Formulas and functions"),
      level: "beginner",
      lessons: [
        {
          id: "excel-formulas",
          title: l("Fomula zako za kwanza", "Your first formulas"),
          minutes: 10,
          intro: l(
            "Fomula huanza na alama ya =. Inatumia anwani za visanduku, hivyo ukibadilisha namba, jibu linajibadilisha lenyewe.",
            "A formula starts with =. It uses cell addresses, so when a number changes the answer updates by itself.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Alama", "Operator"), l("Maana", "Meaning"), l("Mfano", "Example")],
              rows: [
                ["+", l("Jumlisha", "Add"), "=B2+C2"],
                ["-", l("Toa", "Subtract"), "=B2-C2"],
                ["*", l("Zidisha", "Multiply"), "=B2*C2"],
                ["/", l("Gawanya", "Divide"), "=B2/C2"],
                ["^", l("Kipeo", "Power"), "=B2^2"],
              ],
            },
            {
              k: "p",
              t: l(
                "Excel inafuata mpangilio wa hesabu: mabano kwanza, kisha ^, kisha * na /, mwisho + na -. Kwa hiyo =2+3*4 ni 14, lakini =(2+3)*4 ni 20.",
                "Excel follows the order of operations: brackets first, then ^, then * and /, and finally + and -. So =2+3*4 is 14, but =(2+3)*4 is 20.",
              ),
            },
            {
              k: "code",
              code: "=B2*C2",
              t: l("Idadi × Bei = Jumla ya mstari", "Quantity × Price = Line total"),
            },
            { k: "h", t: l("Nakili fomula chini (Fill Down)", "Copy a formula down (Fill Down)") },
            {
              k: "p",
              t: l(
                "Ukinakili =B2*C2 kwenda mstari unaofuata, Excel inaibadilisha kuwa =B3*C3. Hii inaitwa relative reference. Chagua kuanzia kisanduku chenye fomula hadi chini, kisha bonyeza Ctrl + D, au buruta kipembe cha chini kulia.",
                "When you copy =B2*C2 to the next row, Excel changes it to =B3*C3. This is called a relative reference. Select from the formula cell downwards, then press Ctrl + D, or drag the bottom-right corner.",
              ),
            },
            {
              k: "warn",
              t: l(
                "Usiandike jibu kwa mkono (mf. 5000). Andika fomula. Data ikibadilika, jibu la mkono litabaki la zamani.",
                "Don't type the answer by hand (e.g. 5000). Type the formula. If the data changes, a typed answer stays wrong.",
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Kwenye D2 andika fomula ya Jumla (Qty × Price), kisha inakili hadi D4 kwa Fill Down (chagua D2:D4, bonyeza Ctrl + D).",
              "In D2 write a formula for Total (Qty × Price), then copy it down to D4 with Fill Down (select D2:D4, press Ctrl + D).",
            ),
            cols: 5,
            rows: 7,
            cells: {
              A1: "Item",
              B1: "Qty",
              C1: "Price",
              D1: "Total",
              A2: "Resistor",
              B2: "50",
              C2: "100",
              A3: "LED",
              B3: "20",
              C3: "200",
              A4: "Arduino Uno",
              B4: "2",
              C4: "25000",
            },
            checks: [
              {
                cell: "D2",
                value: 5000,
                formulaHas: ["*"],
                label: l("D2 ina fomula inayotoa 5000", "D2 has a formula that gives 5000"),
              },
              {
                cell: "D3",
                value: 4000,
                formulaHas: ["B3", "C3"],
                label: l("D3 inatumia B3 na C3 (4000)", "D3 uses B3 and C3 (4000)"),
              },
              {
                cell: "D4",
                value: 50000,
                formulaHas: ["B4", "C4"],
                label: l("D4 inatumia B4 na C4 (50000)", "D4 uses B4 and C4 (50000)"),
              },
            ],
            hint: l(
              "D2: =B2*C2. Kisha bofya D2, Shift + bofya D4, Ctrl + D.",
              "D2: =B2*C2. Then click D2, Shift + click D4, Ctrl + D.",
            ),
            solution: { D2: "=B2*C2", D3: "=B3*C3", D4: "=B4*C4" },
          },
          quiz: [
            {
              q: l("=2+3*4 inatoa nini?", "What does =2+3*4 return?"),
              options: [l("20", "20"), l("14", "14"), l("24", "24"), l("9", "9")],
              answer: 1,
              why: l(
                "Kuzidisha kunafanyika kwanza: 3*4 = 12, kisha 2+12 = 14.",
                "Multiplication comes first: 3*4 = 12, then 2+12 = 14.",
              ),
            },
            {
              q: l(
                "Ukinakili =B2*C2 mstari mmoja chini, inakuwa?",
                "Copy =B2*C2 one row down. It becomes?",
              ),
              options: [
                l("=B2*C2", "=B2*C2"),
                l("=B3*C3", "=B3*C3"),
                l("=C2*D2", "=C2*D2"),
                l("=B3*C2", "=B3*C2"),
              ],
              answer: 1,
              why: l(
                "Anwani za kawaida (relative) zinasogea pamoja na fomula.",
                "Normal (relative) addresses move with the formula.",
              ),
            },
            {
              q: l(
                "Fomula zote za Excel zinaanza na alama gani?",
                "Every Excel formula starts with which symbol?",
              ),
              options: [l("+", "+"), l("#", "#"), l("=", "="), l("$", "$")],
              answer: 2,
              why: l(
                "Alama = inaiambia Excel kwamba unaandika hesabu.",
                "The = sign tells Excel you are writing a calculation.",
              ),
            },
          ],
        },
        {
          id: "excel-functions",
          title: l("SUM, AVERAGE, MIN, MAX, COUNT", "SUM, AVERAGE, MIN, MAX, COUNT"),
          minutes: 10,
          intro: l(
            "Function ni fomula iliyotengenezwa tayari. Unaipa range, inakupa jibu.",
            "A function is a ready-made formula. You give it a range, it gives you the answer.",
          ),
          blocks: [
            {
              k: "table",
              head: [
                l("Function", "Function"),
                l("Inafanya nini", "What it does"),
                l("Mfano", "Example"),
              ],
              rows: [
                ["SUM", l("Inajumlisha", "Adds up"), "=SUM(B2:B8)"],
                ["AVERAGE", l("Wastani", "Average"), "=AVERAGE(B2:B8)"],
                ["MIN / MAX", l("Ndogo zaidi / kubwa zaidi", "Smallest / largest"), "=MAX(B2:B8)"],
                [
                  "COUNT",
                  l("Inahesabu visanduku vyenye namba", "Counts cells that hold numbers"),
                  "=COUNT(B2:B8)",
                ],
                [
                  "COUNTA",
                  l("Inahesabu visanduku visivyo tupu", "Counts non-empty cells"),
                  "=COUNTA(A2:A8)",
                ],
                ["ROUND", l("Inakata desimali", "Rounds decimals"), "=ROUND(B10/7,0)"],
              ],
            },
            {
              k: "p",
              t: l(
                "Muundo ni ule ule: =JINA(hoja). Hoja (arguments) zinatenganishwa kwa koma. Mfano =SUM(B2:B8, D2) inajumlisha range na kisanduku kimoja zaidi.",
                "The pattern is always =NAME(arguments). Arguments are separated by commas. For example =SUM(B2:B8, D2) adds a range plus one extra cell.",
              ),
            },
            {
              k: "tip",
              t: l(
                "AutoSum: chagua kisanduku chini ya namba zako, bonyeza Alt + = . Excel itaandika =SUM(...) yenyewe.",
                "AutoSum: select the cell below your numbers and press Alt + = . Excel writes =SUM(...) for you.",
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Tumia functions kujaza B10 hadi B14: Jumla (SUM), Wastani (AVERAGE), Kubwa zaidi (MAX), Ndogo zaidi (MIN), na idadi ya siku (COUNT) kwa B2:B8.",
              "Use functions to fill B10 to B14: Total (SUM), Average (AVERAGE), Highest (MAX), Lowest (MIN) and number of days (COUNT) for B2:B8.",
            ),
            cols: 4,
            rows: 15,
            cells: SALES_DAYS,
            checks: [
              {
                cell: "B10",
                value: 891000,
                formulaHas: ["SUM("],
                label: l("B10: SUM = 891,000", "B10: SUM = 891,000"),
              },
              {
                cell: "B11",
                value: 891000 / 7,
                formulaHas: ["AVERAGE("],
                label: l("B11: AVERAGE", "B11: AVERAGE"),
              },
              {
                cell: "B12",
                value: 210000,
                formulaHas: ["MAX("],
                label: l("B12: MAX = 210,000", "B12: MAX = 210,000"),
              },
              {
                cell: "B13",
                value: 75000,
                formulaHas: ["MIN("],
                label: l("B13: MIN = 75,000", "B13: MIN = 75,000"),
              },
              {
                cell: "B14",
                value: 7,
                formulaHas: ["COUNT("],
                label: l("B14: COUNT = 7", "B14: COUNT = 7"),
              },
            ],
            hint: l(
              "Mfano wa B10: =SUM(B2:B8). Zingine zinafuata muundo huo huo.",
              "Example for B10: =SUM(B2:B8). The others follow the same pattern.",
            ),
            solution: {
              B10: "=SUM(B2:B8)",
              B11: "=AVERAGE(B2:B8)",
              B12: "=MAX(B2:B8)",
              B13: "=MIN(B2:B8)",
              B14: "=COUNT(B2:B8)",
            },
          },
          quiz: [
            {
              q: l(
                "Kuhesabu visanduku vyenye maandishi au namba (visivyo tupu) unatumia?",
                "To count cells that are not empty (text or numbers) you use?",
              ),
              options: [
                l("COUNT", "COUNT"),
                l("COUNTA", "COUNTA"),
                l("SUM", "SUM"),
                l("COUNTBLANK", "COUNTBLANK"),
              ],
              answer: 1,
              why: l(
                "COUNT inahesabu namba tu. COUNTA inahesabu kila kisicho tupu.",
                "COUNT counts numbers only. COUNTA counts anything that is not empty.",
              ),
            },
            {
              q: l("Njia ya mkato ya AutoSum ni?", "The AutoSum shortcut is?"),
              options: [
                l("Ctrl + S", "Ctrl + S"),
                l("Alt + =", "Alt + ="),
                l("Ctrl + D", "Ctrl + D"),
                l("F4", "F4"),
              ],
              answer: 1,
              why: l(
                "Alt + = inaandika =SUM kwa namba zilizo juu.",
                "Alt + = writes =SUM for the numbers above.",
              ),
            },
            {
              q: l("=AVERAGE(2,4,9) ni?", "=AVERAGE(2,4,9) is?"),
              options: [l("15", "15"), l("5", "5"), l("4", "4"), l("9", "9")],
              answer: 1,
              why: l("(2+4+9)/3 = 15/3 = 5.", "(2+4+9)/3 = 15/3 = 5."),
            },
          ],
        },
        {
          id: "excel-absolute",
          title: l("Relative na absolute references ($)", "Relative and absolute references ($)"),
          minutes: 9,
          intro: l(
            "Wakati mwingine unataka fomula zote zitumie kisanduku kimoja kisichosogea, kama kiwango cha VAT. Hapo unatumia alama ya $.",
            "Sometimes every formula must point to one cell that never moves, like a VAT rate. That is what the $ sign is for.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Andiko", "Written as"), l("Ukinakili", "When copied")],
              rows: [
                ["B2", l("Safu na mstari vyote vinasogea", "Both column and row move")],
                ["$E$1", l("Hakisogei kabisa (absolute)", "Never moves (absolute)")],
                ["E$1", l("Mstari umefungwa, safu inasogea", "Row locked, column moves")],
                ["$E1", l("Safu imefungwa, mstari unasogea", "Column locked, row moves")],
              ],
            },
            {
              k: "p",
              t: l(
                "Ukiandika =B2*E1 kisha ukanakili chini, mstari wa tatu utakuwa =B3*E2. E2 ni tupu, kwa hiyo jibu linakuwa 0. Suluhisho ni =B2*$E$1.",
                "If you write =B2*E1 and copy it down, row three becomes =B3*E2. E2 is empty, so the answer is 0. The fix is =B2*$E$1.",
              ),
            },
            {
              k: "tip",
              t: l(
                "Ukiwa unaandika fomula, weka kishale kwenye anwani kisha bonyeza F4. Excel inaongeza $ yenyewe. Bonyeza tena kubadili aina.",
                "While typing a formula, put the cursor on an address and press F4. Excel adds the $ signs. Press again to cycle the types.",
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Kiwango cha VAT kiko E1 (18%). Kwenye C2 andika fomula ya VAT ya Laptop ukitumia $E$1, kisha inakili hadi C5.",
              "The VAT rate is in E1 (18%). In C2 write the VAT formula for the Laptop using $E$1, then copy it down to C5.",
            ),
            cols: 6,
            rows: 7,
            cells: {
              A1: "Item",
              B1: "Price",
              C1: "VAT",
              D1: "VAT rate",
              E1: "18%",
              A2: "Laptop",
              B2: "850000",
              A3: "Printer",
              B3: "320000",
              A4: "Router",
              B4: "95000",
              A5: "Mouse",
              B5: "15000",
            },
            checks: [
              {
                cell: "C2",
                value: 153000,
                formulaHas: ["$E$1"],
                label: l("C2 = 153,000 na inatumia $E$1", "C2 = 153,000 and uses $E$1"),
              },
              {
                cell: "C3",
                value: 57600,
                formulaHas: ["$E$1"],
                label: l("C3 = 57,600", "C3 = 57,600"),
              },
              {
                cell: "C5",
                value: 2700,
                formulaHas: ["B5", "$E$1"],
                label: l("C5 = 2,700", "C5 = 2,700"),
              },
            ],
            hint: l(
              "C2: =B2*$E$1, kisha chagua C2:C5 na Ctrl + D.",
              "C2: =B2*$E$1, then select C2:C5 and press Ctrl + D.",
            ),
            solution: { C2: "=B2*$E$1", C3: "=B3*$E$1", C4: "=B4*$E$1", C5: "=B5*$E$1" },
          },
          quiz: [
            {
              q: l(
                "Kitufe kipi kinaongeza $ kwenye anwani unapoandika fomula?",
                "Which key adds $ signs to an address while typing a formula?",
              ),
              options: [l("F2", "F2"), l("F4", "F4"), l("F9", "F9"), l("Ctrl + $", "Ctrl + $")],
              answer: 1,
              why: l(
                "F4 inazungusha kati ya E1, $E$1, E$1 na $E1.",
                "F4 cycles through E1, $E$1, E$1 and $E1.",
              ),
            },
            {
              q: l(
                "Ukinakili =A2*$B$1 chini mstari mmoja, unapata?",
                "Copy =A2*$B$1 one row down and you get?",
              ),
              options: [
                l("=A3*$B$2", "=A3*$B$2"),
                l("=A3*$B$1", "=A3*$B$1"),
                l("=A2*$B$1", "=A2*$B$1"),
                l("=B3*$B$1", "=B3*$B$1"),
              ],
              answer: 1,
              why: l("A2 inasogea kuwa A3, $B$1 haisogei.", "A2 moves to A3, $B$1 stays."),
            },
            {
              q: l("E$1 inamaanisha nini?", "What does E$1 mean?"),
              options: [
                l("Safu imefungwa", "Column locked"),
                l("Mstari umefungwa", "Row locked"),
                l("Vyote vimefungwa", "Both locked"),
                l("Hakuna kilichofungwa", "Nothing locked"),
              ],
              answer: 1,
              why: l(
                "$ iko kabla ya 1, kwa hiyo mstari ndio umefungwa.",
                "The $ is before the 1, so the row is locked.",
              ),
            },
          ],
        },
        {
          id: "excel-if",
          title: l("IF na maamuzi", "IF and decisions"),
          minutes: 9,
          intro: l(
            "IF inaiwezesha Excel kufanya uamuzi: kama sharti ni kweli, toa jibu moja, vinginevyo toa jingine.",
            "IF lets Excel make a decision: if a condition is true return one answer, otherwise return another.",
          ),
          blocks: [
            {
              k: "code",
              code: "=IF(sharti, jibu_kama_kweli, jibu_kama_si_kweli)",
              t: l("Muundo", "Structure"),
            },
            {
              k: "code",
              code: '=IF(B2>=50,"PASS","FAIL")',
              t: l("Alama 50 au zaidi = PASS", "A score of 50 or more = PASS"),
            },
            {
              k: "table",
              head: [l("Kulinganisha", "Comparison"), l("Maana", "Meaning")],
              rows: [
                ["=", l("Sawa na", "Equal to")],
                ["<>", l("Si sawa na", "Not equal to")],
                ["> , <", l("Kubwa kuliko, ndogo kuliko", "Greater than, less than")],
                [">= , <=", l("Kubwa au sawa, ndogo au sawa", "Greater or equal, less or equal")],
              ],
            },
            {
              k: "p",
              t: l(
                'Maandishi ndani ya fomula huwekwa kwenye alama za nukuu "...". Namba hazihitaji. AND na OR zinaunganisha masharti mawili: =IF(AND(B2>=50,C2>=50),"PASS","FAIL").',
                'Text inside a formula goes in double quotes "...". Numbers do not. AND and OR combine two conditions: =IF(AND(B2>=50,C2>=50),"PASS","FAIL").',
              ),
            },
            {
              k: "warn",
              t: l(
                "Kosa la kawaida: kusahau nukuu. =IF(B2>=50,PASS,FAIL) inatoa #NAME? kwa sababu Excel inadhani PASS ni jina la function.",
                "A common mistake: forgetting the quotes. =IF(B2>=50,PASS,FAIL) gives #NAME? because Excel thinks PASS is a function name.",
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              'Kwenye C2 andika IF: kama alama (B2) ni 50 au zaidi andika "PASS", vinginevyo "FAIL". Inakili hadi C6.',
              'In C2 write an IF: if the score (B2) is 50 or more show "PASS", otherwise "FAIL". Copy it down to C6.',
            ),
            cols: 4,
            rows: 8,
            cells: {
              A1: "Student",
              B1: "Score",
              C1: "Result",
              A2: "Asha",
              B2: "78",
              A3: "Juma",
              B3: "45",
              A4: "Neema",
              B4: "50",
              A5: "Baraka",
              B5: "32",
              A6: "Zawadi",
              B6: "91",
            },
            checks: [
              {
                cell: "C2",
                value: "PASS",
                formulaHas: ["IF("],
                label: l("C2 = PASS kwa IF", "C2 = PASS using IF"),
              },
              {
                cell: "C3",
                value: "FAIL",
                formulaHas: ["IF("],
                label: l("C3 = FAIL", "C3 = FAIL"),
              },
              {
                cell: "C4",
                value: "PASS",
                formulaHas: ["IF("],
                label: l("C4 = PASS (50 inafaulu)", "C4 = PASS (50 passes)"),
              },
              {
                cell: "C6",
                value: "PASS",
                formulaHas: ["B6"],
                label: l("C6 imenakiliwa sawasawa", "C6 copied correctly"),
              },
            ],
            hint: l(
              'C2: =IF(B2>=50,"PASS","FAIL"). Tumia >= ili 50 nayo ifaulu.',
              'C2: =IF(B2>=50,"PASS","FAIL"). Use >= so that 50 also passes.',
            ),
            solution: {
              C2: '=IF(B2>=50,"PASS","FAIL")',
              C3: '=IF(B3>=50,"PASS","FAIL")',
              C4: '=IF(B4>=50,"PASS","FAIL")',
              C5: '=IF(B5>=50,"PASS","FAIL")',
              C6: '=IF(B6>=50,"PASS","FAIL")',
            },
          },
          quiz: [
            {
              q: l('=IF(10>20,"Ndiyo","Hapana") inatoa?', '=IF(10>20,"Yes","No") returns?'),
              options: [l("Ndiyo", "Yes"), l("Hapana", "No"), l("10", "10"), l("#NAME?", "#NAME?")],
              answer: 1,
              why: l(
                "10 si kubwa kuliko 20, kwa hiyo sehemu ya tatu inatolewa.",
                "10 is not greater than 20, so the third part is returned.",
              ),
            },
            {
              q: l('Alama ya "si sawa na" kwenye Excel ni?', 'The "not equal" sign in Excel is?'),
              options: [l("!=", "!="), l("<>", "<>"), l("=/=", "=/="), l("><", "><")],
              answer: 1,
              why: l("Excel inatumia <> kumaanisha si sawa.", "Excel uses <> for not equal."),
            },
            {
              q: l(
                "Kwa nini =IF(A1>5,Juu,Chini) inaleta kosa?",
                "Why does =IF(A1>5,High,Low) give an error?",
              ),
              options: [
                l("Inakosa mabano", "Missing brackets"),
                l("Maandishi hayana nukuu", "Text has no quotes"),
                l("A1 ni tupu", "A1 is empty"),
                l("> haifai", "> is not allowed"),
              ],
              answer: 1,
              why: l('Maneno lazima yawe ndani ya "...".', 'Words must be inside "...".'),
            },
          ],
        },
      ],
    },
    {
      title: l("Uchambuzi wa data", "Working with data"),
      level: "beginner",
      lessons: [
        {
          id: "excel-countif",
          title: l("COUNTIF na SUMIF", "COUNTIF and SUMIF"),
          minutes: 9,
          intro: l(
            "Hizi zinahesabu au kujumlisha tu visanduku vinavyotimiza sharti, mfano mauzo ya Dar peke yake.",
            "These count or add only the cells that meet a condition, for example only the Dar sales.",
          ),
          blocks: [
            {
              k: "code",
              code: '=COUNTIF(A2:A7,"Dar")',
              t: l("Mara ngapi Dar inaonekana", "How many times Dar appears"),
            },
            {
              k: "code",
              code: '=SUMIF(A2:A7,"Arusha",B2:B7)',
              t: l("Jumla ya B pale A ni Arusha", "Sum of B where A is Arusha"),
            },
            {
              k: "code",
              code: '=COUNTIF(B2:B7,">50000")',
              t: l("Mauzo zaidi ya 50,000", "Sales over 50,000"),
            },
            {
              k: "list",
              items: [
                l(
                  'Sharti linaandikwa ndani ya nukuu: "Dar", ">50000", "<>Arusha".',
                  'The condition goes in quotes: "Dar", ">50000", "<>Arusha".',
                ),
                l(
                  '* ni kibadala cha herufi zozote: "Ard*" inapata Arduino.',
                  '* stands for any letters: "Ard*" finds Arduino.',
                ),
                l(
                  "Kwa masharti mengi tumia COUNTIFS na SUMIFS.",
                  "For several conditions use COUNTIFS and SUMIFS.",
                ),
              ],
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Jaza E2: idadi ya mauzo ya Dar (COUNTIF). E3: jumla ya mauzo ya Arusha (SUMIF). E4: idadi ya mauzo zaidi ya 50000.",
              "Fill E2: number of Dar sales (COUNTIF). E3: total Arusha sales (SUMIF). E4: number of sales over 50000.",
            ),
            cols: 6,
            rows: 8,
            cells: {
              A1: "Region",
              B1: "Amount",
              A2: "Dar",
              B2: "120000",
              A3: "Arusha",
              B3: "80000",
              A4: "Dar",
              B4: "45000",
              A5: "Mwanza",
              B5: "60000",
              A6: "Dar",
              B6: "30000",
              A7: "Arusha",
              B7: "70000",
              D2: "Dar count",
              D3: "Arusha total",
              D4: "Over 50,000",
            },
            checks: [
              { cell: "E2", value: 3, formulaHas: ["COUNTIF("], label: l("E2 = 3", "E2 = 3") },
              {
                cell: "E3",
                value: 150000,
                formulaHas: ["SUMIF("],
                label: l("E3 = 150,000", "E3 = 150,000"),
              },
              {
                cell: "E4",
                value: 4,
                formulaHas: ["COUNTIF(", ">50000"],
                label: l("E4 = 4", "E4 = 4"),
              },
            ],
            hint: l(
              'E3: =SUMIF(A2:A7,"Arusha",B2:B7). E4: =COUNTIF(B2:B7,">50000").',
              'E3: =SUMIF(A2:A7,"Arusha",B2:B7). E4: =COUNTIF(B2:B7,">50000").',
            ),
            solution: {
              E2: '=COUNTIF(A2:A7,"Dar")',
              E3: '=SUMIF(A2:A7,"Arusha",B2:B7)',
              E4: '=COUNTIF(B2:B7,">50000")',
            },
          },
          quiz: [
            {
              q: l(
                "SUMIF inahitaji hoja ngapi kwa kawaida?",
                "How many arguments does SUMIF usually take?",
              ),
              options: [l("1", "1"), l("2", "2"), l("3", "3"), l("4", "4")],
              answer: 2,
              why: l(
                "Range ya kukagua, sharti, na range ya kujumlisha.",
                "The range to test, the condition, and the range to add.",
              ),
            },
            {
              q: l('=COUNTIF(A:A,"Ard*") inapata nini?', 'What does =COUNTIF(A:A,"Ard*") find?'),
              options: [
                l("Neno Ard* tu", "Only the word Ard*"),
                l("Kila kinachoanza na Ard", "Anything starting with Ard"),
                l("Kila kinachoishia na Ard", "Anything ending in Ard"),
                l("Hakuna", "Nothing"),
              ],
              answer: 1,
              why: l(
                "* inawakilisha herufi zozote zinazofuata.",
                "* stands for any letters that follow.",
              ),
            },
            {
              q: l(
                "Kwa masharti mawili (Dar NA zaidi ya 50000) unatumia?",
                "For two conditions (Dar AND over 50000) you use?",
              ),
              options: [
                l("COUNTIF", "COUNTIF"),
                l("COUNTIFS", "COUNTIFS"),
                l("COUNTA", "COUNTA"),
                l("IF", "IF"),
              ],
              answer: 1,
              why: l(
                "COUNTIFS inakubali jozi nyingi za range na sharti.",
                "COUNTIFS accepts many range/condition pairs.",
              ),
            },
          ],
        },
        {
          id: "excel-lookup",
          title: l("VLOOKUP na XLOOKUP", "VLOOKUP and XLOOKUP"),
          minutes: 11,
          intro: l(
            "Lookup inatafuta kitu kwenye jedwali na kurudisha taarifa iliyo karibu nacho, mfano bei ya bidhaa kwa msimbo wake.",
            "A lookup searches a table for a value and returns related information, for example a product's price from its code.",
          ),
          blocks: [
            {
              k: "code",
              code: "=VLOOKUP(E2, A2:C6, 2, FALSE)",
              t: l(
                "Tafuta E2 kwenye safu ya kwanza ya A2:C6, rudisha safu ya 2",
                "Find E2 in the first column of A2:C6, return column 2",
              ),
            },
            {
              k: "list",
              ordered: true,
              items: [
                l("Unachotafuta (lookup value).", "What you are looking for (lookup value)."),
                l(
                  "Jedwali. Unachotafuta lazima kiwe kwenye safu yake ya KWANZA.",
                  "The table. The value must be in its FIRST column.",
                ),
                l(
                  "Namba ya safu ya kurudisha (1 ni ya kwanza).",
                  "The column number to return (1 is the first).",
                ),
                l(
                  "FALSE = linganisha kwa usahihi kamili. Karibu kila mara utatumia FALSE.",
                  "FALSE = exact match. You will almost always use FALSE.",
                ),
              ],
            },
            {
              k: "code",
              code: "=XLOOKUP(E2, A2:A6, C2:C6)",
              t: l(
                "Toleo jipya: tafuta kwenye A, rudisha kutoka C",
                "The newer way: search in A, return from C",
              ),
            },
            {
              k: "tip",
              t: l(
                "XLOOKUP (Excel 365 / 2021 na Google Sheets) ni rahisi zaidi: haijali safu ipi iko kushoto na haihitaji namba ya safu.",
                "XLOOKUP (Excel 365 / 2021 and Google Sheets) is easier: it doesn't care which column is on the left and needs no column number.",
              ),
            },
            {
              k: "warn",
              t: l(
                "#N/A inamaanisha thamani haikupatikana. Angalia nafasi za ziada au herufi zilizokosewa.",
                "#N/A means the value was not found. Check for extra spaces or typos.",
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Msimbo uko E2 (P04). Kwenye F2 tumia VLOOKUP kupata jina la bidhaa, na kwenye G2 tumia VLOOKUP au XLOOKUP kupata bei.",
              "The code is in E2 (P04). In F2 use VLOOKUP to get the product name, and in G2 use VLOOKUP or XLOOKUP to get the price.",
            ),
            cols: 7,
            rows: 8,
            cells: {
              A1: "Code",
              B1: "Product",
              C1: "Price",
              A2: "P01",
              B2: "Arduino Uno",
              C2: "25000",
              A3: "P02",
              B3: "ESP32",
              C3: "18000",
              A4: "P03",
              B4: "Breadboard",
              C4: "4500",
              A5: "P04",
              B5: "Servo SG90",
              C5: "6000",
              A6: "P05",
              B6: "HC-SR04 sensor",
              C6: "5500",
              E1: "Code",
              F1: "Product",
              G1: "Price",
              E2: "P04",
            },
            checks: [
              {
                cell: "F2",
                value: "Servo SG90",
                formulaHas: ["VLOOKUP(", "E2"],
                label: l("F2 = Servo SG90 kwa VLOOKUP", "F2 = Servo SG90 using VLOOKUP"),
              },
              {
                cell: "G2",
                value: 6000,
                formulaHas: ["LOOKUP(", "E2"],
                label: l("G2 = 6000 kwa lookup", "G2 = 6000 using a lookup"),
              },
            ],
            hint: l(
              "F2: =VLOOKUP(E2,A2:C6,2,FALSE). G2: badilisha 2 kuwa 3.",
              "F2: =VLOOKUP(E2,A2:C6,2,FALSE). G2: change the 2 to a 3.",
            ),
            solution: { F2: "=VLOOKUP(E2,A2:C6,2,FALSE)", G2: "=XLOOKUP(E2,A2:A6,C2:C6)" },
          },
          quiz: [
            {
              q: l(
                "Kwenye VLOOKUP, unachotafuta lazima kiwe wapi?",
                "In VLOOKUP, where must the lookup value be?",
              ),
              options: [
                l("Safu ya mwisho", "The last column"),
                l("Safu ya kwanza ya jedwali", "The first column of the table"),
                l("Mstari wa kwanza", "The first row"),
                l("Popote", "Anywhere"),
              ],
              answer: 1,
              why: l(
                "VLOOKUP inatafuta kwenye safu ya kushoto kabisa tu.",
                "VLOOKUP only searches the left-most column.",
              ),
            },
            {
              q: l("#N/A kwenye VLOOKUP inamaanisha?", "#N/A from VLOOKUP means?"),
              options: [
                l("Umegawanya kwa sifuri", "You divided by zero"),
                l("Thamani haikupatikana", "The value was not found"),
                l("Jina la function limekosewa", "Function name misspelt"),
                l("Fomula ni ndefu", "The formula is too long"),
              ],
              answer: 1,
              why: l(
                "N/A = not available: hakuna kinacholingana.",
                "N/A = not available: nothing matched.",
              ),
            },
            {
              q: l(
                "Hoja ya nne FALSE kwenye VLOOKUP inamaanisha?",
                "What does the fourth argument FALSE mean in VLOOKUP?",
              ),
              options: [
                l("Linganisha kwa takriban", "Approximate match"),
                l("Linganisha kwa usahihi kamili", "Exact match"),
                l("Ficha jibu", "Hide the answer"),
                l("Panga data", "Sort the data"),
              ],
              answer: 1,
              why: l(
                "FALSE inahakikisha P04 inapata P04 tu.",
                "FALSE makes sure P04 finds only P04.",
              ),
            },
          ],
        },
        {
          id: "excel-text",
          title: l("Functions za maandishi", "Text functions"),
          minutes: 8,
          intro: l(
            "Data ya majina mara nyingi ni chafu: herufi kubwa na ndogo zimechanganyika, nafasi za ziada. Functions za maandishi zinasafisha.",
            "Name data is often messy: mixed capitals and extra spaces. Text functions clean it up.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Function", "Function"), l("Mfano", "Example"), l("Jibu", "Result")],
              rows: [
                ["&", '=A2&" "&B2', "asha MWAKYUSA"],
                ["PROPER", '=PROPER("asha MWAKYUSA")', "Asha Mwakyusa"],
                ["UPPER / LOWER", '=UPPER("dar")', "DAR"],
                ["LEFT / RIGHT", '=LEFT("Arduino",3)', "Ard"],
                ["LEN", '=LEN("ESP32")', "5"],
                ["TRIM", '=TRIM("  Juma   Ally ")', "Juma Ally"],
              ],
            },
            {
              k: "p",
              t: l(
                'Alama & inaunganisha maandishi. Kumbuka kuweka nafasi " " katikati, vinginevyo utapata AshaMwakyusa.',
                'The & sign joins text. Remember to put a space " " in between, or you get AshaMwakyusa.',
              ),
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "C2: jina kamili kwa herufi sahihi (mf. Asha Mwakyusa) kwa kutumia PROPER na &. D2: herufi za mwanzo kwa herufi kubwa (AM). Nakili hadi mstari 4.",
              "C2: the full name with proper capitals (e.g. Asha Mwakyusa) using PROPER and &. D2: the initials in capitals (AM). Copy down to row 4.",
            ),
            cols: 5,
            rows: 6,
            cells: {
              A1: "First",
              B1: "Last",
              C1: "Full name",
              D1: "Initials",
              A2: "asha",
              B2: "MWAKYUSA",
              A3: "juma",
              B3: "ally",
              A4: "neema",
              B4: "kisanga",
            },
            checks: [
              {
                cell: "C2",
                value: "Asha Mwakyusa",
                formulaHas: [],
                label: l("C2 = Asha Mwakyusa", "C2 = Asha Mwakyusa"),
              },
              {
                cell: "C4",
                value: "Neema Kisanga",
                formulaHas: ["A4"],
                label: l("C4 = Neema Kisanga", "C4 = Neema Kisanga"),
              },
              {
                cell: "D2",
                value: "AM",
                formulaHas: ["LEFT("],
                label: l("D2 = AM kwa LEFT", "D2 = AM using LEFT"),
              },
              { cell: "D3", value: "JA", formulaHas: ["A3"], label: l("D3 = JA", "D3 = JA") },
            ],
            hint: l(
              'C2: =PROPER(A2&" "&B2). D2: =UPPER(LEFT(A2,1)&LEFT(B2,1)).',
              'C2: =PROPER(A2&" "&B2). D2: =UPPER(LEFT(A2,1)&LEFT(B2,1)).',
            ),
            solution: {
              C2: '=PROPER(A2&" "&B2)',
              C3: '=PROPER(A3&" "&B3)',
              C4: '=PROPER(A4&" "&B4)',
              D2: "=UPPER(LEFT(A2,1)&LEFT(B2,1))",
              D3: "=UPPER(LEFT(A3,1)&LEFT(B3,1))",
              D4: "=UPPER(LEFT(A4,1)&LEFT(B4,1))",
            },
          },
          quiz: [
            {
              q: l('=LEFT("SwiftTech",5) ni?', '=LEFT("SwiftTech",5) is?'),
              options: [
                l("Swift", "Swift"),
                l("Tech", "Tech"),
                l("SwiftT", "SwiftT"),
                l("hTech", "hTech"),
              ],
              answer: 0,
              why: l("Herufi 5 za mwanzo: S-w-i-f-t.", "The first 5 letters: S-w-i-f-t."),
            },
            {
              q: l(
                "Function ipi inaondoa nafasi za ziada?",
                "Which function removes extra spaces?",
              ),
              options: [l("CLEAN", "CLEAN"), l("TRIM", "TRIM"), l("LEN", "LEN"), l("MID", "MID")],
              answer: 1,
              why: l(
                "TRIM inaacha nafasi moja tu kati ya maneno.",
                "TRIM leaves single spaces between words.",
              ),
            },
            {
              q: l(
                "Alama ipi inaunganisha maandishi mawili?",
                "Which symbol joins two pieces of text?",
              ),
              options: [l("+", "+"), l("&", "&"), l("#", "#"), l("|", "|")],
              answer: 1,
              why: l(
                "& ni concatenation. + inajaribu kujumlisha namba.",
                "& is concatenation. + tries to add numbers.",
              ),
            },
          ],
        },
        {
          id: "excel-sort-charts",
          title: l("Kupanga, kuchuja na chati", "Sort, filter and charts"),
          minutes: 10,
          intro: l(
            "Ukishakuwa na data, unahitaji kuiona vizuri: kuipanga, kuchuja unachotaka, na kuchora chati.",
            "Once you have data you need to see it clearly: sort it, filter what you need, and chart it.",
          ),
          blocks: [
            { k: "h", t: l("Kupanga (Sort)", "Sorting") },
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "Chagua jedwali lote pamoja na vichwa vyake.",
                  "Select the whole table including headers.",
                ),
                l(
                  "Data → Sort. Chagua safu na mpangilio (A→Z au Z→A).",
                  "Data → Sort. Choose the column and order (A→Z or Z→A).",
                ),
                l(
                  "Usichague safu moja peke yake, vinginevyo majina na namba zitatengana.",
                  "Never select one column alone, or names and numbers will be separated.",
                ),
              ],
            },
            { k: "h", t: l("Kuchuja (Filter)", "Filtering") },
            {
              k: "p",
              t: l(
                "Ctrl + Shift + L inaweka vishale kwenye vichwa. Bofya kishale kuonyesha tu, mfano, mauzo ya Dar. Data nyingine haifutwi, inafichwa tu.",
                "Ctrl + Shift + L adds arrows to the headers. Click an arrow to show only, say, the Dar sales. Other data is hidden, not deleted.",
              ),
            },
            { k: "h", t: l("Chati", "Charts") },
            {
              k: "table",
              head: [l("Chati", "Chart"), l("Itumie kwa", "Use it for")],
              rows: [
                [
                  l("Column / Bar", "Column / Bar"),
                  l("Kulinganisha vitu (mauzo ya kila mkoa)", "Comparing items (sales per region)"),
                ],
                [
                  l("Line", "Line"),
                  l("Mwenendo kwa muda (kila mwezi)", "Trends over time (each month)"),
                ],
                [
                  l("Pie", "Pie"),
                  l("Sehemu za jumla, vipande vichache tu", "Parts of a whole, only a few slices"),
                ],
              ],
            },
            {
              k: "tip",
              t: l(
                "Chagua data kisha Alt + F1 inatengeneza chati papo hapo. Ctrl + T inageuza data kuwa Table yenye rangi na vichujio.",
                "Select data and press Alt + F1 for an instant chart. Ctrl + T turns data into a formatted Table with filters.",
              ),
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + Shift + L", l("Washa/zima vichujio", "Toggle filters")],
                ["Alt + F1", l("Chati ya haraka", "Quick chart")],
                ["Ctrl + T", l("Geuza kuwa Table", "Format as Table")],
                [
                  "View → Freeze Panes",
                  l("Funga vichwa visipotee unaposkroli", "Keep headers visible while scrolling"),
                ],
              ],
            },
          ],
          lab: {
            kind: "sheet",
            task: l(
              "Panga jedwali kwa Sales kutoka kubwa hadi ndogo: bofya A2, Shift + bofya B6 (ili safu B iwe hai), kisha bonyeza Z→A.",
              "Sort the table by Sales from largest to smallest: click A2, Shift + click B6 (so column B is active), then press Z→A.",
            ),
            cols: 3,
            rows: 7,
            cells: {
              A1: "Name",
              B1: "Sales",
              A2: "Asha",
              B2: "340",
              A3: "Juma",
              B3: "520",
              A4: "Neema",
              B4: "410",
              A5: "Baraka",
              B5: "290",
              A6: "Zawadi",
              B6: "600",
            },
            checks: [
              {
                cell: "A2",
                value: "Zawadi",
                label: l("Wa kwanza ni Zawadi (600)", "First is Zawadi (600)"),
              },
              { cell: "B3", value: 520, label: l("Wa pili ni Juma (520)", "Second is Juma (520)") },
              {
                cell: "A6",
                value: "Baraka",
                label: l("Wa mwisho ni Baraka (290)", "Last is Baraka (290)"),
              },
            ],
            hint: l(
              "Lazima uchague A na B pamoja, ili jina libaki na mauzo yake.",
              "Select A and B together so each name stays with its sales.",
            ),
            solution: {
              A2: "Zawadi",
              B2: "600",
              A3: "Juma",
              B3: "520",
              A4: "Neema",
              B4: "410",
              A5: "Asha",
              B5: "340",
              A6: "Baraka",
              B6: "290",
            },
          },
          quiz: [
            {
              q: l(
                "Chati ipi inafaa kuonyesha mauzo ya kila mwezi kwa mwaka mzima?",
                "Which chart best shows monthly sales over a year?",
              ),
              options: [
                l("Pie", "Pie"),
                l("Line", "Line"),
                l("Doughnut", "Doughnut"),
                l("Hakuna", "None"),
              ],
              answer: 1,
              why: l("Line inaonyesha mwenendo kwa muda.", "A line chart shows a trend over time."),
            },
            {
              q: l(
                "Kuchuja (Filter) kunafanya nini kwa data isiyoonekana?",
                "What does a filter do to the rows you don't see?",
              ),
              options: [
                l("Inaifuta", "Deletes them"),
                l("Inaificha tu", "Only hides them"),
                l("Inaihamisha", "Moves them"),
                l("Inaipanga", "Sorts them"),
              ],
              answer: 1,
              why: l(
                "Ukiondoa kichujio, data yote inarudi.",
                "Clear the filter and all the data comes back.",
              ),
            },
            {
              q: l(
                "Kwa nini usipange safu moja peke yake?",
                "Why should you not sort one column on its own?",
              ),
              options: [
                l("Ni polepole", "It's slow"),
                l(
                  "Mistari itachanganyika, jina na namba vitatengana",
                  "Rows get mixed: names separate from their numbers",
                ),
                l("Inafuta vichwa", "It deletes headers"),
                l("Haiwezekani", "It's impossible"),
              ],
              answer: 1,
              why: l("Mstari mzima lazima usogee pamoja.", "The whole row must move together."),
            },
          ],
        },
      ],
    },
    excelIntermediate,
    excelAdvanced,
  ],
};
