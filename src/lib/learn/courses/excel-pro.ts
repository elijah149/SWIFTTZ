import { l, type Chapter } from "@/lib/learn/types";

const SALES = {
  A1: "Region",
  B1: "Rep",
  C1: "Product",
  D1: "Amount",
  A2: "Dar",
  B2: "Asha",
  C2: "Arduino",
  D2: "120000",
  A3: "Arusha",
  B3: "Juma",
  C3: "ESP32",
  D3: "80000",
  A4: "Dar",
  B4: "Neema",
  C4: "Sensor",
  D4: "45000",
  A5: "Mwanza",
  B5: "Asha",
  C5: "Arduino",
  D5: "60000",
  A6: "Dar",
  B6: "Juma",
  C6: "ESP32",
  D6: "30000",
  A7: "Arusha",
  B7: "Neema",
  C7: "Arduino",
  D7: "95000",
  A8: "Mwanza",
  B8: "Juma",
  C8: "Sensor",
  D8: "25000",
  A9: "Dar",
  B9: "Asha",
  C9: "ESP32",
  D9: "70000",
};

export const excelIntermediate: Chapter = {
  title: l("Ngazi ya kati: kupanga na kuchambua", "Intermediate: format and analyse"),
  level: "intermediate",
  lessons: [
    {
      id: "excel-number-format",
      title: l("Muundo wa namba, sarafu na tarehe", "Number, currency and date formats"),
      minutes: 9,
      intro: l(
        "Muundo (format) unabadilisha jinsi namba inavyoonekana, si thamani yake. 0.18 inaweza kuonekana kama 18%, na 45000 kama TSh 45,000.",
        "A format changes how a number looks, not its value. 0.18 can appear as 18%, and 45000 as TSh 45,000.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Muundo", "Format"), l("Thamani", "Value"), l("Inaonekana", "Shows as")],
          rows: [
            ["#,##0", "1250000", "1,250,000"],
            ["#,##0.00", "1250.5", "1,250.50"],
            ["0%", "0.18", "18%"],
            ['"TSh "#,##0', "45000", "TSh 45,000"],
            ["dd/mm/yyyy", "46371", "15/12/2026"],
            ["dddd, d mmmm", "46371", "Tuesday, 15 December"],
          ],
        },
        {
          k: "list",
          items: [
            l(
              "Home → Number: chagua Number, Currency, Accounting, Percentage, Date.",
              "Home → Number: choose Number, Currency, Accounting, Percentage, Date.",
            ),
            l(
              'Ctrl + 1 inafungua Format Cells → Custom, unapoweza kuandika muundo wako, mf. "TSh "#,##0.',
              'Ctrl + 1 opens Format Cells → Custom, where you can type your own format, e.g. "TSh "#,##0.',
            ),
            l(
              "Increase/Decrease Decimal inaongeza au kupunguza desimali bila kubadilisha thamani halisi.",
              "Increase/Decrease Decimal adds or removes decimals without changing the real value.",
            ),
            l(
              "Tarehe ndani ya Excel ni namba: 1 = 1/1/1900. Ndiyo maana =B2-A2 inatoa idadi ya siku.",
              "A date in Excel is a number: 1 = 1/1/1900. That's why =B2-A2 gives the number of days.",
            ),
          ],
        },
        {
          k: "warn",
          t: l(
            "Muundo hauzungushi namba (round). 2.345 ikionyeshwa kama 2.35 bado ni 2.345 kwenye hesabu. Ukitaka kuzungusha kweli, tumia =ROUND().",
            "Formatting does not round. 2.345 shown as 2.35 is still 2.345 in calculations. To really round, use =ROUND().",
          ),
        },
        {
          k: "keys",
          rows: [
            ["Ctrl + 1", l("Format Cells", "Format Cells")],
            ["Ctrl + Shift + %", l("Asilimia", "Percent")],
            [
              "Ctrl + Shift + !",
              l("Namba yenye koma, desimali 2", "Number with commas, 2 decimals"),
            ],
            ["Ctrl + Shift + #", l("Tarehe", "Date")],
            ["Ctrl + ;", l("Weka tarehe ya leo", "Insert today's date")],
          ],
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Chagua C2:C6 uweke muundo wa TSh, D2:D6 uweke asilimia (%), na E2:E6 uweke tarehe (dd/mm/yyyy). Tumia kitufe cha Muundo wa namba.",
          "Select C2:C6 and apply the TSh format, D2:D6 as percent (%), and E2:E6 as date (dd/mm/yyyy). Use the Number format button.",
        ),
        cols: 6,
        rows: 7,
        tools: ["format"],
        cells: {
          A1: "Item",
          C1: "Price",
          D1: "Discount",
          E1: "Delivery",
          A2: "Arduino Uno",
          C2: "25000",
          D2: "0.1",
          E2: "46371",
          A3: "ESP32",
          C3: "18000",
          D3: "0.05",
          E3: "46374",
          A4: "Breadboard",
          C4: "4500",
          D4: "0",
          E4: "46378",
          A5: "Servo SG90",
          C5: "6000",
          D5: "0.15",
          E5: "46380",
          A6: "Multimeter",
          C6: "38000",
          D6: "0.2",
          E6: "46385",
        },
        checks: [
          {
            feature: "format",
            range: "C2:C6",
            kind: "currency",
            label: l("C2:C6 ni TSh", "C2:C6 shows TSh"),
          },
          {
            feature: "format",
            range: "D2:D6",
            kind: "percent",
            label: l("D2:D6 ni asilimia", "D2:D6 shows percent"),
          },
          {
            feature: "format",
            range: "E2:E6",
            kind: "date",
            label: l("E2:E6 ni tarehe", "E2:E6 shows dates"),
          },
        ],
        hint: l(
          'Bofya C2, Shift + bofya C6, bofya "Muundo wa namba", kisha TSh.',
          'Click C2, Shift + click C6, click "Number format", then TSh.',
        ),
        solution: {},
      },
      quiz: [
        {
          q: l(
            "Ukiweka muundo wa 0.00 kwenye 3.14159, thamani inayotumika kwenye hesabu ni?",
            "If you format 3.14159 as 0.00, which value is used in calculations?",
          ),
          options: [
            l("3.14", "3.14"),
            l("3.14159", "3.14159"),
            l("3", "3"),
            l("Inategemea", "It depends"),
          ],
          answer: 1,
          why: l(
            "Muundo ni mwonekano tu. Tumia ROUND kubadilisha thamani.",
            "Formatting is only appearance. Use ROUND to change the value.",
          ),
        },
        {
          q: l("Njia ya mkato ya Format Cells ni?", "The Format Cells shortcut is?"),
          options: [
            l("Ctrl + F", "Ctrl + F"),
            l("Ctrl + 1", "Ctrl + 1"),
            l("Alt + F1", "Alt + F1"),
            l("F4", "F4"),
          ],
          answer: 1,
          why: l(
            "Ctrl + 1 inafungua dirisha lote la mipangilio.",
            "Ctrl + 1 opens the full formatting dialog.",
          ),
        },
        {
          q: l(
            "Kwa nini =B2-A2 (tarehe mbili) inatoa namba?",
            "Why does =B2-A2 (two dates) return a number?",
          ),
          options: [
            l("Ni kosa", "It's a bug"),
            l("Tarehe zimehifadhiwa kama namba za siku", "Dates are stored as day numbers"),
            l("Inahesabu masaa", "It counts hours"),
            l("Lazima utumie DATE", "You must use DATE"),
          ],
          answer: 1,
          why: l(
            "Kila tarehe ni namba ya siku tangu 1900.",
            "Each date is a count of days since 1900.",
          ),
        },
      ],
    },
    {
      id: "excel-conditional",
      title: l("Conditional Formatting", "Conditional Formatting"),
      minutes: 9,
      intro: l(
        "Conditional Formatting inapaka rangi visanduku vinavyotimiza sharti, ili tatizo au mafanikio yaonekane kwa jicho moja.",
        "Conditional Formatting colours the cells that meet a rule, so problems and wins stand out at a glance.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Aina", "Type"), l("Mfano wa matumizi", "Example use")],
          rows: [
            [
              l("Highlight Cells Rules", "Highlight Cells Rules"),
              l(
                "Mauzo > 100,000 kwa kijani; madeni < 0 kwa nyekundu",
                "Sales > 100,000 green; balances < 0 red",
              ),
            ],
            [
              l("Top/Bottom Rules", "Top/Bottom Rules"),
              l("Wanafunzi 10 bora, 10% ya chini", "Top 10 students, bottom 10%"),
            ],
            [
              l("Data Bars", "Data Bars"),
              l("Mistari ndani ya kisanduku inayoonyesha ukubwa", "In-cell bars that show size"),
            ],
            [
              l("Color Scales", "Color Scales"),
              l("Ramani ya joto: kijani hadi nyekundu", "Heat map: green to red"),
            ],
            [
              l("Icon Sets", "Icon Sets"),
              l("Mishale ↑ → ↓ au taa za trafiki", "Arrows ↑ → ↓ or traffic lights"),
            ],
          ],
        },
        { k: "h", t: l("Kanuni kwa fomula (ngazi ya juu)", "Formula-based rules (advanced)") },
        {
          k: "p",
          t: l(
            'Home → Conditional Formatting → New Rule → Use a formula. Mfano: kupaka MSTARI MZIMA wa mauzo ya Dar, chagua A2:D9 kisha andika =$A2="Dar". Alama $ kabla ya A inafunga safu ili kila kisanduku cha mstari kiangalie safu A.',
            'Home → Conditional Formatting → New Rule → Use a formula. Example: to colour the WHOLE row for Dar sales, select A2:D9 and type =$A2="Dar". The $ before A locks the column so every cell in the row checks column A.',
          ),
        },
        {
          k: "code",
          code: '=$A2="Dar"',
          t: l("Paka mstari mzima wa Dar", "Colour the whole Dar row"),
        },
        {
          k: "code",
          code: "=$E2<TODAY()",
          t: l("Paka kazi zilizopitwa na tarehe", "Colour overdue tasks"),
        },
        {
          k: "tip",
          t: l(
            "Manage Rules inaonyesha kanuni zote za sheet. Kanuni ya juu inatumika kwanza; tumia mishale kupanga.",
            "Manage Rules lists every rule on the sheet. The top rule wins first; use the arrows to reorder.",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Chagua D2:D9 na uweke Conditional Formatting inayopaka mauzo yaliyo kubwa kuliko 70000.",
          "Select D2:D9 and add Conditional Formatting that highlights sales greater than 70000.",
        ),
        cols: 5,
        rows: 10,
        tools: ["cf"],
        formats: { "D2:D9": "#,##0" },
        cells: SALES,
        checks: [
          {
            feature: "cf",
            range: "D2:D9",
            op: ">",
            value: 70000,
            label: l("Kanuni: D2:D9 > 70000", "Rule: D2:D9 > 70000"),
          },
        ],
        hint: l(
          'Chagua D2:D9, bofya Conditional, chagua "Kubwa kuliko", andika 70000, Weka kanuni.',
          'Select D2:D9, click Conditional, choose "Greater than", type 70000, Add rule.',
        ),
        solution: {},
      },
      quiz: [
        {
          q: l(
            "Kuonyesha ramani ya joto (kijani hadi nyekundu) unatumia?",
            "To show a heat map (green to red) you use?",
          ),
          options: [
            l("Data Bars", "Data Bars"),
            l("Color Scales", "Color Scales"),
            l("Icon Sets", "Icon Sets"),
            l("Borders", "Borders"),
          ],
          answer: 1,
          why: l(
            "Color Scales zinabadilisha rangi kulingana na ukubwa.",
            "Color Scales shift colour with the value.",
          ),
        },
        {
          q: l(
            'Kwenye kanuni =$A2="Dar" kwa A2:D9, $ inafanya nini?',
            'In the rule =$A2="Dar" applied to A2:D9, what does $ do?',
          ),
          options: [
            l("Inafunga mstari", "Locks the row"),
            l(
              "Inafunga safu A ili mstari mzima uangalie A",
              "Locks column A so the whole row checks A",
            ),
            l("Inaonyesha sarafu", "Shows currency"),
            l("Hakuna", "Nothing"),
          ],
          answer: 1,
          why: l("Safu imefungwa, mstari unasogea.", "The column is locked, the row moves."),
        },
        {
          q: l(
            "Kanuni kadhaa zikigongana, ipi inatumika?",
            "When several rules clash, which applies?",
          ),
          options: [
            l("Ya mwisho kuundwa", "The newest"),
            l("Ya juu kwenye Manage Rules", "The top one in Manage Rules"),
            l("Zote zinachanganyika", "All mix"),
            l("Hakuna", "None"),
          ],
          answer: 1,
          why: l(
            "Mpangilio kwenye Manage Rules ndio kipaumbele.",
            "The order in Manage Rules is the priority.",
          ),
        },
      ],
    },
    {
      id: "excel-validation",
      title: l("Data Validation na orodha za kuchagua", "Data Validation and drop-down lists"),
      minutes: 8,
      intro: l(
        "Data Validation inazuia makosa ya kuingiza data: mtu anachagua kutoka orodha au anaruhusiwa namba za kiwango fulani tu.",
        "Data Validation prevents data-entry mistakes: people pick from a list or may only type numbers in a set range.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l("Chagua visanduku (mf. A2:A100).", "Select the cells (e.g. A2:A100)."),
            l("Data → Data Validation → Allow: List.", "Data → Data Validation → Allow: List."),
            l(
              "Source: andika Dar,Arusha,Mwanza au chagua range yenye orodha.",
              "Source: type Dar,Arusha,Mwanza or select a range that holds the list.",
            ),
            l(
              "Input Message: maelekezo yanayoonekana mtu akibofya kisanduku.",
              "Input Message: guidance shown when someone clicks the cell.",
            ),
            l(
              "Error Alert: ujumbe mtu akiandika kitu kisichoruhusiwa.",
              "Error Alert: the message when someone types something not allowed.",
            ),
          ],
        },
        {
          k: "table",
          head: [l("Allow", "Allow"), l("Mfano", "Example")],
          rows: [
            ["Whole number", l("Umri kati ya 15 na 60", "Age between 15 and 60")],
            ["Decimal", l("Alama 0.0 hadi 100.0", "Marks 0.0 to 100.0")],
            ["Date", l("Tarehe ndani ya 2026 tu", "Dates in 2026 only")],
            [
              "Text length",
              l("Namba ya simu herufi 10 hasa", "Phone number exactly 10 characters"),
            ],
            ["Custom", "=COUNTIF($A:$A,A2)=1 " + "(no duplicates)"],
          ],
        },
        {
          k: "tip",
          t: l(
            'Weka orodha ya chaguo kwenye sheet tofauti (mf. "Lists") na uipe jina (Formulas → Define Name). Ukiongeza mkoa mpya, dropdown zote zinasasishwa.',
            'Keep option lists on a separate sheet (e.g. "Lists") and give them a name (Formulas → Define Name). Add a new region and every drop-down updates.',
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          'Weka orodha ya kuchagua (Data Validation → List) kwenye A2:A9 yenye Dar, Arusha, Mwanza. Kisha jaribu kuandika "Dodoma" kwenye A2 uone inavyokataliwa.',
          'Add a drop-down (Data Validation → List) to A2:A9 with Dar, Arusha, Mwanza. Then try typing "Dodoma" in A2 and watch it get rejected.',
        ),
        cols: 5,
        rows: 10,
        tools: ["dv"],
        formats: { "D2:D9": "#,##0" },
        cells: SALES,
        checks: [
          {
            feature: "dv",
            range: "A2:A9",
            list: ["Dar", "Arusha", "Mwanza"],
            label: l("A2:A9 ina orodha ya mikoa 3", "A2:A9 has the 3-region list"),
          },
        ],
        hint: l(
          "Chagua A2:A9, bofya Validation, andika: Dar, Arusha, Mwanza, kisha Weka orodha.",
          "Select A2:A9, click Validation, type: Dar, Arusha, Mwanza, then Set list.",
        ),
        solution: {},
      },
      quiz: [
        {
          q: l(
            "Kuzuia umri usio kati ya 15 na 60 unatumia Allow ipi?",
            "To block ages outside 15–60 you use which Allow?",
          ),
          options: [
            l("List", "List"),
            l("Whole number", "Whole number"),
            l("Text length", "Text length"),
            l("Date", "Date"),
          ],
          answer: 1,
          why: l("Whole number between 15 and 60.", "Whole number between 15 and 60."),
        },
        {
          q: l(
            "Ujumbe unaoonekana mtu akiandika data isiyoruhusiwa ni?",
            "The message shown when someone enters invalid data is the?",
          ),
          options: [
            l("Input Message", "Input Message"),
            l("Error Alert", "Error Alert"),
            l("Comment", "Comment"),
            l("Tooltip", "Tooltip"),
          ],
          answer: 1,
          why: l(
            "Input Message ni maelekezo kabla; Error Alert ni onyo baada.",
            "Input Message guides before; Error Alert warns after.",
          ),
        },
        {
          q: l(
            "Faida ya kuweka orodha kwenye range yenye jina ni?",
            "The benefit of keeping the list in a named range is?",
          ),
          options: [
            l("Inaonekana vizuri", "Looks nicer"),
            l(
              "Ukiongeza chaguo, dropdown zote zinasasishwa",
              "Adding an option updates every drop-down",
            ),
            l("Inafuta data", "Deletes data"),
            l("Hakuna", "None"),
          ],
          answer: 1,
          why: l("Chanzo kimoja, sehemu nyingi.", "One source, many places."),
        },
      ],
    },
    {
      id: "excel-tables",
      title: l("Excel Tables, Filter na Freeze Panes", "Excel Tables, Filter and Freeze Panes"),
      minutes: 8,
      intro: l(
        "Kugeuza data kuwa Table (Ctrl + T) ni hatua moja yenye faida nyingi: rangi, vichujio, fomula zinazojinakili, na range inayokua yenyewe.",
        "Turning data into a Table (Ctrl + T) is one step with many benefits: styling, filters, self-copying formulas, and a range that grows by itself.",
      ),
      blocks: [
        {
          k: "list",
          items: [
            l(
              "Ukiandika fomula kwenye safu moja ya Table, inajaza mistari yote yenyewe (calculated column).",
              "Type a formula in one Table column and it fills every row (calculated column).",
            ),
            l(
              "Ukiongeza mstari mpya chini, Table inapanuka. Chati na PivotTable zinazotumia Table zinasasishwa.",
              "Add a row below and the Table expands. Charts and PivotTables built on it update.",
            ),
            l(
              "Total Row (Table Design) inaongeza jumla, wastani au idadi kwa kubofya.",
              "Total Row (Table Design) adds sum, average or count with a click.",
            ),
            l(
              "Slicers (Table Design → Insert Slicer) ni vitufe vya kuchuja vinavyopendeza kwenye dashboard.",
              "Slicers (Table Design → Insert Slicer) are friendly filter buttons for dashboards.",
            ),
          ],
        },
        { k: "h", t: l("Structured references", "Structured references") },
        {
          k: "code",
          code: "=SUM(Sales[Amount])",
          t: l(
            "Jumla ya safu Amount kwenye Table iitwayo Sales",
            "Sum of the Amount column in a Table named Sales",
          ),
        },
        {
          k: "code",
          code: "=[@Qty]*[@Price]",
          t: l("Qty × Price ya mstari huu", "Qty × Price for this row"),
        },
        {
          k: "p",
          t: l(
            "Majina haya yanasomeka kuliko D2:D500 na hayavunjiki Table ikikua. Ipe Table jina lenye maana kwenye Table Design → Table Name.",
            "These names read better than D2:D500 and don't break when the Table grows. Give the Table a meaningful name in Table Design → Table Name.",
          ),
        },
        { k: "h", t: l("Freeze Panes", "Freeze Panes") },
        {
          k: "p",
          t: l(
            "View → Freeze Panes → Freeze Top Row inafanya vichwa vionekane hata ukishuka mstari wa 2,000. Freeze Panes (ukichagua B2) inafunga safu A na mstari 1 pamoja.",
            "View → Freeze Panes → Freeze Top Row keeps headers visible even at row 2,000. Freeze Panes (with B2 selected) locks column A and row 1 together.",
          ),
        },
        {
          k: "keys",
          rows: [
            ["Ctrl + T", l("Tengeneza Table", "Create a Table")],
            ["Ctrl + Shift + L", l("Washa/zima vichujio", "Toggle filters")],
            ["Alt + ↓", l("Fungua kichujio cha safu", "Open the column filter")],
            [
              "Ctrl + Space / Shift + Space",
              l("Chagua safu / mstari mzima", "Select whole column / row"),
            ],
          ],
        },
      ],
      quiz: [
        {
          q: l(
            "Faida kubwa ya Table ikilinganishwa na range ya kawaida ni?",
            "The big advantage of a Table over a plain range is?",
          ),
          options: [
            l("Inafunga faili", "It locks the file"),
            l(
              "Inakua yenyewe na fomula zinajinakili",
              "It grows by itself and formulas copy themselves",
            ),
            l("Inaondoa fomula", "It removes formulas"),
            l("Haina faida", "No advantage"),
          ],
          answer: 1,
          why: l(
            "Data mpya inaingia kwenye hesabu bila kubadilisha range.",
            "New data joins calculations without editing ranges.",
          ),
        },
        {
          q: l("[@Price] inamaanisha?", "[@Price] means?"),
          options: [
            l("Safu nzima ya Price", "The whole Price column"),
            l("Price ya mstari huu", "Price on this row"),
            l("Jina la sheet", "Sheet name"),
            l("Kosa", "An error"),
          ],
          answer: 1,
          why: l("@ = mstari wa sasa.", "@ = the current row."),
        },
        {
          q: l(
            "Kuacha mstari wa vichwa uonekane ukiskroli chini unatumia?",
            "To keep the header row visible while scrolling you use?",
          ),
          options: [
            l("Split", "Split"),
            l("Freeze Top Row", "Freeze Top Row"),
            l("Hide", "Hide"),
            l("Group", "Group"),
          ],
          answer: 1,
          why: l("View → Freeze Panes → Freeze Top Row.", "View → Freeze Panes → Freeze Top Row."),
        },
      ],
    },
    {
      id: "excel-dates",
      title: l("Tarehe na muda kwa fomula", "Dates and time with formulas"),
      minutes: 10,
      intro: l(
        "Mishahara, mikopo, likizo na tarehe za mwisho zote ni hesabu za tarehe. Functions hizi zinakuokolea kuhesabu kalenda kwa vidole.",
        "Payroll, loans, leave and deadlines are all date maths. These functions save you counting on a calendar.",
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
            [
              "TODAY()",
              l("Tarehe ya leo (inajisasisha)", "Today's date (updates itself)"),
              "=TODAY()",
            ],
            ["DATE(y,m,d)", l("Inaunda tarehe", "Builds a date"), "=DATE(2026,12,15)"],
            ["YEAR / MONTH / DAY", l("Sehemu za tarehe", "Parts of a date"), "=MONTH(A2)"],
            [
              "DATEDIF",
              l(
                'Tofauti kwa miaka "Y", miezi "M", siku "D"',
                'Difference in years "Y", months "M", days "D"',
              ),
              '=DATEDIF(B2,TODAY(),"Y")',
            ],
            [
              "EOMONTH",
              l("Mwisho wa mwezi, miezi n mbele", "End of month, n months ahead"),
              "=EOMONTH(A2,0)",
            ],
            [
              "EDATE",
              l("Tarehe ile ile, miezi n mbele", "Same day, n months ahead"),
              "=EDATE(A2,3)",
            ],
            [
              "NETWORKDAYS",
              l(
                "Siku za kazi (bila Jumamosi/Jumapili/sikukuu)",
                "Working days (no weekends/holidays)",
              ),
              "=NETWORKDAYS(A2,B2,H2:H10)",
            ],
            [
              "WORKDAY",
              l("Tarehe baada ya siku n za kazi", "Date after n working days"),
              "=WORKDAY(A2,10)",
            ],
            ["WEEKDAY / TEXT", l("Siku ya wiki", "Day of the week"), '=TEXT(A2,"dddd")'],
          ],
        },
        {
          k: "tip",
          t: l(
            "Weka sikukuu za Tanzania (Muungano 26/4, Saba Saba 7/7, Nane Nane 8/8, Uhuru 9/12, Krismasi 25/12…) kwenye orodha, kisha ipe NETWORKDAYS kama hoja ya tatu.",
            "Put Tanzanian public holidays (Union Day 26/4, Saba Saba 7/7, Nane Nane 8/8, Independence 9/12, Christmas 25/12…) in a list and pass it to NETWORKDAYS as the third argument.",
          ),
        },
        {
          k: "warn",
          t: l(
            "TODAY() inabadilika kila siku. Kwa ripoti ya tarehe maalum, andika tarehe kwenye kisanduku badala yake.",
            "TODAY() changes every day. For a report fixed to a date, type that date in a cell instead.",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          'C2: miaka kamili ya kazi kutoka B2 hadi 31/12/2026 (DATEDIF "Y"). D2: tarehe ya mwisho wa mwezi wa B2 (EOMONTH). E2: siku za kazi kati ya B2 na 31/12/2026 (NETWORKDAYS). Nakili hadi mstari 4.',
          'C2: full years worked from B2 to 31/12/2026 (DATEDIF "Y"). D2: the end of B2\'s month (EOMONTH). E2: working days between B2 and 31/12/2026 (NETWORKDAYS). Copy down to row 4.',
        ),
        cols: 7,
        rows: 6,
        formats: { "D2:D4": "dd/mm/yyyy" },
        cells: {
          A1: "Staff",
          B1: "Start",
          C1: "Years",
          D1: "Month end",
          E1: "Workdays",
          G1: "Report date",
          G2: "31/12/2026",
          A2: "Asha",
          B2: "15/03/2021",
          A3: "Juma",
          B3: "01/12/2026",
          A4: "Neema",
          B4: "10/07/2019",
        },
        checks: [
          {
            cell: "C2",
            value: 5,
            formulaHas: ["DATEDIF("],
            label: l("C2 = miaka 5", "C2 = 5 years"),
          },
          {
            cell: "C4",
            value: 7,
            formulaHas: ["DATEDIF("],
            label: l("C4 = miaka 7", "C4 = 7 years"),
          },
          {
            cell: "D2",
            value: 44286,
            formulaHas: ["EOMONTH("],
            label: l("D2 = 31/03/2021", "D2 = 31/03/2021"),
          },
          {
            cell: "E3",
            value: 23,
            formulaHas: ["NETWORKDAYS("],
            label: l("E3 = siku 23 za kazi", "E3 = 23 working days"),
          },
        ],
        hint: l(
          'C2: =DATEDIF(B2,$G$2,"Y"). D2: =EOMONTH(B2,0). E2: =NETWORKDAYS(B2,$G$2).',
          'C2: =DATEDIF(B2,$G$2,"Y"). D2: =EOMONTH(B2,0). E2: =NETWORKDAYS(B2,$G$2).',
        ),
        solution: {
          C2: '=DATEDIF(B2,$G$2,"Y")',
          C3: '=DATEDIF(B3,$G$2,"Y")',
          C4: '=DATEDIF(B4,$G$2,"Y")',
          D2: "=EOMONTH(B2,0)",
          D3: "=EOMONTH(B3,0)",
          D4: "=EOMONTH(B4,0)",
          E2: "=NETWORKDAYS(B2,$G$2)",
          E3: "=NETWORKDAYS(B3,$G$2)",
          E4: "=NETWORKDAYS(B4,$G$2)",
        },
      },
      quiz: [
        {
          q: l('=EOMONTH("15/02/2026",0) inatoa?', '=EOMONTH("15/02/2026",0) returns?'),
          options: [
            l("28/02/2026", "28/02/2026"),
            l("01/03/2026", "01/03/2026"),
            l("15/03/2026", "15/03/2026"),
            l("31/01/2026", "31/01/2026"),
          ],
          answer: 0,
          why: l(
            "Mwisho wa Februari 2026 (si mwaka mrefu).",
            "The end of February 2026 (not a leap year).",
          ),
        },
        {
          q: l(
            "Kuhesabu siku za kazi bila Jumamosi na Jumapili unatumia?",
            "To count working days excluding weekends you use?",
          ),
          options: [
            l("DAYS", "DAYS"),
            l("NETWORKDAYS", "NETWORKDAYS"),
            l("DATEDIF", "DATEDIF"),
            l("EDATE", "EDATE"),
          ],
          answer: 1,
          why: l(
            "NETWORKDAYS pia inakubali orodha ya sikukuu.",
            "NETWORKDAYS also accepts a holiday list.",
          ),
        },
        {
          q: l(
            "Umri kwa miaka kamili kutoka B2 (tarehe ya kuzaliwa)?",
            "Age in full years from B2 (birth date)?",
          ),
          options: [
            l('=DATEDIF(B2,TODAY(),"Y")', '=DATEDIF(B2,TODAY(),"Y")'),
            l("=TODAY()-B2", "=TODAY()-B2"),
            l("=YEAR(B2)", "=YEAR(B2)"),
            l('=DATEDIF(TODAY(),B2,"Y")', '=DATEDIF(TODAY(),B2,"Y")'),
          ],
          answer: 0,
          why: l(
            'Tarehe ya mwanzo kwanza, kisha ya mwisho, kisha "Y".',
            'Start date first, then end date, then "Y".',
          ),
        },
      ],
    },
    {
      id: "excel-logic-pro",
      title: l("IF ndani ya IF, IFS, AND/OR na SWITCH", "Nested IF, IFS, AND/OR and SWITCH"),
      minutes: 10,
      intro: l(
        "Maamuzi halisi yana ngazi nyingi: gredi A hadi F, kamisheni kwa viwango, au ada kwa aina ya mteja.",
        "Real decisions have many levels: grades A to F, tiered commission, or fees by customer type.",
      ),
      blocks: [
        {
          k: "code",
          code: '=IF(B2>=80,"A",IF(B2>=65,"B",IF(B2>=50,"C","F")))',
          t: l("IF ndani ya IF (njia ya zamani)", "Nested IF (the older way)"),
        },
        {
          k: "code",
          code: '=IFS(B2>=80,"A",B2>=65,"B",B2>=50,"C",TRUE,"F")',
          t: l(
            'IFS: rahisi kusoma. TRUE mwishoni = "vinginevyo"',
            'IFS: easier to read. TRUE at the end = "otherwise"',
          ),
        },
        {
          k: "code",
          code: '=SWITCH(C2,"Dar",5000,"Arusha",8000,12000)',
          t: l(
            "SWITCH: thamani moja dhidi ya chaguo nyingi",
            "SWITCH: one value against many options",
          ),
        },
        {
          k: "code",
          code: '=IF(AND(B2>=50,C2>=75%),"Qualified","No")',
          t: l("AND: masharti yote", "AND: all conditions"),
        },
        {
          k: "code",
          code: '=IF(OR(D2="VIP",E2>1000000),"Discount","")',
          t: l("OR: sharti lolote", "OR: any condition"),
        },
        {
          k: "list",
          items: [
            l(
              "Panga masharti kutoka juu kwenda chini. IFS inasimama kwenye la kwanza lililo kweli.",
              "Order conditions from highest to lowest. IFS stops at the first true one.",
            ),
            l(
              "Badala ya IF 10 ndani ya nyingine, tumia jedwali la viwango na XLOOKUP/VLOOKUP ya takriban (TRUE).",
              "Instead of 10 nested IFs, use a rate table with an approximate XLOOKUP/VLOOKUP (TRUE).",
            ),
            l(
              'IFERROR(fomula, "") inaficha makosa kama #N/A au #DIV/0!. Itumie kwa uangalifu, isije ikaficha kosa halisi.',
              'IFERROR(formula, "") hides errors such as #N/A or #DIV/0!. Use it carefully so it doesn\'t hide real mistakes.',
            ),
          ],
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          'C2: gredi kwa IFS (80+ A, 65+ B, 50+ C, vinginevyo F). D2: "Scholarship" kama alama ni 80+ NA mahudhurio (E) ni 90%+, vinginevyo "-". Nakili hadi mstari 6.',
          'C2: grade with IFS (80+ A, 65+ B, 50+ C, otherwise F). D2: "Scholarship" if score is 80+ AND attendance (E) is 90%+, otherwise "-". Copy down to row 6.',
        ),
        cols: 6,
        rows: 7,
        formats: { "E2:E6": "0%" },
        cells: {
          A1: "Student",
          B1: "Score",
          C1: "Grade",
          D1: "Award",
          E1: "Attendance",
          A2: "Asha",
          B2: "86",
          E2: "0.95",
          A3: "Juma",
          B3: "71",
          E3: "0.98",
          A4: "Neema",
          B4: "52",
          E4: "0.8",
          A5: "Baraka",
          B5: "38",
          E5: "0.7",
          A6: "Zawadi",
          B6: "91",
          E6: "0.85",
        },
        checks: [
          {
            cell: "C2",
            value: "A",
            formulaHas: ["IFS("],
            label: l("C2 = A kwa IFS", "C2 = A using IFS"),
          },
          { cell: "C3", value: "B", label: l("C3 = B", "C3 = B") },
          { cell: "C5", value: "F", label: l("C5 = F", "C5 = F") },
          {
            cell: "D2",
            value: "Scholarship",
            formulaHas: ["AND("],
            label: l("D2 = Scholarship (AND)", "D2 = Scholarship (AND)"),
          },
          {
            cell: "D6",
            value: "-",
            formulaHas: ["AND("],
            label: l("D6 = - (mahudhurio 85%)", "D6 = - (85% attendance)"),
          },
        ],
        hint: l(
          'C2: =IFS(B2>=80,"A",B2>=65,"B",B2>=50,"C",TRUE,"F"). D2: =IF(AND(B2>=80,E2>=0.9),"Scholarship","-").',
          'C2: =IFS(B2>=80,"A",B2>=65,"B",B2>=50,"C",TRUE,"F"). D2: =IF(AND(B2>=80,E2>=0.9),"Scholarship","-").',
        ),
        solution: Object.fromEntries(
          [2, 3, 4, 5, 6].flatMap((r) => [
            [`C${r}`, `=IFS(B${r}>=80,"A",B${r}>=65,"B",B${r}>=50,"C",TRUE,"F")`],
            [`D${r}`, `=IF(AND(B${r}>=80,E${r}>=0.9),"Scholarship","-")`],
          ]),
        ),
      },
      quiz: [
        {
          q: l(
            "Kwenye IFS, TRUE kama sharti la mwisho inamaanisha?",
            "In IFS, TRUE as the last condition means?",
          ),
          options: [
            l("Kosa", "Error"),
            l("Vinginevyo (kama yote yameshindwa)", "Otherwise (if all else fails)"),
            l("Rudia", "Repeat"),
            l("Ndiyo kwa yote", "Yes to all"),
          ],
          answer: 1,
          why: l(
            "TRUE daima ni kweli, kwa hiyo inakamata kilichobaki.",
            "TRUE is always true, so it catches whatever is left.",
          ),
        },
        {
          q: l('=IF(OR(5>10,3<4),"X","Y") ni?', '=IF(OR(5>10,3<4),"X","Y") is?'),
          options: [l("X", "X"), l("Y", "Y"), l("FALSE", "FALSE"), l("#VALUE!", "#VALUE!")],
          answer: 0,
          why: l(
            "OR inahitaji sharti moja tu kuwa kweli: 3<4.",
            "OR needs just one true condition: 3<4.",
          ),
        },
        {
          q: l(
            "Badala ya IF 12 ndani ya nyingine kwa viwango vya kodi, njia bora ni?",
            "Instead of 12 nested IFs for tax bands, the better way is?",
          ),
          options: [
            l("Kuandika kwa mkono", "Type by hand"),
            l("Jedwali la viwango + lookup ya takriban", "A rate table + approximate lookup"),
            l("Macro", "A macro"),
            l("Hakuna njia nyingine", "No other way"),
          ],
          answer: 1,
          why: l(
            "Viwango vikibadilika, unabadilisha jedwali tu.",
            "When rates change you edit only the table.",
          ),
        },
      ],
    },
    {
      id: "excel-sumifs",
      title: l(
        "SUMIFS, COUNTIFS na ripoti za masharti mengi",
        "SUMIFS, COUNTIFS and multi-condition reports",
      ),
      minutes: 10,
      intro: l(
        'Meneja anauliza: "Asha aliuza kiasi gani Dar?". Hilo ni masharti mawili. SUMIFS na wenzake wanajibu kwa fomula moja.',
        'Your manager asks: "How much did Asha sell in Dar?" That\'s two conditions. SUMIFS and friends answer in one formula.',
      ),
      blocks: [
        {
          k: "code",
          code: '=SUMIFS(D2:D9, A2:A9,"Dar", B2:B9,"Asha")',
          t: l(
            "Range ya kujumlisha KWANZA, kisha jozi za (range, sharti)",
            "The sum range FIRST, then (range, condition) pairs",
          ),
        },
        { k: "code", code: '=COUNTIFS(A2:A9,"Dar", D2:D9,">=50000")' },
        { k: "code", code: '=AVERAGEIFS(D2:D9, C2:C9,"Arduino")' },
        { k: "code", code: '=MAXIFS(D2:D9, B2:B9,"Juma")' },
        {
          k: "list",
          items: [
            l(
              "Sharti linaweza kutoka kisanduku: =SUMIFS(D:D, A:A, G2). Ukibadilisha G2, ripoti inabadilika.",
              "The condition can come from a cell: =SUMIFS(D:D, A:A, G2). Change G2 and the report changes.",
            ),
            l(
              'Kati ya tarehe mbili: =SUMIFS(D:D, E:E, ">="&H1, E:E, "<="&H2).',
              'Between two dates: =SUMIFS(D:D, E:E, ">="&H1, E:E, "<="&H2).',
            ),
            l(
              'Jedwali la muhtasari: mikoa chini (safu), wauzaji juu (mstari), na SUMIFS katikati yenye $ sahihi, ni "pivot ya fomula".',
              'A summary grid: regions down, reps across, and SUMIFS in the middle with the right $ signs is a "formula pivot".',
            ),
          ],
        },
        {
          k: "warn",
          t: l(
            "Kwenye SUMIF range ya kujumlisha iko MWISHO, kwenye SUMIFS iko MWANZO. Hili ni kosa la kawaida sana.",
            "In SUMIF the sum range comes LAST; in SUMIFS it comes FIRST. This is a very common mistake.",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "G2: mauzo ya Asha mkoa wa Dar (SUMIFS). G3: idadi ya mauzo ya Dar yenye 50000 au zaidi (COUNTIFS). G4: wastani wa mauzo ya Arduino (AVERAGEIFS).",
          "G2: Asha's sales in Dar (SUMIFS). G3: number of Dar sales of 50000 or more (COUNTIFS). G4: the average Arduino sale (AVERAGEIFS).",
        ),
        cols: 7,
        rows: 10,
        formats: { "D2:D9": "#,##0", G2: "#,##0", G4: "#,##0" },
        cells: { ...SALES, F2: "Asha in Dar", F3: "Dar ≥ 50,000", F4: "Avg Arduino" },
        checks: [
          {
            cell: "G2",
            value: 190000,
            formulaHas: ["SUMIFS("],
            label: l("G2 = 190,000", "G2 = 190,000"),
          },
          { cell: "G3", value: 2, formulaHas: ["COUNTIFS("], label: l("G3 = 2", "G3 = 2") },
          {
            cell: "G4",
            value: 275000 / 3,
            formulaHas: ["AVERAGEIFS("],
            label: l("G4 = wastani wa Arduino", "G4 = Arduino average"),
          },
        ],
        hint: l(
          'G2: =SUMIFS(D2:D9,A2:A9,"Dar",B2:B9,"Asha"). G3: =COUNTIFS(A2:A9,"Dar",D2:D9,">=50000").',
          'G2: =SUMIFS(D2:D9,A2:A9,"Dar",B2:B9,"Asha"). G3: =COUNTIFS(A2:A9,"Dar",D2:D9,">=50000").',
        ),
        solution: {
          G2: '=SUMIFS(D2:D9,A2:A9,"Dar",B2:B9,"Asha")',
          G3: '=COUNTIFS(A2:A9,"Dar",D2:D9,">=50000")',
          G4: '=AVERAGEIFS(D2:D9,C2:C9,"Arduino")',
        },
      },
      quiz: [
        {
          q: l("Kwenye SUMIFS, hoja ya kwanza ni?", "In SUMIFS, the first argument is?"),
          options: [
            l("Sharti", "The condition"),
            l("Range ya kujumlisha", "The range to sum"),
            l("Range ya kukagua", "The range to test"),
            l("Jina la sheet", "Sheet name"),
          ],
          answer: 1,
          why: l(
            "SUMIFS(sum_range, criteria_range1, criteria1, …).",
            "SUMIFS(sum_range, criteria_range1, criteria1, …).",
          ),
        },
        {
          q: l(
            "Kuunganisha alama na kisanduku kwenye sharti unaandika?",
            "To join an operator with a cell in a condition you write?",
          ),
          options: [
            l('">=H1"', '">=H1"'),
            l('">="&H1', '">="&H1'),
            l(">=H1", ">=H1"),
            l('"H1>="', '"H1>="'),
          ],
          answer: 1,
          why: l(
            '">=" ni maandishi, & inaunganisha na thamani ya H1.',
            '">=" is text, & joins it to H1\'s value.',
          ),
        },
        {
          q: l("MAXIFS inatoa nini?", "What does MAXIFS return?"),
          options: [
            l("Idadi kubwa", "The biggest count"),
            l(
              "Thamani kubwa zaidi inayotimiza masharti",
              "The largest value meeting the conditions",
            ),
            l("Jumla", "The sum"),
            l("Mstari", "A row"),
          ],
          answer: 1,
          why: l("Kama MAX lakini kwa masharti.", "Like MAX, but with conditions."),
        },
      ],
    },
    {
      id: "excel-index-match",
      title: l(
        "INDEX/MATCH, XLOOKUP na lookup ya pande mbili",
        "INDEX/MATCH, XLOOKUP and two-way lookups",
      ),
      minutes: 11,
      intro: l(
        "VLOOKUP ina mipaka: inatafuta kushoto tu na inavunjika ukiongeza safu. Wataalamu hutumia INDEX/MATCH au XLOOKUP.",
        "VLOOKUP has limits: it only searches the left column and breaks when you insert columns. Pros use INDEX/MATCH or XLOOKUP.",
      ),
      blocks: [
        {
          k: "code",
          code: "=INDEX(C2:C6, MATCH(G2, A2:A6, 0))",
          t: l(
            "MATCH inapata mstari, INDEX inarudisha thamani",
            "MATCH finds the row, INDEX returns the value",
          ),
        },
        {
          k: "code",
          code: '=XLOOKUP(G2, A2:A6, C2:C6, "Haipo")',
          t: l("Hoja ya 4: jibu likikosekana", "4th argument: answer when not found"),
        },
        {
          k: "code",
          code: "=INDEX(B2:E6, MATCH(G2,A2:A6,0), MATCH(H1,B1:E1,0))",
          t: l("Pande mbili: mstari NA safu", "Two-way: row AND column"),
        },
        {
          k: "table",
          head: [l("", ""), "VLOOKUP", "INDEX/MATCH", "XLOOKUP"],
          rows: [
            [l("Kutafuta upande wa kushoto", "Look to the left"), "✗", "✓", "✓"],
            [l("Haiharibiki ukiongeza safu", "Survives inserted columns"), "✗", "✓", "✓"],
            [l('Jibu la "haipo" bila IFERROR', 'Built-in "not found"'), "✗", "✗", "✓"],
            [l("Inafanya kazi Excel 2010/2016", "Works in Excel 2010/2016"), "✓", "✓", "✗"],
          ],
        },
        {
          k: "tip",
          t: l(
            "MATCH(…, 0) ni lazima kwa usahihi kamili. Bila 0, MATCH inadhani data imepangwa na inaweza kurudisha jibu lisilo sahihi bila kosa.",
            "MATCH(…, 0) is required for an exact match. Without 0, MATCH assumes sorted data and may return a wrong answer silently.",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Jedwali ni bei za vifaa kwa kila duka. H2: bei ya bidhaa iliyo G2 kwa duka lililo H1, ukitumia INDEX na MATCH mbili (pande mbili). H3: tumia XLOOKUP kupata Code ya bidhaa ya G2 (Code iko safu ya mwisho, kulia).",
          "The table holds prices per shop. H2: the price of the item in G2 at the shop in H1, using INDEX with two MATCHes (two-way). H3: use XLOOKUP to get the Code of G2's item (Code is in the last column, on the right).",
        ),
        cols: 8,
        rows: 7,
        formats: { "B2:D6": "#,##0", H2: "#,##0" },
        cells: {
          A1: "Item",
          B1: "Kariakoo",
          C1: "Mlimani",
          D1: "Online",
          E1: "Code",
          A2: "Arduino Uno",
          B2: "24000",
          C2: "26000",
          D2: "25000",
          E2: "P01",
          A3: "ESP32",
          B3: "17000",
          C3: "19000",
          D3: "18000",
          E3: "P02",
          A4: "Breadboard",
          B4: "4000",
          C4: "5000",
          D4: "4500",
          E4: "P03",
          A5: "Servo SG90",
          B5: "5500",
          C5: "6500",
          D5: "6000",
          E5: "P04",
          A6: "HC-SR04",
          B6: "5000",
          C6: "6000",
          D6: "5500",
          E6: "P05",
          G1: "Item / Shop",
          G2: "ESP32",
          H1: "Mlimani",
        },
        checks: [
          {
            cell: "H2",
            value: 19000,
            formulaHas: ["INDEX(", "MATCH("],
            label: l("H2 = 19,000 (INDEX/MATCH)", "H2 = 19,000 (INDEX/MATCH)"),
          },
          {
            cell: "H3",
            value: "P02",
            formulaHas: ["XLOOKUP("],
            label: l("H3 = P02 (XLOOKUP)", "H3 = P02 (XLOOKUP)"),
          },
        ],
        hint: l(
          "H2: =INDEX(B2:D6,MATCH(G2,A2:A6,0),MATCH(H1,B1:D1,0)). H3: =XLOOKUP(G2,A2:A6,E2:E6).",
          "H2: =INDEX(B2:D6,MATCH(G2,A2:A6,0),MATCH(H1,B1:D1,0)). H3: =XLOOKUP(G2,A2:A6,E2:E6).",
        ),
        solution: {
          H2: "=INDEX(B2:D6,MATCH(G2,A2:A6,0),MATCH(H1,B1:D1,0))",
          H3: "=XLOOKUP(G2,A2:A6,E2:E6)",
        },
      },
      quiz: [
        {
          q: l(
            '=MATCH("ESP32",A2:A6,0) kwa jedwali la juu inatoa?',
            '=MATCH("ESP32",A2:A6,0) for the table above returns?',
          ),
          options: [l("2", "2"), l("3", "3"), l("ESP32", "ESP32"), l("17000", "17000")],
          answer: 0,
          why: l(
            "MATCH inatoa NAFASI ndani ya range: ESP32 ni ya 2.",
            "MATCH returns the POSITION in the range: ESP32 is 2nd.",
          ),
        },
        {
          q: l(
            "Kwa nini INDEX/MATCH ni bora kuliko VLOOKUP kwa majedwali makubwa?",
            "Why is INDEX/MATCH better than VLOOKUP for big tables?",
          ),
          options: [
            l("Ni fupi", "It's shorter"),
            l(
              "Inatafuta upande wowote na haivunjiki ukiongeza safu",
              "It searches any direction and survives inserted columns",
            ),
            l("Ni ya zamani", "It's older"),
            l("Inapanga data", "It sorts data"),
          ],
          answer: 1,
          why: l("Hakuna namba ya safu iliyoandikwa kwa mkono.", "No hard-coded column number."),
        },
        {
          q: l("Hoja ya nne ya XLOOKUP inatumika kwa?", "XLOOKUP's fourth argument is for?"),
          options: [
            l("Namba ya safu", "Column number"),
            l("Jibu kama thamani haipatikani", "The result when nothing is found"),
            l("Kupanga", "Sorting"),
            l("Range ya pili", "A second range"),
          ],
          answer: 1,
          why: l("Inaondoa haja ya IFERROR.", "It removes the need for IFERROR."),
        },
      ],
    },
  ],
};

export const excelAdvanced: Chapter = {
  title: l(
    "Ngazi ya juu: ripoti, uchambuzi na automation",
    "Advanced: reporting, analysis and automation",
  ),
  level: "advanced",
  lessons: [
    {
      id: "excel-pivot",
      title: l("PivotTables: muhtasari kwa sekunde", "PivotTables: summaries in seconds"),
      minutes: 12,
      intro: l(
        "PivotTable inageuza maelfu ya mistari kuwa muhtasari: jumla kwa mkoa, kwa muuzaji, kwa mwezi. Bila fomula hata moja.",
        "A PivotTable turns thousands of rows into a summary: totals by region, by rep, by month. Without a single formula.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Data iwe safi: mstari mmoja wa vichwa, bila mistari tupu, kila safu aina moja ya data.",
              "Clean data: one header row, no blank rows, one kind of data per column.",
            ),
            l(
              "Bofya ndani ya data → Insert → PivotTable → New Worksheet.",
              "Click inside the data → Insert → PivotTable → New Worksheet.",
            ),
            l(
              "Buruta sehemu: Rows (mf. Region), Columns (mf. Product), Values (mf. Sum of Amount), Filters (mf. Rep).",
              "Drag fields: Rows (e.g. Region), Columns (e.g. Product), Values (e.g. Sum of Amount), Filters (e.g. Rep).",
            ),
            l(
              'Value Field Settings: badilisha Sum kuwa Count, Average, Max, au "% of Grand Total".',
              'Value Field Settings: switch Sum to Count, Average, Max, or "% of Grand Total".',
            ),
            l(
              "Data ikibadilika: bofya kulia → Refresh (au Data → Refresh All).",
              "When data changes: right-click → Refresh (or Data → Refresh All).",
            ),
          ],
        },
        {
          k: "table",
          head: [l("Kipengele", "Feature"), l("Kinafanya nini", "What it does")],
          rows: [
            [
              "Group (dates)",
              l("Kundi tarehe kwa mwezi, robo mwaka, mwaka", "Group dates by month, quarter, year"),
            ],
            [
              "Slicer / Timeline",
              l("Vitufe na mstari wa muda wa kuchuja", "Buttons and a time bar to filter"),
            ],
            ["PivotChart", l("Chati inayofuata PivotTable", "A chart that follows the PivotTable")],
            [
              "Show Values As",
              l(
                "% ya jumla, tofauti na mwezi uliopita, nafasi (rank)",
                "% of total, difference from last month, rank",
              ),
            ],
            [
              "Calculated Field",
              l(
                "Safu mpya ndani ya pivot, mf. Faida = Mauzo − Gharama",
                "A new field inside the pivot, e.g. Profit = Sales − Cost",
              ),
            ],
            [
              "Double-click",
              l(
                "Kubofya mara mbili jumla kunaonyesha mistari iliyoiunda",
                "Double-clicking a total shows the rows behind it",
              ),
            ],
          ],
        },
        {
          k: "tip",
          t: l(
            "Tengeneza Table (Ctrl + T) KABLA ya PivotTable. Ukiongeza data mpya, Refresh tu inatosha, huhitaji kubadilisha chanzo.",
            "Create a Table (Ctrl + T) BEFORE the PivotTable. When new data arrives, Refresh is all you need, no source change.",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Chagua jedwali lote A1:D9 (pamoja na vichwa), bofya PivotTable, weka Rows = Region, Values = Amount, kwa Sum. Angalia jumla ya kila mkoa.",
          "Select the whole table A1:D9 (with headers), click PivotTable, set Rows = Region, Values = Amount, using Sum. Look at each region's total.",
        ),
        cols: 6,
        rows: 10,
        tools: ["pivot"],
        formats: { "D2:D9": "#,##0" },
        cells: SALES,
        checks: [
          {
            feature: "pivot",
            rows: "Region",
            values: "Amount",
            fn: "sum",
            label: l("Pivot: Sum of Amount kwa Region", "Pivot: Sum of Amount by Region"),
          },
        ],
        hint: l(
          "Bofya A1, Shift + bofya D9, kisha PivotTable → Rows: Region, Values: Amount, Sum → Tengeneza.",
          "Click A1, Shift + click D9, then PivotTable → Rows: Region, Values: Amount, Sum → Create.",
        ),
        solution: {},
      },
      quiz: [
        {
          q: l(
            "Data mpya ikiongezwa, PivotTable inasasishwa vipi?",
            "When new data is added, how does a PivotTable update?",
          ),
          options: [
            l("Yenyewe papo hapo", "Instantly by itself"),
            l("Refresh", "Refresh"),
            l("Lazima uitengeneze upya", "You must rebuild it"),
            l("Haisasishwi", "It never updates"),
          ],
          answer: 1,
          why: l(
            "Bofya kulia → Refresh, au Refresh All.",
            "Right-click → Refresh, or Refresh All.",
          ),
        },
        {
          q: l(
            "Kuonyesha kila mkoa kama asilimia ya jumla unatumia?",
            "To show each region as a percentage of the total you use?",
          ),
          options: [
            l("Show Values As → % of Grand Total", "Show Values As → % of Grand Total"),
            l("Conditional Formatting", "Conditional Formatting"),
            l("Filter", "Filter"),
            l("Sort", "Sort"),
          ],
          answer: 0,
          why: l(
            "Show Values As ina hesabu nyingi za uwiano.",
            "Show Values As has many ratio calculations.",
          ),
        },
        {
          q: l(
            "Ukibofya mara mbili jumla ndani ya PivotTable?",
            "Double-clicking a total in a PivotTable…",
          ),
          options: [
            l("Inaifuta", "Deletes it"),
            l(
              "Inafungua sheet yenye mistari iliyounda jumla hiyo",
              "Opens a sheet with the rows behind that total",
            ),
            l("Inapanga", "Sorts"),
            l("Inachapisha", "Prints"),
          ],
          answer: 1,
          why: l(
            "Inaitwa drill-down. Nzuri kukagua namba.",
            "It's called drill-down. Great for checking numbers.",
          ),
        },
      ],
    },
    {
      id: "excel-charts-pro",
      title: l("Chati za kitaalamu na dashboard", "Professional charts and dashboards"),
      minutes: 11,
      intro: l(
        "Chati nzuri inajibu swali moja wazi. Dashboard ni chati chache, namba muhimu (KPI) na vichujio kwenye ukurasa mmoja.",
        "A good chart answers one clear question. A dashboard is a few charts, key numbers (KPIs) and filters on one page.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Swali", "Question"), l("Chati", "Chart")],
          rows: [
            [l("Ipi kubwa zaidi?", "Which is biggest?"), "Column / Bar"],
            [l("Inabadilikaje kwa muda?", "How does it change over time?"), "Line"],
            [l("Sehemu za jumla (vipande ≤ 5)", "Parts of a whole (≤ 5 slices)"), "Pie / Doughnut"],
            [
              l("Kiasi na asilimia pamoja", "Amount and percentage together"),
              "Combo (Column + Line, secondary axis)",
            ],
            [l("Uhusiano wa namba mbili", "Relationship between two numbers"), "Scatter"],
            [l("Jinsi jumla ilivyojengwa", "How a total was built"), "Waterfall"],
          ],
        },
        {
          k: "list",
          items: [
            l(
              'Kichwa cha chati kiseme jibu: "Dar inaongoza mauzo kwa 46%", si "Chart 1".',
              'Make the title state the answer: "Dar leads sales with 46%", not "Chart 1".',
            ),
            l(
              "Ondoa vitu visivyo na kazi: gridlines nyingi, 3D, legend isiyohitajika.",
              "Remove clutter: heavy gridlines, 3D, unnecessary legends.",
            ),
            l(
              "Data labels moja kwa moja kwenye mistari ni rahisi kusoma kuliko kufuata mhimili.",
              "Data labels on the bars read faster than following an axis.",
            ),
            l(
              "Sparklines (Insert → Sparklines) ni chati ndogo ndani ya kisanduku kimoja, nzuri kwa majedwali.",
              "Sparklines (Insert → Sparklines) are tiny in-cell charts, great beside tables.",
            ),
            l(
              "Dashboard: KPI juu (jumla, ukuaji %), chati 2–4, slicers pembeni, rangi 2–3 tu.",
              "Dashboard: KPIs on top (total, growth %), 2–4 charts, slicers on the side, only 2–3 colours.",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Ukiweka chati juu ya Table au PivotTable, inajisasisha data ikiongezeka. Hifadhi muundo wako kama Chart Template (bofya kulia → Save as Template).",
            "Build charts on a Table or PivotTable and they update as data grows. Save your styling as a Chart Template (right-click → Save as Template).",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Chagua A1:B6 (mwezi na mauzo) na utengeneze chati ya Line kuonyesha mwenendo wa mauzo.",
          "Select A1:B6 (month and sales) and create a Line chart to show the sales trend.",
        ),
        cols: 4,
        rows: 7,
        tools: ["chart"],
        formats: { "B2:B6": "#,##0" },
        cells: {
          A1: "Month",
          B1: "Sales",
          A2: "Jan",
          B2: "420000",
          A3: "Feb",
          B3: "380000",
          A4: "Mar",
          B4: "510000",
          A5: "Apr",
          B5: "560000",
          A6: "May",
          B6: "640000",
        },
        checks: [
          {
            feature: "chart",
            type: "line",
            label: l("Kuna chati ya Line", "There is a Line chart"),
          },
        ],
        hint: l(
          "Bofya A1, Shift + bofya B6, bofya Chati, kisha Line.",
          "Click A1, Shift + click B6, click Chart, then Line.",
        ),
        solution: {},
      },
      quiz: [
        {
          q: l(
            "Kuonyesha mauzo (TSh) na ukuaji (%) kwenye chati moja unatumia?",
            "To show sales (TSh) and growth (%) in one chart you use?",
          ),
          options: [
            l("Pie", "Pie"),
            l("Combo yenye mhimili wa pili", "Combo with a secondary axis"),
            l("Scatter", "Scatter"),
            l("Area", "Area"),
          ],
          answer: 1,
          why: l(
            "Namba za ukubwa tofauti zinahitaji mhimili wa pili.",
            "Very different scales need a secondary axis.",
          ),
        },
        {
          q: l("Kichwa bora cha chati ni?", "The best chart title is?"),
          options: [
            l("Chart 1", "Chart 1"),
            l("Mauzo", "Sales"),
            l("Mauzo yamepanda 52% tangu Januari", "Sales up 52% since January"),
            l("Data", "Data"),
          ],
          answer: 2,
          why: l(
            "Kinamwambia msomaji jibu mara moja.",
            "It tells the reader the answer immediately.",
          ),
        },
        {
          q: l("Sparklines ni nini?", "What are Sparklines?"),
          options: [
            l("Rangi za visanduku", "Cell colours"),
            l("Chati ndogo ndani ya kisanduku", "Tiny charts inside a cell"),
            l("Mistari ya mipaka", "Borders"),
            l("Animation", "Animation"),
          ],
          answer: 1,
          why: l(
            "Insert → Sparklines → Line/Column/Win-Loss.",
            "Insert → Sparklines → Line/Column/Win-Loss.",
          ),
        },
      ],
    },
    {
      id: "excel-dynamic",
      title: l(
        "Dynamic arrays: FILTER, SORT, UNIQUE, SEQUENCE",
        "Dynamic arrays: FILTER, SORT, UNIQUE, SEQUENCE",
      ),
      minutes: 12,
      intro: l(
        'Excel 365 na Google Sheets zina fomula zinazorudisha jedwali zima. Jibu "linamwagika" (spill) kwenye visanduku vya jirani.',
        'Excel 365 and Google Sheets have formulas that return a whole table. The result "spills" into neighbouring cells.',
      ),
      blocks: [
        {
          k: "code",
          code: '=FILTER(A2:D9, A2:A9="Dar", "Hakuna")',
          t: l("Mistari yote ya Dar", "Every Dar row"),
        },
        {
          k: "code",
          code: "=SORT(A2:D9, 4, -1)",
          t: l("Panga kwa safu ya 4, kubwa kwanza", "Sort by column 4, largest first"),
        },
        {
          k: "code",
          code: "=UNIQUE(B2:B9)",
          t: l("Majina ya wauzaji bila kurudia", "Rep names without repeats"),
        },
        {
          k: "code",
          code: "=SORT(FILTER(A2:D9, D2:D9>=50000), 4, -1)",
          t: l("Changanya: chuja kisha panga", "Combine: filter, then sort"),
        },
        { k: "code", code: "=SEQUENCE(12)", t: l("1 hadi 12 kwenda chini", "1 to 12 going down") },
        {
          k: "list",
          items: [
            l(
              "Andika fomula kwenye kisanduku KIMOJA tu. Eneo la bluu ni matokeo yaliyomwagika.",
              "Type the formula in ONE cell only. The blue area is the spilled result.",
            ),
            l(
              "#SPILL! inamaanisha kuna kitu kinazuia nafasi ya kumwagika. Futa visanduku vilivyo njiani.",
              "#SPILL! means something is blocking the spill area. Clear the cells in the way.",
            ),
            l(
              'Masharti mawili: (A2:A9="Dar")*(D2:D9>50000) = NA; (…)+(…) = AU.',
              'Two conditions: (A2:A9="Dar")*(D2:D9>50000) = AND; (…)+(…) = OR.',
            ),
            l(
              "Kurejelea matokeo yote yaliyomwagika tumia F2# (alama # baada ya kisanduku cha fomula).",
              "Refer to the whole spilled result with F2# (a # after the formula cell).",
            ),
          ],
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "F2: tumia FILTER kuonyesha Rep na Amount (B:D… tumia B2:D9) za mauzo ya Dar tu. J2: orodha ya bidhaa bila kurudia kwa UNIQUE(C2:C9).",
          "F2: use FILTER to show Rep, Product and Amount (B2:D9) for Dar sales only. J2: a list of products without repeats using UNIQUE(C2:C9).",
        ),
        cols: 11,
        rows: 10,
        formats: { "D2:D9": "#,##0", "H2:H9": "#,##0" },
        cells: SALES,
        checks: [
          {
            cell: "F2",
            value: "Asha",
            formulaHas: ["FILTER("],
            label: l("F2 inaanza na Asha (FILTER)", "F2 starts with Asha (FILTER)"),
          },
          {
            cell: "H5",
            value: 70000,
            label: l("Mstari wa 4 wa matokeo ni 70,000", "The 4th result row is 70,000"),
          },
          {
            cell: "J2",
            value: "Arduino",
            formulaHas: ["UNIQUE("],
            label: l("J2 = Arduino (UNIQUE)", "J2 = Arduino (UNIQUE)"),
          },
          {
            cell: "J4",
            value: "Sensor",
            label: l("Bidhaa 3 tofauti zimemwagika", "3 distinct products spilled"),
          },
        ],
        hint: l(
          'F2: =FILTER(B2:D9,A2:A9="Dar"). J2: =UNIQUE(C2:C9).',
          'F2: =FILTER(B2:D9,A2:A9="Dar"). J2: =UNIQUE(C2:C9).',
        ),
        solution: { F2: '=FILTER(B2:D9,A2:A9="Dar")', J2: "=UNIQUE(C2:C9)" },
      },
      quiz: [
        {
          q: l("#SPILL! inamaanisha?", "#SPILL! means?"),
          options: [
            l("Fomula ina kosa la tahajia", "A typo in the formula"),
            l("Kuna data inazuia eneo la kumwagika", "Data is blocking the spill area"),
            l("Umegawanya kwa sifuri", "Division by zero"),
            l("Hakuna data", "No data"),
          ],
          answer: 1,
          why: l("Futa visanduku vilivyo njiani.", "Clear the cells in the way."),
        },
        {
          q: l(
            "Masharti mawili ya NA ndani ya FILTER yanaandikwa?",
            "Two AND conditions inside FILTER are written as?",
          ),
          options: [
            l("AND(…,…)", "AND(…,…)"),
            l("(…)*(…)", "(…)*(…)"),
            l("(…)+(…)", "(…)+(…)"),
            l("(…)&(…)", "(…)&(…)"),
          ],
          answer: 1,
          why: l(
            "Kuzidisha TRUE/FALSE kunatoa 1 pale yote ni kweli tu.",
            "Multiplying TRUE/FALSE gives 1 only where both are true.",
          ),
        },
        {
          q: l("=SORT(A2:C20,3,-1) inafanya nini?", "What does =SORT(A2:C20,3,-1) do?"),
          options: [
            l("Inapanga kwa safu ya 3 kutoka ndogo", "Sorts by column 3 ascending"),
            l("Inapanga kwa safu ya 3 kutoka kubwa", "Sorts by column 3 descending"),
            l("Inachuja", "Filters"),
            l("Inafuta", "Deletes"),
          ],
          answer: 1,
          why: l("-1 = descending.", "-1 = descending."),
        },
      ],
    },
    {
      id: "excel-clean",
      title: l(
        "Kusafisha data: TRIM, SUBSTITUTE, TEXTSPLIT, Flash Fill",
        "Cleaning data: TRIM, SUBSTITUTE, TEXTSPLIT, Flash Fill",
      ),
      minutes: 10,
      intro: l(
        "Data kutoka mifumo, fomu na WhatsApp mara nyingi ni chafu. Wataalamu hutumia muda mwingi kusafisha kuliko kuchambua.",
        "Data from systems, forms and WhatsApp is usually messy. Experts spend more time cleaning than analysing.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Tatizo", "Problem"), l("Suluhisho", "Fix")],
          rows: [
            [l("Nafasi za ziada", "Extra spaces"), "=TRIM(A2)"],
            [l("Namba ya simu 0712-345-678", "Phone 0712-345-678"), '=SUBSTITUTE(A2,"-","")'],
            [
              l('"Asha Mwakyusa" kwenye kisanduku kimoja', '"Asha Mwakyusa" in one cell'),
              '=TEXTSPLIT(A2," ")',
            ],
            [l("Barua pepe → jina", "Email → name"), '=TEXTBEFORE(A2,"@")'],
            [l("Namba zilizohifadhiwa kama maandishi", "Numbers stored as text"), "=VALUE(A2)"],
            [l("Herufi zilizochanganyika", "Mixed capitals"), "=PROPER(A2)"],
            [l("Mistari inayojirudia", "Duplicate rows"), "Data → Remove Duplicates"],
            [
              l("Safu moja yenye vitu vingi", "One column holding many items"),
              "Data → Text to Columns",
            ],
          ],
        },
        {
          k: "p",
          t: l(
            "Flash Fill (Ctrl + E): andika mfano mmoja au miwili wa jibu unalotaka kando ya data, kisha bonyeza Ctrl + E. Excel inaelewa muundo na kujaza zilizobaki.",
            "Flash Fill (Ctrl + E): type one or two examples of the result next to the data, then press Ctrl + E. Excel learns the pattern and fills the rest.",
          ),
        },
        {
          k: "tip",
          t: l(
            'Usisafishe data juu ya data ya awali. Tengeneza safu mpya za "safi", hakiki, kisha Copy → Paste Values juu ya ya zamani ukiwa na uhakika.',
            "Don't clean on top of the original. Build new \"clean\" columns, check them, then Copy → Paste Values over the old ones once you're sure.",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "B2: ondoa vistari kwenye namba ya simu (SUBSTITUTE). C2: pata jina la mtumiaji kabla ya @ kwenye barua pepe (TEXTBEFORE). D2: safisha jina lenye nafasi za ziada na herufi mbaya (PROPER + TRIM). Nakili hadi mstari 4.",
          "B2: remove dashes from the phone number (SUBSTITUTE). C2: get the username before @ in the email (TEXTBEFORE). D2: clean the name with extra spaces and bad capitals (PROPER + TRIM). Copy down to row 4.",
        ),
        cols: 6,
        rows: 6,
        cells: {
          A1: "Phone",
          B1: "Clean phone",
          C1: "User",
          D1: "Name",
          E1: "Email",
          F1: "Raw name",
          A2: "0712-345-678",
          E2: "asha.m@swifttech.co.tz",
          F2: "  asha   MWAKYUSA ",
          A3: "0755-100-200",
          E3: "juma@dit.ac.tz",
          F3: "JUMA ally",
          A4: "0688-900-111",
          E4: "neema.k@gmail.com",
          F4: " neema  kisanga",
        },
        checks: [
          {
            cell: "B2",
            value: "0712345678",
            formulaHas: ["SUBSTITUTE("],
            label: l("B2 = 0712345678", "B2 = 0712345678"),
          },
          {
            cell: "C3",
            value: "juma",
            formulaHas: ["TEXTBEFORE("],
            label: l("C3 = juma", "C3 = juma"),
          },
          {
            cell: "D2",
            value: "Asha Mwakyusa",
            formulaHas: ["TRIM(", "PROPER("],
            label: l("D2 = Asha Mwakyusa", "D2 = Asha Mwakyusa"),
          },
          {
            cell: "D4",
            value: "Neema Kisanga",
            formulaHas: ["F4"],
            label: l("D4 = Neema Kisanga", "D4 = Neema Kisanga"),
          },
        ],
        hint: l(
          'B2: =SUBSTITUTE(A2,"-",""). C2: =TEXTBEFORE(E2,"@"). D2: =PROPER(TRIM(F2)).',
          'B2: =SUBSTITUTE(A2,"-",""). C2: =TEXTBEFORE(E2,"@"). D2: =PROPER(TRIM(F2)).',
        ),
        solution: Object.fromEntries(
          [2, 3, 4].flatMap((r) => [
            [`B${r}`, `=SUBSTITUTE(A${r},"-","")`],
            [`C${r}`, `=TEXTBEFORE(E${r},"@")`],
            [`D${r}`, `=PROPER(TRIM(F${r}))`],
          ]),
        ),
      },
      quiz: [
        {
          q: l("Njia ya mkato ya Flash Fill ni?", "The Flash Fill shortcut is?"),
          options: [
            l("Ctrl + F", "Ctrl + F"),
            l("Ctrl + E", "Ctrl + E"),
            l("Ctrl + D", "Ctrl + D"),
            l("Ctrl + T", "Ctrl + T"),
          ],
          answer: 1,
          why: l("Andika mfano, kisha Ctrl + E.", "Type an example, then Ctrl + E."),
        },
        {
          q: l('=SUBSTITUTE("2026/12/15","/","-") ni?', '=SUBSTITUTE("2026/12/15","/","-") is?'),
          options: [
            l("2026-12-15", "2026-12-15"),
            l("20261215", "20261215"),
            l("2026/12/15", "2026/12/15"),
            l("#VALUE!", "#VALUE!"),
          ],
          answer: 0,
          why: l("Kila / inabadilishwa kuwa -.", "Every / becomes -."),
        },
        {
          q: l(
            "Kwa nini usisafishe juu ya data asili moja kwa moja?",
            "Why not clean directly on top of the original data?",
          ),
          options: [
            l("Ni polepole", "It's slow"),
            l(
              "Ukikosea huwezi kurudi kwenye ya asili",
              "If you make a mistake you lose the original",
            ),
            l("Excel inakataa", "Excel refuses"),
            l("Hakuna sababu", "No reason"),
          ],
          answer: 1,
          why: l(
            "Safu mpya kwanza, hakiki, kisha Paste Values.",
            "New columns first, check, then Paste Values.",
          ),
        },
      ],
    },
    {
      id: "excel-financial",
      title: l(
        "Hesabu za fedha na What-If (PMT, FV, NPV, Goal Seek)",
        "Financial maths and What-If (PMT, FV, NPV, Goal Seek)",
      ),
      minutes: 12,
      intro: l(
        "Mkopo wa benki, akiba ya kila mwezi, au kama mradi una faida: Excel inajibu kwa functions za fedha na zana za What-If.",
        "A bank loan, monthly savings, or whether a project pays: Excel answers with financial functions and What-If tools.",
      ),
      blocks: [
        {
          k: "code",
          code: "=PMT(18%/12, 24, 2000000)",
          t: l(
            "Rejesho la kila mwezi: riba 18% kwa mwaka, miezi 24, mkopo 2,000,000",
            "Monthly repayment: 18% a year, 24 months, 2,000,000 loan",
          ),
        },
        {
          k: "code",
          code: "=FV(10%/12, 36, -50000)",
          t: l(
            "Akiba ya 50,000 kila mwezi kwa miaka 3 kwa riba 10%",
            "Saving 50,000 a month for 3 years at 10%",
          ),
        },
        {
          k: "code",
          code: "=NPV(12%, C2:C6)+C1",
          t: l(
            "Thamani ya sasa ya mradi (C1 ni uwekezaji wa mwanzo, hasi)",
            "Project net present value (C1 is the initial, negative, investment)",
          ),
        },
        {
          k: "list",
          items: [
            l(
              "Riba ya mwaka ÷ 12 na idadi ya miezi: vipindi lazima vilingane.",
              "Annual rate ÷ 12 with a number of months: periods must match.",
            ),
            l(
              "Pesa inayotoka mfukoni ni hasi (−), inayoingia ni chanya. Ndiyo maana PMT inatoa namba hasi.",
              "Money leaving your pocket is negative (−), money coming in is positive. That's why PMT returns a negative number.",
            ),
            l(
              'Goal Seek (Data → What-If Analysis): "Mkopo gani unanipa rejesho la 100,000 kwa mwezi?" Excel inabadilisha kisanduku kimoja mpaka jibu litimie.',
              'Goal Seek (Data → What-If Analysis): "What loan gives me a 100,000 monthly payment?" Excel changes one input until the result matches.',
            ),
            l(
              "Data Table inaonyesha majibu kwa viwango vingi vya riba/miezi kwa pamoja. Scenario Manager inahifadhi seti nzima za dhana (Bora, Kawaida, Mbaya).",
              "A Data Table shows results for many rates/terms at once. Scenario Manager saves whole sets of assumptions (Best, Base, Worst).",
            ),
          ],
        },
        {
          k: "warn",
          t: l(
            "Hesabu hizi ni za kujifunza. Kabla ya kuchukua mkopo halisi, linganisha na masharti ya benki: ada, bima na riba halisi (APR).",
            "These are learning calculations. Before a real loan, compare with the bank's terms: fees, insurance and the true rate (APR).",
          ),
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Mkopo uko B1, riba ya mwaka B2, miezi B3. B5: rejesho la kila mwezi kwa PMT (onyesha kama namba chanya kwa kuweka − mbele). B6: jumla utakayolipa (B5 × B3). B7: jumla ya riba (B6 − B1).",
          "The loan is in B1, the annual rate in B2, the months in B3. B5: the monthly payment with PMT (shown positive by putting − in front). B6: total paid (B5 × B3). B7: total interest (B6 − B1).",
        ),
        cols: 3,
        rows: 8,
        formats: { B1: "#,##0", B2: "0%", "B5:B7": "#,##0" },
        cells: {
          A1: "Loan",
          B1: "2000000",
          A2: "Annual rate",
          B2: "18%",
          A3: "Months",
          B3: "24",
          A5: "Monthly payment",
          A6: "Total paid",
          A7: "Total interest",
        },
        checks: [
          {
            cell: "B5",
            value: 99848.204,
            formulaHas: ["PMT("],
            label: l("B5 ≈ 99,848 kwa mwezi", "B5 ≈ 99,848 a month"),
          },
          {
            cell: "B6",
            value: 2396356.895,
            formulaHas: ["B5", "B3"],
            label: l("B6 ≈ 2,396,357", "B6 ≈ 2,396,357"),
          },
          {
            cell: "B7",
            value: 396356.895,
            formulaHas: ["B6", "B1"],
            label: l("B7 ≈ 396,357 riba", "B7 ≈ 396,357 interest"),
          },
        ],
        hint: l(
          "B5: =-PMT(B2/12,B3,B1). B6: =B5*B3. B7: =B6-B1.",
          "B5: =-PMT(B2/12,B3,B1). B6: =B5*B3. B7: =B6-B1.",
        ),
        solution: { B5: "=-PMT(B2/12,B3,B1)", B6: "=B5*B3", B7: "=B6-B1" },
      },
      quiz: [
        {
          q: l(
            "Kwa mkopo wa miezi 36 wenye riba 15% kwa mwaka, hoja ya riba ndani ya PMT ni?",
            "For a 36-month loan at 15% a year, the rate argument in PMT is?",
          ),
          options: [l("15%", "15%"), l("15%/12", "15%/12"), l("15%*36", "15%*36"), l("15", "15")],
          answer: 1,
          why: l(
            "Vipindi ni miezi, kwa hiyo riba ya mwezi.",
            "Periods are months, so use the monthly rate.",
          ),
        },
        {
          q: l(
            "Kutafuta mkopo unaotoa rejesho fulani unatumia?",
            "To find the loan size that gives a target payment you use?",
          ),
          options: [
            l("Goal Seek", "Goal Seek"),
            l("Sort", "Sort"),
            l("Flash Fill", "Flash Fill"),
            l("Freeze Panes", "Freeze Panes"),
          ],
          answer: 0,
          why: l(
            "Goal Seek inabadilisha kisanduku kimoja mpaka jibu litimie.",
            "Goal Seek changes one input until the result matches.",
          ),
        },
        {
          q: l("Kwa nini PMT inatoa namba hasi?", "Why does PMT return a negative number?"),
          options: [
            l("Ni kosa", "It's an error"),
            l("Ni pesa inayotoka kwako", "It's money leaving you"),
            l("Riba ni hasi", "Interest is negative"),
            l("Excel haipendi mikopo", "Excel dislikes loans"),
          ],
          answer: 1,
          why: l(
            "Kanuni ya mtiririko wa pesa: kutoka = hasi.",
            "Cash-flow sign convention: outflow = negative.",
          ),
        },
      ],
    },
    {
      id: "excel-errors",
      title: l("Makosa ya fomula na ukaguzi (auditing)", "Formula errors and auditing"),
      minutes: 9,
      intro: l(
        "Mtaalamu si yule asiyekosea, ni yule anayejua kwa nini kosa limetokea na jinsi ya kulipata haraka.",
        "An expert isn't someone who never makes mistakes; it's someone who knows why an error happened and how to find it fast.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Kosa", "Error"), l("Maana", "Meaning"), l("Suluhisho la kawaida", "Usual fix")],
          rows: [
            [
              "#DIV/0!",
              l("Kugawanya kwa sifuri/tupu", "Dividing by zero/blank"),
              "=IFERROR(A2/B2,0)",
            ],
            [
              "#N/A",
              l("Lookup haikupata thamani", "Lookup found nothing"),
              l(
                'Angalia nafasi za ziada, tumia XLOOKUP "if_not_found"',
                'Check extra spaces; use XLOOKUP "if_not_found"',
              ),
            ],
            [
              "#NAME?",
              l(
                "Jina la function au maandishi bila nukuu",
                "Misspelt function or text without quotes",
              ),
              l("Rekebisha tahajia", "Fix the spelling"),
            ],
            [
              "#VALUE!",
              l(
                "Aina mbaya ya data (maandishi badala ya namba)",
                "Wrong data type (text instead of a number)",
              ),
              "=VALUE(), TRIM()",
            ],
            [
              "#REF!",
              l("Rejeleo limefutwa", "A referenced cell was deleted"),
              l("Rudisha (Ctrl+Z) au andika upya", "Undo (Ctrl+Z) or rewrite"),
            ],
            [
              "#SPILL!",
              l("Eneo la kumwagika limezibwa", "Spill area is blocked"),
              l("Futa visanduku vilivyo njiani", "Clear the cells in the way"),
            ],
            [
              "####",
              l("Safu ni nyembamba mno", "Column too narrow"),
              l(
                "Panua safu (bofya mara mbili mpaka)",
                "Widen the column (double-click the border)",
              ),
            ],
          ],
        },
        {
          k: "h",
          t: l(
            "Zana za ukaguzi (Formulas → Formula Auditing)",
            "Auditing tools (Formulas → Formula Auditing)",
          ),
        },
        {
          k: "list",
          items: [
            l(
              "Trace Precedents: mishale inaonyesha visanduku ambavyo fomula inavitumia.",
              "Trace Precedents: arrows show the cells a formula uses.",
            ),
            l(
              "Trace Dependents: inaonyesha fomula zinazotegemea kisanduku hiki.",
              "Trace Dependents: shows formulas that depend on this cell.",
            ),
            l(
              "Evaluate Formula: inapitia fomula hatua kwa hatua.",
              "Evaluate Formula: steps through a formula one part at a time.",
            ),
            l(
              "Show Formulas (Ctrl + `): inaonyesha fomula zote badala ya majibu.",
              "Show Formulas (Ctrl + `): shows every formula instead of results.",
            ),
            l(
              "F9 ukiwa umechagua sehemu ya fomula kwenye formula bar inaonyesha thamani yake (bonyeza Esc kurudi).",
              "F9 on a selected part of a formula in the formula bar shows its value (press Esc to go back).",
            ),
          ],
        },
      ],
      lab: {
        kind: "sheet",
        task: l(
          "Safu C inagawanya Mauzo kwa Siku, lakini siku nyingine ni 0. Andika C2 kwa IFERROR ili kosa liwe 0, kisha nakili hadi C5.",
          "Column C divides Sales by Days, but some days are 0. Write C2 with IFERROR so errors become 0, then copy down to C5.",
        ),
        cols: 4,
        rows: 6,
        cells: {
          A1: "Sales",
          B1: "Days",
          C1: "Per day",
          A2: "120000",
          B2: "4",
          A3: "50000",
          B3: "0",
          A4: "90000",
          B4: "3",
          A5: "30000",
        },
        checks: [
          {
            cell: "C2",
            value: 30000,
            formulaHas: ["IFERROR("],
            label: l("C2 = 30,000", "C2 = 30,000"),
          },
          {
            cell: "C3",
            value: 0,
            formulaHas: ["IFERROR("],
            label: l("C3 = 0 badala ya #DIV/0!", "C3 = 0 instead of #DIV/0!"),
          },
          {
            cell: "C5",
            value: 0,
            formulaHas: ["IFERROR(", "A5"],
            label: l("C5 = 0 (siku tupu)", "C5 = 0 (blank days)"),
          },
        ],
        hint: l(
          "C2: =IFERROR(A2/B2,0), kisha C2:C5 na Ctrl + D.",
          "C2: =IFERROR(A2/B2,0), then C2:C5 and Ctrl + D.",
        ),
        solution: {
          C2: "=IFERROR(A2/B2,0)",
          C3: "=IFERROR(A3/B3,0)",
          C4: "=IFERROR(A4/B4,0)",
          C5: "=IFERROR(A5/B5,0)",
        },
      },
      quiz: [
        {
          q: l("#NAME? mara nyingi inasababishwa na?", "#NAME? is usually caused by?"),
          options: [
            l("Kugawanya kwa 0", "Dividing by 0"),
            l(
              "Jina la function lililokosewa au maandishi bila nukuu",
              "A misspelt function or text without quotes",
            ),
            l("Safu nyembamba", "A narrow column"),
            l("Kufuta kisanduku", "Deleting a cell"),
          ],
          answer: 1,
          why: l(
            "Mf. =SUMM(A1:A5) au =IF(A1>5,Ndiyo,Hapana).",
            "E.g. =SUMM(A1:A5) or =IF(A1>5,Yes,No).",
          ),
        },
        {
          q: l(
            "Kuona fomula zote za sheet kwa pamoja unabonyeza?",
            "To see all formulas on the sheet at once press?",
          ),
          options: [
            l("Ctrl + `", "Ctrl + `"),
            l("Ctrl + F", "Ctrl + F"),
            l("F4", "F4"),
            l("Ctrl + 1", "Ctrl + 1"),
          ],
          answer: 0,
          why: l(
            "Show Formulas inawasha/kuzima kwa Ctrl + ` (kitufe kilicho juu ya Tab).",
            "Show Formulas toggles with Ctrl + ` (the key above Tab).",
          ),
        },
        {
          q: l(
            "Hatari ya kutumia IFERROR kila mahali ni?",
            "The danger of using IFERROR everywhere is?",
          ),
          options: [
            l("Inapunguza kasi tu", "Only slows things down"),
            l("Inaficha makosa halisi unayohitaji kuyaona", "It hides real errors you need to see"),
            l("Inafuta data", "It deletes data"),
            l("Hakuna hatari", "No danger"),
          ],
          answer: 1,
          why: l(
            "Tumia pale tu unapojua kosa linatarajiwa.",
            "Use it only where an error is expected.",
          ),
        },
      ],
    },
    {
      id: "excel-powerquery",
      title: l("Power Query, Power Pivot na data kubwa", "Power Query, Power Pivot and big data"),
      minutes: 10,
      intro: l(
        "Ukipokea ripoti ile ile kila wiki na kuisafisha kwa mkono, Power Query inaweza kurekodi hatua hizo na kuzirudia kwa kubofya Refresh.",
        "If you receive the same report every week and clean it by hand, Power Query can record those steps and repeat them with one Refresh.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Data → Get Data: kutoka Excel, CSV, folda nzima ya faili, tovuti, au database.",
              "Data → Get Data: from Excel, CSV, a whole folder of files, a website, or a database.",
            ),
            l(
              "Power Query Editor: ondoa safu, badilisha aina (Text/Number/Date), Split Column, Replace Values, Remove Duplicates, Unpivot.",
              "Power Query Editor: remove columns, change types (Text/Number/Date), Split Column, Replace Values, Remove Duplicates, Unpivot.",
            ),
            l(
              "Kila hatua inaonekana upande wa kulia (Applied Steps). Unaweza kurudi au kufuta hatua.",
              "Every step appears on the right (Applied Steps). You can step back or delete steps.",
            ),
            l(
              "Close & Load → data safi inaingia kwenye Table. Wiki ijayo: weka faili jipya, Data → Refresh All.",
              "Close & Load → clean data lands in a Table. Next week: drop in the new file, Data → Refresh All.",
            ),
          ],
        },
        {
          k: "table",
          head: [l("Zana", "Tool"), l("Kazi", "Job")],
          rows: [
            ["Power Query", l("Kuleta na kusafisha data (ETL)", "Bring in and clean data (ETL)")],
            [
              "Merge / Append Queries",
              l(
                "Kuunganisha majedwali (kama VLOOKUP kubwa) au kuyapanga juu kwa juu",
                "Join tables (like a big VLOOKUP) or stack them",
              ),
            ],
            [
              "Data Model / Power Pivot",
              l(
                "Mamilioni ya mistari, mahusiano kati ya majedwali",
                "Millions of rows, relationships between tables",
              ),
            ],
            [
              "DAX",
              l(
                "Fomula za Power Pivot, mf. Total Sales := SUM(Sales[Amount])",
                "Power Pivot formulas, e.g. Total Sales := SUM(Sales[Amount])",
              ),
            ],
            [
              "Power BI",
              l(
                "Hatua inayofuata: dashboard za mtandaoni zinazoshirikiwa",
                "The next step: shared online dashboards",
              ),
            ],
          ],
        },
        {
          k: "tip",
          t: l(
            "Unpivot ni muhimu sana: inageuza jedwali lenye miezi kama safu (Jan, Feb, Mar…) kuwa safu mbili (Month, Value) ambazo PivotTable inazipenda.",
            "Unpivot is a superpower: it turns a table with months as columns (Jan, Feb, Mar…) into two columns (Month, Value) that PivotTables love.",
          ),
        },
      ],
      quiz: [
        {
          q: l("Faida kuu ya Power Query ni?", "Power Query's main benefit is?"),
          options: [
            l("Chati nzuri", "Nice charts"),
            l("Kurudia hatua za kusafisha kwa Refresh", "Repeating cleaning steps with Refresh"),
            l("Kuandika barua", "Writing letters"),
            l("Kuchapisha", "Printing"),
          ],
          answer: 1,
          why: l(
            "Hatua zinarekodiwa mara moja, zinatumika kila wiki.",
            "Steps are recorded once and reused every week.",
          ),
        },
        {
          q: l(
            "Kugeuza safu za miezi kuwa mistari (Month, Value) unatumia?",
            "To turn month columns into rows (Month, Value) you use?",
          ),
          options: [
            l("Transpose", "Transpose"),
            l("Unpivot", "Unpivot"),
            l("Sort", "Sort"),
            l("Merge", "Merge"),
          ],
          answer: 1,
          why: l("Unpivot Columns kwenye Power Query.", "Unpivot Columns in Power Query."),
        },
        {
          q: l("Hatua za Power Query zinaonekana wapi?", "Where do Power Query steps appear?"),
          options: [
            l("Status bar", "Status bar"),
            l("Applied Steps", "Applied Steps"),
            l("Name Box", "Name Box"),
            l("Formula bar ya Excel", "Excel's formula bar"),
          ],
          answer: 1,
          why: l(
            "Upande wa kulia wa Power Query Editor.",
            "On the right of the Power Query Editor.",
          ),
        },
      ],
    },
    {
      id: "excel-macros",
      title: l("Macros na VBA: kuendesha kazi zenyewe", "Macros and VBA: automating work"),
      minutes: 11,
      intro: l(
        "Macro ni mfululizo wa hatua uliorekodiwa. VBA ni lugha inayoandika macro hizo. Kazi ya dakika 20 inaweza kuwa kubofya kimoja.",
        "A macro is a recorded series of steps. VBA is the language behind them. A 20-minute job can become one click.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Washa tabo ya Developer: File → Options → Customize Ribbon → Developer.",
              "Turn on the Developer tab: File → Options → Customize Ribbon → Developer.",
            ),
            l(
              "Developer → Record Macro, lipe jina (bila nafasi), fanya hatua zako, kisha Stop Recording.",
              "Developer → Record Macro, name it (no spaces), do your steps, then Stop Recording.",
            ),
            l(
              "Hifadhi kama .xlsm (Excel Macro-Enabled Workbook). .xlsx inafuta macro.",
              "Save as .xlsm (Excel Macro-Enabled Workbook). .xlsx removes macros.",
            ),
            l(
              "Alt + F11 inafungua VBA Editor kuona na kurekebisha code.",
              "Alt + F11 opens the VBA Editor to see and edit the code.",
            ),
            l(
              "Weka kitufe: Insert → Shapes, bofya kulia → Assign Macro.",
              "Add a button: Insert → Shapes, right-click → Assign Macro.",
            ),
          ],
        },
        {
          k: "code",
          code: 'Sub FormatReport()\n    Range("A1:D1").Font.Bold = True\n    Range("D2:D500").NumberFormat = "#,##0"\n    Columns("A:D").AutoFit\n    MsgBox "Ripoti iko tayari!"\nEnd Sub',
          t: l("Macro rahisi ya VBA", "A simple VBA macro"),
        },
        {
          k: "warn",
          t: l(
            'Macro zinaweza kubeba virusi. Usiwashe "Enable Content" kwenye faili la .xlsm kutoka kwa mtu usiyemjua au barua pepe ya kushtukiza.',
            'Macros can carry malware. Never click "Enable Content" on an .xlsm from someone you don\'t know or an unexpected email.',
          ),
        },
        {
          k: "tip",
          t: l(
            "Kwa Excel ya mtandaoni na Google Sheets, automation inafanywa kwa Office Scripts (TypeScript) na Apps Script (JavaScript) badala ya VBA.",
            "In Excel on the web and Google Sheets, automation uses Office Scripts (TypeScript) and Apps Script (JavaScript) instead of VBA.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Faili lenye macro linahifadhiwa kwa muundo gani?",
            "A workbook with macros is saved as?",
          ),
          options: [l(".xlsx", ".xlsx"), l(".xlsm", ".xlsm"), l(".csv", ".csv"), l(".pdf", ".pdf")],
          answer: 1,
          why: l("m = macro-enabled.", "m = macro-enabled."),
        },
        {
          q: l("Njia ya mkato ya VBA Editor ni?", "The VBA Editor shortcut is?"),
          options: [
            l("Alt + F11", "Alt + F11"),
            l("Ctrl + F11", "Ctrl + F11"),
            l("F5", "F5"),
            l("Alt + F4", "Alt + F4"),
          ],
          answer: 0,
          why: l(
            "Alt + F11 inafungua na kufunga editor.",
            "Alt + F11 opens and closes the editor.",
          ),
        },
        {
          q: l(
            "Umepokea .xlsm kwa barua pepe usiyoitarajia. Ufanye nini?",
            "You get an unexpected .xlsm by email. What do you do?",
          ),
          options: [
            l("Enable Content haraka", "Enable Content quickly"),
            l(
              "Usiwashe macro, thibitisha na mtumaji kwanza",
              "Don't enable macros; verify with the sender first",
            ),
            l("Ituma kwa wengine", "Forward it"),
            l("Ibadilishe jina", "Rename it"),
          ],
          answer: 1,
          why: l(
            "Macro hasidi ni njia ya kawaida ya mashambulizi.",
            "Malicious macros are a common attack route.",
          ),
        },
      ],
    },
    {
      id: "excel-master",
      title: l(
        "Mwongozo wa mtaalamu: ulinzi, kushiriki na kuchapisha",
        "Expert checklist: protect, share and print",
      ),
      minutes: 9,
      intro: l(
        "Kitabu cha Excel cha kitaalamu ni sahihi, kinalindwa, kinasomeka na kinachapishwa vizuri. Hii ni orodha ya mwisho kabla ya kukabidhi.",
        "A professional workbook is correct, protected, readable and prints well. This is the final checklist before handing it over.",
      ),
      blocks: [
        { k: "h", t: l("Muundo wa kitabu", "Workbook structure") },
        {
          k: "list",
          items: [
            l(
              "Sheet ya Inputs (dhana zinazobadilika, rangi ya bluu), Calculations, na Output/Dashboard. Usichanganye.",
              "An Inputs sheet (changeable assumptions, blue), Calculations, and Output/Dashboard. Don't mix them.",
            ),
            l(
              "Hakuna namba zilizoandikwa ndani ya fomula: =B2*18% ni mbaya, =B2*$Rate ni nzuri (tumia Define Name).",
              "No hard-coded numbers in formulas: =B2*18% is bad, =B2*Rate is good (use Define Name).",
            ),
            l(
              'Majina ya sheet yenye maana, tabo za rangi, na sheet ya "Soma Kwanza" kueleza kitabu.',
              'Meaningful sheet names, coloured tabs, and a "Read Me" sheet explaining the workbook.',
            ),
          ],
        },
        { k: "h", t: l("Kulinda", "Protecting") },
        {
          k: "list",
          items: [
            l(
              "Fungua visanduku vya input (Format Cells → Protection → ondoa Locked), kisha Review → Protect Sheet.",
              "Unlock input cells (Format Cells → Protection → untick Locked), then Review → Protect Sheet.",
            ),
            l(
              "Protect Workbook inazuia kufuta au kuongeza sheet.",
              "Protect Workbook stops sheets being deleted or added.",
            ),
            l(
              "File → Info → Protect Workbook → Encrypt with Password kwa faili la siri.",
              "File → Info → Protect Workbook → Encrypt with Password for confidential files.",
            ),
          ],
        },
        { k: "h", t: l("Kushirikiana na kuchapisha", "Collaborating and printing") },
        {
          k: "list",
          items: [
            l(
              "Hifadhi OneDrive/SharePoint → Share: watu wanahariri pamoja; Version History inarudisha matoleo ya zamani.",
              "Save to OneDrive/SharePoint → Share: people co-edit; Version History restores old versions.",
            ),
            l(
              "Page Layout → Print Area, Print Titles (rudia mstari wa vichwa kila ukurasa), Fit to 1 page wide.",
              "Page Layout → Print Area, Print Titles (repeat the header row on every page), Fit to 1 page wide.",
            ),
            l(
              "Kabla ya kutuma: Ctrl + Home kwenye kila sheet, futa data za majaribio, Check Accessibility, hifadhi PDF ya ripoti.",
              "Before sending: Ctrl + Home on every sheet, delete test data, Check Accessibility, save a PDF of the report.",
            ),
          ],
        },
        {
          k: "keys",
          rows: [
            ["Ctrl + Arrow", l("Ruka hadi mwisho wa data", "Jump to the edge of the data")],
            [
              "Ctrl + Shift + Arrow",
              l("Chagua hadi mwisho wa data", "Select to the edge of the data"),
            ],
            ["Ctrl + PgUp / PgDn", l("Badili sheet", "Switch sheets")],
            ["F4 (si ndani ya fomula)", l("Rudia kitendo cha mwisho", "Repeat the last action")],
            ["Alt", l("Onyesha herufi za njia za mkato za Ribbon", "Show Ribbon key tips")],
            ["Ctrl + Alt + V", "Paste Special"],
            ["Ctrl + ` ", "Show Formulas"],
          ],
        },
      ],
      quiz: [
        {
          q: l(
            "Kwa nini kuepuka =B2*18% ndani ya fomula nyingi?",
            "Why avoid =B2*18% inside many formulas?",
          ),
          options: [
            l("Ni ndefu", "It's long"),
            l(
              "Kiwango kikibadilika lazima ubadilishe kila fomula",
              "When the rate changes you must edit every formula",
            ),
            l("Excel haikubali %", "Excel rejects %"),
            l("Inapunguza kasi", "It's slow"),
          ],
          answer: 1,
          why: l("Weka 18% kwenye kisanduku kimoja chenye jina.", "Put 18% in one named cell."),
        },
        {
          q: l(
            "Ili watu waandike kwenye visanduku vya input tu, unafanya nini?",
            "To let people type only in input cells, you…",
          ),
          options: [
            l("Unaficha sheet", "Hide the sheet"),
            l(
              "Unafungua visanduku vya input kisha Protect Sheet",
              "Unlock input cells, then Protect Sheet",
            ),
            l("Unafuta fomula", "Delete formulas"),
            l("Unabadilisha rangi", "Change colours"),
          ],
          answer: 1,
          why: l(
            "Visanduku vyote ni Locked kwa chaguo-msingi; ulinzi unawashwa na Protect Sheet.",
            "All cells are Locked by default; protection starts with Protect Sheet.",
          ),
        },
        {
          q: l(
            "Kurudia mstari wa vichwa kila ukurasa unaochapishwa unatumia?",
            "To repeat the header row on every printed page you use?",
          ),
          options: [
            l("Freeze Panes", "Freeze Panes"),
            l("Print Titles", "Print Titles"),
            l("Header & Footer", "Header & Footer"),
            l("Page Break", "Page Break"),
          ],
          answer: 1,
          why: l(
            "Freeze ni kwa skrini; Print Titles ni kwa karatasi.",
            "Freeze is for the screen; Print Titles is for paper.",
          ),
        },
      ],
    },
  ],
};
