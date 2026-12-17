import { wordAdvanced, wordIntermediate } from "@/lib/learn/courses/word-pro";
import { l, type LearnCourse } from "@/lib/learn/types";

export const wordCourse: LearnCourse = {
  slug: "microsoft-word-document-formatting",
  app: "word",
  title: l("Microsoft Word: Kuandaa Nyaraka", "Microsoft Word: Document Formatting"),
  tagline: l(
    "Andika, panga na uandae nyaraka za kitaalamu: barua, ripoti na CV. Kila somo lina ukurasa wa kujaribu.",
    "Write, format and finish professional documents: letters, reports and CVs. Every lesson has a page to try.",
  ),
  chapters: [
    {
      title: l("Kuanza na Word", "Getting started"),
      level: "beginner",
      lessons: [
        {
          id: "word-interface",
          title: l("Kuifahamu Word", "Getting to know Word"),
          minutes: 7,
          intro: l(
            "Word ni programu ya kuandika na kupanga nyaraka. Ukijua mahali vitufe vilipo, utafanya kazi mara mbili kwa kasi.",
            "Word is a program for writing and formatting documents. Once you know where things are, you work twice as fast.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Sehemu", "Part"), l("Kazi yake", "What it does")],
              rows: [
                [
                  l("Ribbon", "Ribbon"),
                  l(
                    "Tabo za vitufe: Home (maandishi), Insert (picha, jedwali), Layout (ukurasa), References (TOC), Review (kukagua).",
                    "Tabs of commands: Home (text), Insert (pictures, tables), Layout (page), References (TOC), Review (checking).",
                  ),
                ],
                [
                  l("Quick Access Toolbar", "Quick Access Toolbar"),
                  l("Juu kabisa: Save, Undo, Redo.", "At the very top: Save, Undo, Redo."),
                ],
                [
                  l("Status bar", "Status bar"),
                  l(
                    "Chini: namba ya ukurasa, idadi ya maneno, zoom.",
                    "At the bottom: page number, word count, zoom.",
                  ),
                ],
                [
                  l("Views", "Views"),
                  l(
                    "Print Layout (kawaida), Read Mode, Web Layout.",
                    "Print Layout (normal), Read Mode, Web Layout.",
                  ),
                ],
              ],
            },
            { k: "h", t: l("Kuhifadhi kazi yako", "Saving your work") },
            {
              k: "list",
              items: [
                l(
                  "Ctrl + S huhifadhi. Mara ya kwanza utaulizwa jina na mahali.",
                  "Ctrl + S saves. The first time you choose a name and a folder.",
                ),
                l(
                  "Muundo wa kawaida ni .docx. Kutuma kwa mtu asiyehitaji kuhariri, hifadhi kama PDF.",
                  "The normal format is .docx. To send to someone who shouldn't edit, save as PDF.",
                ),
                l(
                  "Ukihifadhi kwenye OneDrive, AutoSave inawaka na kazi inahifadhiwa kila sekunde chache.",
                  "Save to OneDrive and AutoSave turns on, saving every few seconds.",
                ),
                l(
                  "Tumia majina yenye maana: CV_Asha_Mwakyusa_2026.docx, si Document1.docx.",
                  "Use meaningful names: CV_Asha_Mwakyusa_2026.docx, not Document1.docx.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + N", l("Hati mpya", "New document")],
                ["Ctrl + O", l("Fungua", "Open")],
                ["Ctrl + S", l("Hifadhi", "Save")],
                ["Ctrl + Z / Ctrl + Y", l("Rudisha / Rudia", "Undo / Redo")],
                ["Ctrl + P", l("Chapisha", "Print")],
              ],
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              'Ongeza sentensi mpya yenye maneno "Dar es Salaam", kisha fanya maneno "SwiftTech Tz" yawe herufi nzito (Bold).',
              'Add a new sentence containing "Dar es Salaam", then make the words "SwiftTech Tz" bold.',
            ),
            html: l(
              "<p>Karibu SwiftTech Tz. Hapa tunajifunza teknolojia kwa vitendo.</p><p></p>",
              "<p>Welcome to SwiftTech Tz. Here we learn technology by doing.</p><p></p>",
            ),
            checks: [
              {
                type: "contains",
                text: "Dar es Salaam",
                label: l(
                  'Hati ina maneno "Dar es Salaam"',
                  'The document contains "Dar es Salaam"',
                ),
              },
              {
                type: "mark",
                mark: "b",
                text: "SwiftTech Tz",
                label: l('"SwiftTech Tz" iko Bold', '"SwiftTech Tz" is bold'),
              },
            ],
            hint: l(
              'Chagua "SwiftTech Tz" kwa kipanya, kisha bonyeza Ctrl + B au kitufe B.',
              'Select "SwiftTech Tz" with the mouse, then press Ctrl + B or the B button.',
            ),
          },
          quiz: [
            {
              q: l(
                "Tabo ipi ina kitufe cha kuingiza jedwali?",
                "Which tab has the command to insert a table?",
              ),
              options: [
                l("Home", "Home"),
                l("Insert", "Insert"),
                l("Review", "Review"),
                l("View", "View"),
              ],
              answer: 1,
              why: l(
                "Insert ndiyo ya kuongeza vitu: jedwali, picha, maumbo.",
                "Insert is for adding things: tables, pictures, shapes.",
              ),
            },
            {
              q: l("Muundo wa kawaida wa faili la Word ni?", "The normal Word file format is?"),
              options: [
                l(".pdf", ".pdf"),
                l(".docx", ".docx"),
                l(".xlsx", ".xlsx"),
                l(".txt", ".txt"),
              ],
              answer: 1,
              why: l(
                ".docx inaweza kuhaririwa. PDF ni ya kusoma.",
                ".docx is editable. PDF is for reading.",
              ),
            },
            {
              q: l(
                "Idadi ya maneno inaonekana wapi haraka?",
                "Where can you quickly see the word count?",
              ),
              options: [
                l("Ribbon", "Ribbon"),
                l("Status bar", "Status bar"),
                l("Title bar", "Title bar"),
                l("Ruler", "Ruler"),
              ],
              answer: 1,
              why: l(
                "Status bar chini inaonyesha Words: 245, kwa mfano.",
                "The status bar at the bottom shows, for example, Words: 245.",
              ),
            },
          ],
        },
        {
          id: "word-editing",
          title: l("Kuandika na kuhariri haraka", "Typing and editing fast"),
          minutes: 8,
          intro: l(
            "Kuhariri kwa haraka ni kujua kuchagua maandishi, kunakili, na kutumia Find & Replace badala ya kurekebisha neno moja moja.",
            "Fast editing means knowing how to select text, copy it, and use Find & Replace instead of fixing words one by one.",
          ),
          blocks: [
            { k: "h", t: l("Kuchagua maandishi", "Selecting text") },
            {
              k: "table",
              head: [l("Kitendo", "Action"), l("Kinachochaguliwa", "What gets selected")],
              rows: [
                [l("Bofya mara 2", "Double-click"), l("Neno moja", "One word")],
                [l("Bofya mara 3", "Triple-click"), l("Aya nzima", "A whole paragraph")],
                [l("Ctrl + A", "Ctrl + A"), l("Hati yote", "The whole document")],
                [
                  l("Shift + mishale", "Shift + arrows"),
                  l("Herufi kwa herufi", "Letter by letter"),
                ],
                [
                  l("Ctrl + Shift + mishale", "Ctrl + Shift + arrows"),
                  l("Neno kwa neno", "Word by word"),
                ],
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + C", l("Nakili", "Copy")],
                ["Ctrl + X", l("Kata", "Cut")],
                ["Ctrl + V", l("Bandika", "Paste")],
                ["Ctrl + F", l("Tafuta", "Find")],
                ["Ctrl + H", l("Tafuta na badilisha", "Find and replace")],
              ],
            },
            { k: "h", t: l("Find & Replace", "Find & Replace") },
            {
              k: "p",
              t: l(
                "Ukigundua umeandika jina vibaya mara 20, usirekebishe moja moja. Bonyeza Ctrl + H, andika neno baya kwenye Find, sahihi kwenye Replace, kisha Replace All.",
                "If you misspelt a name 20 times, don't fix each one. Press Ctrl + H, type the wrong word in Find and the right one in Replace, then click Replace All.",
              ),
            },
            {
              k: "tip",
              t: l(
                "Kubandika bila mpangilio wa tovuti uliyonakili, tumia Ctrl + Shift + V (Keep Text Only).",
                "To paste without the formatting of the website you copied from, use Ctrl + Shift + V (Keep Text Only).",
              ),
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              'Neno "Tanzaina" limeandikwa vibaya mara 3. Tumia Tafuta na Badilisha (Ctrl + H) kulibadilisha kuwa "Tanzania" kwa mara moja.',
              'The word "Tanzaina" is misspelt 3 times. Use Find and Replace (Ctrl + H) to change it to "Tanzania" in one go.',
            ),
            html: l(
              "<p>Tanzaina ina mikoa 31. Mji mkuu wa Tanzaina ni Dodoma, na Dar es Salaam ndio jiji kubwa zaidi.</p><p>Wanafunzi wengi wa teknolojia Tanzaina wanajifunza mtandaoni.</p>",
              "<p>Tanzaina has 31 regions. The capital of Tanzaina is Dodoma, and Dar es Salaam is the largest city.</p><p>Many technology students in Tanzaina learn online.</p>",
            ),
            checks: [
              {
                type: "absent",
                text: "Tanzaina",
                label: l('Hakuna "Tanzaina" tena', 'No "Tanzaina" left'),
              },
              {
                type: "contains",
                text: "Tanzania",
                label: l('"Tanzania" imeandikwa sahihi', '"Tanzania" is spelt correctly'),
              },
            ],
            hint: l(
              "Bofya kitufe cha Tafuta na badilisha kwenye toolbar, andika Tanzaina kisha Tanzania, bofya Badilisha zote.",
              "Click the Find and replace button in the toolbar, type Tanzaina then Tanzania, click Replace all.",
            ),
          },
          quiz: [
            {
              q: l(
                "Kuchagua aya nzima kwa kipanya unafanya nini?",
                "How do you select a whole paragraph with the mouse?",
              ),
              options: [
                l("Bofya mara 1", "Single-click"),
                l("Bofya mara 2", "Double-click"),
                l("Bofya mara 3", "Triple-click"),
                l("Bofya kulia", "Right-click"),
              ],
              answer: 2,
              why: l(
                "Mara 2 ni neno, mara 3 ni aya.",
                "Twice selects a word, three times selects a paragraph.",
              ),
            },
            {
              q: l("Njia ya mkato ya Find & Replace ni?", "The Find & Replace shortcut is?"),
              options: [
                l("Ctrl + F", "Ctrl + F"),
                l("Ctrl + R", "Ctrl + R"),
                l("Ctrl + H", "Ctrl + H"),
                l("Ctrl + E", "Ctrl + E"),
              ],
              answer: 2,
              why: l(
                "Ctrl + F ni kutafuta tu. Ctrl + H inafungua Replace.",
                "Ctrl + F only finds. Ctrl + H opens Replace.",
              ),
            },
            {
              q: l("Tofauti ya Cut na Copy ni?", "The difference between Cut and Copy is?"),
              options: [
                l("Hakuna", "None"),
                l(
                  "Cut inaondoa maandishi mahali pa awali",
                  "Cut removes the text from its original place",
                ),
                l("Copy inafuta", "Copy deletes"),
                l("Cut ni ya picha tu", "Cut is only for pictures"),
              ],
              answer: 1,
              why: l("Cut = hamisha. Copy = nakala mbili.", "Cut = move. Copy = two copies."),
            },
          ],
        },
      ],
    },
    {
      title: l("Kupanga maandishi", "Formatting"),
      level: "beginner",
      lessons: [
        {
          id: "word-character",
          title: l("Mpangilio wa herufi", "Character formatting"),
          minutes: 8,
          intro: l(
            "Herufi nzito, mlalo, mstari chini na rangi vinasaidia msomaji kuona kilicho muhimu. Tumia kwa kiasi.",
            "Bold, italic, underline and colour help the reader see what matters. Use them sparingly.",
          ),
          blocks: [
            {
              k: "keys",
              rows: [
                ["Ctrl + B", l("Herufi nzito (Bold)", "Bold")],
                ["Ctrl + I", l("Mlalo (Italic)", "Italic")],
                ["Ctrl + U", l("Mstari chini (Underline)", "Underline")],
                ["Ctrl + ] / Ctrl + [", l("Ongeza / punguza ukubwa", "Bigger / smaller font")],
                ["Ctrl + Space", l("Ondoa mpangilio wa herufi", "Clear character formatting")],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Fonti: kwa nyaraka rasmi tumia Calibri, Arial au Times New Roman, ukubwa 11 au 12.",
                  "Fonts: for formal documents use Calibri, Arial or Times New Roman at size 11 or 12.",
                ),
                l(
                  "Bold kwa maneno muhimu. Italic kwa majina ya vitabu au maneno ya kigeni.",
                  "Bold for key words. Italic for book titles or foreign words.",
                ),
                l(
                  "Highlight (rangi ya kuangazia) kwa tarehe au jambo la kukumbuka.",
                  "Highlight for dates or things to remember.",
                ),
                l(
                  "Epuka underline kwenye maandishi ya kawaida, inaonekana kama kiungo (link).",
                  "Avoid underlining normal text; it looks like a link.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Format Painter (brashi kwenye Home) inanakili mpangilio. Bofya maandishi yenye mpangilio unaoupenda, bofya brashi, kisha paka juu ya maandishi mengine. Bofya mara mbili kuitumia mara nyingi.",
                "Format Painter (the brush on Home) copies formatting. Click text that looks right, click the brush, then paint over other text. Double-click it to use it many times.",
              ),
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              'Fanya "SwiftTech Tz" iwe Bold, "Arduino" iwe Italic, na angazia (highlight) tarehe "15/12/2026".',
              'Make "SwiftTech Tz" bold, "Arduino" italic, and highlight the date "15/12/2026".',
            ),
            html: l(
              "<p>Warsha ya SwiftTech Tz itafundisha jinsi ya kutumia Arduino kwenye miradi ya shule. Mwisho wa kujiandikisha ni 15/12/2026. Leta kompyuta yako.</p>",
              "<p>The SwiftTech Tz workshop will teach how to use Arduino in school projects. Registration closes on 15/12/2026. Bring your laptop.</p>",
            ),
            checks: [
              {
                type: "mark",
                mark: "b",
                text: "SwiftTech Tz",
                label: l('"SwiftTech Tz" ni Bold', '"SwiftTech Tz" is bold'),
              },
              {
                type: "mark",
                mark: "i",
                text: "Arduino",
                label: l('"Arduino" ni Italic', '"Arduino" is italic'),
              },
              {
                type: "mark",
                mark: "mark",
                text: "15/12/2026",
                label: l("Tarehe imeangaziwa", "The date is highlighted"),
              },
            ],
            hint: l(
              "Chagua neno, kisha bofya B, I au kalamu ya rangi kwenye toolbar.",
              "Select the word, then click B, I or the highlighter in the toolbar.",
            ),
          },
          quiz: [
            {
              q: l("Ctrl + I inafanya nini?", "What does Ctrl + I do?"),
              options: [
                l("Ingiza picha", "Insert picture"),
                l("Italic", "Italic"),
                l("Index", "Index"),
                l("Indent", "Indent"),
              ],
              answer: 1,
              why: l("I = Italic, maandishi yanayolala.", "I = Italic, slanted text."),
            },
            {
              q: l("Format Painter inatumika kwa nini?", "What is Format Painter for?"),
              options: [
                l("Kuchora picha", "Drawing pictures"),
                l("Kunakili mpangilio wa maandishi", "Copying text formatting"),
                l("Kubadili rangi ya ukurasa", "Changing page colour"),
                l("Kufuta maandishi", "Deleting text"),
              ],
              answer: 1,
              why: l(
                "Inanakili fonti, ukubwa na rangi kwenda maandishi mengine.",
                "It copies font, size and colour to other text.",
              ),
            },
            {
              q: l(
                "Ukubwa wa fonti unaofaa kwa barua rasmi ni?",
                "A suitable font size for a formal letter is?",
              ),
              options: [l("8", "8"), l("11 au 12", "11 or 12"), l("18", "18"), l("24", "24")],
              answer: 1,
              why: l(
                "11 au 12 inasomeka vizuri ikichapishwa.",
                "11 or 12 reads well when printed.",
              ),
            },
          ],
        },
        {
          id: "word-paragraph",
          title: l("Mpangilio wa aya", "Paragraph formatting"),
          minutes: 8,
          intro: l(
            "Mpangilio wa aya unahusu mstari mzima: upande (alignment), nafasi kati ya mistari, na kusogeza aya ndani (indent).",
            "Paragraph formatting applies to the whole block: alignment, line spacing, and indentation.",
          ),
          blocks: [
            {
              k: "table",
              head: [
                l("Alignment", "Alignment"),
                l("Njia ya mkato", "Shortcut"),
                l("Tumia kwa", "Use for"),
              ],
              rows: [
                [l("Kushoto", "Left"), "Ctrl + L", l("Maandishi ya kawaida", "Normal body text")],
                [
                  l("Katikati", "Center"),
                  "Ctrl + E",
                  l("Vichwa vya hati, jalada", "Document titles, cover pages"),
                ],
                [
                  l("Kulia", "Right"),
                  "Ctrl + R",
                  l("Tarehe, anwani ya mtumaji kwenye barua", "Dates, sender address in letters"),
                ],
                [
                  l("Pande zote (Justify)", "Justify"),
                  "Ctrl + J",
                  l(
                    "Ripoti na vitabu: kingo zote mbili zinanyooka",
                    "Reports and books: both edges straight",
                  ),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Line spacing: 1.15 au 1.5 inasomeka vizuri. 2.0 kwa rasimu za kusahihisha.",
                  "Line spacing: 1.15 or 1.5 is easy to read. 2.0 for drafts to be marked.",
                ),
                l(
                  "Spacing Before/After: tumia 6pt au 8pt badala ya kubonyeza Enter mara mbili.",
                  "Spacing Before/After: use 6pt or 8pt instead of pressing Enter twice.",
                ),
                l(
                  "Indent: Tab au Increase Indent inasogeza aya ndani. Usitumie spacebar kusogeza.",
                  "Indent: Tab or Increase Indent moves a paragraph in. Never use the spacebar to push text.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Bonyeza ¶ (Show/Hide, Ctrl + Shift + 8) kuona Enter na nafasi zilizofichika. Utaona haraka kwa nini mpangilio umeharibika.",
                "Press ¶ (Show/Hide, Ctrl + Shift + 8) to see hidden Enters and spaces. You'll quickly see why a layout is broken.",
              ),
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              "Weka kichwa (mstari wenye 2026) katikati, aya ya pili ipangwe pande zote (Justify), na mstari wa mwisho (wenye jina Asha) upande wa kulia.",
              "Center the title (the line with 2026), justify the second paragraph, and right-align the last line (with the name Asha).",
            ),
            html: l(
              "<p>RIPOTI YA MRADI 2026</p><p>Mradi huu ulitengeneza gari dogo la roboti linalotumia Arduino na sensa ya ultrasonic kukwepa vizuizi. Lengo lilikuwa kuwafundisha wanafunzi jinsi sensa na motors zinavyofanya kazi pamoja, na jinsi ya kuandika programu rahisi.</p><p>Imeandaliwa na: Asha Mwakyusa</p>",
              "<p>PROJECT REPORT 2026</p><p>This project built a small robot car that uses an Arduino and an ultrasonic sensor to avoid obstacles. The goal was to teach students how sensors and motors work together, and how to write a simple program.</p><p>Prepared by: Asha Mwakyusa</p>",
            ),
            checks: [
              {
                type: "align",
                tag: "p, h1, h2, div",
                text: "2026",
                value: "center",
                label: l("Kichwa kiko katikati", "The title is centered"),
              },
              {
                type: "align",
                tag: "p, div",
                text: "Arduino",
                value: "justify",
                label: l("Aya ya pili ni Justify", "The second paragraph is justified"),
              },
              {
                type: "align",
                tag: "p, div",
                text: "Asha",
                value: "right",
                label: l("Jina liko kulia", "The name is right-aligned"),
              },
            ],
            hint: l(
              "Bofya ndani ya kila aya (huhitaji kuchagua), kisha bofya kitufe cha alignment au tumia Ctrl + E, Ctrl + J, Ctrl + R.",
              "Click inside each paragraph (no need to select), then click an alignment button or use Ctrl + E, Ctrl + J, Ctrl + R.",
            ),
          },
          quiz: [
            {
              q: l("Ctrl + E inafanya nini?", "What does Ctrl + E do?"),
              options: [
                l("Inafuta", "Erases"),
                l("Inaweka katikati", "Centers"),
                l("Inatuma barua pepe", "Emails"),
                l("Inatoka", "Exits"),
              ],
              answer: 1,
              why: l(
                "E kama cEnter. Ctrl + C tayari ni Copy.",
                "E as in cEnter. Ctrl + C is already Copy.",
              ),
            },
            {
              q: l(
                "Njia bora ya kuacha nafasi kati ya aya ni?",
                "The best way to leave space between paragraphs is?",
              ),
              options: [
                l("Kubonyeza Enter mara mbili", "Pressing Enter twice"),
                l("Spacing After (mf. 8pt)", "Spacing After (e.g. 8pt)"),
                l("Kubonyeza spacebar", "Pressing the spacebar"),
                l("Kuweka picha tupu", "Inserting an empty picture"),
              ],
              answer: 1,
              why: l(
                "Spacing inakaa sawa hata ukibadilisha maandishi.",
                "Spacing stays consistent when the text changes.",
              ),
            },
            {
              q: l("Justify inafanya nini?", "What does Justify do?"),
              options: [
                l("Inanyoosha kingo zote mbili", "Straightens both edges"),
                l("Inaweka herufi kubwa", "Capitalises"),
                l("Inakagua tahajia", "Checks spelling"),
                l("Inaongeza namba", "Adds numbers"),
              ],
              answer: 0,
              why: l(
                "Maneno yanatanuliwa ili mistari ianze na kuishia sawa.",
                "Words are spread so lines start and end evenly.",
              ),
            },
          ],
        },
        {
          id: "word-styles",
          title: l("Styles na vichwa (Headings)", "Styles and headings"),
          minutes: 9,
          intro: l(
            "Styles ndiyo siri ya nyaraka za kitaalamu. Badala ya kupanga kila kichwa kwa mkono, unakipa style ya Heading 1 au Heading 2.",
            "Styles are the secret of professional documents. Instead of formatting each heading by hand, you give it the Heading 1 or Heading 2 style.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Heading 1: vichwa vikuu (1. Utangulizi, 2. Mbinu).",
                  "Heading 1: main sections (1. Introduction, 2. Method).",
                ),
                l(
                  "Heading 2: vichwa vidogo ndani yake (2.1, 2.2).",
                  "Heading 2: sub-sections inside them (2.1, 2.2).",
                ),
                l("Normal: maandishi ya kawaida.", "Normal: body text."),
              ],
            },
            { k: "h", t: l("Kwa nini styles ni muhimu", "Why styles matter") },
            {
              k: "list",
              items: [
                l(
                  "Navigation Pane (View → Navigation Pane) inaonyesha vichwa vyote. Bofya kimoja kuruka hapo.",
                  "The Navigation Pane (View → Navigation Pane) lists every heading. Click one to jump there.",
                ),
                l(
                  "Jedwali la Yaliyomo (Table of Contents) linajengwa moja kwa moja kutoka kwenye headings.",
                  "A Table of Contents is built automatically from the headings.",
                ),
                l(
                  "Ukibadilisha style mara moja (Modify), kila kichwa kinabadilika hati nzima.",
                  "Change a style once (Modify) and every heading in the document updates.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + Alt + 1", "Heading 1"],
                ["Ctrl + Alt + 2", "Heading 2"],
                ["Ctrl + Shift + N", l("Normal", "Normal")],
              ],
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              'Mistari "1. ..." na "2. ..." ifanye Heading 1, na mstari "2.1 ..." ufanye Heading 2. Tumia menyu ya Mtindo kwenye toolbar.',
              'Make the lines "1. ..." and "2. ..." Heading 1, and the line "2.1 ..." Heading 2. Use the Style menu in the toolbar.',
            ),
            html: l(
              "<p>1. Utangulizi</p><p>Ripoti hii inaeleza mradi wa gari la roboti.</p><p>2. Mbinu</p><p>Tulitumia vifaa vifuatavyo na hatua tano.</p><p>2.1 Vifaa</p><p>Arduino Uno, sensa ya HC-SR04 na motors mbili.</p>",
              "<p>1. Introduction</p><p>This report describes the robot car project.</p><p>2. Method</p><p>We used the following parts and five steps.</p><p>2.1 Materials</p><p>Arduino Uno, an HC-SR04 sensor and two motors.</p>",
            ),
            checks: [
              {
                type: "tag",
                tag: "h1",
                min: 2,
                label: l("Kuna Heading 1 mbili", "There are two Heading 1s"),
              },
              {
                type: "tag",
                tag: "h2",
                text: "2.1",
                label: l('"2.1" ni Heading 2', '"2.1" is Heading 2'),
              },
            ],
            hint: l(
              "Bofya ndani ya mstari, kisha chagua Heading 1 kwenye menyu ya Mtindo.",
              "Click inside the line, then choose Heading 1 from the Style menu.",
            ),
          },
          quiz: [
            {
              q: l(
                "Jedwali la Yaliyomo (TOC) linajengwa kutoka wapi?",
                "Where is a Table of Contents built from?",
              ),
              options: [
                l("Maandishi ya Bold", "Bold text"),
                l("Heading styles", "Heading styles"),
                l("Namba za kurasa tu", "Page numbers only"),
                l("Footnotes", "Footnotes"),
              ],
              answer: 1,
              why: l(
                "Word inakusanya kila kichwa chenye Heading style.",
                "Word gathers every paragraph with a Heading style.",
              ),
            },
            {
              q: l(
                "Kichwa kidogo ndani ya sehemu kuu kinapewa style ipi?",
                "A sub-heading inside a main section gets which style?",
              ),
              options: [
                l("Title", "Title"),
                l("Heading 2", "Heading 2"),
                l("Normal", "Normal"),
                l("Quote", "Quote"),
              ],
              answer: 1,
              why: l("Heading 2 iko chini ya Heading 1.", "Heading 2 sits under Heading 1."),
            },
            {
              q: l("Navigation Pane inafunguliwa wapi?", "Where do you open the Navigation Pane?"),
              options: [
                l("Insert", "Insert"),
                l("View", "View"),
                l("Design", "Design"),
                l("Mailings", "Mailings"),
              ],
              answer: 1,
              why: l(
                "View → Navigation Pane, au Ctrl + F.",
                "View → Navigation Pane, or Ctrl + F.",
              ),
            },
          ],
        },
        {
          id: "word-lists",
          title: l("Orodha: vitone na namba", "Lists: bullets and numbering"),
          minutes: 6,
          intro: l(
            "Orodha zinafanya maelezo marefu yasomeke kwa haraka. Vitone kwa vitu visivyo na mpangilio, namba kwa hatua.",
            "Lists make long text quick to read. Bullets for items with no order, numbers for steps.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Bullets: orodha ya vifaa, faida, mahitaji.",
                  "Bullets: lists of materials, benefits, requirements.",
                ),
                l(
                  "Numbering: hatua za kufuata, viwango, maswali.",
                  "Numbering: steps to follow, rankings, questions.",
                ),
                l(
                  "Multilevel list: 1, 1.1, 1.1.1 kwa mipango mirefu.",
                  "Multilevel list: 1, 1.1, 1.1.1 for long plans.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Ukiwa kwenye orodha, Tab inashusha kipengele daraja moja, Shift + Tab inakipandisha. Enter mara mbili inamaliza orodha.",
                "Inside a list, Tab moves an item down a level and Shift + Tab moves it up. Pressing Enter twice ends the list.",
              ),
            },
            {
              k: "warn",
              t: l(
                "Usiandike 1., 2., 3. kwa mkono. Ukiongeza hatua katikati, namba zitachanganyika.",
                "Don't type 1., 2., 3. by hand. If you add a step in the middle, the numbers get muddled.",
              ),
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              "Geuza vifaa 4 kuwa orodha ya vitone, na hatua 3 kuwa orodha ya namba.",
              "Turn the 4 components into a bulleted list and the 3 steps into a numbered list.",
            ),
            html: l(
              "<p><b>Vifaa</b></p><p>Arduino Uno</p><p>Breadboard</p><p>Waya za jumper</p><p>LED na resistor 220Ω</p><p><b>Hatua</b></p><p>Unganisha LED kwenye pin 13</p><p>Pakia programu ya Blink</p><p>Angalia LED ikiwaka na kuzima</p>",
              "<p><b>Components</b></p><p>Arduino Uno</p><p>Breadboard</p><p>Jumper wires</p><p>LED and 220Ω resistor</p><p><b>Steps</b></p><p>Connect the LED to pin 13</p><p>Upload the Blink sketch</p><p>Watch the LED turn on and off</p>",
            ),
            checks: [
              {
                type: "list",
                ordered: false,
                min: 4,
                label: l("Orodha ya vitone yenye vitu 4", "A bulleted list with 4 items"),
              },
              {
                type: "list",
                ordered: true,
                min: 3,
                label: l("Orodha ya namba yenye hatua 3", "A numbered list with 3 steps"),
              },
            ],
            hint: l(
              "Chagua mistari minne ya vifaa pamoja, bofya kitufe cha vitone. Fanya hivyo kwa hatua ukitumia kitufe cha namba.",
              "Select the four component lines together and click the bullets button. Do the same for the steps with the numbering button.",
            ),
          },
          quiz: [
            {
              q: l(
                "Hatua za kufunga programu zinafaa orodha ipi?",
                "Installation steps suit which kind of list?",
              ),
              options: [
                l("Vitone", "Bullets"),
                l("Namba", "Numbers"),
                l("Hakuna", "None"),
                l("Jedwali", "Table"),
              ],
              answer: 1,
              why: l("Hatua zina mpangilio, kwa hiyo namba.", "Steps have an order, so numbers."),
            },
            {
              q: l("Ukiwa kwenye orodha, Tab inafanya nini?", "Inside a list, what does Tab do?"),
              options: [
                l("Inafuta kipengele", "Deletes the item"),
                l("Inashusha kipengele daraja moja", "Moves the item down a level"),
                l("Inamaliza orodha", "Ends the list"),
                l("Inaongeza picha", "Adds a picture"),
              ],
              answer: 1,
              why: l(
                "Tab = daraja la chini (1.1). Shift + Tab = juu.",
                "Tab = lower level (1.1). Shift + Tab = up.",
              ),
            },
            {
              q: l(
                "Kwa nini usiandike namba za orodha kwa mkono?",
                "Why not type list numbers by hand?",
              ),
              options: [
                l("Zinachukua nafasi", "They take space"),
                l(
                  "Hazijipangi upya ukiongeza kipengele",
                  "They don't renumber when you add an item",
                ),
                l("Word haziruhusu", "Word forbids it"),
                l("Zinabadili fonti", "They change the font"),
              ],
              answer: 1,
              why: l("Numbering ya Word inajipanga yenyewe.", "Word's numbering updates itself."),
            },
          ],
        },
      ],
    },
    {
      title: l("Nyaraka kamili", "Complete documents"),
      level: "beginner",
      lessons: [
        {
          id: "word-tables",
          title: l("Majedwali", "Tables"),
          minutes: 8,
          intro: l(
            "Jedwali linapanga taarifa kwenye mistari na safu: ratiba, bei, alama. Ni bora kuliko kupanga kwa Tab.",
            "A table organises information into rows and columns: timetables, prices, marks. It is better than lining things up with Tab.",
          ),
          blocks: [
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "Insert → Table, kisha buruta kuchagua idadi ya mistari na safu.",
                  "Insert → Table, then drag to choose the number of rows and columns.",
                ),
                l(
                  "Tab inakupeleka kisanduku kinachofuata. Tab kwenye kisanduku cha mwisho inaongeza mstari mpya.",
                  "Tab moves to the next cell. Tab in the last cell adds a new row.",
                ),
                l(
                  "Mstari wa kwanza ni vichwa: vifanye Bold. Table Design → Header Row.",
                  "The first row holds headers: make them bold. Table Design → Header Row.",
                ),
                l(
                  "Layout → Insert Above/Below kuongeza mistari, Merge Cells kuunganisha visanduku.",
                  "Layout → Insert Above/Below to add rows, Merge Cells to join cells.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Kama jedwali linavuka kurasa mbili, chagua mstari wa vichwa kisha Layout → Repeat Header Rows. Vichwa vitaonekana kila ukurasa.",
                "If a table runs over two pages, select the header row and use Layout → Repeat Header Rows. The headers show on every page.",
              ),
            },
          ],
          lab: {
            kind: "doc",
            task: l(
              'Ingiza jedwali (kitufe cha jedwali kwenye toolbar) chini ya kichwa, kisha andika "Excel" kwenye kisanduku kimoja.',
              'Insert a table (the table button in the toolbar) below the title, then type "Excel" in one of its cells.',
            ),
            html: l(
              "<p><b>Ratiba ya mafunzo</b></p><p><br></p>",
              "<p><b>Training timetable</b></p><p><br></p>",
            ),
            checks: [
              {
                type: "table",
                minRows: 3,
                minCols: 3,
                label: l("Kuna jedwali la angalau 3 × 3", "There is a table of at least 3 × 3"),
              },
              {
                type: "contains",
                text: "Excel",
                label: l("Jedwali lina neno Excel", "The table contains Excel"),
              },
            ],
            hint: l(
              "Bofya mstari tupu, bofya kitufe cha jedwali, kisha bofya kisanduku na uandike.",
              "Click the empty line, click the table button, then click a cell and type.",
            ),
          },
          quiz: [
            {
              q: l(
                "Ukibonyeza Tab kwenye kisanduku cha mwisho cha jedwali?",
                "Pressing Tab in the last cell of a table…",
              ),
              options: [
                l("Inafuta jedwali", "Deletes the table"),
                l("Inaongeza mstari mpya", "Adds a new row"),
                l("Inaruka nje", "Jumps out"),
                l("Hakuna kinachotokea", "Does nothing"),
              ],
              answer: 1,
              why: l("Ni njia ya haraka ya kuongeza mistari.", "It's the quick way to add rows."),
            },
            {
              q: l(
                "Kuunganisha visanduku viwili kuwa kimoja unatumia?",
                "To join two cells into one you use?",
              ),
              options: [
                l("Split Cells", "Split Cells"),
                l("Merge Cells", "Merge Cells"),
                l("AutoFit", "AutoFit"),
                l("Borders", "Borders"),
              ],
              answer: 1,
              why: l("Merge = unganisha. Split = gawanya.", "Merge = join. Split = divide."),
            },
            {
              q: l(
                "Vichwa vya jedwali virudiwe kila ukurasa kwa?",
                "Headers repeat on every page with?",
              ),
              options: [
                l("Copy Paste", "Copy Paste"),
                l("Repeat Header Rows", "Repeat Header Rows"),
                l("Page Break", "Page Break"),
                l("Header & Footer", "Header & Footer"),
              ],
              answer: 1,
              why: l("Layout → Repeat Header Rows.", "Layout → Repeat Header Rows."),
            },
          ],
        },
        {
          id: "word-layout",
          title: l("Ukurasa, Header/Footer, TOC na PDF", "Page setup, header/footer, TOC and PDF"),
          minutes: 10,
          intro: l(
            "Hatua za mwisho zinageuza maandishi kuwa hati kamili: margins, namba za kurasa, yaliyomo, na kuhifadhi kama PDF.",
            "The final steps turn text into a finished document: margins, page numbers, contents, and saving as PDF.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Kazi", "Task"), l("Mahali", "Where")],
              rows: [
                [
                  l(
                    "Margins, ukubwa wa karatasi (A4), mwelekeo (Portrait/Landscape)",
                    "Margins, paper size (A4), orientation (Portrait/Landscape)",
                  ),
                  "Layout",
                ],
                [l("Namba za kurasa", "Page numbers"), "Insert → Page Number"],
                [
                  l(
                    "Header / Footer (jina la ripoti, jina lako)",
                    "Header / Footer (report title, your name)",
                  ),
                  "Insert → Header / Footer",
                ],
                [l("Kuanza ukurasa mpya", "Start a new page"), "Ctrl + Enter (Page Break)"],
                [
                  l("Yaliyomo (Table of Contents)", "Table of Contents"),
                  "References → Table of Contents",
                ],
                [l("Kuhifadhi kama PDF", "Save as PDF"), "File → Save As → PDF"],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Tanzania na nchi nyingi hutumia karatasi A4, si Letter.",
                  "Tanzania and most countries use A4 paper, not Letter.",
                ),
                l(
                  "Baada ya kuongeza vichwa, bofya TOC → Update Table ili namba za kurasa zisasishwe.",
                  "After adding headings, click the TOC → Update Table so page numbers stay current.",
                ),
                l(
                  "Kabla ya kutuma, File → Info → Check for Issues huondoa maoni na taarifa binafsi.",
                  "Before sending, File → Info → Check for Issues removes comments and personal info.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Usibonyeze Enter mara nyingi kusukuma maandishi ukurasa mpya. Tumia Ctrl + Enter. Ukiongeza mstari juu, kurasa hazitaharibika.",
                "Don't press Enter many times to push text to a new page. Use Ctrl + Enter. Adding a line above won't break your pages.",
              ),
            },
          ],
          quiz: [
            {
              q: l("Njia ya mkato ya Page Break ni?", "The Page Break shortcut is?"),
              options: [
                l("Shift + Enter", "Shift + Enter"),
                l("Ctrl + Enter", "Ctrl + Enter"),
                l("Alt + Enter", "Alt + Enter"),
                l("Ctrl + B", "Ctrl + B"),
              ],
              answer: 1,
              why: l(
                "Ctrl + Enter inaanza ukurasa mpya papo hapo.",
                "Ctrl + Enter starts a new page right there.",
              ),
            },
            {
              q: l("TOC iko kwenye tabo ipi?", "Which tab holds the Table of Contents?"),
              options: [
                l("Insert", "Insert"),
                l("References", "References"),
                l("Review", "Review"),
                l("Layout", "Layout"),
              ],
              answer: 1,
              why: l("References → Table of Contents.", "References → Table of Contents."),
            },
            {
              q: l("Kwa nini kutuma CV kama PDF?", "Why send a CV as a PDF?"),
              options: [
                l("Ni ndogo kuliko picha", "It's smaller than a photo"),
                l(
                  "Mpangilio unabaki sawa kwenye kila kifaa",
                  "The layout stays the same on every device",
                ),
                l("Inaweza kuhaririwa kirahisi", "It's easy to edit"),
                l("Haina maandishi", "It has no text"),
              ],
              answer: 1,
              why: l(
                "PDF inaonekana sawa kila mahali na ni ngumu kubadilishwa kwa bahati mbaya.",
                "A PDF looks the same everywhere and is hard to change by accident.",
              ),
            },
          ],
        },
      ],
    },
    wordIntermediate,
    wordAdvanced,
  ],
};
