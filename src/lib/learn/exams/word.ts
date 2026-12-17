import { Q2 } from "@/lib/learn/deep2";
import type { QuickCheck } from "@/lib/learn/types";

export const exam: QuickCheck[] = [
  Q2(
    [
      "Ripoti yako ya kurasa 60 inahitaji jalada bila namba, kurasa za mwanzo i–v na sura kuanza 1. Unafanya nini?",
      "Your 60-page report needs a cover with no number, front pages i–v and chapters starting at 1. What do you do?",
    ],
    [
      [
        "Section breaks (Next Page) na kuzima Link to Previous kwenye footers",
        "Section breaks (Next Page) and turn off Link to Previous in the footers",
      ],
      ["Hati tatu tofauti", "Three separate documents"],
      ["Kuandika namba kwa mkono", "Type the numbers by hand"],
      ["Page breaks tu", "Page breaks only"],
    ],
    0,
    [
      "Kila sehemu inaweza kuwa na mpangilio wake wa namba baada ya kuzima Link to Previous.",
      "Each section can have its own numbering after turning off Link to Previous.",
    ],
  ),
  Q2(
    [
      "Msimamizi anataka vichwa vyote 45 vibadilishwe kutoka bluu kuwa nyeusi. Njia ya haraka?",
      "Your supervisor wants all 45 headings changed from blue to black. Fastest way?",
    ],
    [
      ["Modify Heading styles", "Modify the Heading styles"],
      ["Format Painter kwa kila kimoja", "Format Painter on each"],
      ["Find & Replace", "Find & Replace"],
      ["Kuandika upya vichwa", "Retype the headings"],
    ],
    0,
    [
      "Kubadilisha style kunabadilisha kila kichwa kinachoitumia mara moja.",
      "Changing the style updates every heading that uses it at once.",
    ],
  ),
  Q2(
    [
      'Umeongeza picha mpya mwanzoni; sasa "Figure 3" kwenye maandishi si sahihi. Nini kilikosewa?',
      'You added a picture at the start; now "Figure 3" in the text is wrong. What was missed?',
    ],
    [
      ["Cross-reference na kusasisha fields (F9)", "Cross-reference and updating fields (F9)"],
      ["Compress Pictures", "Compress Pictures"],
      ["Track Changes", "Track Changes"],
      ["Styles za aya", "Paragraph styles"],
    ],
    0,
    [
      "Cross-references zinajisasisha ukibonyeza Ctrl + A kisha F9.",
      "Cross-references update when you press Ctrl + A then F9.",
    ],
  ),
  Q2(
    [
      "Mhariri amebadilisha hati yako bila Track Changes. Unawezaje kuona mabadiliko?",
      "An editor changed your document without Track Changes. How can you see the changes?",
    ],
    [
      ["Review → Compare na toleo la asili", "Review → Compare with the original"],
      ["Spelling & Grammar", "Spelling & Grammar"],
      ["Navigation Pane", "Navigation Pane"],
      ["Haiwezekani", "It's impossible"],
    ],
    0,
    [
      "Compare inaonyesha tofauti zote kama tracked changes.",
      "Compare shows every difference as tracked changes.",
    ],
  ),
  Q2(
    [
      "Unahitaji vyeti 120 vyenye majina tofauti kutoka orodha ya Excel. Zana sahihi?",
      "You need 120 certificates with different names from an Excel list. Right tool?",
    ],
    [
      ["Mail Merge", "Mail Merge"],
      ["Copy-paste", "Copy-paste"],
      ["Templates peke yake", "Templates alone"],
      ["SmartArt", "SmartArt"],
    ],
    0,
    [
      "Mail Merge inaunda nakala moja kwa kila safu ya data.",
      "Mail Merge creates one copy per data row.",
    ],
  ),
  Q2(
    [
      "Mwalimu anabadilisha mtindo wa marejeo kutoka APA kuwa IEEE siku moja kabla. Ukitumia Word citations unafanya nini?",
      "The lecturer switches referencing from APA to IEEE a day before. Using Word citations, what do you do?",
    ],
    [
      ["Badilisha Style kwenye References", "Change the Style in References"],
      ["Andika upya marejeo yote", "Rewrite all references"],
      ["Futa Bibliography", "Delete the Bibliography"],
      ["Hifadhi kama PDF", "Save as PDF"],
    ],
    0,
    [
      "Citations na bibliography zinabadilika zenyewe kufuata mtindo mpya.",
      "Citations and bibliography reformat automatically to the new style.",
    ],
  ),
  Q2(
    [
      "Jedwali refu linavuka kurasa 3 na vichwa vinaonekana ukurasa wa kwanza tu. Suluhisho?",
      "A long table spans 3 pages and headings show only on page 1. Fix?",
    ],
    [
      ["Repeat Header Rows", "Repeat Header Rows"],
      ["Nakili vichwa kwa mkono", "Copy headings by hand"],
      ["Landscape", "Landscape"],
      ["Merge cells", "Merge cells"],
    ],
    0,
    [
      "Repeat Header Rows huonyesha safu ya vichwa kila ukurasa.",
      "Repeat Header Rows shows the header row on every page.",
    ],
  ),
  Q2(
    [
      "Fomu ya maombi itajazwa na watu wengi lakini maandishi ya masharti yasibadilishwe. Unatumia nini?",
      "An application form will be filled by many people but the terms text must not change. What do you use?",
    ],
    [
      [
        "Content controls + Restrict Editing (Filling in forms)",
        "Content controls + Restrict Editing (Filling in forms)",
      ],
      ["Mistari ya ______", "______ lines"],
      ["Watermark", "Watermark"],
      ["Header", "Header"],
    ],
    0,
    ["Ulinzi unaruhusu kujaza visanduku tu.", "Protection allows filling the boxes only."],
  ),
  Q2(
    [
      "Jedwali pana katikati ya ripoti ya Portrait linahitaji ukurasa wa Landscape. Vipi bila kugeuza hati yote?",
      "A wide table in a Portrait report needs a Landscape page. How without rotating the whole document?",
    ],
    [
      [
        "Section breaks kabla na baada, kisha Landscape kwa sehemu hiyo",
        "Section breaks before and after, then Landscape for that section",
      ],
      ["Punguza fonti hadi 6 pt", "Shrink the font to 6 pt"],
      ["Weka jedwali kama picha", "Paste the table as a picture"],
      ["Haiwezekani", "Impossible"],
    ],
    0,
    ["Mwelekeo ni mpangilio wa section.", "Orientation is a section setting."],
  ),
  Q2(
    [
      "Kampuni inataka barua zote zianze na nembo, fonti na rangi zake. Suluhisho la kudumu?",
      "A company wants every letter to start with its logo, fonts and colours. Lasting solution?",
    ],
    [
      ["Template (.dotx) yenye styles na theme", "A template (.dotx) with styles and theme"],
      ["Kunakili barua ya zamani", "Copy an old letter"],
      ["Kutuma PDF", "Send a PDF"],
      ["Kutumia WordArt", "Use WordArt"],
    ],
    0,
    [
      "Template inaunda hati mpya bila kubadilisha ya asili.",
      "A template creates new documents without changing the original.",
    ],
  ),
  Q2(
    ["Unatuma CV yako kwa HR. Muundo gani ni bora?", "You're sending your CV to HR. Best format?"],
    [
      ['PDF yenye jina "Jina-Ukoo-CV.pdf"', 'PDF named "Firstname-Lastname-CV.pdf"'],
      [".docx yenye comments", ".docx with comments"],
      ["Picha ya skrini", "A screenshot"],
      ["Faili la .txt", "A .txt file"],
    ],
    0,
    [
      "PDF huhifadhi mpangilio; jina la wazi linasaidia HR.",
      "PDF keeps the layout; a clear name helps HR.",
    ],
  ),
  Q2(
    [
      "Kabla ya kutuma ripoti ya mwisho kama PDF, hatua gani muhimu zaidi?",
      "Before sending a final report as PDF, which step matters most?",
    ],
    [
      [
        "Sasisha fields (TOC, captions) na ondoa markup",
        "Update fields (TOC, captions) and remove markup",
      ],
      ["Ongeza rangi zaidi", "Add more colour"],
      ["Badilisha fonti zote", "Change all fonts"],
      ["Zima Spelling", "Turn off Spelling"],
    ],
    0,
    [
      "TOC iliyopitwa na wakati au mabadiliko yaliyobaki yanaonekana kwenye PDF.",
      "An outdated TOC or leftover changes show in the PDF.",
    ],
  ),
];
