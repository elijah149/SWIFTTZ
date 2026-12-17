import { l, type Chapter } from "@/lib/learn/types";

export const wordIntermediate: Chapter = {
  title: l(
    "Ngazi ya kati: nyaraka ndefu na za kitaalamu",
    "Intermediate: long and professional documents",
  ),
  level: "intermediate",
  lessons: [
    {
      id: "word-pictures",
      title: l(
        "Picha, maumbo, SmartArt na text wrapping",
        "Pictures, shapes, SmartArt and text wrapping",
      ),
      minutes: 9,
      intro: l(
        'Picha inayosogeza maandishi yote ni tatizo la kawaida. Siri ni Layout Options (text wrapping) na kuelewa "anchor".',
        'A picture that pushes all your text around is a classic problem. The secret is Layout Options (text wrapping) and understanding the "anchor".',
      ),
      blocks: [
        {
          k: "table",
          head: [l("Wrap", "Wrap"), l("Tabia", "Behaviour"), l("Tumia kwa", "Use for")],
          rows: [
            [
              "In Line with Text",
              l(
                "Picha ni kama herufi kubwa ndani ya mstari",
                "The picture behaves like a big letter in the line",
              ),
              l(
                "Picha zenye caption katikati ya ukurasa",
                "Captioned pictures centred on the page",
              ),
            ],
            [
              "Square / Tight",
              l("Maandishi yanazunguka picha", "Text flows around the picture"),
              l("Picha ndogo kando ya aya", "Small pictures beside a paragraph"),
            ],
            [
              "Top and Bottom",
              l("Maandishi juu na chini tu", "Text above and below only"),
              l("Michoro mipana", "Wide diagrams"),
            ],
            [
              "Behind / In Front of Text",
              l("Picha iko nyuma au juu ya maandishi", "Picture sits behind or over the text"),
              l("Watermark, nembo, mapambo", "Watermarks, logos, decoration"),
            ],
          ],
        },
        {
          k: "list",
          items: [
            l(
              "Insert → Pictures (kutoka kompyuta), Icons, Shapes, SmartArt, Chart, Screenshot.",
              "Insert → Pictures (from this device), Icons, Shapes, SmartArt, Chart, Screenshot.",
            ),
            l(
              "Picture Format → Crop, Corrections, Compress Pictures (kupunguza ukubwa wa faili).",
              "Picture Format → Crop, Corrections, Compress Pictures (reduce the file size).",
            ),
            l(
              "SmartArt inageuza orodha kuwa mchoro: mchakato, mzunguko, muundo wa shirika (org chart).",
              "SmartArt turns a list into a diagram: process, cycle, organisation chart.",
            ),
            l(
              'References → Insert Caption: "Kielelezo 1: …". Namba zinajipanga zenyewe na zinaingia kwenye Table of Figures.',
              'References → Insert Caption: "Figure 1: …". Numbers update themselves and feed a Table of Figures.',
            ),
            l(
              "Alt Text (bofya kulia picha): maelezo kwa wasioona na wanaotumia screen reader.",
              "Alt Text (right-click the picture): a description for people using screen readers.",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Kwa nyaraka zenye picha nyingi, weka kila picha In Line with Text ndani ya aya yake. Ni imara zaidi kuliko Square ukiongeza au kufuta maandishi.",
            "In picture-heavy documents, keep each picture In Line with Text in its own paragraph. It is far more stable than Square when text is added or removed.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Kuweka nembo hafifu nyuma ya maandishi unatumia?",
            "To put a faint logo behind the text you use?",
          ),
          options: [
            l("In Line with Text", "In Line with Text"),
            l("Behind Text", "Behind Text"),
            l("Square", "Square"),
            l("Top and Bottom", "Top and Bottom"),
          ],
          answer: 1,
          why: l("Behind Text haisukumi maandishi.", "Behind Text doesn't push the text."),
        },
        {
          q: l("Faida ya Insert Caption ni?", "The benefit of Insert Caption is?"),
          options: [
            l("Inapamba picha", "It decorates the picture"),
            l(
              "Namba za vielelezo zinajipanga na kujenga orodha ya vielelezo",
              "Figure numbers update and build a list of figures",
            ),
            l("Inabana picha", "It compresses the picture"),
            l("Inaongeza mpaka", "It adds a border"),
          ],
          answer: 1,
          why: l(
            "Ukiongeza picha katikati, namba zote zinasasishwa.",
            "Insert a picture in the middle and every number updates.",
          ),
        },
        {
          q: l("Alt Text ni kwa ajili ya?", "Alt Text is for?"),
          options: [
            l("Kupunguza ukubwa", "Reducing size"),
            l("Watu wanaotumia screen reader", "People who use screen readers"),
            l("Kubadili rangi", "Changing colour"),
            l("Kunakili picha", "Copying the picture"),
          ],
          answer: 1,
          why: l("Ni sehemu ya Accessibility.", "It's part of accessibility."),
        },
      ],
    },
    {
      id: "word-sections",
      title: l(
        "Section breaks, Header/Footer na namba za kurasa",
        "Section breaks, header/footer and page numbers",
      ),
      minutes: 10,
      intro: l(
        "Ripoti ya chuo inahitaji jalada bila namba, utangulizi kwa i, ii, iii, na sura kuanza 1. Hiyo inawezekana kwa Section Breaks.",
        "A college report needs a cover with no number, front matter in i, ii, iii, and chapters starting at 1. That's what Section Breaks are for.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Break", "Break"), l("Inafanya nini", "What it does")],
          rows: [
            [
              "Page Break (Ctrl + Enter)",
              l("Ukurasa mpya, mpangilio ule ule", "New page, same layout"),
            ],
            [
              "Section Break – Next Page",
              l(
                "Sehemu mpya kwenye ukurasa mpya: header, namba, mwelekeo vinaweza kutofautiana",
                "New section on a new page: header, numbering, orientation can differ",
              ),
            ],
            [
              "Section Break – Continuous",
              l(
                "Sehemu mpya kwenye ukurasa ule ule (mf. kubadili kuwa safu 2)",
                "New section on the same page (e.g. switch to 2 columns)",
              ),
            ],
          ],
        },
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Weka Section Break (Next Page) baada ya jalada na baada ya utangulizi: Layout → Breaks.",
              "Insert a Section Break (Next Page) after the cover and after the front matter: Layout → Breaks.",
            ),
            l(
              'Bofya mara mbili footer ya sehemu ya 3 → zima "Link to Previous".',
              'Double-click the footer in section 3 → turn off "Link to Previous".',
            ),
            l(
              "Insert → Page Number → Format Page Numbers → Start at: 1.",
              "Insert → Page Number → Format Page Numbers → Start at: 1.",
            ),
            l(
              "Sehemu ya 2: Format Page Numbers → i, ii, iii.",
              "Section 2: Format Page Numbers → i, ii, iii.",
            ),
            l(
              "Jalada: Different First Page au futa namba yake.",
              "Cover: Different First Page, or delete its number.",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Jedwali pana katikati ya ripoti? Liweke kwenye sehemu yake (Next Page kabla na baada) kisha Layout → Orientation → Landscape kwa sehemu hiyo tu.",
            "A wide table mid-report? Put it in its own section (Next Page before and after) and set Layout → Orientation → Landscape for that section only.",
          ),
        },
        {
          k: "keys",
          rows: [
            ["Ctrl + Enter", "Page Break"],
            ["Ctrl + Shift + Enter", "Column Break"],
            [
              "Double-click ⤒ / ⤓",
              l(
                "Bofya mara mbili juu/chini ya ukurasa kufungua header/footer",
                "Double-click the top/bottom of the page to open header/footer",
              ),
            ],
          ],
        },
      ],
      lab: {
        kind: "doc",
        features: ["headerFooter"],
        task: l(
          'Andika kwenye Header: "Ripoti ya Mradi 2026", kisha weka namba ya ukurasa kwenye footer kwa kitufe cha Namba ya ukurasa.',
          'Type in the Header: "Project Report 2026", then add a page number to the footer with the Page number button.',
        ),
        html: l(
          "<h1>1. Utangulizi</h1><p>Ripoti hii inaeleza mradi wa gari la roboti linalokwepa vizuizi.</p>",
          "<h1>1. Introduction</h1><p>This report describes the obstacle-avoiding robot car project.</p>",
        ),
        checks: [
          {
            type: "header",
            text: "2026",
            label: l(
              "Header ina kichwa cha ripoti (2026)",
              "The header holds the report title (2026)",
            ),
          },
          {
            type: "pageNumber",
            label: l("Footer ina namba ya ukurasa", "The footer has a page number"),
          },
        ],
        hint: l(
          'Bofya mstari wa juu wenye maandishi "Header", andika. Kisha bofya kitufe cha # Namba ya ukurasa.',
          'Click the top strip labelled "Header" and type. Then click the # Page number button.',
        ),
      },
      quiz: [
        {
          q: l(
            "Ili sura ya 1 ianze na ukurasa namba 1 baada ya jalada, unahitaji?",
            "To start chapter 1 at page 1 after the cover, you need?",
          ),
          options: [
            l("Page Break", "Page Break"),
            l("Section Break (Next Page) + Start at 1", "Section Break (Next Page) + Start at 1"),
            l("Enter nyingi", "Lots of Enters"),
            l("Ukurasa mpya wa Word", "A new Word file"),
          ],
          answer: 1,
          why: l(
            "Kila sehemu inaweza kuwa na namba zake.",
            "Each section can have its own numbering.",
          ),
        },
        {
          q: l(
            '"Link to Previous" ikiwa imewashwa, header ya sehemu mpya…',
            'With "Link to Previous" on, the new section\'s header…',
          ),
          options: [
            l("Ni tofauti", "Is different"),
            l("Ni ile ile ya sehemu iliyotangulia", "Is the same as the previous section's"),
            l("Inafutwa", "Is deleted"),
            l("Inakuwa namba", "Becomes a number"),
          ],
          answer: 1,
          why: l("Izime ili kuandika header tofauti.", "Turn it off to write a different header."),
        },
        {
          q: l(
            "Kuweka ukurasa mmoja tu Landscape unatumia?",
            "To make just one page landscape you use?",
          ),
          options: [
            l("Section Breaks kabla na baada", "Section breaks before and after"),
            l("Rotate", "Rotate"),
            l("Zoom", "Zoom"),
            l("Haiwezekani", "Impossible"),
          ],
          answer: 0,
          why: l("Mwelekeo ni mpangilio wa sehemu.", "Orientation is a section setting."),
        },
      ],
    },
    {
      id: "word-toc",
      title: l(
        "Yaliyomo (TOC), captions na cross-references",
        "Table of contents, captions and cross-references",
      ),
      minutes: 9,
      intro: l(
        "Ukitumia Heading styles, Word inajenga Yaliyomo yenye namba za kurasa sahihi kwa kubofya mara moja, na inaisasisha ukibadilisha hati.",
        "If you use Heading styles, Word builds a Table of Contents with correct page numbers in one click, and refreshes it when the document changes.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Weka Heading 1 kwa sura, Heading 2 kwa vichwa vidogo.",
              "Apply Heading 1 to chapters and Heading 2 to sub-headings.",
            ),
            l(
              "Bofya ukurasa mtupu baada ya jalada → References → Table of Contents → Automatic Table 1.",
              "Click the blank page after the cover → References → Table of Contents → Automatic Table 1.",
            ),
            l(
              "Ukibadilisha vichwa au kurasa: bofya TOC → Update Table → Update entire table.",
              "After changing headings or pages: click the TOC → Update Table → Update entire table.",
            ),
            l(
              "Ctrl + bofya kipengele cha TOC kunakupeleka kwenye kichwa hicho.",
              "Ctrl + click a TOC entry to jump to that heading.",
            ),
          ],
        },
        { k: "h", t: l("Cross-references", "Cross-references") },
        {
          k: "p",
          t: l(
            'Badala ya kuandika "angalia Jedwali 3" kwa mkono, tumia References → Cross-reference → Table → Only label and number. Jedwali likihamia namba 4, rejeleo linabadilika (F9 kusasisha).',
            'Instead of typing "see Table 3", use References → Cross-reference → Table → Only label and number. If the table becomes number 4, the reference follows (F9 to update).',
          ),
        },
        {
          k: "tip",
          t: l(
            "Kabla ya kuchapisha au kuhifadhi PDF: Ctrl + A kisha F9 inasasisha fields zote (TOC, captions, cross-references).",
            "Before printing or saving as PDF: Ctrl + A then F9 updates every field (TOC, captions, cross-references).",
          ),
        },
      ],
      lab: {
        kind: "doc",
        features: ["toc"],
        task: l(
          'Fanya "1. Utangulizi" na "2. Matokeo" ziwe Heading 1, "2.1 Majaribio" iwe Heading 2, kisha bofya TOC kuingiza Yaliyomo juu ya hati.',
          'Make "1. Introduction" and "2. Results" Heading 1, "2.1 Tests" Heading 2, then click TOC to insert a Table of Contents at the top.',
        ),
        html: l(
          "<p>1. Utangulizi</p><p>Lengo la mradi ni kujenga gari la roboti.</p><p>2. Matokeo</p><p>Gari lilikwepa vizuizi 9 kati ya 10.</p><p>2.1 Majaribio</p><p>Tulijaribu kwenye sakafu tatu tofauti.</p>",
          "<p>1. Introduction</p><p>The project goal is to build a robot car.</p><p>2. Results</p><p>The car avoided 9 out of 10 obstacles.</p><p>2.1 Tests</p><p>We tested on three different floors.</p>",
        ),
        checks: [
          { type: "tag", tag: "h1", min: 2, label: l("Heading 1 mbili", "Two Heading 1s") },
          {
            type: "tag",
            tag: "h2",
            text: "2.1",
            label: l('"2.1" ni Heading 2', '"2.1" is Heading 2'),
          },
          {
            type: "toc",
            label: l(
              "Yaliyomo yameingizwa na yana vichwa",
              "A TOC is inserted and lists the headings",
            ),
          },
        ],
        hint: l(
          "Weka headings kwanza (menyu ya Mtindo). TOC ikiingizwa kabla, bofya TOC tena kuisasisha.",
          "Apply headings first (Style menu). If you inserted the TOC earlier, click TOC again to update it.",
        ),
      },
      quiz: [
        {
          q: l(
            "Umeongeza sura mpya, TOC haionyeshi. Ufanye nini?",
            "You added a chapter but the TOC doesn't show it. What do you do?",
          ),
          options: [
            l("Andika kwa mkono", "Type it in"),
            l("Update Table → Update entire table", "Update Table → Update entire table"),
            l("Futa TOC", "Delete the TOC"),
            l("Hifadhi upya", "Save again"),
          ],
          answer: 1,
          why: l(
            "TOC ni field; inasasishwa kwa Update/F9.",
            "A TOC is a field; it refreshes with Update/F9.",
          ),
        },
        {
          q: l("Cross-reference inasaidia nini?", "What does a cross-reference do?"),
          options: [
            l("Inatafsiri", "Translates"),
            l(
              'Inaandika "Jedwali 3" inayobadilika namba ikibadilika',
              'Writes "Table 3" that updates when numbering changes',
            ),
            l("Inaweka picha", "Inserts a picture"),
            l("Inafunga hati", "Locks the document"),
          ],
          answer: 1,
          why: l("Hakuna marejeo yaliyopitwa na wakati.", "No out-of-date references."),
        },
        {
          q: l(
            "Kusasisha fields zote kwa pamoja unabonyeza?",
            "To update all fields at once you press?",
          ),
          options: [
            l("Ctrl + A, kisha F9", "Ctrl + A, then F9"),
            l("Ctrl + S", "Ctrl + S"),
            l("F7", "F7"),
            l("Ctrl + U", "Ctrl + U"),
          ],
          answer: 0,
          why: l("F9 = Update Field.", "F9 = Update Field."),
        },
      ],
    },
    {
      id: "word-citations",
      title: l("Marejeo, footnotes na bibliografia", "Citations, footnotes and bibliography"),
      minutes: 9,
      intro: l(
        "Kazi ya kitaaluma inahitaji kutaja vyanzo. Word inapanga marejeo kwa mtindo wa APA, Harvard au IEEE na kujenga orodha yenyewe.",
        "Academic work must credit its sources. Word formats citations in APA, Harvard or IEEE style and builds the list for you.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "References → Style: chagua APA (au mtindo unaotakiwa na chuo).",
              "References → Style: choose APA (or the style your college requires).",
            ),
            l(
              "Insert Citation → Add New Source: mwandishi, kichwa, mwaka, mchapishaji/URL.",
              "Insert Citation → Add New Source: author, title, year, publisher/URL.",
            ),
            l(
              "Mwishoni: Bibliography → References. Inasasishwa ukiongeza marejeo.",
              "At the end: Bibliography → References. It updates as you add citations.",
            ),
            l(
              "Manage Sources inahifadhi vyanzo kwa matumizi ya nyaraka nyingine.",
              "Manage Sources keeps sources for future documents.",
            ),
          ],
        },
        {
          k: "table",
          head: [l("", ""), "Footnote", "Endnote"],
          rows: [
            [
              l("Mahali", "Where"),
              l("Chini ya ukurasa ule ule", "Bottom of the same page"),
              l("Mwisho wa hati/sehemu", "End of document/section"),
            ],
            [l("Njia ya mkato", "Shortcut"), "Ctrl + Alt + F", "Ctrl + Alt + D"],
            [
              l("Tumia kwa", "Use for"),
              l("Maelezo mafupi, chanzo", "Short notes, a source"),
              l("Maelezo marefu", "Longer notes"),
            ],
          ],
        },
        {
          k: "warn",
          t: l(
            "Kunakili maandishi ya mtu bila kumtaja ni wizi wa kitaaluma (plagiarism). Andika kwa maneno yako na utaje chanzo; nukuu fupi tu ndani ya alama za nukuu.",
            "Copying someone's words without credit is plagiarism. Paraphrase in your own words and cite the source; quote only short passages in quotation marks.",
          ),
        },
      ],
      lab: {
        kind: "doc",
        features: ["footnote"],
        task: l(
          'Weka kishale mwishoni mwa sentensi yenye "asilimia 60", bofya Footnote, kisha andika chanzo: "NBS Tanzania, 2022".',
          'Put the cursor at the end of the sentence with "60 percent", click Footnote, then type the source: "NBS Tanzania, 2022".',
        ),
        html: l(
          "<p>Zaidi ya asilimia 60 ya Watanzania wana umri chini ya miaka 25.</p><p>Hii inamaanisha mahitaji makubwa ya mafunzo ya teknolojia.</p>",
          "<p>More than 60 percent of Tanzanians are under 25 years old.</p><p>This means a large demand for technology training.</p>",
        ),
        checks: [
          {
            type: "footnote",
            label: l(
              "Kuna footnote (namba + maelezo chini)",
              "There is a footnote (number + note at the bottom)",
            ),
          },
          {
            type: "contains",
            text: "NBS",
            label: l("Footnote inataja NBS", "The footnote mentions NBS"),
          },
        ],
        hint: l(
          "Bofya mwishoni mwa sentensi ya kwanza, kisha Footnote, andika chanzo, Weka.",
          "Click at the end of the first sentence, then Footnote, type the source, Add.",
        ),
      },
      quiz: [
        {
          q: l(
            "Orodha ya vyanzo mwishoni mwa ripoti inaingizwa kwa?",
            "The list of sources at the end of a report comes from?",
          ),
          options: [
            l("Insert → Table", "Insert → Table"),
            l("References → Bibliography", "References → Bibliography"),
            l("Review → Comments", "Review → Comments"),
            l("Layout → Columns", "Layout → Columns"),
          ],
          answer: 1,
          why: l(
            "Inajengwa kutoka citations ulizoingiza.",
            "It's built from the citations you inserted.",
          ),
        },
        {
          q: l(
            "Tofauti ya footnote na endnote ni?",
            "The difference between a footnote and an endnote is?",
          ),
          options: [
            l("Rangi", "Colour"),
            l(
              "Footnote iko chini ya ukurasa, endnote mwisho wa hati",
              "Footnote at page bottom, endnote at the end",
            ),
            l("Hakuna", "None"),
            l("Endnote ni picha", "Endnote is a picture"),
          ],
          answer: 1,
          why: l("Ctrl + Alt + F / Ctrl + Alt + D.", "Ctrl + Alt + F / Ctrl + Alt + D."),
        },
        {
          q: l("Plagiarism ni?", "Plagiarism is?"),
          options: [
            l("Kutumia Word", "Using Word"),
            l("Kutumia kazi ya mtu bila kumtaja", "Using someone's work without credit"),
            l("Kuandika kwa Kiingereza", "Writing in English"),
            l("Kutumia footnote", "Using footnotes"),
          ],
          answer: 1,
          why: l("Taja chanzo kila mara.", "Always credit the source."),
        },
      ],
    },
  ],
};

export const wordAdvanced: Chapter = {
  title: l("Ngazi ya juu: ushirikiano na automation", "Advanced: collaboration and automation"),
  level: "advanced",
  lessons: [
    {
      id: "word-track",
      title: l("Track Changes, maoni na Compare", "Track Changes, comments and Compare"),
      minutes: 10,
      intro: l(
        "Mhariri anapobadilisha kazi yako, unataka kuona kila badiliko na kuamua mwenyewe: kukubali au kukataa. Hiyo ni Track Changes.",
        "When an editor changes your work, you want to see every change and decide: accept or reject. That's Track Changes.",
      ),
      blocks: [
        {
          k: "list",
          items: [
            l(
              "Review → Track Changes (Ctrl + Shift + E): kila uongezaji unaonekana kwa rangi, kila ufutaji umekatwa mstari.",
              "Review → Track Changes (Ctrl + Shift + E): additions show in colour, deletions are struck through.",
            ),
            l(
              "Review → Next/Previous kupitia mabadiliko moja moja; Accept au Reject.",
              "Review → Next/Previous to walk through changes; Accept or Reject.",
            ),
            l(
              "Accept All Changes mwishoni, ukishakagua.",
              "Accept All Changes at the end, once you've checked.",
            ),
            l(
              'Display for Review: "Simple Markup" kusoma kwa utulivu, "All Markup" kuona kila kitu.',
              'Display for Review: "Simple Markup" for calm reading, "All Markup" to see everything.',
            ),
            l(
              "Comments: New Comment (Ctrl + Alt + M), @jina kumtaja mtu, Resolve ikimalizika.",
              "Comments: New Comment (Ctrl + Alt + M), @name to mention someone, Resolve when done.",
            ),
            l(
              "Review → Compare: linganisha matoleo mawili ya faili yaliyohaririwa bila Track Changes.",
              "Review → Compare: compare two versions edited without Track Changes.",
            ),
          ],
        },
        {
          k: "warn",
          t: l(
            "Kabla ya kutuma hati kwa mteja, hakikisha hakuna mabadiliko au maoni yaliyobaki: File → Info → Check for Issues → Inspect Document.",
            "Before sending a document to a client, make sure no tracked changes or comments remain: File → Info → Check for Issues → Inspect Document.",
          ),
        },
      ],
      lab: {
        kind: "doc",
        features: ["track"],
        task: l(
          "Mhariri amependekeza mabadiliko (kijani = kuongeza, nyekundu = kufuta). Kubali mabadiliko yote ili hati ibaki safi.",
          "An editor suggested changes (green = added, red = deleted). Accept all changes so the document is clean.",
        ),
        html: l(
          "<p>SwiftTech Tz <del>ni duka</del><ins>ni kituo cha teknolojia</ins> kilichoko Dar es Salaam.</p><p>Tunatoa huduma <ins>kumi </ins>za kitaalamu kwa <del>wateja</del><ins>wanafunzi na makampuni</ins>.</p>",
          "<p>SwiftTech Tz <del>is a shop</del><ins>is a technology hub</ins> based in Dar es Salaam.</p><p>We offer <ins>ten </ins>professional services to <del>customers</del><ins>students and companies</ins>.</p>",
        ),
        checks: [
          {
            type: "noRevisions",
            label: l("Hakuna mabadiliko yaliyobaki", "No tracked changes left"),
          },
          {
            type: "contains",
            text: "SwiftTech Tz",
            label: l("Maandishi mapya yamebaki", "The new text is kept"),
          },
          {
            type: "absent",
            text: "duka",
            label: l("Maneno yaliyofutwa yameondoka", "Deleted words are gone"),
          },
        ],
        hint: l(
          'Bofya "Kubali yote" kwenye toolbar. Kukubali moja moja: bofya ndani ya badiliko kisha ✓.',
          'Click "Accept all" in the toolbar. To accept one: click inside the change, then ✓.',
        ),
      },
      quiz: [
        {
          q: l(
            "Njia ya mkato ya kuwasha Track Changes ni?",
            "The shortcut to turn on Track Changes is?",
          ),
          options: [
            l("Ctrl + T", "Ctrl + T"),
            l("Ctrl + Shift + E", "Ctrl + Shift + E"),
            l("Ctrl + E", "Ctrl + E"),
            l("F7", "F7"),
          ],
          answer: 1,
          why: l("Ctrl + Shift + E inawasha/kuzima.", "Ctrl + Shift + E toggles it."),
        },
        {
          q: l(
            "Una matoleo mawili yaliyohaririwa bila Track Changes. Unaona tofauti kwa?",
            "You have two versions edited without Track Changes. You see the differences with?",
          ),
          options: [
            l("Review → Compare", "Review → Compare"),
            l("Find", "Find"),
            l("Spelling", "Spelling"),
            l("Undo", "Undo"),
          ],
          answer: 0,
          why: l(
            "Compare inatengeneza hati yenye mabadiliko yote.",
            "Compare builds a document showing every change.",
          ),
        },
        {
          q: l(
            "Kuondoa maoni na taarifa binafsi kabla ya kutuma unatumia?",
            "To remove comments and personal info before sending you use?",
          ),
          options: [
            l("Inspect Document", "Inspect Document"),
            l("Save As", "Save As"),
            l("Print Preview", "Print Preview"),
            l("Word Count", "Word Count"),
          ],
          answer: 0,
          why: l(
            "File → Info → Check for Issues → Inspect Document.",
            "File → Info → Check for Issues → Inspect Document.",
          ),
        },
      ],
    },
    {
      id: "word-mailmerge",
      title: l(
        "Mail Merge: barua na vyeti 100 kwa dakika",
        "Mail Merge: 100 letters or certificates in minutes",
      ),
      minutes: 12,
      intro: l(
        "Mail Merge inaunganisha kiolezo kimoja cha Word na orodha ya Excel: barua binafsi, vyeti, bahasha au lebo kwa kila mtu.",
        "Mail Merge combines one Word template with an Excel list: personal letters, certificates, envelopes or labels for everyone.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Andaa Excel: mstari wa kwanza ni vichwa (Name, Course, Grade), mstari mmoja kwa kila mtu, bila mistari tupu.",
              "Prepare Excel: the first row holds headers (Name, Course, Grade), one row per person, no blank rows.",
            ),
            l(
              "Word: Mailings → Start Mail Merge → Letters (au Labels, Envelopes).",
              "Word: Mailings → Start Mail Merge → Letters (or Labels, Envelopes).",
            ),
            l(
              "Select Recipients → Use an Existing List → chagua faili la Excel na sheet.",
              "Select Recipients → Use an Existing List → choose the Excel file and sheet.",
            ),
            l(
              "Insert Merge Field: weka «Name», «Course» mahali pake ndani ya barua.",
              "Insert Merge Field: place «Name», «Course» where they belong in the letter.",
            ),
            l(
              "Preview Results: pitia watu kadhaa ukitumia mishale.",
              "Preview Results: check a few people with the arrows.",
            ),
            l(
              "Finish & Merge → Edit Individual Documents (hati moja ndefu) au Print Documents.",
              "Finish & Merge → Edit Individual Documents (one long document) or Print Documents.",
            ),
          ],
        },
        {
          k: "list",
          items: [
            l(
              "Edit Recipient List: chuja (mf. waliofaulu tu) au panga kwa jina.",
              "Edit Recipient List: filter (e.g. only those who passed) or sort by name.",
            ),
            l(
              'Rules → If…Then…Else: "Ndugu" au "Bi." kulingana na safu ya jinsia.',
              'Rules → If…Then…Else: "Mr" or "Ms" depending on a gender column.',
            ),
            l(
              'Namba na tarehe zikitoka vibaya, zipange kwenye Excel kama maandishi (=TEXT(B2,"#,##0")) au tumia field switch \\# "#,##0".',
              'If numbers or dates come out wrong, format them as text in Excel (=TEXT(B2,"#,##0")) or use the field switch \\# "#,##0".',
            ),
          ],
        },
      ],
      lab: {
        kind: "merge",
        task: l(
          "Ingiza sehemu za «Name» na «Course» mahali pa nukta (…) kwenye barua, bofya Preview Results kukagua, kisha Finish & Merge.",
          "Insert the «Name» and «Course» fields where the dots (…) are, click Preview Results to check, then Finish & Merge.",
        ),
        template: l(
          "Dar es Salaam, 15/12/2026\n\nNdugu …,\n\nHongera kwa kumaliza kozi ya … katika SwiftTech Tz Academy kwa gredi «Grade».\nCheti chako kitatumwa kwa barua pepe ndani ya siku tatu.\n\nWako,\nMratibu wa Mafunzo",
          "Dar es Salaam, 15/12/2026\n\nDear …,\n\nCongratulations on completing the … course at SwiftTech Tz Academy with grade «Grade».\nYour certificate will be emailed within three days.\n\nYours sincerely,\nTraining Coordinator",
        ),
        records: [
          { Name: "Asha Mwakyusa", Course: "Microsoft Excel", Grade: "A" },
          { Name: "Juma Ally", Course: "Arduino", Grade: "B" },
          { Name: "Neema Kisanga", Course: "PowerPoint", Grade: "A" },
          { Name: "Baraka John", Course: "Google Workspace", Grade: "C" },
        ],
        checks: [
          { type: "field", field: "Name", label: l("Barua ina «Name»", "The letter has «Name»") },
          {
            type: "field",
            field: "Course",
            label: l("Barua ina «Course»", "The letter has «Course»"),
          },
          { type: "preview", label: l("Umehakiki matokeo (Preview)", "You previewed the results") },
          { type: "merged", label: l("Umekamilisha Finish & Merge", "You ran Finish & Merge") },
        ],
        hint: l(
          'Futa "…", acha kishale hapo, chagua «Name» kwenye menyu ya Insert Merge Field.',
          'Delete "…", leave the cursor there, choose «Name» from the Insert Merge Field menu.',
        ),
      },
      quiz: [
        {
          q: l(
            "Mstari wa kwanza wa Excel kwa Mail Merge unapaswa kuwa?",
            "The first Excel row for a Mail Merge should be?",
          ),
          options: [
            l("Mtu wa kwanza", "The first person"),
            l("Vichwa vya safu (majina ya fields)", "Column headers (field names)"),
            l("Tupu", "Blank"),
            l("Jumla", "Totals"),
          ],
          answer: 1,
          why: l("Vichwa vinakuwa «Merge Fields».", "Headers become «Merge Fields»."),
        },
        {
          q: l(
            "Kutuma barua kwa waliofaulu tu unatumia?",
            "To send letters only to those who passed you use?",
          ),
          options: [
            l("Edit Recipient List → Filter", "Edit Recipient List → Filter"),
            l("Kufuta Excel", "Delete from Excel"),
            l("Find & Replace", "Find & Replace"),
            l("Track Changes", "Track Changes"),
          ],
          answer: 0,
          why: l(
            "Chuja ndani ya Mail Merge bila kuharibu data.",
            "Filter inside Mail Merge without touching the data.",
          ),
        },
        {
          q: l(
            "Finish & Merge → Edit Individual Documents inatoa nini?",
            "Finish & Merge → Edit Individual Documents produces?",
          ),
          options: [
            l("Barua moja tu", "Only one letter"),
            l("Hati mpya yenye barua ya kila mtu", "A new document with a letter for each person"),
            l("Faili la Excel", "An Excel file"),
            l("Barua pepe", "Emails"),
          ],
          answer: 1,
          why: l("Unaweza kuikagua kabla ya kuchapisha.", "You can check it before printing."),
        },
      ],
    },
    {
      id: "word-templates",
      title: l("Kurekebisha styles, themes na templates", "Modifying styles, themes and templates"),
      minutes: 9,
      intro: l(
        "Kampuni nyingi zina muonekano wao: fonti, rangi, nembo. Ukiweka hayo kwenye styles na template, kila hati mpya inaanza ikiwa sahihi.",
        "Most organisations have a look: fonts, colours, logo. Put them in styles and a template and every new document starts out right.",
      ),
      blocks: [
        {
          k: "list",
          items: [
            l(
              'Bofya kulia style (mf. Heading 1) → Modify: fonti, ukubwa, rangi, nafasi kabla/baada. "New documents based on this template" ili iwe ya kudumu.',
              'Right-click a style (e.g. Heading 1) → Modify: font, size, colour, spacing before/after. Tick "New documents based on this template" to keep it.',
            ),
            l(
              "Update Heading 1 to Match Selection: panga kichwa kimoja jinsi unavyotaka, kisha sasisha style kutoka hapo.",
              "Update Heading 1 to Match Selection: format one heading the way you like, then update the style from it.",
            ),
            l(
              "Design → Themes, Colors, Fonts: badilisha muonekano wa hati nzima kwa kubofya.",
              "Design → Themes, Colors, Fonts: restyle the whole document in one click.",
            ),
            l(
              "Multilevel List iliyounganishwa na Headings: 1, 1.1, 1.1.1 zinajipanga zenyewe.",
              "A Multilevel List linked to Headings: 1, 1.1, 1.1.1 number themselves.",
            ),
            l(
              "File → Save As → Word Template (.dotx): barua ya kampuni, ankara, ripoti.",
              "File → Save As → Word Template (.dotx): company letterhead, invoice, report.",
            ),
            l(
              "Quick Parts → AutoText: hifadhi vipande vinavyorudiwa (anwani, sahihi, aya ya sheria).",
              "Quick Parts → AutoText: save reusable blocks (address, signature, legal paragraph).",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Ukifungua .dotx kwa kubofya mara mbili, Word inatengeneza hati MPYA kutoka template, haibadilishi template yenyewe.",
            "Double-clicking a .dotx creates a NEW document from the template; it doesn't change the template itself.",
          ),
        },
      ],
      quiz: [
        {
          q: l("Muundo wa faili la template ya Word ni?", "A Word template file is?"),
          options: [l(".docx", ".docx"), l(".dotx", ".dotx"), l(".pdf", ".pdf"), l(".txt", ".txt")],
          answer: 1,
          why: l("t = template.", "t = template."),
        },
        {
          q: l(
            "Kubadilisha vichwa vyote vya Heading 1 kwa wakati mmoja unafanya?",
            "To restyle every Heading 1 at once you…",
          ),
          options: [
            l("Unabadilisha kimoja kimoja", "Edit each one"),
            l("Unarekebisha style ya Heading 1 (Modify)", "Modify the Heading 1 style"),
            l("Unatumia Find", "Use Find"),
            l("Haiwezekani", "Can't"),
          ],
          answer: 1,
          why: l("Style moja, vichwa vyote.", "One style, every heading."),
        },
        {
          q: l(
            "Namba 1, 1.1, 1.1.1 zinazojipanga zinatoka wapi?",
            "Self-updating 1, 1.1, 1.1.1 numbering comes from?",
          ),
          options: [
            l(
              "Multilevel List iliyounganishwa na Headings",
              "A Multilevel List linked to Headings",
            ),
            l("Kuandika kwa mkono", "Typing by hand"),
            l("Bullets", "Bullets"),
            l("Tables", "Tables"),
          ],
          answer: 0,
          why: l(
            "Define New Multilevel List → Link level to style.",
            "Define New Multilevel List → Link level to style.",
          ),
        },
      ],
    },
    {
      id: "word-forms",
      title: l(
        "Fomu, content controls na kulinda hati",
        "Forms, content controls and protecting documents",
      ),
      minutes: 8,
      intro: l(
        "Fomu ya maombi ya Word inaweza kuwa na visanduku vya kujaza, orodha za kuchagua na tarehe, huku maandishi mengine yakiwa yamefungwa.",
        "A Word application form can have fill-in boxes, drop-downs and date pickers while the rest of the text stays locked.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Washa tabo ya Developer (File → Options → Customize Ribbon).",
              "Turn on the Developer tab (File → Options → Customize Ribbon).",
            ),
            l(
              "Controls: Plain Text, Drop-Down List, Date Picker, Check Box.",
              "Controls: Plain Text, Drop-Down List, Date Picker, Check Box.",
            ),
            l(
              'Properties: weka kichwa na maandishi ya mfano ("Andika jina lako").',
              'Properties: add a title and placeholder text ("Type your name").',
            ),
            l(
              "Review → Restrict Editing → Filling in forms → Start Enforcing Protection.",
              "Review → Restrict Editing → Filling in forms → Start Enforcing Protection.",
            ),
          ],
        },
        {
          k: "table",
          head: [l("Ulinzi", "Protection"), l("Unazuia nini", "What it prevents")],
          rows: [
            [
              l("Restrict Editing: Filling in forms", "Restrict Editing: Filling in forms"),
              l(
                "Kubadilisha kila kitu isipokuwa visanduku vya fomu",
                "Editing anything except form fields",
              ),
            ],
            [
              l("Restrict Editing: Comments", "Restrict Editing: Comments"),
              l("Kuhariri; maoni tu yanaruhusiwa", "Editing; comments only"),
            ],
            [
              l("Encrypt with Password", "Encrypt with Password"),
              l("Kufungua hati bila nenosiri", "Opening without the password"),
            ],
            [
              l("Mark as Final", "Mark as Final"),
              l(
                "Kuhariri kwa bahati mbaya (si ulinzi halisi)",
                "Accidental edits (not real security)",
              ),
            ],
          ],
        },
        {
          k: "tip",
          t: l(
            "Kwa fomu za kukusanya majibu ya watu wengi mtandaoni, Google Forms au Microsoft Forms ni bora kuliko fomu ya Word.",
            "To collect answers from many people online, Google Forms or Microsoft Forms beats a Word form.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Kisanduku cha kuchagua tarehe kwenye fomu ya Word ni?",
            "The date-picking box in a Word form is the?",
          ),
          options: [
            l("Date Picker content control", "Date Picker content control"),
            l("Table", "Table"),
            l("Text Box", "Text Box"),
            l("Footnote", "Footnote"),
          ],
          answer: 0,
          why: l("Developer → Controls → Date Picker.", "Developer → Controls → Date Picker."),
        },
        {
          q: l(
            "Ili watu wajaze visanduku tu bila kubadilisha maandishi mengine unatumia?",
            "So people can only fill the boxes and not change other text, you use?",
          ),
          options: [
            l("Mark as Final", "Mark as Final"),
            l("Restrict Editing → Filling in forms", "Restrict Editing → Filling in forms"),
            l("Track Changes", "Track Changes"),
            l("Read Mode", "Read Mode"),
          ],
          answer: 1,
          why: l("Kisha Start Enforcing Protection.", "Then Start Enforcing Protection."),
        },
        {
          q: l("Mark as Final ni ulinzi imara?", "Is Mark as Final strong protection?"),
          options: [
            l("Ndiyo", "Yes"),
            l(
              "Hapana, mtu anaweza kuiondoa kwa kubofya",
              "No, anyone can switch it off with a click",
            ),
          ],
          answer: 1,
          why: l(
            "Ni ishara tu kwamba hati imekamilika.",
            "It's only a signal that the document is finished.",
          ),
        },
      ],
    },
    {
      id: "word-master",
      title: l(
        "Mwongozo wa mtaalamu: CV, ripoti na njia za mkato",
        "Expert playbook: CV, report and shortcuts",
      ),
      minutes: 10,
      intro: l(
        "Mtaalamu wa Word anajenga hati kwa styles na sections, si kwa nafasi na Enter. Hii ni ramani ya hati mbili zinazotumika zaidi na njia za mkato muhimu.",
        "A Word expert builds documents with styles and sections, not spaces and Enters. Here is the blueprint for the two most common documents and the shortcuts that matter.",
      ),
      blocks: [
        { k: "h", t: l("CV ya kitaalamu (kurasa 1–2)", "Professional CV (1–2 pages)") },
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Jina kubwa (Title style), mawasiliano kwenye mstari mmoja: simu · barua pepe · LinkedIn · mji.",
              "Name large (Title style), contacts on one line: phone · email · LinkedIn · city.",
            ),
            l(
              "Muhtasari wa mistari 2–3 unaoeleza wewe ni nani na unachotafuta.",
              "A 2–3 line profile of who you are and what you want.",
            ),
            l(
              'Elimu na uzoefu: mpya kwanza; vitendo kwa namba ("Nilifundisha wanafunzi 40 Excel").',
              'Education and experience: newest first; achievements with numbers ("Taught Excel to 40 students").',
            ),
            l(
              "Ujuzi kwa makundi: Teknolojia, Lugha, Ujuzi laini.",
              "Skills grouped: Technical, Languages, Soft skills.",
            ),
            l(
              "Tumia jedwali lisilo na mipaka kupanga safu mbili; hifadhi kama PDF: CV_Jina_Ukoo.pdf.",
              "Use a borderless table for two-column layout; save as PDF: CV_First_Last.pdf.",
            ),
          ],
        },
        { k: "h", t: l("Ripoti ya chuo / mradi", "College / project report") },
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Jalada → Section Break → Shukrani, Muhtasari (Abstract), Yaliyomo, Orodha ya vielelezo (i, ii, iii).",
              "Cover → Section Break → Acknowledgements, Abstract, Contents, List of figures (i, ii, iii).",
            ),
            l(
              "Section Break → Sura (Heading 1 + multilevel 1, 1.1) zenye namba 1, 2, 3.",
              "Section Break → Chapters (Heading 1 + multilevel 1, 1.1) numbered 1, 2, 3.",
            ),
            l(
              "Captions kwa kila jedwali na kielelezo, cross-references ndani ya maandishi.",
              "Captions on every table and figure, cross-references in the text.",
            ),
            l(
              "Marejeo kwa mtindo wa chuo, Bibliography mwishoni, Viambatisho (Appendices).",
              "Citations in the college style, Bibliography at the end, Appendices.",
            ),
            l(
              "Mwisho: Ctrl + A, F9; Check Accessibility; Inspect Document; Save as PDF (Options → Create bookmarks using Headings).",
              "Finally: Ctrl + A, F9; Check Accessibility; Inspect Document; Save as PDF (Options → Create bookmarks using Headings).",
            ),
          ],
        },
        {
          k: "keys",
          rows: [
            [
              "Ctrl + Shift + C / V",
              l(
                "Nakili / bandika mpangilio (Format Painter)",
                "Copy / paste formatting (Format Painter)",
              ),
            ],
            [
              "Shift + F3",
              l(
                "Badili herufi: ndogo / KUBWA / Kubwa Mwanzo",
                "Change case: lower / UPPER / Title",
              ),
            ],
            ["Ctrl + Shift + N", l("Rudisha Normal style", "Back to Normal style")],
            ["Ctrl + K", l("Weka kiungo", "Insert link")],
            ["F7", l("Kagua tahajia na sarufi", "Spelling and grammar")],
            ["Ctrl + Shift + 8", l("Onyesha ¶ alama zilizofichika", "Show ¶ hidden marks")],
            ["Alt + Shift + ↑ / ↓", l("Hamisha aya juu/chini", "Move a paragraph up/down")],
            ["Ctrl + F6", l("Badili kati ya nyaraka zilizo wazi", "Switch between open documents")],
            ["Alt (Key Tips)", l("Tumia Ribbon kwa kibodi tu", "Drive the Ribbon by keyboard")],
          ],
        },
      ],
      quiz: [
        {
          q: l(
            'Kubadilisha "asha mwakyusa" kuwa "Asha Mwakyusa" haraka unabonyeza?',
            'To change "asha mwakyusa" to "Asha Mwakyusa" quickly press?',
          ),
          options: [
            l("Shift + F3", "Shift + F3"),
            l("F7", "F7"),
            l("Ctrl + U", "Ctrl + U"),
            l("Ctrl + E", "Ctrl + E"),
          ],
          answer: 0,
          why: l("Shift + F3 inazungusha aina za herufi.", "Shift + F3 cycles the letter case."),
        },
        {
          q: l(
            "Kuhamisha aya nzima juu bila kunakili unatumia?",
            "To move a whole paragraph up without copying you use?",
          ),
          options: [
            l("Alt + Shift + ↑", "Alt + Shift + ↑"),
            l("Ctrl + ↑", "Ctrl + ↑"),
            l("Tab", "Tab"),
            l("Ctrl + X", "Ctrl + X"),
          ],
          answer: 0,
          why: l(
            "Inafanya kazi pia ndani ya majedwali na orodha.",
            "It also works inside tables and lists.",
          ),
        },
        {
          q: l(
            "Kwenye CV, mafanikio yaandikwe vipi?",
            "How should achievements be written in a CV?",
          ),
          options: [
            l("Kwa ujumla tu", "Vaguely"),
            l("Kwa vitendo na namba", "With actions and numbers"),
            l("Kwa herufi kubwa zote", "In all caps"),
            l("Hayahitajiki", "Not needed"),
          ],
          answer: 1,
          why: l(
            '"Nilipunguza muda wa ripoti kwa 50%" ni bora kuliko "Nilifanya ripoti".',
            '"Cut report time by 50%" beats "Did reports".',
          ),
        },
      ],
    },
  ],
};
