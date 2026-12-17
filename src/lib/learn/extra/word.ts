import { deep2 } from "@/lib/learn/deep2";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "word-interface": deep2({
    about: [
      [
        "Word imejengwa juu ya Ribbon: tabo (Home, Insert, Design, Layout, References, Mailings, Review, View) zenye makundi ya amri. Home ina zana unazotumia kila siku: fonti, aya, mitindo na Find. Insert ni ya kuongeza vitu (picha, jedwali, kichwa cha ukurasa). Layout ni ya ukurasa (margins, mwelekeo, ukubwa wa karatasi). References ni ya kazi za kitaaluma (TOC, footnotes, citations). Review ni ya kusahihisha (Spelling, Track Changes, Comments).",
        "Word is built around the Ribbon: tabs (Home, Insert, Design, Layout, References, Mailings, Review, View) with groups of commands. Home holds the everyday tools: font, paragraph, styles and Find. Insert adds things (pictures, tables, header). Layout controls the page (margins, orientation, paper size). References is for academic work (TOC, footnotes, citations). Review is for checking (Spelling, Track Changes, Comments).",
      ],
      [
        "Juu kabisa kuna Quick Access Toolbar (Save, Undo, Redo); unaweza kuongeza amri unazotumia mara kwa mara. Chini kuna Status bar inayoonyesha idadi ya kurasa, idadi ya maneno, lugha na zoom. Bofya idadi ya maneno kupata takwimu kamili; hii ni muhimu kwa assignments zenye kikomo cha maneno.",
        "At the very top is the Quick Access Toolbar (Save, Undo, Redo); you can add commands you use often. At the bottom is the Status bar showing page count, word count, language and zoom. Click the word count for full statistics, which matters for assignments with word limits.",
      ],
      [
        "Washa Show/Hide ¶ (Ctrl + Shift + 8) kuona alama zilizofichwa: ¶ kwa kila Enter, · kwa kila nafasi, → kwa Tab. Wataalamu huiwasha wanapopanga hati kwa sababu inaonyesha kwa nini mpangilio umeharibika.",
        "Turn on Show/Hide ¶ (Ctrl + Shift + 8) to see hidden marks: ¶ for every Enter, · for every space, → for Tab. Experts switch it on while formatting because it shows why a layout is broken.",
      ],
    ],
    table: [
      [
        ["Kitu", "Item"],
        ["Mahali", "Where"],
      ],
      [["Hifadhi kama PDF", "Save as PDF"], "File → Save As / Export"],
      [["Margins na mwelekeo", "Margins and orientation"], "Layout"],
      [["Jedwali la yaliyomo", "Table of contents"], "References"],
      [["Spelling na Track Changes", "Spelling and Track Changes"], "Review"],
      [["Navigation Pane", "Navigation Pane"], "View (Ctrl + F)"],
    ],
    steps: [
      ["Fungua Word → Blank document.", "Open Word → Blank document."],
      [
        "Pitia kila tabo ya Ribbon na usome majina ya makundi.",
        "Click through every Ribbon tab and read the group names.",
      ],
      [
        "Washa Show/Hide ¶ na uandike sentensi mbili; angalia alama.",
        "Turn on Show/Hide ¶ and type two sentences; look at the marks.",
      ],
      [
        "Ongeza amri ya Print Preview kwenye Quick Access Toolbar.",
        "Add Print Preview to the Quick Access Toolbar.",
      ],
      [
        "Hifadhi kwa Ctrl + S ukitumia jina lenye maana (mf. 2026-12-Barua-ya-Maombi).",
        "Save with Ctrl + S using a meaningful name (e.g. 2026-12-Application-Letter).",
      ],
    ],
    example: [
      "Mwanafunzi analalamika kwamba kichwa chake kinahamia ukurasa mpya bila sababu. Akiwasha ¶ anaona Enter kumi na tano chini ya aya iliyopita. Anazifuta na kutumia Page Break (Ctrl + Enter) badala yake; tatizo linaisha.",
      "A student complains that a heading jumps to a new page for no reason. With ¶ on, she sees fifteen Enters under the previous paragraph. She deletes them and uses a Page Break (Ctrl + Enter) instead; the problem disappears.",
    ],
    mistakes: [
      [
        "Kufanya kazi bila kuhifadhi mara kwa mara; washa AutoSave/AutoRecover.",
        "Working without saving often; turn on AutoSave/AutoRecover.",
      ],
      [
        "Kutumia Enter nyingi kusogeza maandishi kwenye ukurasa mpya.",
        "Using many Enters to push text to a new page.",
      ],
      [
        "Kutafuta amri kwenye menyu badala ya kutumia Tell me / Search (Alt + Q).",
        "Hunting through menus instead of using Tell me / Search (Alt + Q).",
      ],
    ],
    practice: [
      [
        "Tafuta kila amri iliyo kwenye jedwali hapo juu bila msaada.",
        "Find every command in the table above without help.",
      ],
      [
        "Andika aya fupi na uangalie idadi ya maneno kwenye Status bar.",
        "Type a short paragraph and check the word count in the Status bar.",
      ],
      [
        'Tumia Alt + Q kutafuta "Watermark" na uiweke.',
        'Use Alt + Q to search for "Watermark" and apply one.',
      ],
    ],
  }),
  "word-editing": deep2({
    about: [
      [
        "Kuchagua (selection) ndio msingi wa kuhariri: kila amri ya muundo hufanya kazi kwenye kilichochaguliwa. Bofya mara mbili kuchagua neno, mara tatu kuchagua aya, Ctrl + bofya kuchagua sentensi, Shift + mishale kuongeza uchaguzi, na Ctrl + A kuchagua hati nzima.",
        "Selection is the base of editing: every formatting command acts on what is selected. Double-click selects a word, triple-click a paragraph, Ctrl + click a sentence, Shift + arrows extends the selection, and Ctrl + A selects the whole document.",
      ],
      [
        'Find & Replace (Ctrl + H) inabadilisha neno kila mahali kwa sekunde. Bofya More kupata chaguo kama Match case, Find whole words only, na Special (mf. ^p kwa Enter, ^t kwa Tab). Unaweza hata kubadilisha muundo, kama kufanya neno "SwiftTech" kuwa bold kila linapotokea.',
        'Find & Replace (Ctrl + H) changes a word everywhere in seconds. Click More for options like Match case, Find whole words only and Special (e.g. ^p for Enter, ^t for Tab). You can even replace formatting, like making every "SwiftTech" bold.',
      ],
      [
        "Kunakili maandishi kutoka tovuti au WhatsApp huleta muundo usiotakiwa. Tumia Paste Special → Keep Text Only (Ctrl + Shift + V kwenye matoleo mapya) ili maandishi yachukue muundo wa hati yako.",
        "Copying text from websites or WhatsApp brings unwanted formatting. Use Paste Special → Keep Text Only (Ctrl + Shift + V in newer versions) so the text takes your document's formatting.",
      ],
    ],
    steps: [
      ["Bonyeza Ctrl + H.", "Press Ctrl + H."],
      [
        'Find what: andika neno lenye kosa (mf. "Dar es salam").',
        'Find what: type the wrong word (e.g. "Dar es salam").',
      ],
      [
        'Replace with: andika sahihi ("Dar es Salaam").',
        'Replace with: type the correct one ("Dar es Salaam").',
      ],
      [
        "Bofya Find Next kuhakiki la kwanza, kisha Replace All.",
        "Click Find Next to check the first, then Replace All.",
      ],
      [
        "Soma ujumbe wa idadi ya mabadiliko na ukague hati.",
        "Read the replacements count message and review the document.",
      ],
    ],
    example: [
      'Ripoti ya kurasa 30 ina nafasi mbili baada ya kila kituo. Find: "  " (nafasi mbili), Replace: " " (nafasi moja), Replace All mara kadhaa hadi iseme 0. Kazi iliyochukua saa moja kwa mkono inaisha kwa sekunde 10.',
      'A 30-page report has double spaces after every full stop. Find: "  " (two spaces), Replace: " " (one space), Replace All a few times until it reports 0. A job that would take an hour by hand finishes in 10 seconds.',
    ],
    mistakes: [
      [
        'Replace All bila Match whole words (mf. kubadilisha "cat" kunabadilisha "education").',
        'Replace All without Match whole words (e.g. replacing "cat" also changes "education").',
      ],
      [
        "Kubandika maandishi yenye fonti na rangi za tovuti.",
        "Pasting text with a website's fonts and colours.",
      ],
      [
        "Kufuta kwa Backspace herufi moja moja badala ya kuchagua.",
        "Deleting letter by letter with Backspace instead of selecting.",
      ],
    ],
    practice: [
      [
        "Bandika aya kutoka tovuti kwa Keep Text Only.",
        "Paste a paragraph from a website with Keep Text Only.",
      ],
      [
        "Tumia ^p^p → ^p kuondoa mistari mitupu iliyozidi.",
        "Use ^p^p → ^p to remove extra blank lines.",
      ],
      [
        "Fanya neno moja liwe bold kila mahali kwa Replace (Format → Font).",
        "Make one word bold everywhere using Replace (Format → Font).",
      ],
    ],
  }),
  "word-character": deep2({
    about: [
      [
        "Muundo wa herufi (character formatting) unahusu herufi zilizochaguliwa tu: fonti, ukubwa, bold, italic, underline, rangi, highlight, superscript (m²) na subscript (H₂O). Ni tofauti na muundo wa aya unaohusu aya nzima.",
        "Character formatting affects only the selected characters: font, size, bold, italic, underline, colour, highlight, superscript (m²) and subscript (H₂O). It differs from paragraph formatting, which affects the whole paragraph.",
      ],
      [
        "Kwa hati rasmi tumia fonti zinazosomeka kama Calibri, Arial, Times New Roman au Cambria kwa ukubwa 11–12 pt. Bold kwa maneno muhimu machache, italic kwa majina ya vitabu na maneno ya kigeni, na epuka underline kwa msisitizo kwa sababu inafanana na link.",
        "For formal documents use readable fonts such as Calibri, Arial, Times New Roman or Cambria at 11–12 pt. Use bold for a few key words, italic for book titles and foreign words, and avoid underline for emphasis because it looks like a link.",
      ],
      [
        "Format Painter (brashi) inanakili muundo: chagua maandishi yenye muundo unaoutaka, bofya brashi mara moja (au mara mbili kutumia mara nyingi), kisha paka maandishi mengine. Ctrl + Space huondoa muundo wa herufi.",
        "Format Painter (the brush) copies formatting: select text with the formatting you want, click the brush once (or double-click to use it many times), then paint other text. Ctrl + Space removes character formatting.",
      ],
    ],
    table: [
      [
        ["Njia ya mkato", "Shortcut"],
        ["Kazi", "Action"],
      ],
      ["Ctrl + B / I / U", ["Bold / Italic / Underline", "Bold / Italic / Underline"]],
      ["Ctrl + Shift + > / <", ["Ongeza / punguza ukubwa", "Increase / decrease size"]],
      ["Ctrl + Shift + =", ["Superscript (x²)", "Superscript (x²)"]],
      ["Ctrl + =", ["Subscript (H₂O)", "Subscript (H₂O)"]],
      ["Shift + F3", ["Badilisha herufi kubwa/ndogo", "Change case"]],
      ["Ctrl + Space", ["Ondoa muundo wa herufi", "Clear character formatting"]],
    ],
    steps: [
      ["Chagua maandishi.", "Select the text."],
      ["Chagua fonti na ukubwa kwenye Home → Font.", "Choose font and size in Home → Font."],
      ["Ongeza bold au italic pale panapohitajika tu.", "Add bold or italic only where needed."],
      [
        "Tumia Format Painter kunakili muundo kwenda sehemu nyingine.",
        "Use Format Painter to copy the format elsewhere.",
      ],
      [
        "Kagua hati nzima ili muundo uwe sawa kila mahali.",
        "Check the whole document so formatting is consistent.",
      ],
    ],
    example: [
      'Katika ripoti ya maabara, mwanafunzi anaandika "m2" na "CO2". Kwa Ctrl + Shift + = anafanya "2" ya m² kuwa superscript, na kwa Ctrl + = anafanya "2" ya CO₂ kuwa subscript. Ripoti inaonekana ya kitaalamu na sahihi kisayansi.',
      'In a lab report, a student types "m2" and "CO2". With Ctrl + Shift + = she makes the "2" in m² superscript, and with Ctrl + = the "2" in CO₂ subscript. The report looks professional and is scientifically correct.',
    ],
    mistakes: [
      ["Fonti nyingi tofauti katika hati moja.", "Many different fonts in one document."],
      [
        "Kuandika aya nzima kwa HERUFI KUBWA au bold.",
        "Writing whole paragraphs in CAPITALS or bold.",
      ],
      [
        "Rangi angavu (njano, kijani hafifu) zisizosomeka zikichapishwa.",
        "Bright colours (yellow, light green) that disappear when printed.",
      ],
    ],
    practice: [
      [
        "Andika fomula za kemia tatu kwa subscript sahihi.",
        "Type three chemistry formulas with correct subscripts.",
      ],
      [
        "Tumia Shift + F3 kubadilisha kichwa kuwa Title Case.",
        "Use Shift + F3 to change a heading to Title Case.",
      ],
      [
        "Tumia Format Painter mara mbili-bofya kwenye vichwa vitano.",
        "Double-click Format Painter and apply it to five headings.",
      ],
    ],
  }),
  "word-paragraph": deep2({
    about: [
      [
        "Aya (paragraph) katika Word ni kila kitu kati ya alama mbili za ¶. Muundo wa aya hukaa kwenye alama hiyo ya ¶, ndiyo maana ukifuta ¶ aya inachukua muundo wa inayofuata. Muundo wa aya ni: alignment, indentation, line spacing, spacing before/after, na mipangilio ya kurasa kama Keep with next.",
        "A paragraph in Word is everything between two ¶ marks. Paragraph formatting is stored in that ¶ mark, which is why deleting ¶ makes the paragraph take the next one's format. Paragraph formatting covers alignment, indentation, line spacing, spacing before/after, and pagination options like Keep with next.",
      ],
      [
        "Tumia Spacing Before/After (mf. 6 pt au 8 pt) badala ya kubonyeza Enter mara mbili kati ya aya. Hii inaleta nafasi sawa kila mahali na haivunji mpangilio wa kurasa. Kwa indentation ya mstari wa kwanza tumia First line indent (mf. 1.27 cm) badala ya nafasi au Tab.",
        "Use Spacing Before/After (e.g. 6 pt or 8 pt) instead of pressing Enter twice between paragraphs. This gives even spacing everywhere and doesn't break pagination. For a first-line indent use First line indent (e.g. 1.27 cm) instead of spaces or Tab.",
      ],
      [
        "Vyuo vingi vinataka line spacing 1.5 au 2.0, maandishi Justified, na margins 2.54 cm. Fungua dirisha la Paragraph (kitufe kidogo kona ya kundi la Paragraph) kuweka thamani zote kwa usahihi mara moja.",
        "Many colleges require 1.5 or 2.0 line spacing, Justified text and 2.54 cm margins. Open the Paragraph dialog (the small launcher in the corner of the Paragraph group) to set all values precisely at once.",
      ],
    ],
    table: [
      [
        ["Mpangilio", "Setting"],
        ["Thamani ya kawaida", "Typical value"],
      ],
      [["Line spacing ya ripoti", "Report line spacing"], "1.5"],
      [["Spacing After", "Spacing After"], "6–8 pt"],
      [["First line indent", "First line indent"], "1.27 cm"],
      [["Hanging indent (marejeo)", "Hanging indent (references)"], "1.27 cm"],
      [["Alignment ya ripoti", "Report alignment"], "Justify"],
    ],
    steps: [
      ["Chagua aya zote (Ctrl + A).", "Select all paragraphs (Ctrl + A)."],
      ["Fungua dirisha la Paragraph.", "Open the Paragraph dialog."],
      [
        "Weka Alignment: Justified; Line spacing: 1.5.",
        "Set Alignment: Justified; Line spacing: 1.5.",
      ],
      ["Weka Spacing After: 6 pt na Before: 0 pt.", "Set Spacing After: 6 pt and Before: 0 pt."],
      [
        "Weka Special: First line, 1.27 cm, kisha OK.",
        "Set Special: First line, 1.27 cm, then OK.",
      ],
    ],
    example: [
      "Orodha ya marejeo inahitaji mstari wa kwanza uanze kushoto na mistari inayofuata iingie ndani (hanging indent). Badala ya kubonyeza Tab kila mstari, mwanafunzi anachagua orodha yote na kuweka Special: Hanging 1.27 cm. Hata akiongeza maneno, mpangilio unabaki sahihi.",
      "A reference list needs the first line flush left and following lines indented (hanging indent). Instead of pressing Tab on every line, the student selects the list and sets Special: Hanging 1.27 cm. Even when text changes, the layout stays correct.",
    ],
    mistakes: [
      [
        "Kutumia nafasi (spacebar) kupangilia maandishi katikati.",
        "Using the spacebar to centre text.",
      ],
      ["Enter mbili kati ya kila aya.", "Two Enters between every paragraph."],
      [
        "Line spacing tofauti katika sehemu mbalimbali za hati.",
        "Different line spacing in different parts of the document.",
      ],
    ],
    practice: [
      [
        "Weka mipangilio ya chuo chako kwenye hati ya mazoezi.",
        "Apply your college's settings to a practice document.",
      ],
      [
        "Tengeneza orodha ya marejeo 5 yenye hanging indent.",
        "Make a 5-item reference list with a hanging indent.",
      ],
      [
        "Tumia Keep with next kwenye kichwa ili kisibaki peke yake chini ya ukurasa.",
        "Use Keep with next on a heading so it doesn't sit alone at the bottom of a page.",
      ],
    ],
  }),
  "word-styles": deep2({
    about: [
      [
        "Style ni kifurushi cha muundo chenye jina (mf. Heading 1 = Calibri Light 16 pt, bluu, nafasi 12 pt juu). Ukibadilisha style, kila kichwa kinachoitumia kinabadilika mara moja. Hati ya kurasa 80 inaweza kubadilishwa muonekano kwa dakika moja.",
        "A style is a named bundle of formatting (e.g. Heading 1 = Calibri Light 16 pt, blue, 12 pt space above). Change the style and every heading using it updates at once. An 80-page document can change its look in a minute.",
      ],
      [
        "Heading styles pia zinaipa hati muundo (structure): Navigation Pane inaonyesha vichwa vyote, unaweza kuburuta sehemu nzima kuipanga upya, TOC inajengwa yenyewe, na PDF inapata bookmarks. Hivi ni vitu ambavyo bold na ukubwa wa fonti haviwezi kufanya.",
        "Heading styles also give the document structure: the Navigation Pane shows every heading, you can drag whole sections to reorder them, the TOC builds itself, and the PDF gets bookmarks. Bold and big fonts can't do any of that.",
      ],
      [
        "Kubadilisha style: bofya kulia style kwenye gallery → Modify, au panga kichwa kimoja jinsi unavyotaka kisha bofya kulia style → Update Heading 1 to Match Selection.",
        "To change a style: right-click it in the gallery → Modify, or format one heading the way you want, then right-click the style → Update Heading 1 to Match Selection.",
      ],
    ],
    table: [
      [
        ["Style", "Style"],
        ["Tumia kwa", "Use for"],
        ["Njia ya mkato", "Shortcut"],
      ],
      ["Heading 1", ["Sura / sehemu kuu", "Chapters / main sections"], "Ctrl + Alt + 1"],
      ["Heading 2", ["Vifungu vidogo", "Subsections"], "Ctrl + Alt + 2"],
      ["Heading 3", ["Vifungu vidogo zaidi", "Sub-subsections"], "Ctrl + Alt + 3"],
      ["Normal", ["Maandishi ya kawaida", "Body text"], "Ctrl + Shift + N"],
      ["Title", ["Kichwa cha hati", "Document title"], "—"],
    ],
    steps: [
      ["Weka mshale kwenye kichwa cha sura.", "Put the cursor in a chapter heading."],
      [
        "Bofya Heading 1 kwenye Home → Styles (au Ctrl + Alt + 1).",
        "Click Heading 1 in Home → Styles (or Ctrl + Alt + 1).",
      ],
      ["Weka Heading 2 kwenye vifungu vidogo.", "Apply Heading 2 to subsections."],
      [
        "Fungua View → Navigation Pane kuona muundo.",
        "Open View → Navigation Pane to see the structure.",
      ],
      [
        "Bofya kulia Heading 1 → Modify kubadilisha fonti na rangi.",
        "Right-click Heading 1 → Modify to change font and colour.",
      ],
    ],
    example: [
      "Msimamizi anasema vichwa vyote vya ripoti viwe vyeusi badala ya bluu. Mwanafunzi aliyetumia styles anabadilisha Heading 1 na Heading 2 mara moja tu, na vichwa 40 vinabadilika. Mwenzake aliyepanga kwa mkono anatumia nusu saa kubadilisha kimoja kimoja.",
      "A supervisor asks for all report headings to be black instead of blue. The student who used styles modifies Heading 1 and Heading 2 once, and 40 headings change. A classmate who formatted by hand spends half an hour changing them one by one.",
    ],
    mistakes: [
      [
        "Kufanya vichwa kwa bold na ukubwa badala ya styles.",
        "Making headings with bold and size instead of styles.",
      ],
      ["Kuruka ngazi (Heading 1 kisha Heading 3).", "Skipping levels (Heading 1 then Heading 3)."],
      [
        "Kubadilisha muundo wa kichwa kimoja kwa mkono baada ya kuweka style.",
        "Changing one heading by hand after applying a style.",
      ],
    ],
    practice: [
      [
        "Weka styles kwenye hati yenye sura 3 na vifungu 2 kila moja.",
        "Apply styles to a document with 3 chapters and 2 subsections each.",
      ],
      [
        "Panga upya sura kwa kuburuta kwenye Navigation Pane.",
        "Reorder chapters by dragging in the Navigation Pane.",
      ],
      [
        "Badilisha fonti ya Normal style na uone hati nzima ikibadilika.",
        "Change the Normal style font and watch the whole document update.",
      ],
    ],
  }),
  "word-lists": deep2({
    about: [
      [
        "Orodha ya vitone (bullets) ni kwa vitu visivyo na mpangilio (vifaa vinavyohitajika). Orodha ya namba ni kwa hatua au vitu vyenye mpangilio (hatua za kufunga programu). Orodha ya ngazi nyingi (multilevel) ni kwa muundo kama 1, 1.1, 1.1.1 katika ripoti na sera.",
        "Bulleted lists are for items with no order (required equipment). Numbered lists are for steps or ranked items (installation steps). Multilevel lists are for structures like 1, 1.1, 1.1.1 in reports and policies.",
      ],
      [
        "Tab hushusha kipengele ngazi moja chini; Shift + Tab hukipandisha. Ukiona namba zinaanza upya au kuendelea vibaya, bofya kulia namba → Restart at 1 au Continue Numbering. Usiandike namba kwa mkono; Word haitazihesabu upya ukiongeza kipengele.",
        "Tab demotes an item one level; Shift + Tab promotes it. If numbering restarts or continues wrongly, right-click the number → Restart at 1 or Continue Numbering. Don't type numbers by hand; Word won't renumber them when you add an item.",
      ],
      [
        "Kwa vichwa vyenye namba (1 Utangulizi, 1.1 Malengo), unganisha multilevel list na Heading styles: Define New Multilevel List → More → Link level to style. Hapo kila Heading 1 inapata namba ya sura moja kwa moja.",
        "For numbered headings (1 Introduction, 1.1 Objectives), link a multilevel list to Heading styles: Define New Multilevel List → More → Link level to style. Then every Heading 1 automatically gets a chapter number.",
      ],
    ],
    steps: [
      ["Chagua mistari ya orodha.", "Select the list lines."],
      ["Bofya Bullets au Numbering kwenye Home.", "Click Bullets or Numbering on Home."],
      ["Tumia Tab / Shift + Tab kubadilisha ngazi.", "Use Tab / Shift + Tab to change levels."],
      [
        "Bofya kulia namba kurekebisha mwanzo wa hesabu ikihitajika.",
        "Right-click a number to fix where counting starts if needed.",
      ],
      ["Rekebisha nafasi kwa Adjust List Indents.", "Fix spacing with Adjust List Indents."],
    ],
    example: [
      "Sera ya kampuni ina vifungu 1, 1.1, 1.2, 2, 2.1… vilivyoandikwa kwa mkono. Kifungu kipya kikiongezwa katikati, namba zote zinakosewa. Baada ya kuunganisha multilevel list na headings, kuongeza kifungu kunabadilisha namba zote zenyewe.",
      "A company policy has clauses 1, 1.1, 1.2, 2, 2.1… typed by hand. When a new clause is added in the middle, every number goes wrong. After linking a multilevel list to headings, adding a clause renumbers everything automatically.",
    ],
    mistakes: [
      ["Namba au vitone vilivyoandikwa kwa mkono.", "Hand-typed numbers or bullets."],
      [
        "Orodha ndefu sana ya vitone (zaidi ya 7) bila vichwa.",
        "Very long bullet lists (over 7 items) without headings.",
      ],
      ["Kuchanganya mitindo ya vitone katika hati moja.", "Mixing bullet styles in one document."],
    ],
    practice: [
      ["Tengeneza orodha ya hatua 6 za kupika chai.", "Make a 6-step list for making tea."],
      ["Tengeneza orodha ya ngazi 3 (1, 1.1, 1.1.1).", "Create a 3-level list (1, 1.1, 1.1.1)."],
      [
        "Unganisha namba za sura na Heading 1 na Heading 2.",
        "Link chapter numbers to Heading 1 and Heading 2.",
      ],
    ],
  }),
  "word-tables": deep2({
    about: [
      [
        "Jedwali lina safu (rows), nguzo (columns) na seli (cells). Ingiza kwa Insert → Table, chagua idadi ya safu na nguzo. Baada ya hapo tabo mbili zinaonekana: Table Design (mitindo, rangi, mipaka) na Layout (kuongeza/kufuta safu, kuunganisha seli, upana, alignment).",
        "A table has rows, columns and cells. Insert one with Insert → Table and choose rows and columns. Two tabs then appear: Table Design (styles, shading, borders) and Layout (insert/delete rows, merge cells, size, alignment).",
      ],
      [
        "Tab husogeza kwenda seli inayofuata; Tab kwenye seli ya mwisho huongeza safu mpya. Kwa jedwali refu linalovuka kurasa, chagua safu ya kwanza → Layout → Repeat Header Rows ili vichwa vionekane kila ukurasa.",
        "Tab moves to the next cell; Tab in the last cell adds a new row. For long tables spanning pages, select the first row → Layout → Repeat Header Rows so headings show on every page.",
      ],
      [
        "Unaweza kubadilisha maandishi yaliyotenganishwa kwa koma au Tab kuwa jedwali (Insert → Table → Convert Text to Table), na Layout → Sort kupanga safu. Kwa hesabu ndogo kuna Layout → Formula (=SUM(ABOVE)), lakini kwa hesabu nyingi tumia Excel.",
        "You can convert comma- or tab-separated text into a table (Insert → Table → Convert Text to Table), and use Layout → Sort to order rows. For simple totals there is Layout → Formula (=SUM(ABOVE)), but use Excel for heavy calculations.",
      ],
    ],
    steps: [
      ["Insert → Table → chagua nguzo 4 × safu 5.", "Insert → Table → choose 4 columns × 5 rows."],
      [
        "Andika vichwa kwenye safu ya kwanza na uvifanye bold.",
        "Type headings in the first row and make them bold.",
      ],
      ["Jaza data ukitumia Tab kusonga.", "Fill data using Tab to move."],
      ["Table Design → chagua mtindo rahisi.", "Table Design → choose a simple style."],
      [
        "Layout → AutoFit Window na Repeat Header Rows.",
        "Layout → AutoFit Window and Repeat Header Rows.",
      ],
      ["Panga namba kulia na maandishi kushoto.", "Align numbers right and text left."],
    ],
    example: [
      "Ratiba ya mitihani inaandikwa kwa Tab na nafasi, na kila ikibadilishwa inaharibika. Ikibadilishwa kuwa jedwali la nguzo 4 (Tarehe, Muda, Somo, Ukumbi) yenye header inayojirudia, inapangika vizuri na kuchapishwa kwenye kurasa mbili bila tatizo.",
      "An exam timetable typed with tabs and spaces breaks every time it is edited. Converted to a 4-column table (Date, Time, Subject, Venue) with repeating header rows, it stays neat and prints across two pages without problems.",
    ],
    mistakes: [
      [
        "Kupanga data kwa nafasi badala ya jedwali.",
        "Aligning data with spaces instead of a table.",
      ],
      ["Mipaka minene na rangi nyingi.", "Heavy borders and many colours."],
      [
        "Kuunganisha seli kupita kiasi, kufanya jedwali ligumu kuhariri.",
        "Over-merging cells, making the table hard to edit.",
      ],
    ],
    practice: [
      ["Tengeneza ratiba ya wiki yako kwenye jedwali.", "Build your weekly timetable as a table."],
      [
        "Badilisha orodha ya bei iliyotenganishwa kwa koma kuwa jedwali.",
        "Convert a comma-separated price list into a table.",
      ],
      ["Panga jedwali kwa Sort kwa jina la somo.", "Sort a table by subject name."],
    ],
  }),
  "word-layout": deep2({
    about: [
      [
        "Page Setup (Layout tab) inaamua karatasi: Size (A4 ndiyo kawaida Tanzania), Orientation (Portrait au Landscape), na Margins. Weka hivi mwanzoni kwa sababu kubadilisha baadaye kunasogeza picha na majedwali.",
        "Page Setup (Layout tab) defines the paper: Size (A4 is standard in Tanzania), Orientation (Portrait or Landscape) and Margins. Set these first, because changing them later moves pictures and tables.",
      ],
      [
        "Header na Footer (Insert → Header/Footer) hurudiwa kila ukurasa: jina la hati, jina lako, nembo, au namba za kurasa. Bofya mara mbili juu au chini ya ukurasa kuzihariri. Page Number → Bottom of Page huweka namba zinazojisasisha.",
        "Header and Footer (Insert → Header/Footer) repeat on every page: document title, your name, logo, or page numbers. Double-click the top or bottom of the page to edit them. Page Number → Bottom of Page inserts numbers that update themselves.",
      ],
      [
        "Kabla ya kutuma, hifadhi kama PDF (File → Save As → PDF au Export). PDF huhifadhi fonti na mpangilio ili msomaji aone kama ulivyokusudia, hata kama hana Word.",
        "Before sending, save as PDF (File → Save As → PDF or Export). PDF keeps fonts and layout so readers see exactly what you intended, even without Word.",
      ],
    ],
    steps: [
      [
        "Layout → Size → A4; Margins → Normal (2.54 cm) au kama chuo kinavyotaka.",
        "Layout → Size → A4; Margins → Normal (2.54 cm) or as your college requires.",
      ],
      [
        "Insert → Page Number → Bottom of Page → Plain Number 2.",
        "Insert → Page Number → Bottom of Page → Plain Number 2.",
      ],
      ["Ongeza jina la hati kwenye Header.", "Add the document title in the Header."],
      [
        "References → Table of Contents → Automatic (kama umetumia headings).",
        "References → Table of Contents → Automatic (if you used headings).",
      ],
      [
        "File → Print kuona preview; kisha Save As PDF.",
        "File → Print to preview; then Save As PDF.",
      ],
    ],
    example: [
      "Barua ya maombi ya kazi imeandikwa kwa Letter size (ya Marekani) bila kujua. Ikichapishwa kwenye A4 mstari wa mwisho unakatika. Kubadilisha Size kuwa A4 na kuhifadhi PDF kunatatua tatizo kabla ya kutuma.",
      "A job application letter was written on Letter size (US) by accident. Printed on A4, the last line gets cut. Changing Size to A4 and saving as PDF fixes it before sending.",
    ],
    mistakes: [
      [
        "Kutuma faili la .docx linaloonekana tofauti kwenye kompyuta ya mpokeaji.",
        "Sending a .docx that looks different on the recipient's computer.",
      ],
      ["Kuandika namba za kurasa kwa mkono.", "Typing page numbers by hand."],
      ["Kutoangalia Print Preview kabla ya kuchapisha.", "Skipping Print Preview before printing."],
    ],
    practice: [
      [
        "Weka hati moja Landscape na uone athari kwa jedwali pana.",
        "Set a document to Landscape and see the effect on a wide table.",
      ],
      [
        'Ongeza header yenye jina lako na footer yenye "Ukurasa X wa Y".',
        'Add a header with your name and a footer with "Page X of Y".',
      ],
      [
        "Hifadhi kama PDF na ufungue kwenye simu kuhakiki.",
        "Save as PDF and open it on your phone to check.",
      ],
    ],
  }),
  "word-pictures": deep2({
    about: [
      [
        "Kwa default picha huwekwa In Line with Text: inakaa kama herufi kubwa ndani ya mstari. Ndiyo maana inasukuma maandishi. Layout Options (kitufe kinachoonekana pembeni ya picha) inakupa Square, Tight, Top and Bottom, Behind Text na In Front of Text.",
        "By default pictures are In Line with Text: they sit like a giant character within a line, which is why they push text around. Layout Options (the button beside the picture) offers Square, Tight, Top and Bottom, Behind Text and In Front of Text.",
      ],
      [
        "Kwa ripoti, In Line with Text au Top and Bottom ni salama: picha inakaa mahali pake na caption inaifuata. Square ni nzuri kwa majarida na vipeperushi. Behind Text inafaa kwa watermark au mandharinyuma. Kwa udhibiti zaidi, Position → More Layout Options.",
        "For reports, In Line with Text or Top and Bottom is safest: the picture stays in place and its caption follows. Square suits newsletters and flyers. Behind Text suits watermarks or backgrounds. For more control, Position → More Layout Options.",
      ],
      [
        "SmartArt (Insert → SmartArt) hubadilisha orodha kuwa mchoro: mchakato, mzunguko, hierarchy (muundo wa shirika). Shapes na Icons husaidia kuchora michoro rahisi. Group (Ctrl + G) huunganisha shapes zisigawanyike.",
        "SmartArt (Insert → SmartArt) turns a list into a diagram: process, cycle, hierarchy (organisation chart). Shapes and Icons help draw simple diagrams. Group (Ctrl + G) keeps shapes together.",
      ],
    ],
    steps: [
      ["Insert → Pictures → This Device.", "Insert → Pictures → This Device."],
      [
        "Buruta kona (si upande) kubadilisha ukubwa bila kuvuruga uwiano.",
        "Drag a corner (not a side) to resize without distortion.",
      ],
      ["Bofya Layout Options → Top and Bottom.", "Click Layout Options → Top and Bottom."],
      [
        'Bofya kulia → Insert Caption → "Figure 1: …".',
        'Right-click → Insert Caption → "Figure 1: …".',
      ],
      [
        "Picture Format → Compress Pictures ili faili lisiwe kubwa.",
        "Picture Format → Compress Pictures so the file stays small.",
      ],
    ],
    example: [
      "Ripoti ya mradi ina picha 12 za saketi. Kila picha ikiongezwa maandishi yanaruka. Kwa kuweka zote In Line with Text katika aya zao zenye Center alignment, na caption chini, ripoti inapangika na Table of Figures inajengwa yenyewe.",
      "A project report has 12 circuit photos. Every time a picture is added, the text jumps. Setting all to In Line with Text in their own centred paragraphs, with captions below, keeps the report tidy and lets Word build a Table of Figures automatically.",
    ],
    mistakes: [
      [
        "Kuvuta upande wa picha na kuifanya ipindike.",
        "Dragging a picture's side and distorting it.",
      ],
      [
        "Picha kubwa za MB 5 kila moja zinazofanya faili kuwa zito.",
        "5 MB photos that make the file huge.",
      ],
      [
        "Text boxes nyingi zinazovunjika ukifungua kwenye kompyuta nyingine.",
        "Many text boxes that break on another computer.",
      ],
    ],
    practice: [
      [
        "Weka picha moja kwa kila aina ya wrapping na ulinganishe.",
        "Place one picture with each wrapping type and compare.",
      ],
      ["Tengeneza muundo wa shirika kwa SmartArt.", "Build an organisation chart with SmartArt."],
      [
        "Ongeza captions kwa picha 3 na utengeneze Table of Figures.",
        "Caption 3 pictures and insert a Table of Figures.",
      ],
    ],
  }),
  "word-sections": deep2({
    about: [
      [
        "Section Break hugawa hati katika sehemu zenye mipangilio tofauti: header/footer, namba za kurasa, margins na mwelekeo. Page Break inaanza ukurasa mpya tu; Section Break (Next Page) inaanza ukurasa mpya NA sehemu mpya.",
        "A Section Break splits a document into parts with different settings: header/footer, page numbers, margins and orientation. A Page Break only starts a new page; a Section Break (Next Page) starts a new page AND a new section.",
      ],
      [
        "Kwa default kila sehemu imeunganishwa na iliyotangulia (Link to Previous). Ili footer ya sehemu ya 2 iwe tofauti, bofya ndani yake na uzime Link to Previous, kisha ubadilishe. Hii ndiyo siri ya kurasa za mwanzo kuwa i, ii, iii na sura kuanza 1.",
        "By default every section is linked to the previous one (Link to Previous). To make section 2's footer different, click inside it and turn off Link to Previous, then change it. That is the secret behind front pages being i, ii, iii and chapters starting at 1.",
      ],
      [
        "Section breaks pia zinaruhusu ukurasa mmoja Landscape katikati ya hati ya Portrait (kwa jedwali pana), na kurasa za jalada zisizo na namba (Different First Page).",
        "Section breaks also allow one Landscape page in the middle of a Portrait document (for a wide table), and cover pages without numbers (Different First Page).",
      ],
    ],
    table: [
      [
        ["Sehemu", "Section"],
        ["Kurasa", "Pages"],
        ["Namba", "Numbering"],
      ],
      ["1", ["Jalada", "Cover"], ["Hakuna", "None"]],
      ["2", ["Declaration, Abstract, TOC", "Declaration, Abstract, TOC"], "i, ii, iii"],
      [
        "3",
        ["Sura 1 hadi mwisho", "Chapter 1 to end"],
        ["1, 2, 3 (anza 1)", "1, 2, 3 (start at 1)"],
      ],
    ],
    steps: [
      [
        "Weka mshale mwisho wa jalada → Layout → Breaks → Next Page.",
        "Put the cursor at the end of the cover → Layout → Breaks → Next Page.",
      ],
      [
        "Rudia mwisho wa kurasa za mwanzo kabla ya Sura 1.",
        "Repeat at the end of the front matter before Chapter 1.",
      ],
      [
        "Bofya footer ya sehemu ya 2 → zima Link to Previous.",
        "Click section 2's footer → turn off Link to Previous.",
      ],
      [
        "Page Number → Format → i, ii, iii; ingiza namba.",
        "Page Number → Format → i, ii, iii; insert numbers.",
      ],
      [
        "Sehemu ya 3: zima Link to Previous, Format → 1,2,3, Start at 1.",
        "Section 3: turn off Link to Previous, Format → 1,2,3, Start at 1.",
      ],
      ["Futa namba kwenye jalada (sehemu ya 1).", "Delete the number on the cover (section 1)."],
    ],
    example: [
      "Ripoti ya mwaka wa mwisho DIT inahitaji jalada bila namba, kurasa za mwanzo i–vi, na sura kuanzia 1. Kwa section breaks 2 na Link to Previous kuzimwa, mwanafunzi anapata namba sahihi na TOC inaonyesha kurasa sahihi.",
      "A DIT final-year report needs a cover with no number, front pages i–vi, and chapters starting at 1. With 2 section breaks and Link to Previous turned off, the student gets correct numbering and the TOC shows the right pages.",
    ],
    mistakes: [
      [
        "Kutumia Page Break badala ya Section Break.",
        "Using a Page Break instead of a Section Break.",
      ],
      [
        "Kusahau kuzima Link to Previous, na kubadilisha kurasa zote.",
        "Forgetting to turn off Link to Previous and changing every page.",
      ],
      [
        "Kuunda hati tofauti kwa kila sehemu na kuziunganisha kwa PDF tu.",
        "Making separate files per part and only joining them as PDF.",
      ],
    ],
    practice: [
      [
        "Tengeneza hati yenye sehemu 3 na namba kama jedwali hapo juu.",
        "Build a 3-section document numbered as in the table above.",
      ],
      [
        "Ongeza ukurasa mmoja Landscape katikati ya hati.",
        "Add one Landscape page in the middle of the document.",
      ],
      ["Washa ¶ uone alama za Section Break.", "Turn on ¶ to see the Section Break marks."],
    ],
  }),
  "word-toc": deep2({
    about: [
      [
        "Table of Contents (TOC) inajengwa kutoka Heading styles. References → Table of Contents → Automatic Table 1. Ukiongeza au kubadilisha vichwa, bofya TOC → Update Table → Update entire table. Usiandike TOC kwa mkono kamwe.",
        "The Table of Contents (TOC) is built from Heading styles. References → Table of Contents → Automatic Table 1. When headings change, click the TOC → Update Table → Update entire table. Never type a TOC by hand.",
      ],
      [
        "Captions (References → Insert Caption) huhesabu picha na majedwali yenyewe: Figure 1, Figure 2, Table 1. Kisha Insert Table of Figures huunda orodha yao. Captions za majedwali kawaida huwekwa juu ya jedwali, za picha chini ya picha.",
        "Captions (References → Insert Caption) number pictures and tables automatically: Figure 1, Figure 2, Table 1. Then Insert Table of Figures lists them. Table captions usually go above the table, figure captions below the figure.",
      ],
      [
        'Cross-reference (References → Cross-reference) huunganisha maandishi kama "tazama Figure 3" na caption halisi. Picha ikiongezwa kabla yake na kuwa Figure 4, rejeo linasasishwa ukibonyeza Ctrl + A kisha F9.',
        'Cross-reference (References → Cross-reference) links text like "see Figure 3" to the actual caption. If a picture is added before it and it becomes Figure 4, the reference updates when you press Ctrl + A then F9.',
      ],
    ],
    steps: [
      ["Hakikisha vichwa vyote vina Heading 1/2/3.", "Make sure all headings use Heading 1/2/3."],
      [
        "Weka mshale kwenye ukurasa wa TOC → References → Table of Contents.",
        "Put the cursor on the TOC page → References → Table of Contents.",
      ],
      ["Ongeza captions kwa picha na majedwali.", "Add captions to pictures and tables."],
      [
        "Insert Table of Figures kwenye ukurasa wake.",
        "Insert a Table of Figures on its own page.",
      ],
      ["Tumia Cross-reference kwenye maandishi.", "Use Cross-reference in the text."],
      [
        "Kabla ya kuhifadhi PDF: Ctrl + A → F9 kusasisha kila kitu.",
        "Before saving to PDF: Ctrl + A → F9 to update everything.",
      ],
    ],
    example: [
      "Siku moja kabla ya kuwasilisha, msimamizi anaomba sura mpya kati ya Sura 2 na 3. Kwa kuwa TOC, captions na cross-references ni za kujisasisha, mwanafunzi anaongeza sura na kubonyeza F9. Namba zote za kurasa, picha na marejeo zinasahihika.",
      "A day before submission, the supervisor asks for a new chapter between Chapters 2 and 3. Because the TOC, captions and cross-references are automatic, the student adds the chapter and presses F9. All page, figure and reference numbers correct themselves.",
    ],
    mistakes: [
      ["TOC iliyoandikwa kwa mkono.", "A hand-typed TOC."],
      ["Kusahau kusasisha TOC kabla ya kutuma.", "Forgetting to update the TOC before sending."],
      ['Kuandika "Figure 3" kwa mkono kwenye maandishi.', 'Typing "Figure 3" by hand in the text.'],
    ],
    practice: [
      ["Tengeneza TOC kwa hati yenye vichwa 10.", "Create a TOC for a document with 10 headings."],
      [
        "Ongeza picha 3 zenye captions na Table of Figures.",
        "Add 3 captioned pictures and a Table of Figures.",
      ],
      [
        "Ongeza cross-reference, kisha ingiza picha mpya mwanzoni na usasishe.",
        "Add a cross-reference, insert a new picture at the start and update.",
      ],
    ],
  }),
  "word-citations": deep2({
    about: [
      [
        "Word ina meneja wa vyanzo (References → Manage Sources). Unaingiza taarifa za chanzo mara moja (mwandishi, mwaka, kichwa, mchapishaji, URL) na unaweza kukitaja mara nyingi. Chagua mtindo (APA, Harvard, IEEE, Chicago) na Word inaupanga.",
        "Word has a source manager (References → Manage Sources). You enter a source once (author, year, title, publisher, URL) and cite it many times. Pick a style (APA, Harvard, IEEE, Chicago) and Word formats it.",
      ],
      [
        "Insert Citation huweka marejeo ndani ya maandishi, kama (Mwakyusa, 2024) kwa APA au [1] kwa IEEE. Bibliography huunda orodha kamili mwishoni, kwa mpangilio sahihi wa mtindo. Ukibadilisha mtindo, zote zinabadilika.",
        "Insert Citation adds in-text references, like (Mwakyusa, 2024) in APA or [1] in IEEE. Bibliography builds the full list at the end, in the correct order for the style. Change the style and they all change.",
      ],
      [
        "Footnotes (Ctrl + Alt + F) huweka maelezo chini ya ukurasa; Endnotes huweka mwisho wa hati. Zinafaa kwa ufafanuzi mfupi, si badala ya marejeo kamili isipokuwa mtindo unavyotaka (mf. Chicago notes).",
        "Footnotes (Ctrl + Alt + F) put notes at the bottom of the page; Endnotes at the end of the document. They suit short explanations, not full references unless the style requires it (e.g. Chicago notes).",
      ],
    ],
    table: [
      [
        ["Mtindo", "Style"],
        ["Ndani ya maandishi", "In text"],
        ["Hutumika na", "Used in"],
      ],
      ["APA 7", "(Juma, 2024)", ["Sayansi za jamii, elimu", "Social sciences, education"]],
      ["Harvard", "(Juma 2024)", ["Biashara, fani nyingi", "Business, many fields"]],
      ["IEEE", "[1]", ["Uhandisi, TEHAMA", "Engineering, IT"]],
      ["Chicago", ["Footnote", "Footnote"], ["Historia, sanaa", "History, arts"]],
    ],
    steps: [
      [
        "References → Style → chagua mtindo wa chuo (mf. IEEE kwa DIT).",
        "References → Style → choose your college's style (e.g. IEEE for engineering).",
      ],
      [
        "Weka mshale baada ya sentensi → Insert Citation → Add New Source.",
        "Put the cursor after the sentence → Insert Citation → Add New Source.",
      ],
      ["Jaza taarifa zote za chanzo.", "Fill in all the source details."],
      [
        "Rudia kwa vyanzo vingine; tumia Insert Citation kutaja tena.",
        "Repeat for other sources; use Insert Citation to cite again.",
      ],
      [
        "Mwishoni: References → Bibliography → References.",
        "At the end: References → Bibliography → References.",
      ],
    ],
    example: [
      "Mwanafunzi ameandika ripoti kwa APA, lakini mwalimu anataka IEEE. Kwa kuwa alitumia Word citations, anabadilisha Style kuwa IEEE: (Juma, 2024) inakuwa [1] na orodha inapangwa kwa namba. Kazi ya saa 3 inakuwa sekunde 3.",
      "A student wrote a report in APA, but the lecturer wants IEEE. Because she used Word citations, she switches the Style to IEEE: (Juma, 2024) becomes [1] and the list reorders by number. Three hours of work becomes three seconds.",
    ],
    mistakes: [
      [
        "Kunakili maandishi bila kutaja chanzo (wizi wa kitaaluma).",
        "Copying text without citing the source (plagiarism).",
      ],
      ["Kuchanganya mitindo ya marejeo.", "Mixing referencing styles."],
      [
        "Taarifa za chanzo zisizo kamili (hakuna mwaka au URL).",
        "Incomplete source details (missing year or URL).",
      ],
    ],
    practice: [
      [
        "Ongeza vyanzo 5 (kitabu, makala, tovuti) kwa Manage Sources.",
        "Add 5 sources (book, article, website) in Manage Sources.",
      ],
      [
        "Tengeneza Bibliography na ubadilishe kati ya APA na IEEE.",
        "Insert a Bibliography and switch between APA and IEEE.",
      ],
      ["Ongeza footnotes 2 zenye ufafanuzi.", "Add 2 explanatory footnotes."],
    ],
  }),
  "word-track": deep2({
    about: [
      [
        "Track Changes (Review → Track Changes, Ctrl + Shift + E) hurekodi kila badiliko: maandishi yaliyoongezwa yanapigiwa mstari na rangi, yaliyofutwa yanakatwa au kuonekana pembeni. Mwenye hati anaamua kukubali (Accept) au kukataa (Reject) kila badiliko.",
        "Track Changes (Review → Track Changes, Ctrl + Shift + E) records every edit: added text is underlined in colour, deleted text is struck through or shown in the margin. The owner decides to Accept or Reject each change.",
      ],
      [
        "Comments (Ctrl + Alt + M) ni maswali au mapendekezo bila kubadilisha maandishi. Unaweza kujibu comment na kuiweka Resolved. Display for Review: Simple Markup (safi), All Markup (yote), No Markup (bila alama), Original.",
        "Comments (Ctrl + Alt + M) are questions or suggestions without changing text. You can reply and mark them Resolved. Display for Review: Simple Markup (clean), All Markup (everything), No Markup (no marks), Original.",
      ],
      [
        "Compare (Review → Compare) hulinganisha matoleo mawili yaliyohaririwa bila Track Changes na kuonyesha tofauti zote kama mabadiliko. Muhimu sana kwa mikataba na sera.",
        "Compare (Review → Compare) compares two versions edited without Track Changes and shows every difference as tracked changes. Very useful for contracts and policies.",
      ],
    ],
    steps: [
      [
        "Mhariri: washa Track Changes kabla ya kuhariri.",
        "Editor: turn on Track Changes before editing.",
      ],
      [
        "Hariri na ongeza comments pale penye maswali.",
        "Edit and add comments where you have questions.",
      ],
      [
        "Mwenye hati: Review → Next kupitia kila badiliko.",
        "Owner: Review → Next to go through each change.",
      ],
      ["Accept au Reject kila moja; jibu comments.", "Accept or Reject each; reply to comments."],
      [
        "Mwishoni hakikisha hakuna markup iliyobaki kabla ya PDF.",
        "Finally make sure no markup remains before the PDF.",
      ],
    ],
    example: [
      "Msimamizi anarudisha ripoti yenye mabadiliko 60 na comments 12. Mwanafunzi anatumia Next na Accept kwa marekebisho ya tahajia, anakataa mabadiliko mawili yasiyo sahihi akieleza kwenye comments, na anamaliza ndani ya dakika 20.",
      "A supervisor returns a report with 60 changes and 12 comments. The student uses Next and Accept for spelling fixes, rejects two incorrect changes with explanations in the comments, and finishes in 20 minutes.",
    ],
    mistakes: [
      [
        "Kutuma hati yenye mabadiliko yasiyokubaliwa ndani yake.",
        "Sending a document that still contains unaccepted changes.",
      ],
      [
        "Kuhariri hati ya mtu bila Track Changes.",
        "Editing someone's document without Track Changes.",
      ],
      [
        "Kufuta comments bila kuzijibu au kuzitekeleza.",
        "Deleting comments without addressing them.",
      ],
    ],
    practice: [
      [
        "Hariri hati ya mwenzako kwa Track Changes na comments 3.",
        "Edit a classmate's document with Track Changes and 3 comments.",
      ],
      [
        "Kubali/kataa mabadiliko yote kwenye hati yako.",
        "Accept/reject all changes in your own document.",
      ],
      ["Linganisha matoleo mawili kwa Compare.", "Compare two versions with Compare."],
    ],
  }),
  "word-mailmerge": deep2({
    about: [
      [
        "Mail Merge ina sehemu tatu: hati kuu (barua, cheti, lebo), chanzo cha data (Excel, CSV, Google Sheets iliyopakuliwa, Outlook contacts), na merge fields (<<Jina>>, <<Kozi>>). Word hutoa nakala moja kwa kila safu ya data.",
        "Mail Merge has three parts: the main document (letter, certificate, labels), the data source (Excel, CSV, downloaded Google Sheet, Outlook contacts), and merge fields (<<Name>>, <<Course>>). Word produces one copy per data row.",
      ],
      [
        'Data lazima iwe safi: safu ya kwanza vichwa (bila nafasi tupu), kila mtu safu moja, hakuna seli zilizounganishwa. Namba na tarehe zinaweza kuonekana vibaya; zipange kama maandishi kwenye Excel au tumia field codes (\\# "#,##0").',
        'Data must be clean: first row headings (no blanks), one person per row, no merged cells. Numbers and dates may display oddly; format them as text in Excel or use field codes (\\# "#,##0").',
      ],
      [
        'Rules (If…Then…Else) huruhusu maandishi kubadilika kwa kila mtu, mf. "Hongera kwa kupata daraja la kwanza" kwa wenye GPA zaidi ya 4.4 tu. Finish & Merge → Edit Individual Documents hutoa hati moja yenye kurasa zote; Send Email Messages hutuma barua pepe moja moja.',
        'Rules (If…Then…Else) let text change per person, e.g. "Congratulations on a First Class" only for GPA above 4.4. Finish & Merge → Edit Individual Documents produces one file with all pages; Send Email Messages sends individual emails.',
      ],
    ],
    steps: [
      [
        "Andaa Excel: Jina, Kozi, Tarehe, Namba ya cheti.",
        "Prepare Excel: Name, Course, Date, Certificate No.",
      ],
      [
        "Word: Mailings → Start Mail Merge → Letters.",
        "Word: Mailings → Start Mail Merge → Letters.",
      ],
      [
        "Select Recipients → Use an Existing List → chagua faili.",
        "Select Recipients → Use an Existing List → choose the file.",
      ],
      [
        "Insert Merge Field mahali pa jina, kozi na tarehe.",
        "Insert Merge Field for name, course and date.",
      ],
      ["Preview Results na kagua majina marefu.", "Preview Results and check long names."],
      [
        "Finish & Merge → Edit Individual Documents → hifadhi PDF.",
        "Finish & Merge → Edit Individual Documents → save as PDF.",
      ],
    ],
    example: [
      'Klabu ya roboti inatoa vyeti 45. Kwa Mail Merge kutoka orodha ya Google Sheets (CSV), vyeti vyote vinatengenezwa kwa dakika 5, kila kimoja na jina, kozi na namba yake ya kipekee. Rule inaongeza "with Distinction" kwa walio na alama zaidi ya 85.',
      'A robotics club issues 45 certificates. With Mail Merge from a Google Sheets list (CSV), all certificates are produced in 5 minutes, each with its own name, course and unique number. A rule adds "with Distinction" for scores above 85.',
    ],
    mistakes: [
      [
        "Data yenye safu tupu au vichwa vilivyounganishwa.",
        "Data with blank rows or merged headers.",
      ],
      [
        "Kusahau Preview na kugundua makosa baada ya kuchapisha.",
        "Skipping Preview and finding errors after printing.",
      ],
      [
        "Kunakili-bandika majina moja moja badala ya merge.",
        "Copy-pasting names one by one instead of merging.",
      ],
    ],
    practice: [
      ["Tengeneza barua 10 za mwaliko kutoka Excel.", "Create 10 invitation letters from Excel."],
      ["Tengeneza lebo za bahasha kwa Labels.", "Make envelope labels with Labels."],
      ["Ongeza rule ya If…Then…Else kwenye barua.", "Add an If…Then…Else rule to the letter."],
    ],
  }),
  "word-templates": deep2({
    about: [
      [
        "Template (.dotx) ni hati ya msingi: styles, theme, header yenye nembo, margins na maandishi ya kawaida. Ukiifungua, inaunda hati mpya na template yenyewe haibadiliki. Kampuni hutumia templates kwa barua, ripoti, ankara na memo.",
        "A template (.dotx) is a base document: styles, theme, header with logo, margins and standard text. Opening it creates a new document and the template itself stays unchanged. Companies use templates for letters, reports, invoices and memos.",
      ],
      [
        "Theme (Design tab) inaweka seti ya rangi, fonti za vichwa na mwili, na effects. Ukibadilisha theme, kila kitu kinachotumia rangi za theme (styles, SmartArt, charts) kinabadilika. Unaweza kutengeneza theme ya rangi za kampuni (Design → Colors → Customize Colors).",
        "A theme (Design tab) sets colours, heading and body fonts, and effects. Change the theme and everything using theme colours (styles, SmartArt, charts) updates. You can create a theme in company colours (Design → Colors → Customize Colors).",
      ],
      [
        "Kwenye style yoyote, Modify → New documents based on this template huhifadhi mabadiliko kwenye template, si hati moja tu.",
        "In any style, Modify → New documents based on this template saves the change to the template, not just one document.",
      ],
    ],
    steps: [
      [
        "Tengeneza hati yenye styles, theme na header ya kampuni.",
        "Build a document with company styles, theme and header.",
      ],
      [
        "Futa maandishi maalum; acha maelekezo kama [Andika kichwa hapa].",
        "Delete specific text; leave prompts like [Type title here].",
      ],
      ["File → Save As → Word Template (.dotx).", "File → Save As → Word Template (.dotx)."],
      [
        "Fungua template kuona inaunda Document1 mpya.",
        "Open the template and see it creates a new Document1.",
      ],
      [
        "Shiriki template kwenye folda ya pamoja ya timu.",
        "Share the template in the team's shared folder.",
      ],
    ],
    example: [
      "SwiftTech inataka barua zote zifanane. Template yenye nembo kwenye header, anwani na simu kwenye footer, fonti Poppins kwa vichwa na Inter kwa maandishi, na rangi ya kijani ya kampuni, inashirikiwa. Kila mfanyakazi anaanzia hapo na barua zote zinaonekana za kampuni moja.",
      "SwiftTech wants all letters to look the same. A template with the logo in the header, address and phone in the footer, Poppins headings, Inter body text and the company green is shared. Every employee starts from it, and all letters look like they come from one company.",
    ],
    mistakes: [
      [
        "Kuhariri template moja kwa moja badala ya kuunda hati mpya.",
        "Editing the template directly instead of creating a new document.",
      ],
      [
        "Kunakili hati ya zamani na kusahau kufuta maandishi yake.",
        "Copying an old document and forgetting to delete its content.",
      ],
      [
        "Fonti za kampuni zisizowekwa kwenye kompyuta za wengine.",
        "Company fonts not installed on other computers.",
      ],
    ],
    practice: [
      [
        "Tengeneza template ya barua kwa biashara ya kubuni.",
        "Create a letter template for a fictional business.",
      ],
      ["Tengeneza theme ya rangi za kampuni.", "Create a custom colour theme."],
      [
        "Badilisha Normal style kwenye template na uunde hati mpya kuhakiki.",
        "Modify the Normal style in the template and create a new document to check.",
      ],
    ],
  }),
  "word-forms": deep2({
    about: [
      [
        "Content controls (Developer tab) ni visanduku vya kujaza: Plain Text, Rich Text, Drop-Down List, Date Picker, Check Box na Picture. Washa Developer tab kwenye File → Options → Customize Ribbon.",
        "Content controls (Developer tab) are fill-in boxes: Plain Text, Rich Text, Drop-Down List, Date Picker, Check Box and Picture. Enable the Developer tab via File → Options → Customize Ribbon.",
      ],
      [
        "Restrict Editing (Review → Restrict Editing) inaruhusu watu kujaza fomu tu (Filling in forms) au kuweka comments tu, na kuzuia kubadilisha maandishi mengine. Weka nenosiri ili wasiondoe ulinzi kirahisi.",
        "Restrict Editing (Review → Restrict Editing) allows people only to fill in forms (Filling in forms) or only comment, and prevents changes to other text. Add a password so protection isn't removed easily.",
      ],
      [
        "Kwa fomu za mtandaoni zinazokusanya majibu mengi, Google Forms au Microsoft Forms ni bora zaidi. Fomu za Word zinafaa kwa hati zinazotumwa kama faili na kurudishwa.",
        "For online forms collecting many responses, Google Forms or Microsoft Forms are better. Word forms suit documents sent as files and returned.",
      ],
    ],
    steps: [
      ["Washa Developer tab.", "Enable the Developer tab."],
      [
        "Andika lebo (Jina, Tarehe, Kozi) na ingiza content controls.",
        "Type labels (Name, Date, Course) and insert content controls.",
      ],
      ["Kwa Drop-Down: Properties → Add chaguo.", "For Drop-Down: Properties → Add choices."],
      [
        "Review → Restrict Editing → Filling in forms → Start Enforcing.",
        "Review → Restrict Editing → Filling in forms → Start Enforcing.",
      ],
      [
        "Jaribu kujaza fomu kuhakikisha inafanya kazi.",
        "Test-fill the form to make sure it works.",
      ],
    ],
    example: [
      "Fomu ya maombi ya mafunzo ina Jina (text), Tarehe ya kuzaliwa (date picker), Kozi (drop-down yenye kozi 5) na Nimekubali masharti (check box). Ikilindwa, waombaji wanaweza kujaza visanduku tu na maandishi ya masharti hayabadiliki.",
      "A training application form has Name (text), Date of birth (date picker), Course (drop-down with 5 courses) and I accept the terms (check box). Once protected, applicants can only fill the boxes and the terms text can't be changed.",
    ],
    mistakes: [
      [
        "Kutumia mistari ya ______ badala ya content controls.",
        "Using ______ lines instead of content controls.",
      ],
      ["Kusahau kulinda fomu.", "Forgetting to protect the form."],
      [
        "Fomu ndefu za Word kwa watu wengi; tumia Google Forms.",
        "Long Word forms for many people; use Google Forms.",
      ],
    ],
    practice: [
      [
        "Tengeneza fomu ya usajili yenye aina 4 za controls.",
        "Build a registration form with 4 control types.",
      ],
      ["Ilinde kwa nenosiri na ujaribu kuijaza.", "Protect it with a password and test-fill it."],
      [
        "Linganisha na fomu hiyo hiyo kwenye Google Forms.",
        "Compare it with the same form in Google Forms.",
      ],
    ],
  }),
  "word-master": deep2({
    about: [
      [
        "Mtaalamu wa Word hufikiri kwa muundo: styles kwa kila aina ya maandishi, sections kwa sehemu zenye mipangilio tofauti, fields kwa vitu vinavyobadilika (namba za kurasa, TOC, captions), na templates kwa kazi zinazojirudia. Hapo hati kubwa zinabaki rahisi kuhariri.",
        "A Word expert thinks in structure: styles for every type of text, sections for parts with different settings, fields for changing items (page numbers, TOC, captions), and templates for repeated work. That keeps large documents easy to edit.",
      ],
      [
        'CV nzuri ni ukurasa 1–2, yenye vichwa wazi (Profile, Education, Experience, Skills, Projects, References), tarehe zilizopangwa kulia kwa Tab stop, na maandishi yanayoanza na vitenzi vya vitendo (Designed, Built, Led). Ihifadhi kama PDF yenye jina "Jina-Ukoo-CV.pdf".',
        'A good CV is 1–2 pages with clear headings (Profile, Education, Experience, Skills, Projects, References), dates right-aligned with a Tab stop, and bullet points starting with action verbs (Designed, Built, Led). Save as PDF named "Firstname-Lastname-CV.pdf".',
      ],
    ],
    table: [
      [
        ["Kazi", "Task"],
        ["Njia ya mtaalamu", "Expert way"],
      ],
      [["Ukurasa mpya", "New page"], "Ctrl + Enter"],
      [
        ["Tarehe kulia", "Dates on the right"],
        ["Right Tab stop", "Right Tab stop"],
      ],
      [["Sasisha fields zote", "Update all fields"], "Ctrl + A → F9"],
      [["Nenda kichwa chochote", "Jump to any heading"], "Navigation Pane (Ctrl + F)"],
      [["Rudia kitendo cha mwisho", "Repeat last action"], "F4"],
      [["Gawanya dirisha", "Split window"], "View → Split"],
    ],
    steps: [
      [
        "Kagua hati: styles, sections, captions, TOC.",
        "Audit the document: styles, sections, captions, TOC.",
      ],
      [
        "Endesha Spelling & Grammar (F7) na Accessibility checker.",
        "Run Spelling & Grammar (F7) and the Accessibility checker.",
      ],
      ["Sasisha fields zote (Ctrl + A → F9).", "Update all fields (Ctrl + A → F9)."],
      [
        "Ondoa markup na comments; File → Info → Inspect Document.",
        "Remove markup and comments; File → Info → Inspect Document.",
      ],
      ["Hifadhi PDF na uikague kwenye simu.", "Save as PDF and check it on a phone."],
    ],
    example: [
      "Mhitimu anatumia template ya CV yenye styles: Name (Title), Section headings (Heading 1), na tarehe kwenye Right Tab stop 17 cm. Anabadilisha CV kwa kila kazi kwa dakika 10, na kila toleo linaonekana safi kwa sababu muundo ni wa styles, si wa mkono.",
      "A graduate uses a CV template with styles: Name (Title), section headings (Heading 1), and dates on a 17 cm Right Tab stop. She tailors the CV for each job in 10 minutes, and every version looks clean because the formatting comes from styles, not manual tweaks.",
    ],
    mistakes: [
      [
        "CV za kurasa 4 zenye picha kubwa na rangi nyingi.",
        "4-page CVs with big photos and many colours.",
      ],
      [
        "Kutuma .docx yenye comments na metadata ya mtu mwingine.",
        "Sending a .docx with comments and someone else's metadata.",
      ],
      ["Kutokuwa na nakala ya ziada (backup) ya ripoti kubwa.", "No backup of a large report."],
    ],
    practice: [
      ["Andika CV yako kwa styles na Tab stops.", "Write your CV with styles and Tab stops."],
      [
        "Kagua ripoti yako kwa orodha ya hatua hapo juu.",
        "Audit your report with the steps above.",
      ],
      [
        "Jifunze njia 10 za mkato na uzitumie wiki moja.",
        "Learn 10 shortcuts and use them for a week.",
      ],
    ],
  }),
};
