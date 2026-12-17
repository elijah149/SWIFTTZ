import { Q2 } from "@/lib/learn/deep2";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q2(
    [
      "Ripoti ya mauzo inaonyesha SUM = 0 ingawa bei zinaonekana. Sababu inayowezekana zaidi?",
      "A sales report shows SUM = 0 although prices are visible. Most likely cause?",
    ],
    [
      ["Bei zimehifadhiwa kama maandishi", "Prices are stored as text"],
      ["Nguzo nyembamba", "Column too narrow"],
      ["Format ya sarafu", "Currency format"],
      ["Freeze Panes", "Freeze Panes"],
    ],
    0,
    [
      "Namba-maandishi hazihesabiwi; zibadilishe kwa VALUE au Text to Columns.",
      "Text-numbers aren't counted; convert them with VALUE or Text to Columns.",
    ],
  ),
  Q2(
    [
      "Umenakili =B2*E1 chini na majibu yamekuwa 0. Kiwango cha VAT kiko E1. Rekebisha vipi?",
      "You copied =B2*E1 down and got zeros. The VAT rate is in E1. Fix?",
    ],
    [
      ["=B2*$E$1", "=B2*$E$1"],
      ["=B2*E2", "=B2*E2"],
      ["=SUM(B2,E1)", "=SUM(B2,E1)"],
      ["=B$2*E1", "=B$2*E1"],
    ],
    0,
    ["$ inafunga E1 ili isisogee ukinakili.", "$ locks E1 so it doesn't move when copied."],
  ),
  Q2(
    [
      "Meneja anauliza mauzo ya Asha mkoa wa Dar mwezi Novemba. Fomula moja sahihi?",
      "The manager asks for Asha's Dar sales in November. One correct formula?",
    ],
    [
      [
        "SUMIFS yenye masharti ya muuzaji, mkoa na tarehe",
        "SUMIFS with rep, region and date criteria",
      ],
      ["SUMIF moja", "One SUMIF"],
      ["VLOOKUP", "VLOOKUP"],
      ["COUNTIFS", "COUNTIFS"],
    ],
    0,
    [
      "SUMIFS inajumlisha kwa masharti mengi, ikiwemo kipindi cha tarehe.",
      "SUMIFS totals with many criteria, including a date range.",
    ],
  ),
  Q2(
    [
      "VLOOKUP inarudisha bei isiyo sahihi bila kosa lolote. Huenda nini kimesahaulika?",
      "VLOOKUP returns a wrong price with no error. What was probably forgotten?",
    ],
    [
      ["FALSE kwa ulinganifu kamili", "FALSE for exact match"],
      ["Format ya namba", "Number format"],
      ["IFERROR", "IFERROR"],
      ["$ kwenye thamani", "$ on the value"],
    ],
    0,
    [
      "Bila FALSE, VLOOKUP hutafuta ulinganifu wa takriban.",
      "Without FALSE, VLOOKUP does an approximate match.",
    ],
  ),
  Q2(
    [
      "Una mauzo 15,000 na unahitaji jumla kwa mkoa na robo mwaka kwa dakika 2. Zana bora?",
      "You have 15,000 sales and need totals by region and quarter in 2 minutes. Best tool?",
    ],
    [
      ["PivotTable yenye Group by Quarters", "A PivotTable grouped by Quarters"],
      ["Kuchuja kwa mkono", "Filtering by hand"],
      ["Conditional Formatting", "Conditional Formatting"],
      ["Flash Fill", "Flash Fill"],
    ],
    0,
    [
      "PivotTable inafupisha data kubwa bila fomula.",
      "A PivotTable summarises big data without formulas.",
    ],
  ),
  Q2(
    [
      'Wauzaji wanaandika mkoa kama "Dar", "DSM" na "dar es salaam". Kuzuia hili baadaye?',
      'Reps type the region as "Dar", "DSM" and "dar es salaam". How to prevent this?',
    ],
    [
      ["Data Validation ya List (drop-down)", "Data Validation List (drop-down)"],
      ["Bold", "Bold"],
      ["Freeze Panes", "Freeze Panes"],
      ["Wrap Text", "Wrap Text"],
    ],
    0,
    ["Drop-down inalazimisha thamani moja sahihi.", "A drop-down forces one correct value."],
  ),
  Q2(
    [
      "Mkopo wa TSh 5,000,000 kwa 18% kwa mwaka, miezi 24. Fomula ya malipo ya kila mwezi?",
      "A TSh 5,000,000 loan at 18% a year for 24 months. Monthly payment formula?",
    ],
    [
      ["=-PMT(18%/12,24,5000000)", "=-PMT(18%/12,24,5000000)"],
      ["=PMT(18%,24,5000000)", "=PMT(18%,24,5000000)"],
      ["=5000000/24", "=5000000/24"],
      ["=FV(18%/12,24,5000000)", "=FV(18%/12,24,5000000)"],
    ],
    0,
    ["Kiwango na vipindi lazima viwe vya mwezi.", "Rate and periods must both be monthly."],
  ),
  Q2(
    [
      "Chati ya kila siku haionyeshi siku mpya unazoongeza. Suluhisho la kudumu?",
      "A daily chart doesn't show the new days you add. Lasting fix?",
    ],
    [
      [
        "Badilisha data kuwa Excel Table (Ctrl + T)",
        "Convert the data to an Excel Table (Ctrl + T)",
      ],
      ["Tengeneza chati mpya kila siku", "Make a new chart daily"],
      ["Weka 3D", "Use 3D"],
      ["Ficha safu", "Hide rows"],
    ],
    0,
    [
      "Table inakua yenyewe na chati inafuata.",
      "A Table grows automatically and the chart follows.",
    ],
  ),
  Q2(
    [
      "Seli inaonyesha #N/A kwenye lookup ya code ya bidhaa. Maana yake?",
      "A cell shows #N/A in a product-code lookup. Meaning?",
    ],
    [
      ["Code haikupatikana kwenye jedwali", "The code wasn't found in the table"],
      ["Kugawanya kwa sifuri", "Division by zero"],
      ["Jina la function limekosewa", "Misspelled function"],
      ["Nguzo nyembamba", "Column too narrow"],
    ],
    0,
    [
      "Kagua nafasi za ziada au namba-maandishi kwenye code.",
      "Check codes for extra spaces or text-numbers.",
    ],
  ),
  Q2(
    [
      "Kikokotoo kinatumwa kwa wauzaji 10; hawapaswi kubadilisha fomula. Unafanya nini?",
      "A calculator goes to 10 reps who must not change formulas. What do you do?",
    ],
    [
      ["Fungua seli za ingizo kisha Protect Sheet", "Unlock input cells then Protect Sheet"],
      ["Ficha nguzo", "Hide columns"],
      ["Hifadhi kama PDF", "Save as PDF"],
      ["Weka rangi nyekundu", "Colour them red"],
    ],
    0,
    [
      "Seli za ingizo zinabaki wazi, fomula zinalindwa.",
      "Inputs stay editable while formulas are protected.",
    ],
  ),
  Q2(
    [
      "Kila Jumatatu unapokea CSV 4 za matawi na kuzisafisha kwa saa 2. Njia ya kitaalamu?",
      "Every Monday you get 4 branch CSVs and spend 2 hours cleaning them. Professional approach?",
    ],
    [
      ["Power Query ya folda + Refresh", "A folder Power Query + Refresh"],
      ["Kunakili-bandika haraka zaidi", "Copy-paste faster"],
      ["Conditional Formatting", "Conditional Formatting"],
      ["Kuchapisha", "Print them"],
    ],
    0,
    [
      "Power Query inarudia hatua za kusafisha kwa kubofya mara moja.",
      "Power Query repeats the cleaning steps with one click.",
    ],
  ),
  Q2(
    [
      "Unataka orodha ya mikoa ya kipekee iliyopangwa inayojisasisha data ikiongezeka (Excel 365).",
      "You want a sorted unique region list that updates as data grows (Excel 365).",
    ],
    [
      ["=SORT(UNIQUE(B2:B500))", "=SORT(UNIQUE(B2:B500))"],
      ["Remove Duplicates", "Remove Duplicates"],
      ["=COUNTIF(B:B,B2)", "=COUNTIF(B:B,B2)"],
      ["Filter → Unique", "Filter → Unique"],
    ],
    0,
    [
      "Dynamic arrays hujisasisha; Remove Duplicates ni ya mara moja.",
      "Dynamic arrays update; Remove Duplicates is one-off.",
    ],
  ),
];
