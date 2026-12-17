import { deep2 } from "@/lib/learn/deep2";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "excel-interface": deep2({
    about: [
      [
        "Faili la Excel linaitwa workbook; ndani yake kuna worksheets (sheets) zenye tabo chini. Kila sheet ina nguzo (A, B, C… hadi XFD) na safu (1 hadi 1,048,576). Kila seli ina anwani kama B3: nguzo B, safu 3. Name Box (kushoto juu) inaonyesha anwani ya seli iliyochaguliwa; Formula Bar inaonyesha kilichomo ndani yake.",
        "An Excel file is a workbook; inside are worksheets (sheets) with tabs at the bottom. Each sheet has columns (A, B, C… up to XFD) and rows (1 to 1,048,576). Each cell has an address like B3: column B, row 3. The Name Box (top left) shows the selected cell's address; the Formula Bar shows what is inside it.",
      ],
      [
        "Kinachoonekana kwenye seli kinaweza kuwa tofauti na kilichomo: seli inaweza kuonyesha 45,000 lakini Formula Bar ikaonyesha =B2*C2. Daima angalia Formula Bar unapotaka kujua seli inafanya nini.",
        "What a cell shows can differ from what it contains: a cell may display 45,000 while the Formula Bar shows =B2*C2. Always check the Formula Bar to know what a cell is doing.",
      ],
      [
        "Excel ya bure ipo kwenye Office.com (Excel for the web), na Google Sheets na LibreOffice Calc (Ubuntu) zinafanya karibu kila kitu cha kozi hii. Njia za mkato na fomula ni karibu sawa.",
        "Free Excel exists at Office.com (Excel for the web), and Google Sheets and LibreOffice Calc (Ubuntu) do nearly everything in this course. Shortcuts and formulas are almost identical.",
      ],
    ],
    table: [
      [
        ["Njia ya mkato", "Shortcut"],
        ["Kazi", "Action"],
      ],
      ["Ctrl + Arrow", ["Ruka hadi mwisho wa data", "Jump to edge of data"]],
      ["Ctrl + Shift + Arrow", ["Chagua hadi mwisho wa data", "Select to edge of data"]],
      ["Ctrl + Home", ["Rudi A1", "Go to A1"]],
      ["F2", ["Hariri seli", "Edit cell"]],
      ["Ctrl + ; ", ["Weka tarehe ya leo", "Insert today's date"]],
      ["Ctrl + Page Up/Down", ["Badilisha sheet", "Switch sheets"]],
    ],
    steps: [
      [
        "Fungua workbook mpya na ubofye seli tofauti; angalia Name Box.",
        "Open a new workbook and click different cells; watch the Name Box.",
      ],
      [
        "Andika namba B2 na B3, na =B2+B3 kwenye B4.",
        "Type numbers in B2 and B3, and =B2+B3 in B4.",
      ],
      [
        "Bofya B4 uone fomula kwenye Formula Bar.",
        "Click B4 and see the formula in the Formula Bar.",
      ],
      [
        'Ongeza sheet mpya (+), ipe jina "Mauzo" kwa kubofya mara mbili tabo.',
        'Add a new sheet (+) and rename it "Sales" by double-clicking the tab.',
      ],
      ["Hifadhi kama .xlsx kwa jina lenye maana.", "Save as .xlsx with a meaningful name."],
    ],
    example: [
      "Mmiliki wa duka anaandika mauzo kwenye daftari kila siku na kujumlisha kwa kikokotoo. Kwenye Excel, kila siku ni safu, bidhaa ni nguzo, na jumla inajihesabu. Akigundua kosa la siku moja, anabadilisha seli moja na jumla zote zinasahihika.",
      "A shop owner writes daily sales in a notebook and totals them with a calculator. In Excel, each day is a row, each product a column, and totals calculate themselves. When he finds one day's mistake, he changes one cell and all totals correct themselves.",
    ],
    mistakes: [
      ["Kuandika jumla kwa mkono badala ya fomula.", "Typing totals by hand instead of formulas."],
      [
        "Kuacha safu na nguzo tupu katikati ya data.",
        "Leaving blank rows and columns inside data.",
      ],
      ["Sheets zenye majina Sheet1, Sheet2, Sheet3.", "Sheets left as Sheet1, Sheet2, Sheet3."],
    ],
    practice: [
      [
        "Tumia Ctrl + Arrow kuzunguka data ya safu 100.",
        "Use Ctrl + Arrow to move around 100 rows of data.",
      ],
      ["Tengeneza sheets 3 zenye majina ya miezi.", "Create 3 sheets named after months."],
      [
        "Andika fomula 3 rahisi na uangalie Formula Bar.",
        "Write 3 simple formulas and inspect the Formula Bar.",
      ],
    ],
  }),
  "excel-data": deep2({
    about: [
      [
        "Excel inatambua aina ya data: namba zinapangwa kulia, maandishi kushoto. Ukiona namba imepangwa kushoto, huenda imehifadhiwa kama maandishi (mara nyingi ikitoka mfumo mwingine) na haitahesabiwa kwenye SUM. Pembetatu ya kijani kona ya seli ni onyo hilo.",
        "Excel recognises data types: numbers align right, text aligns left. If a number aligns left, it may be stored as text (often from another system) and won't be counted by SUM. A green triangle in the cell corner is that warning.",
      ],
      [
        "Tarehe ni namba nyuma ya pazia: 1 Januari 1900 = 1, na kila siku inaongeza 1. Ndiyo maana unaweza kutoa tarehe mbili kupata idadi ya siku. Andika tarehe kwa mpangilio unaotambulika na mipangilio ya kompyuta (mf. 2026-12-11) ili Excel isiichanganye.",
        "Dates are numbers behind the scenes: 1 January 1900 = 1, and each day adds 1. That's why you can subtract two dates to get days. Type dates in a format your computer's settings understand (e.g. 2026-12-11) so Excel doesn't misread them.",
      ],
      [
        "Range ni kundi la seli, kama A2:A20 (A2 hadi A20) au A2:D20 (mstatili). Andika data kama jedwali safi: safu moja ya vichwa, kila safu rekodi moja, kila nguzo aina moja ya taarifa, bila seli zilizounganishwa.",
        "A range is a group of cells, like A2:A20 (A2 to A20) or A2:D20 (a rectangle). Lay data out as a clean table: one header row, one record per row, one kind of information per column, and no merged cells.",
      ],
    ],
    table: [
      [
        ["Unachoandika", "You type"],
        ["Excel inaona", "Excel sees"],
      ],
      ["45000", ["Namba", "Number"]],
      ["18%", ["Namba 0.18 yenye muundo wa asilimia", "Number 0.18 with percent format"]],
      ["2026-12-11", ["Tarehe (namba ya siku)", "Date (day serial number)"]],
      ["'0712345678", ["Maandishi (sifuri inabaki)", "Text (keeps leading zero)"]],
      ["45,000 TSh", ["Maandishi (haitahesabika)", "Text (won't calculate)"]],
    ],
    steps: [
      ["Andika vichwa: Tarehe, Bidhaa, Idadi, Bei.", "Type headings: Date, Product, Qty, Price."],
      ["Jaza safu 10 za data bila safu tupu.", "Fill 10 rows of data without blank rows."],
      ["Hakikisha namba zimepangwa kulia.", "Check that numbers align right."],
      [
        "Kwa namba za simu tumia ' mwanzoni au muundo wa Text.",
        "For phone numbers use a leading ' or Text format.",
      ],
      [
        "Badilisha namba-maandishi kuwa namba: Data → Text to Columns → Finish.",
        "Convert text-numbers to numbers: Data → Text to Columns → Finish.",
      ],
    ],
    example: [
      'Data ya mauzo iliyotoka mfumo wa POS ina bei zilizoandikwa "45,000 TSh". SUM inatoa 0. Kwa Find & Replace kuondoa " TSh" na ",", bei zinakuwa namba, SUM inafanya kazi, na muundo wa sarafu unaongezwa baadaye.',
      'Sales data exported from a POS system has prices written as "45,000 TSh". SUM returns 0. Using Find & Replace to remove " TSh" and "," turns prices into numbers, SUM works, and currency formatting is added afterwards.',
    ],
    mistakes: [
      ['Kuandika vipimo pamoja na namba ("5 kg").', 'Typing units with numbers ("5 kg").'],
      ["Kuunganisha seli kwenye data.", "Merging cells in data."],
      [
        "Tarehe katika mipangilio tofauti ndani ya nguzo moja.",
        "Dates in mixed formats in one column.",
      ],
    ],
    practice: [
      ["Tengeneza jedwali safi la mauzo ya wiki.", "Build a clean weekly sales table."],
      [
        "Andika namba za simu 5 zikibaki na sifuri ya mwanzo.",
        "Enter 5 phone numbers keeping the leading zero.",
      ],
      [
        "Toa tarehe mbili kupata siku kati yao.",
        "Subtract two dates to get the days between them.",
      ],
    ],
  }),
  "excel-formulas": deep2({
    about: [
      [
        "Fomula huanza na = na hutumia anwani za seli badala ya namba: =B2*C2 si =5*45000. Hivyo ukibadilisha idadi kwenye B2, jibu linabadilika. Huu ndio msingi wa Excel.",
        "A formula starts with = and uses cell addresses instead of numbers: =B2*C2, not =5*45000. Change the quantity in B2 and the answer updates. This is the foundation of Excel.",
      ],
      [
        "Excel hufuata mpangilio wa hesabu (BODMAS/PEMDAS): mabano kwanza, kisha ^ (kipeo), kisha * na /, kisha + na −. =2+3*4 ni 14; =(2+3)*4 ni 20. Tumia mabano kuonyesha nia yako waziwazi.",
        "Excel follows the order of operations (BODMAS/PEMDAS): brackets first, then ^ (power), then * and /, then + and −. =2+3*4 is 14; =(2+3)*4 is 20. Use brackets to make your intention clear.",
      ],
      [
        "Fill handle (mraba mdogo kona ya chini kulia) hunakili fomula chini au pembeni, na anwani hubadilika zenyewe (relative references). Bofya mara mbili fill handle kunakili hadi mwisho wa data.",
        "The fill handle (small square at the bottom-right corner) copies a formula down or across, and the addresses adjust automatically (relative references). Double-click the fill handle to copy to the end of the data.",
      ],
    ],
    table: [
      [
        ["Alama", "Operator"],
        ["Maana", "Meaning"],
        ["Mfano", "Example"],
      ],
      ["+", ["Jumlisha", "Add"], "=B2+C2"],
      ["−", ["Toa", "Subtract"], "=B2-C2"],
      ["*", ["Zidisha", "Multiply"], "=B2*C2"],
      ["/", ["Gawanya", "Divide"], "=B2/C2"],
      ["^", ["Kipeo", "Power"], "=B2^2"],
      ["&", ["Unganisha maandishi", "Join text"], '=A2&" "&B2'],
    ],
    steps: [
      ["Kwenye D2 andika =B2*C2 (idadi × bei).", "In D2 type =B2*C2 (qty × price)."],
      ["Bonyeza Enter na uone jibu.", "Press Enter and see the result."],
      ["Bofya mara mbili fill handle ya D2.", "Double-click D2's fill handle."],
      ["Bofya D5 uone fomula imekuwa =B5*C5.", "Click D5 and see the formula became =B5*C5."],
      [
        "Badilisha idadi moja na uone jumla ikibadilika.",
        "Change one quantity and watch the total update.",
      ],
    ],
    example: [
      "Ankara ina nguzo: Bidhaa, Idadi, Bei, Jumla. Jumla ni =B2*C2 kwa kila safu, Subtotal ni =SUM(D2:D10), VAT ni =D11*18%, na Grand total ni =D11+D12. Mteja akiongeza bidhaa moja, kila kitu kinahesabika upya.",
      "An invoice has columns Item, Qty, Price, Total. Total is =B2*C2 on each row, Subtotal =SUM(D2:D10), VAT =D11*18%, and Grand total =D11+D12. If the customer adds an item, everything recalculates.",
    ],
    mistakes: [
      ["Kuandika namba ndani ya fomula (=5*45000).", "Typing numbers inside formulas (=5*45000)."],
      [
        "Kusahau = mwanzoni (Excel inaona maandishi).",
        "Forgetting = at the start (Excel sees text).",
      ],
      [
        "Mpangilio wa hesabu usio sahihi bila mabano.",
        "Wrong order of operations without brackets.",
      ],
    ],
    practice: [
      ["Tengeneza ankara rahisi yenye VAT 18%.", "Build a simple invoice with 18% VAT."],
      [
        "Hesabu =2+3*4 na =(2+3)*4 uone tofauti.",
        "Calculate =2+3*4 and =(2+3)*4 to see the difference.",
      ],
      ["Unganisha jina la kwanza na la mwisho kwa &.", "Join first and last names with &."],
    ],
  }),
  "excel-functions": deep2({
    about: [
      [
        "Function ni fomula iliyoandaliwa: jina, mabano, na arguments. =SUM(B2:B20) inajumlisha range; =AVERAGE inatoa wastani; =MIN na =MAX ndogo na kubwa zaidi; =COUNT inahesabu seli zenye namba; =COUNTA inahesabu seli zisizo tupu; =COUNTBLANK seli tupu.",
        "A function is a ready-made formula: name, brackets and arguments. =SUM(B2:B20) totals a range; =AVERAGE gives the mean; =MIN and =MAX the smallest and largest; =COUNT counts cells with numbers; =COUNTA counts non-empty cells; =COUNTBLANK empty cells.",
      ],
      [
        "AutoSum (Alt + =) huandika SUM yenyewe na kukisia range. Angalia kisio lake kabla ya Enter. Pia ukichagua range, Status bar chini inaonyesha Sum, Average na Count papo hapo bila fomula.",
        "AutoSum (Alt + =) writes SUM for you and guesses the range. Check its guess before Enter. Also, selecting a range shows Sum, Average and Count in the Status bar instantly, without a formula.",
      ],
      [
        "ROUND(namba, desimali) huzungusha kweli thamani (si muonekano tu). Ni muhimu kwa pesa: =ROUND(B2*18%,0) inatoa VAT bila senti.",
        "ROUND(number, decimals) actually rounds the value (not just the display). It matters for money: =ROUND(B2*18%,0) gives VAT without cents.",
      ],
    ],
    table: [
      [
        ["Function", "Function"],
        ["Inafanya nini", "What it does"],
      ],
      ["SUM", ["Jumla", "Total"]],
      ["AVERAGE", ["Wastani", "Mean"]],
      ["MIN / MAX", ["Ndogo / kubwa zaidi", "Smallest / largest"]],
      ["COUNT", ["Idadi ya namba", "Count of numbers"]],
      ["COUNTA", ["Idadi ya zisizo tupu", "Count of non-empty"]],
      ["ROUND", ["Zungusha", "Round"]],
    ],
    steps: [
      ["Chagua seli chini ya nguzo ya alama.", "Select the cell under the marks column."],
      ["Bonyeza Alt + = na uhakiki range; Enter.", "Press Alt + = and check the range; Enter."],
      [
        "Andika =AVERAGE(, chagua range kwa kipanya, funga ), Enter.",
        "Type =AVERAGE(, select the range with the mouse, close ), Enter.",
      ],
      ["Ongeza MIN, MAX na COUNT chini yake.", "Add MIN, MAX and COUNT below."],
      [
        "Tumia ROUND kwenye wastani: =ROUND(AVERAGE(B2:B31),1).",
        "Round the average: =ROUND(AVERAGE(B2:B31),1).",
      ],
    ],
    example: [
      "Mwalimu ana alama za wanafunzi 30. Kwa SUM, AVERAGE, MIN, MAX na COUNT anapata muhtasari wa darasa kwa sekunde. COUNT inaonyesha 28, si 30: wanafunzi wawili hawakufanya mtihani, kwa hiyo wastani unahesabiwa sawasawa.",
      "A teacher has 30 students' marks. With SUM, AVERAGE, MIN, MAX and COUNT she gets a class summary in seconds. COUNT shows 28, not 30: two students missed the exam, so the average is calculated correctly.",
    ],
    mistakes: [
      ["Kujumlisha kwa =B2+B3+B4+… badala ya SUM.", "Adding with =B2+B3+B4+… instead of SUM."],
      ["Range isiyojumuisha safu mpya zilizoongezwa.", "Ranges that miss newly added rows."],
      [
        "Kuweka 0 kwa waliokosa, na kushusha wastani.",
        "Entering 0 for absentees, lowering the average.",
      ],
    ],
    practice: [
      ["Tengeneza muhtasari wa alama 20.", "Make a summary for 20 marks."],
      [
        "Linganisha COUNT na COUNTA kwenye nguzo yenye maandishi.",
        "Compare COUNT and COUNTA on a column with text.",
      ],
      [
        "Tumia Status bar kujua jumla bila fomula.",
        "Use the Status bar to get a total without a formula.",
      ],
    ],
  }),
  "excel-absolute": deep2({
    about: [
      [
        "Kwa default anwani ni relative: ukinakili =B2*E1 chini, inakuwa =B3*E2, =B4*E3… Lakini kama E1 ni kiwango cha VAT kinachotakiwa kubaki, unahitaji kuifunga: =B2*$E$1. Alama $ inafunga nguzo, safu, au vyote.",
        "By default references are relative: copying =B2*E1 down gives =B3*E2, =B4*E3… But if E1 holds a VAT rate that must stay, you need to lock it: =B2*$E$1. The $ sign locks the column, the row, or both.",
      ],
      [
        "F4 hubadilisha aina ya anwani unapoandika fomula: E1 → $E$1 → E$1 → $E1 → E1. Mixed references (E$1 au $E1) hutumika kwenye majedwali ya kuzidisha na ripoti za pande mbili.",
        "F4 cycles the reference type while typing a formula: E1 → $E$1 → E$1 → $E1 → E1. Mixed references (E$1 or $E1) are used in multiplication tables and two-way reports.",
      ],
      [
        "Njia safi zaidi: ipe seli jina. Chagua E1, andika VAT kwenye Name Box, Enter. Kisha =B2*VAT inasomeka vizuri na inabaki imefungwa.",
        "An even cleaner way: name the cell. Select E1, type VAT in the Name Box, Enter. Then =B2*VAT reads clearly and stays locked.",
      ],
    ],
    table: [
      [
        ["Anwani", "Reference"],
        ["Ikinakiliwa chini", "Copied down"],
        ["Ikinakiliwa kulia", "Copied right"],
      ],
      ["E1", "E2", "F1"],
      ["$E$1", "$E$1", "$E$1"],
      ["E$1", "E$1", "F$1"],
      ["$E1", "$E2", "$E1"],
    ],
    steps: [
      ["Weka 18% kwenye E1.", "Put 18% in E1."],
      [
        "Kwenye C2 andika =B2*E1, kisha bonyeza F4 ikiwa kwenye E1 → =B2*$E$1.",
        "In C2 type =B2*E1, then press F4 on E1 → =B2*$E$1.",
      ],
      ["Nakili chini na uhakiki C5 ni =B5*$E$1.", "Copy down and check C5 is =B5*$E$1."],
      [
        "Badilisha E1 kuwa 16% na uone kila VAT ikibadilika.",
        "Change E1 to 16% and watch every VAT update.",
      ],
      ["Ipe E1 jina VAT na uandike =B2*VAT.", "Name E1 as VAT and write =B2*VAT."],
    ],
    example: [
      "Duka linabadilisha bei kwa dola kila siku. Kiwango cha ubadilishaji kiko kwenye seli moja (G1). Bei zote za TSh ni =B2*$G$1. Kila asubuhi mmiliki anabadilisha G1 tu, na bei 200 zinasasishwa.",
      "A shop converts dollar prices daily. The exchange rate sits in one cell (G1). All TSh prices are =B2*$G$1. Each morning the owner changes only G1, and 200 prices update.",
    ],
    mistakes: [
      [
        "Kusahau $, na kupata #VALUE! au 0 baada ya kunakili.",
        "Forgetting $, getting #VALUE! or 0 after copying.",
      ],
      ["Kuandika kiwango ndani ya kila fomula.", "Typing the rate inside every formula."],
      ["Kufunga vitu visivyopaswa kufungwa.", "Locking references that should move."],
    ],
    practice: [
      [
        "Tengeneza jedwali la kuzidisha 1–10 kwa fomula moja yenye mixed references.",
        "Build a 1–10 multiplication table with one formula using mixed references.",
      ],
      [
        "Tengeneza kibadilisha fedha kwa seli moja ya kiwango.",
        "Build a currency converter with one rate cell.",
      ],
      ["Tumia named range kwenye fomula 3.", "Use a named range in 3 formulas."],
    ],
  }),
  "excel-if": deep2({
    about: [
      [
        'IF ina sehemu tatu: =IF(sharti, jibu_kama_kweli, jibu_kama_si_kweli). Sharti hutumia alama za kulinganisha: = sawa, <> si sawa, >, <, >=, <=. Mfano: =IF(B2>=50,"Pass","Fail").',
        'IF has three parts: =IF(condition, value_if_true, value_if_false). Conditions use comparison operators: = equal, <> not equal, >, <, >=, <=. Example: =IF(B2>=50,"Pass","Fail").',
      ],
      [
        'Maandishi ndani ya fomula huwekwa kwenye alama za nukuu "…"; namba hapana. Jibu linaweza kuwa fomula nyingine: =IF(B2>100000,B2*5%,0) kwa kamisheni ya 5% juu ya mauzo ya zaidi ya 100,000.',
        'Text inside formulas goes in quotes "…"; numbers don\'t. The answer can be another formula: =IF(B2>100000,B2*5%,0) for a 5% commission on sales above 100,000.',
      ],
      [
        'IF inaweza kuacha seli tupu kwa "" : =IF(B2="","",B2*C2) inaepuka 0 nyingi kwenye safu ambazo bado hazijajazwa.',
        'IF can leave a cell blank with "": =IF(B2="","",B2*C2) avoids many zeros in rows not yet filled.',
      ],
    ],
    table: [
      [
        ["Swali", "Question"],
        ["Fomula", "Formula"],
      ],
      [["Amefaulu?", "Passed?"], '=IF(B2>=50,"Pass","Fail")'],
      [["Stock chini?", "Low stock?"], '=IF(C2<10,"Reorder","OK")'],
      [["Bonasi", "Bonus"], "=IF(D2>1000000,D2*5%,0)"],
      [["Amelipa?", "Paid?"], '=IF(E2=F2,"Paid","Balance "&F2-E2)'],
    ],
    steps: [
      [
        'Andika swali kwa maneno: "Kama alama ni 50 au zaidi, Pass, vinginevyo Fail".',
        'Write the question in words: "If the mark is 50 or more, Pass, otherwise Fail".',
      ],
      ['Andika =IF(B2>=50,"Pass","Fail").', 'Type =IF(B2>=50,"Pass","Fail").'],
      ["Nakili chini.", "Copy down."],
      ["Jaribu thamani za mpakani: 49, 50, 51.", "Test boundary values: 49, 50, 51."],
      [
        'Ongeza Conditional Formatting kwa "Fail" iwe nyekundu.',
        'Add Conditional Formatting so "Fail" shows red.',
      ],
    ],
    example: [
      'Duka la vifaa lina nguzo ya stock. =IF(C2<10,"Agiza","Sawa") inaonyesha bidhaa za kuagiza. Mmiliki anachuja "Agiza" kila Jumatatu na kutuma oda kwa msambazaji.',
      'A hardware shop has a stock column. =IF(C2<10,"Reorder","OK") flags items to reorder. The owner filters "Reorder" every Monday and sends the order to the supplier.',
    ],
    mistakes: [
      ["Kusahau alama za nukuu kwenye maandishi.", "Forgetting quotes around text."],
      ["Kutumia > badala ya >= kwenye mpaka.", "Using > instead of >= at the boundary."],
      [
        "Kuandika 50% kama 50 kwenye sharti la asilimia.",
        "Writing 50% as 50 in a percentage condition.",
      ],
    ],
    practice: [
      ["Andika IF ya Pass/Fail kwa alama 10.", "Write a Pass/Fail IF for 10 marks."],
      ["Andika IF ya kamisheni ya 5% juu ya 100,000.", "Write a 5% commission IF above 100,000."],
      ['Tumia "" kuacha seli tupu kwa safu zisizojazwa.', 'Use "" to keep unfilled rows blank.'],
    ],
  }),
  "excel-countif": deep2({
    about: [
      [
        "COUNTIF(range, sharti) huhesabu seli zinazotimiza sharti; SUMIF(range_ya_sharti, sharti, range_ya_kujumlisha) hujumlisha thamani zinazolingana. AVERAGEIF ni sawa lakini wastani.",
        "COUNTIF(range, criteria) counts cells meeting a condition; SUMIF(criteria_range, criteria, sum_range) totals matching values. AVERAGEIF is the same but averages.",
      ],
      [
        'Sharti linaweza kuwa maandishi ("Dar"), namba (50), ulinganisho kwenye nukuu (">=50"), au wildcards: * kwa herufi yoyote nyingi ("Sam*" = Samsung, Samwel), ? kwa herufi moja. Kuunganisha na seli: ">="&H1.',
        'Criteria can be text ("Dar"), a number (50), a comparison in quotes (">=50"), or wildcards: * for any characters ("Sam*" = Samsung, Samwel), ? for one character. To use a cell: ">="&H1.',
      ],
      [
        "Weka masharti kwenye seli badala ya ndani ya fomula: =SUMIF($B$2:$B$100,G2,$D$2:$D$100), na G2 ina jina la mkoa. Ukinakili chini kwa orodha ya mikoa, unapata ripoti nzima.",
        "Put criteria in cells instead of inside the formula: =SUMIF($B$2:$B$100,G2,$D$2:$D$100), where G2 holds a region name. Copy down a list of regions and you have a full report.",
      ],
    ],
    table: [
      [
        ["Swali", "Question"],
        ["Fomula", "Formula"],
      ],
      [["Mauzo mangapi Dar?", "How many Dar sales?"], '=COUNTIF(B:B,"Dar")'],
      [["Jumla ya Dar", "Dar total"], '=SUMIF(B:B,"Dar",D:D)'],
      [["Waliopata 50+", "Scored 50+"], '=COUNTIF(C:C,">=50")'],
      [["Bidhaa za Samsung", "Samsung items"], '=COUNTIF(A:A,"Samsung*")'],
    ],
    steps: [
      ["Andika orodha ya mikoa kwenye G2:G5.", "List regions in G2:G5."],
      ["H2: =COUNTIF($B$2:$B$100,G2).", "H2: =COUNTIF($B$2:$B$100,G2)."],
      ["I2: =SUMIF($B$2:$B$100,G2,$D$2:$D$100).", "I2: =SUMIF($B$2:$B$100,G2,$D$2:$D$100)."],
      ["Nakili H2:I2 chini.", "Copy H2:I2 down."],
      ["Hakiki jumla ya I inalingana na SUM ya D.", "Check that the I total equals SUM of D."],
    ],
    example: [
      "Kampuni ina mauzo 800 ya mwezi kutoka mikoa 6. Ripoti ndogo ya COUNTIF/SUMIF inaonyesha Dar inaleta 45% ya mapato lakini Mwanza ina idadi kubwa ya mauzo madogo. Meneja anaamua kuongeza bidhaa za bei ya juu Mwanza.",
      "A company has 800 monthly sales from 6 regions. A small COUNTIF/SUMIF report shows Dar brings 45% of revenue while Mwanza has many small sales. The manager decides to stock higher-priced items in Mwanza.",
    ],
    mistakes: [
      [
        "Range za sharti na za kujumlisha zenye ukubwa tofauti.",
        "Criteria and sum ranges of different sizes.",
      ],
      [
        'Majina yenye nafasi za ziada ("Dar ") yasiyolingana.',
        'Names with extra spaces ("Dar ") not matching.',
      ],
      ["Kusahau $ wakati wa kunakili.", "Forgetting $ when copying."],
    ],
    practice: [
      ["Tengeneza ripoti ya mauzo kwa mkoa.", "Build a sales-by-region report."],
      ["Hesabu wanafunzi waliopata A (>=80).", "Count students with an A (>=80)."],
      [
        'Tumia wildcard kuhesabu bidhaa zinazoanza na "Ard".',
        'Use a wildcard to count products starting with "Ard".',
      ],
    ],
  }),
  "excel-lookup": deep2({
    about: [
      [
        "VLOOKUP(thamani, jedwali, namba_ya_nguzo, FALSE) hutafuta thamani kwenye nguzo ya kwanza ya jedwali na kurudisha thamani kutoka nguzo uliyotaja. FALSE (au 0) inamaanisha ulinganifu kamili; bila hiyo VLOOKUP inaweza kurudisha jibu lisilo sahihi kimya kimya.",
        "VLOOKUP(value, table, column_number, FALSE) searches the first column of a table and returns a value from the column you specify. FALSE (or 0) means exact match; without it VLOOKUP can silently return a wrong answer.",
      ],
      [
        'XLOOKUP(thamani, nguzo_ya_kutafuta, nguzo_ya_kurudisha, "Haipo") ni rahisi na yenye nguvu: inatafuta upande wowote, haivunjiki ukiongeza nguzo, na ina ujumbe wa kutopatikana. Ipo kwenye Excel 365/2021 na Google Sheets.',
        "XLOOKUP(value, lookup_column, return_column, \"Not found\") is simpler and more powerful: it searches in any direction, doesn't break when columns are inserted, and has a not-found message. It's in Excel 365/2021 and Google Sheets.",
      ],
      [
        "Lookup inahitaji kitambulisho cha kipekee (code ya bidhaa, namba ya mwanafunzi). Majina ya watu si mazuri kwa sababu yanaweza kujirudia au kuandikwa tofauti.",
        "Lookups need a unique identifier (product code, student ID). People's names are poor keys because they repeat or are spelled differently.",
      ],
    ],
    table: [
      [
        ["Kazi", "Task"],
        ["VLOOKUP", "VLOOKUP"],
        ["XLOOKUP", "XLOOKUP"],
      ],
      [
        ["Bei kwa code", "Price by code"],
        "=VLOOKUP(A2,Bei!A:C,3,FALSE)",
        "=XLOOKUP(A2,Bei!A:A,Bei!C:C)",
      ],
      [
        ["Isipopatikana", "If not found"],
        '=IFERROR(VLOOKUP(…),"Haipo")',
        '=XLOOKUP(A2,…,…,"Haipo")',
      ],
      [
        ["Tafuta kushoto", "Look left"],
        ["Haiwezekani", "Not possible"],
        ["Inawezekana", "Possible"],
      ],
    ],
    steps: [
      [
        'Tengeneza sheet "Bei" yenye Code, Bidhaa, Bei.',
        'Create a "Prices" sheet with Code, Item, Price.',
      ],
      ["Kwenye ankara, andika code kwenye A2.", "On the invoice, type a code in A2."],
      [
        'B2: =XLOOKUP(A2,Bei!A:A,Bei!B:B,"Haipo") kwa jina.',
        'B2: =XLOOKUP(A2,Prices!A:A,Prices!B:B,"Not found") for the name.',
      ],
      [
        "C2: =XLOOKUP(A2,Bei!A:A,Bei!C:C,0) kwa bei.",
        "C2: =XLOOKUP(A2,Prices!A:A,Prices!C:C,0) for the price.",
      ],
      ["Nakili chini na jaribu code isiyokuwepo.", "Copy down and try a code that doesn't exist."],
    ],
    example: [
      "Duka lina bidhaa 350 kwenye orodha ya bei. Ankara inaandikwa kwa code tu (mf. ARD-UNO), na jina na bei vinajitokeza kwa XLOOKUP. Bei ikibadilika kwenye orodha, ankara mpya zote zinatumia bei mpya.",
      "A shop has 350 items in its price list. Invoices are written using codes only (e.g. ARD-UNO), and the name and price appear via XLOOKUP. When a price changes in the list, all new invoices use the new price.",
    ],
    mistakes: [
      ["VLOOKUP bila FALSE.", "VLOOKUP without FALSE."],
      [
        "Namba ya nguzo isiyo sahihi baada ya kuongeza nguzo.",
        "Wrong column number after inserting a column.",
      ],
      [
        "Code zenye nafasi za ziada au namba-maandishi.",
        "Codes with extra spaces or numbers stored as text.",
      ],
    ],
    practice: [
      [
        "Tengeneza orodha ya bei ya bidhaa 10 na ankara yenye lookup.",
        "Build a 10-item price list and a lookup invoice.",
      ],
      [
        "Andika fomula hiyo hiyo kwa VLOOKUP na XLOOKUP.",
        "Write the same formula with VLOOKUP and XLOOKUP.",
      ],
      [
        'Ongeza ujumbe "Haipo" kwa code zisizopatikana.',
        'Add a "Not found" message for missing codes.',
      ],
    ],
  }),
  "excel-text": deep2({
    about: [
      [
        "Text functions husafisha na kuunda maandishi: TRIM huondoa nafasi za ziada; PROPER hufanya Herufi Ya Kwanza Kubwa; UPPER/LOWER; LEFT, RIGHT na MID huchukua sehemu; LEN huhesabu herufi; CONCAT au & huunganisha; TEXTJOIN huunganisha kwa kitenganishi.",
        "Text functions clean and build text: TRIM removes extra spaces; PROPER makes Title Case; UPPER/LOWER; LEFT, RIGHT and MID extract parts; LEN counts characters; CONCAT or & joins; TEXTJOIN joins with a delimiter.",
      ],
      [
        "Fomula za maandishi hurudisha matokeo mapya kwenye seli nyingine. Ukimaliza kusafisha, nakili matokeo → Paste Special → Values juu ya data ya asili, kisha futa nguzo za msaada.",
        "Text formulas return new results in another cell. When done cleaning, copy the results → Paste Special → Values over the original data, then delete helper columns.",
      ],
      [
        "Flash Fill (Ctrl + E) inajifunza kutoka mfano: andika jina la kwanza kwenye seli moja, bonyeza Ctrl + E, na Excel inajaza mengine. Ni haraka kwa kazi za mara moja, lakini haijisasishi data ikibadilika.",
        "Flash Fill (Ctrl + E) learns from an example: type a first name in one cell, press Ctrl + E, and Excel fills the rest. It's fast for one-off jobs, but doesn't update when data changes.",
      ],
    ],
    table: [
      [
        ["Fomula", "Formula"],
        ["Ingizo", "Input"],
        ["Matokeo", "Result"],
      ],
      ["=TRIM(A2)", '"  asha   juma "', '"asha juma"'],
      ["=PROPER(A2)", '"asha juma"', '"Asha Juma"'],
      ["=LEFT(A2,3)", '"ARD-UNO"', '"ARD"'],
      ["=LEN(A2)", '"0712345678"', "10"],
      ['=A2&" "&B2', "Asha | Juma", '"Asha Juma"'],
    ],
    steps: [
      ["Kwenye B2 andika =PROPER(TRIM(A2)).", "In B2 type =PROPER(TRIM(A2))."],
      ["Nakili chini.", "Copy down."],
      ["Nakili B, Paste Special → Values juu ya A.", "Copy B, Paste Special → Values over A."],
      ["Futa nguzo B.", "Delete column B."],
      ["Jaribu Flash Fill kutenganisha majina ya kwanza.", "Try Flash Fill to split first names."],
    ],
    example: [
      'Orodha ya usajili kutoka Google Forms ina majina kama "  JUMA hamisi" na "neema  MOSHI ". =PROPER(TRIM(A2)) inayafanya "Juma Hamisi" na "Neema Moshi". Vyeti vya Mail Merge sasa vinaonekana vya kitaalamu.',
      'A Google Forms registration list has names like "  JUMA hamisi" and "neema  MOSHI ". =PROPER(TRIM(A2)) turns them into "Juma Hamisi" and "Neema Moshi". The Mail Merge certificates now look professional.',
    ],
    mistakes: [
      ["Kufuta data ya asili kabla ya Paste Values.", "Deleting the original before Paste Values."],
      [
        'PROPER kwenye majina kama "McDonald" au vifupisho ("DIT").',
        'PROPER on names like "McDonald" or acronyms ("DIT").',
      ],
      ["Kutegemea Flash Fill kwa data inayobadilika.", "Relying on Flash Fill for changing data."],
    ],
    practice: [
      [
        "Safisha majina 20 yenye nafasi na herufi mchanganyiko.",
        "Clean 20 names with spaces and mixed case.",
      ],
      [
        'Toa code ya mkoa kutoka namba kama "DSM-0012".',
        'Extract a region code from IDs like "DSM-0012".',
      ],
      [
        "Tengeneza barua pepe kutoka jina: jina.ukoo@kampuni.co.tz.",
        "Build emails from names: first.last@company.co.tz.",
      ],
    ],
  }),
  "excel-sort-charts": deep2({
    about: [
      [
        "Sort hupanga safu nzima pamoja. Chagua seli moja ndani ya data (si nguzo moja tu) kisha Data → Sort ili Excel ichague jedwali lote. Custom Sort huruhusu ngazi kadhaa: mkoa A–Z, kisha mauzo kubwa–ndogo.",
        "Sort orders whole rows together. Select one cell inside the data (not a single column) then Data → Sort so Excel picks the whole table. Custom Sort allows several levels: region A–Z, then sales largest–smallest.",
      ],
      [
        "Filter (Ctrl + Shift + L) huficha safu zisizotakiwa kwa muda. Unaweza kuchuja kwa thamani, kwa rangi, kwa masharti ya namba (Top 10, Greater than) au tarehe (This Month). SUBTOTAL(9,range) hujumlisha safu zinazoonekana tu.",
        "Filter (Ctrl + Shift + L) temporarily hides unwanted rows. You can filter by value, colour, number conditions (Top 10, Greater than) or dates (This Month). SUBTOTAL(9,range) totals only visible rows.",
      ],
      [
        'Chagua chati kulingana na swali: Column/Bar kulinganisha vitu; Line kwa mwenendo wa muda; Pie kwa sehemu za kitu kimoja (vipande 2–5 tu); Scatter kwa uhusiano wa namba mbili. Kichwa cha chati kiseme ujumbe: "Mauzo ya Dar yamepanda 30%".',
        'Choose a chart by question: Column/Bar to compare items; Line for trends over time; Pie for parts of a whole (2–5 slices only); Scatter for the relationship between two numbers. The chart title should state the message: "Dar sales up 30%".',
      ],
    ],
    steps: [
      [
        "Bofya seli ndani ya data → Data → Sort → Mauzo, Largest to Smallest.",
        "Click a cell in the data → Data → Sort → Sales, Largest to Smallest.",
      ],
      ["Washa Filter na uchuje mkoa mmoja.", "Turn on Filter and filter one region."],
      [
        "Chagua majina ya miezi na mauzo → Insert → Line chart.",
        "Select month names and sales → Insert → Line chart.",
      ],
      [
        "Badilisha kichwa kiwe ujumbe, ondoa gridlines zisizohitajika.",
        "Change the title to a message and remove unnecessary gridlines.",
      ],
      ["Ongeza data labels kwenye pointi muhimu.", "Add data labels to key points."],
    ],
    example: [
      'Ripoti ya mauzo ya miezi 12 inaonyeshwa kwa line chart yenye kichwa "Mauzo yalipanda baada ya kampeni ya Juni". Mstari wa Juni una rangi ya kijani na lebo; mingine ni kijivu. Meneja anaelewa hadithi ndani ya sekunde 5.',
      'A 12-month sales report is shown as a line chart titled "Sales rose after the June campaign". June\'s point is highlighted green with a label; the rest are grey. The manager understands the story in 5 seconds.',
    ],
    mistakes: [
      [
        "Kupanga nguzo moja tu na kuvuruga data.",
        "Sorting one column only and scrambling the data.",
      ],
      ["Pie chart yenye vipande 10.", "Pie charts with 10 slices."],
      ["Chati za 3D zinazopotosha thamani.", "3D charts that distort values."],
    ],
    practice: [
      [
        "Panga data kwa ngazi mbili (mkoa, kisha mauzo).",
        "Sort data on two levels (region, then sales).",
      ],
      ["Tumia SUBTOTAL kujumlisha safu zilizochujwa.", "Use SUBTOTAL to total filtered rows."],
      [
        "Tengeneza bar chart ya bidhaa 5 bora yenye kichwa cha ujumbe.",
        "Make a top-5 products bar chart with a message title.",
      ],
    ],
  }),
  "excel-number-format": deep2({
    about: [
      [
        'Number format hubadilisha muonekano tu, si thamani. Seli yenye 0.1845 inaweza kuonekana 18%, lakini hesabu zinatumia 0.1845. Ndiyo maana jumla za asilimia zilizozungushwa zinaweza kuonekana "zimekosewa" kwa 1%.',
        'Number formats change appearance only, not value. A cell holding 0.1845 can display 18%, but calculations use 0.1845. That\'s why totals of rounded percentages may look "wrong" by 1%.',
      ],
      [
        'Custom formats (Ctrl + 1 → Custom) zinatoa udhibiti kamili. Msimbo una sehemu hadi nne zilizotenganishwa na ; : chanya; hasi; sifuri; maandishi. Mfano: "TSh" #,##0;[Red]-"TSh" #,##0;"-" huonyesha hasi kwa nyekundu na sifuri kama dashi.',
        'Custom formats (Ctrl + 1 → Custom) give full control. A code has up to four sections separated by ; : positive; negative; zero; text. Example: "TSh" #,##0;[Red]-"TSh" #,##0;"-" shows negatives in red and zero as a dash.',
      ],
      [
        "Tarehe: dd/mm/yyyy (11/12/2026), d mmm yyyy (11 Dec 2026), dddd (Friday). 0 inamaanisha tarakimu ya lazima, # tarakimu ya hiari, , kitenganishi cha maelfu.",
        "Dates: dd/mm/yyyy (11/12/2026), d mmm yyyy (11 Dec 2026), dddd (Friday). 0 means a required digit, # an optional digit, , the thousands separator.",
      ],
    ],
    table: [
      [
        ["Msimbo", "Code"],
        ["Thamani", "Value"],
        ["Inaonekana", "Displays"],
      ],
      ["#,##0", "1234567", "1,234,567"],
      ['"TSh" #,##0', "45000", "TSh 45,000"],
      ["0.0%", "0.1845", "18.5%"],
      ["dd/mm/yyyy", "46367", "11/12/2026"],
      ["0000", "42", "0042"],
    ],
    steps: [
      ["Chagua nguzo ya bei → Ctrl + 1.", "Select the price column → Ctrl + 1."],
      ['Custom → andika "TSh" #,##0 → OK.', 'Custom → type "TSh" #,##0 → OK.'],
      [
        "Chagua nguzo ya asilimia → Percentage, desimali 1.",
        "Select the percentage column → Percentage, 1 decimal.",
      ],
      ["Chagua tarehe → Custom → d mmm yyyy.", "Select dates → Custom → d mmm yyyy."],
      [
        "Bofya seli uone thamani halisi kwenye Formula Bar.",
        "Click a cell and see the real value in the Formula Bar.",
      ],
    ],
    example: [
      'Ripoti ya fedha inaonyesha 1234567.5 na -45000 kwa muonekano mbaya. Kwa "TSh" #,##0;[Red]("TSh" #,##0) inakuwa TSh 1,234,568 na (TSh 45,000) kwa nyekundu, kama ripoti za wahasibu.',
      'A finance report shows 1234567.5 and -45000 untidily. With "TSh" #,##0;[Red]("TSh" #,##0) they become TSh 1,234,568 and red (TSh 45,000), like accountants\' reports.',
    ],
    mistakes: [
      [
        'Kuandika "TSh" ndani ya seli badala ya kwenye format.',
        'Typing "TSh" into cells instead of the format.',
      ],
      ["Kudhani format imezungusha thamani.", "Assuming the format rounded the value."],
      ["Kuandika 18 kisha kuweka % (inakuwa 1800%).", "Typing 18 then applying % (becomes 1800%)."],
    ],
    practice: [
      [
        "Tengeneza format ya sarafu yenye hasi nyekundu.",
        "Create a currency format with red negatives.",
      ],
      ["Onyesha namba za ankara kama INV-0001.", "Display invoice numbers as INV-0001."],
      [
        "Onyesha tarehe na siku ya wiki (Friday, 11 Dec 2026).",
        "Show dates with weekday (Friday, 11 Dec 2026).",
      ],
    ],
  }),
  "excel-conditional": deep2({
    about: [
      [
        "Conditional Formatting (Home → Conditional Formatting) hubadilisha muonekano wa seli kulingana na thamani: Highlight Cells Rules (kubwa kuliko, ndogo kuliko, kati, maandishi yanayojumuisha, nakala), Top/Bottom Rules, Data Bars, Color Scales na Icon Sets.",
        "Conditional Formatting (Home → Conditional Formatting) changes a cell's look based on its value: Highlight Cells Rules (greater than, less than, between, text contains, duplicates), Top/Bottom Rules, Data Bars, Color Scales and Icon Sets.",
      ],
      [
        "Kwa sheria za kipekee tumia New Rule → Use a formula. Fomula iandikwe kwa seli ya kwanza ya range, ikirudisha TRUE/FALSE. Mfano: chagua A2:E100 na fomula =$D2<10 hupaka safu nzima ambapo stock iko chini ya 10 (angalia $ kwenye D pekee).",
        "For custom rules use New Rule → Use a formula. Write the formula for the first cell of the range, returning TRUE/FALSE. Example: select A2:E100 with =$D2<10 to colour the whole row where stock is below 10 (note $ only on D).",
      ],
      [
        "Manage Rules huonyesha sheria zote, mpangilio wake na range zinazohusika. Sheria nyingi zinaweza kufanya faili kuwa zito na kuchanganya; tumia chache zenye maana.",
        "Manage Rules lists all rules, their order and ranges. Too many rules slow the file and confuse readers; use a few meaningful ones.",
      ],
    ],
    steps: [
      [
        "Chagua nguzo ya alama → Highlight Cells → Less Than 50 → Light Red.",
        "Select the marks column → Highlight Cells → Less Than 50 → Light Red.",
      ],
      ["Ongeza Data Bars kwenye nguzo ya mauzo.", "Add Data Bars to the sales column."],
      [
        "Chagua jedwali lote → New Rule → formula =$D2<10 → rangi ya njano.",
        "Select the whole table → New Rule → formula =$D2<10 → yellow fill.",
      ],
      ["Fungua Manage Rules kukagua.", "Open Manage Rules to review."],
      [
        "Badilisha thamani na uone rangi zikibadilika.",
        "Change values and watch the colours update.",
      ],
    ],
    example: [
      "Orodha ya wanafunzi 200 na ada zao: safu za waliodaiwa zaidi ya 100,000 zinapakwa nyekundu kwa formula rule, na data bars zinaonyesha kiasi kilicholipwa. Mhasibu anaona wa kufuatilia bila kuchuja.",
      "A list of 200 students and their fees: rows with balances above 100,000 are coloured red by a formula rule, and data bars show amounts paid. The bursar sees whom to follow up without filtering.",
    ],
    mistakes: [
      [
        "$ isiyo sahihi kwenye formula rules (rangi zinahamia nguzo zisizo sahihi).",
        "Wrong $ in formula rules (colours shift to the wrong columns).",
      ],
      ["Rangi nyingi zisizo na maana.", "Too many meaningless colours."],
      [
        "Kupaka rangi kwa mkono, ambazo hazibadiliki data ikibadilika.",
        "Manual colouring that doesn't update when data changes.",
      ],
    ],
    practice: [
      ["Paka safu nzima za stock chini ya 10.", "Highlight entire rows with stock below 10."],
      ["Tumia Color Scale kwenye alama za darasa.", "Use a Color Scale on class marks."],
      ["Onyesha nakala (Duplicate Values) kwenye namba za simu.", "Show duplicate phone numbers."],
    ],
  }),
  "excel-validation": deep2({
    about: [
      [
        "Data Validation (Data → Data Validation) huzuia makosa ya kuingiza data: List (drop-down), Whole number/Decimal ndani ya mipaka, Date ndani ya kipindi, Text length (mf. namba ya simu tarakimu 10), na Custom formula.",
        "Data Validation (Data → Data Validation) prevents entry mistakes: List (drop-down), Whole number/Decimal within limits, Date within a period, Text length (e.g. 10-digit phone numbers), and Custom formula.",
      ],
      [
        "Input Message huonyesha maelekezo seli ikichaguliwa; Error Alert huonyesha ujumbe thamani mbaya ikiingizwa. Stop inazuia kabisa, Warning na Information zinaruhusu baada ya onyo.",
        "Input Message shows guidance when the cell is selected; Error Alert shows a message when a bad value is entered. Stop blocks it completely, Warning and Information allow it after a warning.",
      ],
      [
        "Kwa orodha zinazobadilika, weka chaguo kwenye sheet nyingine kama Excel Table, kisha List source iwe range ya jedwali hilo. Ukiongeza chaguo jipya, drop-down zote zinaipata. Circle Invalid Data huonyesha data mbaya iliyoingizwa kabla ya sheria.",
        "For lists that change, keep options on another sheet as an Excel Table and use it as the List source. Add a new option and every drop-down gets it. Circle Invalid Data highlights bad data entered before the rule existed.",
      ],
    ],
    steps: [
      [
        "Chagua nguzo ya Mkoa → Data Validation → List → Dar,Arusha,Mwanza,Dodoma.",
        "Select the Region column → Data Validation → List → Dar,Arusha,Mwanza,Dodoma.",
      ],
      [
        "Chagua nguzo ya Idadi → Whole number between 1 and 1000.",
        "Select the Qty column → Whole number between 1 and 1000.",
      ],
      [
        'Ongeza Input Message: "Andika idadi 1–1000".',
        'Add Input Message: "Enter quantity 1–1000".',
      ],
      ['Error Alert: Stop, "Idadi si sahihi".', 'Error Alert: Stop, "Invalid quantity".'],
      [
        'Jaribu kuingiza 0 na "Dodom" uone ujumbe.',
        'Try entering 0 and "Dodom" to see the message.',
      ],
    ],
    example: [
      'Wauzaji 5 wanaingiza mauzo kwenye faili moja. Kabla ya validation, mkoa uliandikwa "Dar", "DSM", "dar es salaam"; ripoti hazikuwa sahihi. Drop-down ya mikoa inafanya kila mtu aandike sawa, na SUMIF inafanya kazi bila marekebisho.',
      'Five salespeople enter sales into one file. Before validation, the region was typed "Dar", "DSM", "dar es salaam"; reports were wrong. A region drop-down makes everyone enter it the same way, and SUMIF works without cleanup.',
    ],
    mistakes: [
      [
        "Kuweka validation baada ya data mbaya kuingizwa bila Circle Invalid Data.",
        "Adding validation after bad data exists without Circle Invalid Data.",
      ],
      [
        "Orodha zilizoandikwa ndani ya validation zisizosasishika.",
        "Lists typed inside validation that are hard to update.",
      ],
      ["Kubandika (paste) data inayopita validation.", "Pasting data that bypasses validation."],
    ],
    practice: [
      [
        "Tengeneza fomu ya kuingiza mauzo yenye drop-down 2.",
        "Build a sales entry sheet with 2 drop-downs.",
      ],
      ["Hakikisha namba za simu zina tarakimu 10.", "Ensure phone numbers have 10 digits."],
      ["Tumia orodha kutoka Table ya sheet nyingine.", "Use a list from a Table on another sheet."],
    ],
  }),
  "excel-tables": deep2({
    about: [
      [
        "Excel Table (Ctrl + T) hubadilisha range kuwa kitu chenye jina. Faida: mitindo ya safu mbadala, filters, safu ya jumla (Total Row), fomula zinazojinakili kwenye safu mpya, na range inayokua yenyewe kwa chati, PivotTables na validation.",
        "An Excel Table (Ctrl + T) turns a range into a named object. Benefits: banded styles, filters, a Total Row, formulas that copy themselves to new rows, and a range that grows automatically for charts, PivotTables and validation.",
      ],
      [
        "Fomula ndani ya Table zinatumia majina ya nguzo (structured references): =[@Idadi]*[@Bei] badala ya =B2*C2. Nje ya jedwali: =SUM(Mauzo[Jumla]). Zinasomeka na hazivunjiki ukiongeza safu.",
        "Formulas in a Table use column names (structured references): =[@Qty]*[@Price] instead of =B2*C2. Outside the table: =SUM(Sales[Total]). They read clearly and don't break when rows are added.",
      ],
      [
        "Freeze Panes (View → Freeze Panes) hufunga vichwa ili vionekane ukiskrol. Freeze Top Row kwa safu ya vichwa; Freeze Panes kwenye B2 hufunga safu ya 1 na nguzo A.",
        "Freeze Panes (View → Freeze Panes) locks headings so they stay visible while scrolling. Freeze Top Row for the header row; Freeze Panes at B2 locks row 1 and column A.",
      ],
    ],
    steps: [
      [
        "Bofya ndani ya data → Ctrl + T → My table has headers.",
        "Click inside the data → Ctrl + T → My table has headers.",
      ],
      ["Table Design → Table Name: Mauzo.", "Table Design → Table Name: Sales."],
      ["Ongeza nguzo Jumla: =[@Idadi]*[@Bei].", "Add a Total column: =[@Qty]*[@Price]."],
      ["Washa Total Row na uchague Sum.", "Turn on Total Row and choose Sum."],
      [
        "Ongeza safu mpya chini na uone fomula ikijinakili.",
        "Add a new row below and see the formula copy itself.",
      ],
      ["View → Freeze Top Row.", "View → Freeze Top Row."],
    ],
    example: [
      "Chati ya mauzo ya kila siku ilikuwa haionyeshi siku mpya mpaka mtu abadilishe range. Baada ya kubadilisha data kuwa Table, kila siku mpya inaongezwa kwenye chati na PivotTable (baada ya Refresh) bila kugusa range.",
      "A daily sales chart didn't show new days until someone changed its range. After converting the data to a Table, each new day is included in the chart and PivotTable (after Refresh) without touching ranges.",
    ],
    mistakes: [
      [
        "Safu tupu ndani ya jedwali zinazovunja Table.",
        "Blank rows inside data that split the table.",
      ],
      ["Majedwali mengi yenye majina Table1, Table2.", "Many tables named Table1, Table2."],
      [
        "Kuunganisha seli ndani ya Table (haiwezekani).",
        "Trying to merge cells in a Table (not allowed).",
      ],
    ],
    practice: [
      ["Badilisha data ya mauzo kuwa Table yenye jina.", "Convert sales data into a named Table."],
      [
        "Andika fomula 2 kwa structured references.",
        "Write 2 formulas with structured references.",
      ],
      ["Freeze safu ya vichwa na nguzo ya majina.", "Freeze the header row and name column."],
    ],
  }),
  "excel-dates": deep2({
    about: [
      [
        "Kwa kuwa tarehe ni namba, unaweza kuzijumlisha na kuzitoa: =C2-B2 ni siku kati ya tarehe mbili; =B2+30 ni siku 30 baadaye. TODAY() inarudisha tarehe ya leo (inabadilika kila siku); NOW() tarehe na saa.",
        "Because dates are numbers you can add and subtract them: =C2-B2 is days between two dates; =B2+30 is 30 days later. TODAY() returns today's date (it changes daily); NOW() the date and time.",
      ],
      [
        'Functions muhimu: DATE(mwaka,mwezi,siku) huunda tarehe; YEAR/MONTH/DAY huitenganisha; EDATE(tarehe,miezi) huongeza miezi; EOMONTH(tarehe,0) huleta siku ya mwisho ya mwezi; NETWORKDAYS(mwanzo,mwisho,sikukuu) huhesabu siku za kazi; WORKDAY(mwanzo,siku,sikukuu) huleta tarehe baada ya siku za kazi; DATEDIF(mwanzo,mwisho,"y") hutoa umri kwa miaka.',
        'Key functions: DATE(year,month,day) builds a date; YEAR/MONTH/DAY split it; EDATE(date,months) adds months; EOMONTH(date,0) gives the month\'s last day; NETWORKDAYS(start,end,holidays) counts working days; WORKDAY(start,days,holidays) gives the date after working days; DATEDIF(start,end,"y") gives age in years.',
      ],
      [
        "Weka orodha ya sikukuu za Tanzania kwenye range moja (Mwaka Mpya, Mapinduzi, Muungano, Mei Mosi, Saba Saba, Nane Nane, Uhuru, Krismasi…) na uitumie kwenye NETWORKDAYS/WORKDAY. Sikukuu za Kiislamu hubadilika kila mwaka; zisasishe.",
        "Keep a list of Tanzanian public holidays in one range (New Year, Zanzibar Revolution, Union, May Day, Saba Saba, Nane Nane, Independence, Christmas…) and use it in NETWORKDAYS/WORKDAY. Islamic holidays move each year; update them.",
      ],
    ],
    table: [
      [
        ["Swali", "Question"],
        ["Fomula", "Formula"],
      ],
      [["Siku zilizobaki hadi deadline", "Days left to deadline"], "=C2-TODAY()"],
      [["Umri kwa miaka", "Age in years"], '=DATEDIF(B2,TODAY(),"y")'],
      [["Tarehe ya malipo baada ya miezi 3", "Payment date after 3 months"], "=EDATE(B2,3)"],
      [["Mwisho wa mwezi", "End of month"], "=EOMONTH(B2,0)"],
      [["Siku za kazi", "Working days"], "=NETWORKDAYS(B2,C2,Sikukuu)"],
    ],
    steps: [
      [
        "Andika tarehe ya kuanza kazi B2 na ya kumaliza C2.",
        "Enter a start date in B2 and end date in C2.",
      ],
      ["D2: =C2-B2 kwa siku za kalenda.", "D2: =C2-B2 for calendar days."],
      [
        "E2: =NETWORKDAYS(B2,C2,Sikukuu) kwa siku za kazi.",
        "E2: =NETWORKDAYS(B2,C2,Holidays) for working days.",
      ],
      [
        "F2: =WORKDAY(B2,10,Sikukuu) kwa tarehe ya kukabidhi baada ya siku 10 za kazi.",
        "F2: =WORKDAY(B2,10,Holidays) for a delivery date 10 working days later.",
      ],
      ["Weka muundo wa tarehe d mmm yyyy.", "Apply the d mmm yyyy date format."],
    ],
    example: [
      'Idara ya HR inahesabu likizo: mfanyakazi anaanza likizo ya siku 28 za kazi tarehe 1 Desemba. =WORKDAY("2026-12-01",28,Sikukuu) inaruka wikendi, Uhuru (9 Des) na Krismasi, na inatoa tarehe sahihi ya kurudi kazini.',
      'HR calculates leave: an employee starts 28 working days of leave on 1 December. =WORKDAY("2026-12-01",28,Holidays) skips weekends, Independence Day (9 Dec) and Christmas, giving the correct return date.',
    ],
    mistakes: [
      ["Tarehe zilizohifadhiwa kama maandishi.", "Dates stored as text."],
      ["Kuchanganya dd/mm na mm/dd.", "Mixing dd/mm and mm/dd."],
      [
        "Kutumia TODAY() kwenye rekodi zinazopaswa kubaki tarehe ya siku hiyo (tumia Ctrl + ;).",
        "Using TODAY() for records that should keep the original date (use Ctrl + ;).",
      ],
    ],
    practice: [
      ["Tengeneza kikokotoo cha umri.", "Build an age calculator."],
      [
        "Hesabu siku za kazi za mradi ukizingatia sikukuu.",
        "Count a project's working days including holidays.",
      ],
      [
        "Tengeneza ratiba ya malipo ya kila mwezi kwa EDATE.",
        "Build a monthly payment schedule with EDATE.",
      ],
    ],
  }),
  "excel-logic-pro": deep2({
    about: [
      [
        'Nested IF ni IF ndani ya IF: =IF(B2>=80,"A",IF(B2>=65,"B",IF(B2>=50,"C","F"))). Pangilia masharti kuanzia kubwa hadi ndogo (au kinyume), vinginevyo sharti la kwanza linanasa kila kitu.',
        'Nested IF is IF inside IF: =IF(B2>=80,"A",IF(B2>=65,"B",IF(B2>=50,"C","F"))). Order conditions from largest to smallest (or the reverse), otherwise the first condition catches everything.',
      ],
      [
        'IFS ni rahisi kusoma: =IFS(B2>=80,"A",B2>=65,"B",B2>=50,"C",TRUE,"F"). TRUE mwishoni ni "vinginevyo". SWITCH inalinganisha thamani moja na orodha: =SWITCH(C2,"S","Small","M","Medium","L","Large","?").',
        'IFS is easier to read: =IFS(B2>=80,"A",B2>=65,"B",B2>=50,"C",TRUE,"F"). TRUE at the end means "otherwise". SWITCH compares one value with a list: =SWITCH(C2,"S","Small","M","Medium","L","Large","?").',
      ],
      [
        'AND(sharti1, sharti2) ni kweli kama yote ni kweli; OR ni kweli kama moja ni kweli; NOT hugeuza. =IF(AND(B2>=50,C2>=75%),"Eligible","No") kwa mwanafunzi aliyefaulu NA kuhudhuria 75%.',
        'AND(cond1, cond2) is true if all are true; OR if any is true; NOT reverses. =IF(AND(B2>=50,C2>=75%),"Eligible","No") for a student who passed AND attended 75%.',
      ],
      [
        "Kwa ngazi nyingi (kodi, kamisheni), jedwali la viwango pamoja na XLOOKUP(…, match_mode -1) au VLOOKUP(…, TRUE) ni safi kuliko IF 10 ndani ya nyingine, na ni rahisi kubadilisha viwango.",
        "For many tiers (tax, commission), a rate table with XLOOKUP(…, match_mode -1) or VLOOKUP(…, TRUE) is cleaner than 10 nested IFs and makes rates easy to change.",
      ],
    ],
    steps: [
      [
        "Andika jedwali la madaraja kwenye karatasi kwanza.",
        "Write the grade table on paper first.",
      ],
      ["Andika IFS kuanzia daraja la juu.", "Write IFS starting from the top grade."],
      ["Ongeza TRUE mwishoni kwa daraja la mwisho.", "Add TRUE at the end for the last grade."],
      [
        "Jaribu thamani za mipakani (49, 50, 64, 65, 79, 80).",
        "Test boundary values (49, 50, 64, 65, 79, 80).",
      ],
      [
        "Fikiria kubadilisha kuwa jedwali + XLOOKUP kama viwango vinabadilika mara kwa mara.",
        "Consider a table + XLOOKUP if thresholds change often.",
      ],
    ],
    example: [
      "Kamisheni ya mauzo: chini ya 1M = 0%, 1M–3M = 3%, 3M–5M = 5%, zaidi ya 5M = 7%. Badala ya IF ndefu, jedwali la viwango kwenye F2:G5 na =D2*XLOOKUP(D2,F2:F5,G2:G5,,-1) linatoa kiwango sahihi. Kampuni ikibadilisha viwango, wanabadilisha jedwali tu.",
      "Sales commission: below 1M = 0%, 1M–3M = 3%, 3M–5M = 5%, above 5M = 7%. Instead of a long IF, a rate table in F2:G5 and =D2*XLOOKUP(D2,F2:F5,G2:G5,,-1) returns the right rate. When the company changes rates, they only edit the table.",
    ],
    mistakes: [
      ["Masharti kwa mpangilio mbaya.", "Conditions in the wrong order."],
      ["Mabano yasiyofungwa sawa kwenye nested IF.", "Unbalanced brackets in nested IFs."],
      ["Kuandika viwango ndani ya fomula ndefu.", "Hard-coding thresholds in long formulas."],
    ],
    practice: [
      [
        "Andika madaraja A–F kwa nested IF na kwa IFS.",
        "Write A–F grades with nested IF and with IFS.",
      ],
      ["Tumia AND kwa ustahiki wa mtihani.", "Use AND for exam eligibility."],
      [
        "Tengeneza jedwali la kamisheni na XLOOKUP ya takriban.",
        "Build a commission table with approximate XLOOKUP.",
      ],
    ],
  }),
  "excel-sumifs": deep2({
    about: [
      [
        "SUMIFS(range_ya_kujumlisha, range1, sharti1, range2, sharti2, …) hujumlisha kwa masharti mengi. Kumbuka mpangilio ni tofauti na SUMIF: range ya kujumlisha inakuja KWANZA. COUNTIFS, AVERAGEIFS, MAXIFS na MINIFS hufuata mtindo huo.",
        "SUMIFS(sum_range, range1, criteria1, range2, criteria2, …) totals with many conditions. Note the order differs from SUMIF: the sum range comes FIRST. COUNTIFS, AVERAGEIFS, MAXIFS and MINIFS follow the same pattern.",
      ],
      [
        'Kwa vipindi vya tarehe tumia masharti mawili kwenye nguzo moja: =SUMIFS(D:D,A:A,">="&H1,A:A,"<="&H2) ambapo H1 na H2 ni tarehe ya kuanza na kumaliza.',
        'For date periods use two conditions on the same column: =SUMIFS(D:D,A:A,">="&H1,A:A,"<="&H2) where H1 and H2 are the start and end dates.',
      ],
      [
        "Ripoti ya pande mbili (wauzaji chini, mikoa kulia) inajengwa kwa fomula moja yenye mixed references: =SUMIFS($D:$D,$B:$B,$G2,$C:$C,H$1). Inakupa matokeo kama PivotTable lakini yanajisasisha papo hapo.",
        "A two-way report (reps down, regions across) is built with one formula using mixed references: =SUMIFS($D:$D,$B:$B,$G2,$C:$C,H$1). It gives PivotTable-like results that update instantly.",
      ],
    ],
    steps: [
      [
        "Andika majina ya wauzaji G2:G6 na mikoa H1:K1.",
        "List reps in G2:G6 and regions in H1:K1.",
      ],
      ["H2: =SUMIFS($D:$D,$B:$B,$G2,$C:$C,H$1).", "H2: =SUMIFS($D:$D,$B:$B,$G2,$C:$C,H$1)."],
      ["Nakili kulia na chini.", "Copy right and down."],
      [
        "Ongeza jumla za safu na nguzo; hakiki na SUM ya D.",
        "Add row and column totals; check against SUM of D.",
      ],
      [
        "Ongeza kipindi cha tarehe kwa masharti ya >= na <=.",
        "Add a date period with >= and <= conditions.",
      ],
    ],
    example: [
      'Meneja anauliza: "Asha aliuza kiasi gani Dar mwezi Novemba?" =SUMIFS(D:D,B:B,"Asha",C:C,"Dar",A:A,">="&DATE(2026,11,1),A:A,"<="&DATE(2026,11,30)) inatoa jibu mara moja.',
      'The manager asks: "How much did Asha sell in Dar in November?" =SUMIFS(D:D,B:B,"Asha",C:C,"Dar",A:A,">="&DATE(2026,11,1),A:A,"<="&DATE(2026,11,30)) answers instantly.',
    ],
    mistakes: [
      [
        "Kuweka range ya kujumlisha mwishoni kama SUMIF.",
        "Putting the sum range last as in SUMIF.",
      ],
      [
        'Masharti ya tarehe bila & (">=H1" ni maandishi).',
        'Date criteria without & (">=H1" is literal text).',
      ],
      ["Ranges zenye ukubwa tofauti.", "Ranges of different sizes."],
    ],
    practice: [
      ["Tengeneza ripoti ya muuzaji × mkoa.", "Build a rep × region report."],
      ["Ongeza visanduku vya tarehe za kuanza/kumaliza.", "Add start/end date input cells."],
      [
        "Tumia MAXIFS kupata mauzo makubwa zaidi ya kila mkoa.",
        "Use MAXIFS for each region's largest sale.",
      ],
    ],
  }),
  "excel-index-match": deep2({
    about: [
      [
        "MATCH(thamani, range, 0) inarudisha nafasi (namba ya safu) ya thamani ndani ya range. INDEX(range, namba_ya_safu, [namba_ya_nguzo]) inarudisha thamani kwenye nafasi hiyo. Pamoja: =INDEX(C:C, MATCH(A2, B:B, 0)) hutafuta upande wowote na haiathiriwi na kuongeza nguzo.",
        "MATCH(value, range, 0) returns the position (row number) of a value in a range. INDEX(range, row_number, [column_number]) returns the value at that position. Together: =INDEX(C:C, MATCH(A2, B:B, 0)) looks in any direction and isn't affected by inserted columns.",
      ],
      [
        'Two-way lookup hutumia MATCH mbili: =INDEX(B2:M20, MATCH("Arusha",A2:A20,0), MATCH("Jun",B1:M1,0)) inatoa mauzo ya Arusha mwezi Juni. XLOOKUP pia inaweza: =XLOOKUP("Arusha",A2:A20,XLOOKUP("Jun",B1:M1,B2:M20)).',
        'A two-way lookup uses two MATCHes: =INDEX(B2:M20, MATCH("Arusha",A2:A20,0), MATCH("Jun",B1:M1,0)) returns Arusha\'s June sales. XLOOKUP can too: =XLOOKUP("Arusha",A2:A20,XLOOKUP("Jun",B1:M1,B2:M20)).',
      ],
      [
        "Kwa masharti mengi ya lookup, XLOOKUP inaweza kutafuta mchanganyiko: =XLOOKUP(1,(A:A=G2)*(B:B=H2),C:C) inapata safu ambapo nguzo mbili zote zinalingana.",
        "For multi-criteria lookups, XLOOKUP can search a combination: =XLOOKUP(1,(A:A=G2)*(B:B=H2),C:C) finds the row where both columns match.",
      ],
    ],
    steps: [
      [
        'Andika =MATCH("ARD-UNO",A:A,0) uone namba ya safu.',
        'Type =MATCH("ARD-UNO",A:A,0) to see the row number.',
      ],
      ["Ifunge ndani ya INDEX: =INDEX(C:C,MATCH(…)).", "Wrap it in INDEX: =INDEX(C:C,MATCH(…))."],
      [
        "Ongeza nguzo katikati ya jedwali uone fomula bado inafanya kazi.",
        "Insert a column in the table and see the formula still works.",
      ],
      [
        "Tengeneza two-way lookup kwa mkoa na mwezi.",
        "Build a two-way lookup by region and month.",
      ],
      ["Ongeza IFERROR kwa ujumbe wa kutopatikana.", "Add IFERROR for a not-found message."],
    ],
    example: [
      "Dashboard ina drop-down mbili: Mkoa na Mwezi. Seli moja yenye INDEX/MATCH mbili inaonyesha mauzo ya mchanganyiko uliochaguliwa, na chati ndogo inabadilika. Hakuna kuchuja wala kunakili.",
      "A dashboard has two drop-downs: Region and Month. One cell with INDEX and two MATCHes shows sales for the chosen combination, and a small chart updates. No filtering or copying needed.",
    ],
    mistakes: [
      [
        "MATCH bila 0 (ulinganifu wa takriban kimakosa).",
        "MATCH without 0 (accidental approximate match).",
      ],
      [
        "Ranges za INDEX na MATCH zisizolingana kwa ukubwa.",
        "INDEX and MATCH ranges of different sizes.",
      ],
      ["Kutumia lookup kwenye funguo zisizo za kipekee.", "Looking up non-unique keys."],
    ],
    practice: [
      ["Fanya lookup inayotafuta kushoto kwa INDEX/MATCH.", "Do a left lookup with INDEX/MATCH."],
      ["Tengeneza two-way lookup yenye drop-downs.", "Build a two-way lookup with drop-downs."],
      ["Fanya lookup ya masharti mawili kwa XLOOKUP.", "Do a two-criteria lookup with XLOOKUP."],
    ],
  }),
  "excel-pivot": deep2({
    about: [
      [
        "PivotTable ina maeneo manne: Rows (vikundi chini), Columns (vikundi kulia), Values (namba za kujumlisha/kuhesabu) na Filters (kuchuja ripoti nzima). Buruta sehemu (fields) kwenye maeneo haya kujenga ripoti.",
        "A PivotTable has four areas: Rows (groups down), Columns (groups across), Values (numbers to sum/count) and Filters (filter the whole report). Drag fields into these areas to build a report.",
      ],
      [
        "Value Field Settings hubadilisha hesabu: Sum, Count, Average, Max, na Show Values As (% of Grand Total, % of Column, Running Total). Group tarehe kwa Months/Quarters/Years kwa kubofya kulia tarehe → Group.",
        "Value Field Settings change the calculation: Sum, Count, Average, Max, and Show Values As (% of Grand Total, % of Column, Running Total). Group dates by Months/Quarters/Years by right-clicking a date → Group.",
      ],
      [
        "PivotTable haijisasishi data ikibadilika; bofya kulia → Refresh (au Data → Refresh All). Ukitumia Excel Table kama chanzo, safu mpya zinajumuishwa baada ya Refresh. Slicers (PivotTable Analyze → Insert Slicer) ni vitufe vya kuchuja vinavyofaa kwa dashboards.",
        "A PivotTable doesn't update automatically; right-click → Refresh (or Data → Refresh All). If the source is an Excel Table, new rows are included after Refresh. Slicers (PivotTable Analyze → Insert Slicer) are filter buttons ideal for dashboards.",
      ],
    ],
    steps: [
      [
        "Bofya ndani ya Table ya mauzo → Insert → PivotTable → New Worksheet.",
        "Click inside the sales Table → Insert → PivotTable → New Worksheet.",
      ],
      ["Buruta Mkoa kwenye Rows, Jumla kwenye Values.", "Drag Region to Rows, Total to Values."],
      [
        "Buruta Tarehe kwenye Columns na Group kwa Months.",
        "Drag Date to Columns and Group by Months.",
      ],
      [
        "Value Field Settings → Number Format → #,##0.",
        "Value Field Settings → Number Format → #,##0.",
      ],
      ["Ongeza Slicer ya Muuzaji.", "Add a Salesperson slicer."],
      ["Ongeza data mpya, kisha Refresh.", "Add new data, then Refresh."],
    ],
    example: [
      "Faili lenye mauzo 12,000 ya mwaka. Kwa dakika 2, PivotTable inaonyesha mauzo kwa mkoa na robo mwaka, asilimia ya kila mkoa, na bidhaa 10 bora (Top 10 filter). Mkurugenzi anachagua mkoa kwenye slicer kuona undani.",
      "A file with 12,000 sales for the year. In 2 minutes, a PivotTable shows sales by region and quarter, each region's share, and the top 10 products (Top 10 filter). The director clicks a region in a slicer to see details.",
    ],
    mistakes: [
      [
        "Chanzo chenye safu tupu au vichwa vilivyokosekana.",
        "Source data with blank rows or missing headers.",
      ],
      ["Kusahau Refresh baada ya kubadilisha data.", "Forgetting to Refresh after data changes."],
      [
        "Count badala ya Sum kwa sababu nguzo ina maandishi.",
        "Count instead of Sum because the column contains text.",
      ],
    ],
    practice: [
      [
        "Tengeneza PivotTable ya mauzo kwa mkoa na mwezi.",
        "Build a PivotTable of sales by region and month.",
      ],
      ["Onyesha % of Grand Total.", "Show % of Grand Total."],
      ["Ongeza slicer na PivotChart.", "Add a slicer and a PivotChart."],
    ],
  }),
  "excel-charts-pro": deep2({
    about: [
      [
        "Chati ya kitaalamu ina: kichwa cha ujumbe, mhimili unaosomeka, rangi chache zenye maana (rangi moja ya kuangazia, nyingine kijivu), lebo za moja kwa moja badala ya legend inapowezekana, na bila mapambo (3D, vivuli, gridlines nzito).",
        "A professional chart has: a message title, readable axes, few meaningful colours (one highlight colour, the rest grey), direct labels instead of a legend where possible, and no decoration (3D, shadows, heavy gridlines).",
      ],
      [
        "Combo chart (Insert → Combo) huonyesha aina mbili kwa pamoja, mf. mauzo kama columns na asilimia ya ukuaji kama line kwenye mhimili wa pili. Sparklines (Insert → Sparklines) ni chati ndogo ndani ya seli zinazofaa kwa majedwali.",
        "A combo chart (Insert → Combo) shows two types together, e.g. sales as columns and growth % as a line on a secondary axis. Sparklines (Insert → Sparklines) are tiny in-cell charts ideal for tables.",
      ],
      [
        "Dashboard ni ukurasa mmoja wenye KPI chache (namba kubwa), chati 2–4 zinazojibu maswali makuu, na slicers. Panga kwa gridi, weka muhimu juu-kushoto, na tumia rangi za kampuni.",
        "A dashboard is one page with a few KPIs (big numbers), 2–4 charts answering the main questions, and slicers. Arrange on a grid, put the most important top-left, and use brand colours.",
      ],
    ],
    steps: [
      [
        "Andika maswali 3 ambayo dashboard inapaswa kujibu.",
        "Write 3 questions the dashboard must answer.",
      ],
      [
        "Tengeneza PivotTables/fomula za kila swali kwenye sheet ya data.",
        "Build PivotTables/formulas for each question on a data sheet.",
      ],
      [
        "Ongeza chati moja kwa kila swali na kichwa cha ujumbe.",
        "Add one chart per question with a message title.",
      ],
      [
        "Ongeza KPI cards (jumla, wastani, ukuaji) kwa seli kubwa.",
        "Add KPI cards (total, average, growth) as large cells.",
      ],
      [
        "Unganisha slicers na PivotTables zote (Report Connections).",
        "Connect slicers to all PivotTables (Report Connections).",
      ],
      [
        "Ficha gridlines (View) na panga kwa ukubwa sawa.",
        "Hide gridlines (View) and align sizes.",
      ],
    ],
    example: [
      "Dashboard ya duka: KPI tatu juu (Mauzo ya mwezi TSh 18.4M, Oda 612, Wastani wa oda TSh 30,065), line chart ya mauzo ya kila siku, bar chart ya bidhaa 5 bora, na slicer ya tawi. Mmiliki anaiangalia kila asubuhi kwa dakika moja.",
      "A shop dashboard: three KPIs on top (Monthly sales TSh 18.4M, Orders 612, Average order TSh 30,065), a daily sales line chart, a top-5 products bar chart, and a branch slicer. The owner checks it every morning in a minute.",
    ],
    mistakes: [
      ["Chati nyingi sana kwenye ukurasa mmoja.", "Too many charts on one page."],
      [
        "Rangi tofauti kwa kila bar bila sababu.",
        "A different colour for every bar for no reason.",
      ],
      ["Mhimili wa bar chart usioanzia sifuri.", "Bar chart axes not starting at zero."],
    ],
    practice: [
      [
        "Boresha chati mbaya kwa kuondoa mapambo na kuongeza kichwa cha ujumbe.",
        "Improve a bad chart by removing decoration and adding a message title.",
      ],
      ["Tengeneza combo chart ya mauzo na ukuaji.", "Build a sales-and-growth combo chart."],
      [
        "Jenga dashboard ya ukurasa mmoja yenye slicer.",
        "Build a one-page dashboard with a slicer.",
      ],
    ],
  }),
  "excel-dynamic": deep2({
    about: [
      [
        "Dynamic arrays hurudisha matokeo mengi kutoka fomula moja; yanamwagika (spill) kwenye seli za jirani. Mpaka wa bluu unaonyesha eneo la spill. Ukirejelea matokeo yote, tumia # : =SUM(F2#).",
        "Dynamic arrays return many results from one formula; they spill into neighbouring cells. A blue border shows the spill range. To refer to all results, use #: =SUM(F2#).",
      ],
      [
        'FILTER(data, sharti, "Hakuna") huchuja kwa fomula; SORT(data, nguzo, -1) hupanga; SORTBY hupanga kwa nguzo nyingine; UNIQUE huondoa nakala; SEQUENCE(n) hutengeneza namba 1…n. Zinaweza kuunganishwa: =SORT(UNIQUE(B2:B500)) kwa orodha ya mikoa iliyopangwa.',
        'FILTER(data, condition, "None") filters with a formula; SORT(data, column, -1) sorts; SORTBY sorts by another column; UNIQUE removes duplicates; SEQUENCE(n) makes numbers 1…n. They combine: =SORT(UNIQUE(B2:B500)) for a sorted region list.',
      ],
      [
        "#SPILL! inamaanisha kuna kitu kinazuia eneo la kumwagika; futa au hamisha seli zinazozuia. Fomula hizi zipo Excel 365/2021 na Google Sheets; Excel 2016/2019 hazina.",
        "#SPILL! means something blocks the spill area; clear or move the blocking cells. These functions exist in Excel 365/2021 and Google Sheets; Excel 2016/2019 don't have them.",
      ],
    ],
    table: [
      [
        ["Lengo", "Goal"],
        ["Fomula", "Formula"],
      ],
      [["Mauzo ya Dar tu", "Only Dar sales"], '=FILTER(A2:D500,B2:B500="Dar")'],
      [["Mauzo 5 makubwa", "Top 5 sales"], "=TAKE(SORT(A2:D500,4,-1),5)"],
      [["Orodha ya mikoa", "Region list"], "=SORT(UNIQUE(B2:B500))"],
      [["Namba 1–12", "Numbers 1–12"], "=SEQUENCE(12)"],
      [["Masharti mawili", "Two conditions"], '=FILTER(A2:D500,(B2:B500="Dar")*(D2:D500>100000))'],
    ],
    steps: [
      ["Kwenye F2 andika =SORT(UNIQUE(B2:B500)).", "In F2 type =SORT(UNIQUE(B2:B500))."],
      [
        "Kwenye G2 andika =SUMIFS(D2:D500,B2:B500,F2#).",
        "In G2 type =SUMIFS(D2:D500,B2:B500,F2#).",
      ],
      [
        "Ongeza data ya mkoa mpya na uone orodha ikikua.",
        "Add data for a new region and watch the list grow.",
      ],
      [
        "Tumia FILTER kuonyesha mauzo ya mkoa uliochaguliwa kwenye drop-down.",
        "Use FILTER to show sales for a region chosen in a drop-down.",
      ],
      [
        "Andika kitu kwenye eneo la spill uone #SPILL!, kisha ukifute.",
        "Type something in the spill area to see #SPILL!, then clear it.",
      ],
    ],
    example: [
      "Ripoti ya mikoa iliyojengwa kwa UNIQUE + SUMIFS inajisasisha: mauzo ya kwanza kutoka Mbeya yakiongezwa, Mbeya inaonekana kwenye ripoti yenyewe bila mtu kuongeza safu.",
      "A region report built with UNIQUE + SUMIFS updates itself: when the first sale from Mbeya is added, Mbeya appears in the report without anyone adding a row.",
    ],
    mistakes: [
      ["Kuandika kwenye eneo la spill.", "Typing in the spill area."],
      ["Kutuma faili kwa mtu mwenye Excel ya zamani.", "Sending to someone with older Excel."],
      ["Kurejelea seli moja badala ya F2#.", "Referring to one cell instead of F2#."],
    ],
    practice: [
      [
        "Tengeneza orodha inayojisasisha ya wateja wa kipekee.",
        "Build a self-updating unique customer list.",
      ],
      ["Tumia FILTER yenye masharti mawili.", "Use FILTER with two conditions."],
      [
        "Tengeneza ratiba ya tarehe 12 kwa SEQUENCE na EDATE.",
        "Create a 12-date schedule with SEQUENCE and EDATE.",
      ],
    ],
  }),
  "excel-clean": deep2({
    about: [
      [
        'Kusafisha data ni kazi kubwa kuliko kuchambua. Matatizo ya kawaida: nafasi za ziada, herufi mchanganyiko, namba-maandishi, tarehe zisizotambulika, nakala, safu tupu, na taarifa nyingi ndani ya seli moja ("Juma Hamisi - Dar - 0712…").',
        'Cleaning data takes more time than analysing it. Common problems: extra spaces, mixed case, numbers stored as text, unrecognised dates, duplicates, blank rows, and many facts in one cell ("Juma Hamisi - Dar - 0712…").',
      ],
      [
        "Zana: TRIM/CLEAN (nafasi na herufi zisizoonekana), SUBSTITUTE (badilisha herufi), VALUE/DATEVALUE (badilisha kuwa namba/tarehe), TEXTSPLIT au Data → Text to Columns (gawanya), Remove Duplicates (Data tab), Go To Special → Blanks (pata seli tupu), na Flash Fill (Ctrl + E).",
        "Tools: TRIM/CLEAN (spaces and invisible characters), SUBSTITUTE (replace characters), VALUE/DATEVALUE (convert to number/date), TEXTSPLIT or Data → Text to Columns (split), Remove Duplicates (Data tab), Go To Special → Blanks (find blanks), and Flash Fill (Ctrl + E).",
      ],
      [
        "Daima fanya kazi kwenye nakala ya data, si asili. Andika hatua ulizofanya ili uweze kuzirudia mwezi ujao, au tumia Power Query kurekodi hatua hizo.",
        "Always work on a copy, never the original. Write down your steps so you can repeat them next month, or use Power Query to record them.",
      ],
    ],
    steps: [
      [
        "Nakili sheet ya data (Move or Copy → Create a copy).",
        "Copy the data sheet (Move or Copy → Create a copy).",
      ],
      ["Ondoa nafasi: =TRIM(A2) na Paste Values.", "Remove spaces: =TRIM(A2) and Paste Values."],
      [
        'Gawanya nguzo yenye " - " kwa Text to Columns au TEXTSPLIT.',
        'Split a " - " column with Text to Columns or TEXTSPLIT.',
      ],
      [
        "Badilisha namba-maandishi kwa VALUE au Text to Columns.",
        "Convert text-numbers with VALUE or Text to Columns.",
      ],
      [
        "Data → Remove Duplicates kwenye nguzo za kitambulisho.",
        "Data → Remove Duplicates on the key columns.",
      ],
      [
        "Kagua kwa COUNT/COUNTA na Filter kwa makosa yaliyobaki.",
        "Check with COUNT/COUNTA and Filter for remaining errors.",
      ],
    ],
    example: [
      'Usajili wa watu 600 kutoka WhatsApp na Forms una "0712 345 678", "+255712345678" na "712345678". ="0"&RIGHT(SUBSTITUTE(SUBSTITUTE(A2," ",""),"+255",""),9) inazifanya zote 0712345678. Remove Duplicates inaondoa watu 47 waliojisajili mara mbili.',
      '600 registrations from WhatsApp and Forms contain "0712 345 678", "+255712345678" and "712345678". ="0"&RIGHT(SUBSTITUTE(SUBSTITUTE(A2," ",""),"+255",""),9) makes them all 0712345678. Remove Duplicates then drops 47 people who registered twice.',
    ],
    mistakes: [
      ["Kusafisha data ya asili bila nakala.", "Cleaning the original without a copy."],
      [
        "Remove Duplicates kwenye nguzo zisizo sahihi (kufuta rekodi halali).",
        "Remove Duplicates on the wrong columns (deleting valid records).",
      ],
      [
        "Kuacha fomula za kusafisha badala ya Paste Values.",
        "Leaving cleaning formulas instead of Paste Values.",
      ],
    ],
    practice: [
      [
        "Safisha orodha ya namba za simu za mfumo mchanganyiko.",
        "Clean a list of mixed-format phone numbers.",
      ],
      [
        'Gawanya "Jina - Mkoa - Simu" kuwa nguzo 3.',
        'Split "Name - Region - Phone" into 3 columns.',
      ],
      [
        "Tafuta na ufute safu tupu kwa Go To Special.",
        "Find and delete blank rows with Go To Special.",
      ],
    ],
  }),
  "excel-financial": deep2({
    about: [
      [
        "Functions za fedha zinatumia kiwango kwa kipindi: kwa mkopo wa kila mwezi, kiwango cha mwaka ÷ 12 na idadi ya miezi. PMT(kiwango, vipindi, kiasi_cha_mkopo) inatoa malipo ya kila kipindi (hasi kwa sababu ni pesa inayotoka; weka − mbele kupata chanya).",
        "Financial functions use the rate per period: for a monthly loan, annual rate ÷ 12 and the number of months. PMT(rate, periods, loan_amount) gives the payment per period (negative because it's money out; put − in front for positive).",
      ],
      [
        "FV(kiwango, vipindi, malipo) hukokotoa thamani ya akiba baadaye; PV thamani ya sasa; NPV(kiwango, mapato) hupima kama mradi una faida baada ya kuzingatia thamani ya muda ya pesa; IRR hutoa kiwango cha faida cha mradi.",
        "FV(rate, periods, payment) calculates future savings value; PV present value; NPV(rate, cashflows) tests if a project pays after considering the time value of money; IRR gives a project's rate of return.",
      ],
      [
        'What-If tools: Goal Seek (Data → What-If Analysis) hutafuta ingizo linaloleta matokeo unayotaka, mf. "mkopo gani nilipe TSh 300,000 kwa mwezi?". Scenario Manager huhifadhi seti za mawazo (bora, kawaida, mbaya). Data Table huonyesha matokeo kwa thamani nyingi za ingizo.',
        'What-If tools: Goal Seek (Data → What-If Analysis) finds the input that gives a target result, e.g. "what loan can I take to pay TSh 300,000 a month?". Scenario Manager stores sets of assumptions (best, normal, worst). Data Table shows results for many input values.',
      ],
    ],
    table: [
      [
        ["Swali", "Question"],
        ["Fomula", "Formula"],
      ],
      [
        ["Malipo ya mkopo wa 5M, 18%, miezi 24", "Payment on 5M loan, 18%, 24 months"],
        "=-PMT(18%/12,24,5000000)",
      ],
      [
        ["Akiba ya 100k kwa mwezi kwa miaka 2, 8%", "Saving 100k/month for 2 years at 8%"],
        "=-FV(8%/12,24,100000)",
      ],
      [["Faida halisi ya mradi", "Project net present value"], "=NPV(12%,C2:C6)+C1"],
      [["Riba yote ya mkopo", "Total interest paid"], "=-PMT(…)*24-5000000"],
    ],
    steps: [
      [
        "Andika ingizo kwenye seli: Mkopo, Kiwango cha mwaka, Miezi.",
        "Put inputs in cells: Loan, Annual rate, Months.",
      ],
      ["Malipo: =-PMT(B2/12,B3,B1).", "Payment: =-PMT(B2/12,B3,B1)."],
      ["Jumla ya malipo: =B4*B3; Riba: =B5-B1.", "Total paid: =B4*B3; Interest: =B5-B1."],
      [
        "Data → What-If → Goal Seek: weka malipo = 300000 kwa kubadilisha B1.",
        "Data → What-If → Goal Seek: set payment = 300000 by changing B1.",
      ],
      [
        "Tengeneza Data Table ya malipo kwa viwango 14%–22%.",
        "Make a Data Table of payments for rates 14%–22%.",
      ],
    ],
    example: [
      "Mfanyabiashara anataka mkopo wa TSh 5,000,000 kwa 18% kwa miezi 24. PMT inaonyesha takriban TSh 249,600 kwa mwezi na riba ya takriban TSh 990,000. Goal Seek inaonyesha akitaka kulipa TSh 200,000 tu, mkopo uwe takriban TSh 4,000,000.",
      "A trader wants a TSh 5,000,000 loan at 18% over 24 months. PMT shows about TSh 249,600 per month and about TSh 990,000 in interest. Goal Seek shows that to pay only TSh 200,000 a month, the loan should be about TSh 4,000,000.",
    ],
    mistakes: [
      [
        "Kutumia kiwango cha mwaka kwa vipindi vya mwezi.",
        "Using the annual rate with monthly periods.",
      ],
      [
        "Kuchanganya ishara za + na − (pesa inayoingia/inayotoka).",
        "Mixing up signs (money in/out).",
      ],
      [
        "Kuandika ingizo ndani ya fomula badala ya seli.",
        "Typing inputs inside formulas instead of cells.",
      ],
    ],
    practice: [
      ["Linganisha mikopo miwili ya benki tofauti.", "Compare two banks' loan offers."],
      [
        "Hesabu akiba ya miaka 5 kwa michango ya kila mwezi.",
        "Calculate 5-year savings from monthly deposits.",
      ],
      [
        "Tumia Goal Seek kupata bei ya kuuza ya kufikia faida fulani.",
        "Use Goal Seek to find a selling price for a target profit.",
      ],
    ],
  }),
  "excel-errors": deep2({
    about: [
      [
        "Kila kosa lina maana: #DIV/0! kugawanya kwa sifuri au seli tupu; #N/A lookup haikupata; #VALUE! aina ya data isiyo sahihi (maandishi kwenye hesabu); #REF! anwani imefutwa; #NAME? jina la function au range limeandikwa vibaya; #NUM! namba isiyowezekana; #SPILL! eneo la kumwagika limezuiwa; ###### nguzo nyembamba sana.",
        "Each error has a meaning: #DIV/0! dividing by zero or a blank; #N/A a lookup didn't find a match; #VALUE! wrong data type (text in a calculation); #REF! a referenced cell was deleted; #NAME? a misspelled function or range name; #NUM! an impossible number; #SPILL! the spill area is blocked; ###### the column is too narrow.",
      ],
      [
        "Formula Auditing (Formulas tab): Trace Precedents huonyesha seli zinazolisha fomula; Trace Dependents huonyesha zinazotegemea seli; Evaluate Formula hupitia hesabu hatua kwa hatua; Show Formulas (Ctrl + `) huonyesha fomula zote.",
        "Formula Auditing (Formulas tab): Trace Precedents shows cells feeding a formula; Trace Dependents shows cells depending on it; Evaluate Formula steps through the calculation; Show Formulas (Ctrl + `) displays every formula.",
      ],
      [
        'IFERROR(fomula, "ujumbe") huficha makosa, lakini tumia kwa uangalifu: inaweza kuficha makosa halisi. IFNA ni bora kwa lookups kwa sababu inashughulikia #N/A tu.',
        'IFERROR(formula, "message") hides errors, but use it carefully: it can hide real problems. IFNA is better for lookups because it handles only #N/A.',
      ],
    ],
    steps: [
      [
        "Bofya seli yenye kosa na usome ujumbe wa pembetatu ya njano.",
        "Click the error cell and read the yellow triangle message.",
      ],
      [
        "Formulas → Trace Precedents kuona inategemea nini.",
        "Formulas → Trace Precedents to see its inputs.",
      ],
      ["Evaluate Formula kupitia hatua.", "Evaluate Formula to step through."],
      ["Rekebisha chanzo (si dalili).", "Fix the cause (not the symptom)."],
      [
        "Ongeza IFNA kwa lookups pale ambapo kukosekana ni kawaida.",
        "Add IFNA to lookups where missing values are normal.",
      ],
    ],
    example: [
      'Ripoti ya wastani wa mauzo kwa kila muuzaji inaonyesha #DIV/0! kwa muuzaji mpya asiye na oda. =IF(C2=0,"-",B2/C2) inaonyesha dashi kwa wasio na oda bila kuficha makosa mengine.',
      'An average-sale-per-rep report shows #DIV/0! for a new rep with no orders. =IF(C2=0,"-",B2/C2) shows a dash for reps without orders without hiding other errors.',
    ],
    mistakes: [
      ["IFERROR kwenye kila fomula.", "IFERROR on every formula."],
      [
        "Kufuta safu zinazotumiwa na fomula nyingine (#REF!).",
        "Deleting rows used by other formulas (#REF!).",
      ],
      ["Kupuuza pembetatu za kijani za onyo.", "Ignoring green warning triangles."],
    ],
    practice: [
      [
        "Tengeneza kila aina ya kosa kwa makusudi na uirekebishe.",
        "Deliberately create each error type and fix it.",
      ],
      ["Tumia Evaluate Formula kwenye nested IF.", "Use Evaluate Formula on a nested IF."],
      [
        "Badilisha IFERROR moja kuwa IFNA na ueleze kwa nini.",
        "Change one IFERROR to IFNA and explain why.",
      ],
    ],
  }),
  "excel-powerquery": deep2({
    about: [
      [
        "Power Query (Data → Get & Transform) huingiza data kutoka faili za Excel, CSV, folda nzima, tovuti, na databases, na kuisafisha kwa hatua zinazorekodiwa (Applied Steps). Mwezi ujao unaweka faili jipya na kubofya Refresh; hatua zote zinarudiwa.",
        "Power Query (Data → Get & Transform) imports data from Excel files, CSV, whole folders, websites and databases, and cleans it with recorded steps (Applied Steps). Next month you drop in a new file and click Refresh; all steps repeat.",
      ],
      [
        "Hatua za kawaida: Remove Columns, Change Type, Trim, Split Column, Replace Values, Filter Rows, Remove Duplicates, Unpivot (kugeuza miezi iliyoko nguzoni kuwa safu), Merge Queries (kama lookup) na Append (kuunganisha majedwali ya miezi).",
        "Common steps: Remove Columns, Change Type, Trim, Split Column, Replace Values, Filter Rows, Remove Duplicates, Unpivot (turn month columns into rows), Merge Queries (like a lookup) and Append (stack monthly tables).",
      ],
      [
        "Power Pivot na Data Model huruhusu mamilioni ya safu na mahusiano kati ya majedwali (Mauzo ↔ Bidhaa ↔ Wateja) bila VLOOKUP, na hesabu za DAX kama =SUM(Sales[Amount]). Power BI inatumia teknolojia hiyo hiyo.",
        "Power Pivot and the Data Model handle millions of rows and relationships between tables (Sales ↔ Products ↔ Customers) without VLOOKUP, with DAX measures like =SUM(Sales[Amount]). Power BI uses the same technology.",
      ],
    ],
    steps: [
      [
        "Data → Get Data → From File → From Folder (folda ya ripoti za kila mwezi).",
        "Data → Get Data → From File → From Folder (monthly reports folder).",
      ],
      ["Combine & Transform.", "Combine & Transform."],
      [
        "Ondoa nguzo zisizohitajika, weka aina za data, Trim maandishi.",
        "Remove unneeded columns, set data types, Trim text.",
      ],
      ["Close & Load kwenye Table.", "Close & Load to a Table."],
      [
        "Ongeza faili jipya kwenye folda na Refresh All.",
        "Add a new file to the folder and Refresh All.",
      ],
    ],
    example: [
      "Kila Jumatatu, mhasibu anapokea CSV 4 kutoka matawi na kutumia saa 2 kunakili, kusafisha na kuunganisha. Kwa Power Query ya folda, anaweka faili kwenye folda na kubofya Refresh: ripoti iko tayari kwa sekunde 20.",
      "Every Monday, an accountant receives 4 CSVs from branches and spends 2 hours copying, cleaning and combining. With a folder Power Query, she saves the files to the folder and clicks Refresh: the report is ready in 20 seconds.",
    ],
    mistakes: [
      [
        "Kubadilisha muundo wa faili za chanzo (majina ya nguzo) na kuvunja query.",
        "Changing source file structure (column names) and breaking the query.",
      ],
      ["Kusafisha kwa mkono baada ya Load.", "Cleaning by hand after Load."],
      [
        "Kuhifadhi njia ya folda ya kompyuta yako tu kwa faili linaloshirikiwa.",
        "Using a local folder path in a shared file.",
      ],
    ],
    practice: [
      ["Unganisha CSV 3 za miezi kwa Append.", "Append 3 monthly CSVs."],
      ["Fanya Unpivot kwenye jedwali la miezi.", "Unpivot a months table."],
      [
        "Unganisha mauzo na orodha ya bidhaa kwa Merge Queries.",
        "Merge sales with a product list.",
      ],
    ],
  }),
  "excel-macros": deep2({
    about: [
      [
        "Macro hurekodi vitendo vyako (Developer → Record Macro) na kuviandika kama msimbo wa VBA. Inafaa kwa kazi zinazojirudia: kupanga ripoti, kuunda PDF za kila tawi, kufuta data ya zamani. Faili lenye macros lazima lihifadhiwe kama .xlsm.",
        "A macro records your actions (Developer → Record Macro) and writes them as VBA code. It suits repetitive work: formatting reports, creating PDFs per branch, clearing old data. Files with macros must be saved as .xlsm.",
      ],
      [
        "Use Relative References wakati wa kurekodi huamua kama macro inafanya kazi kwenye seli zile zile au kuanzia seli iliyochaguliwa. Unaweza kuhariri msimbo kwenye VBA editor (Alt + F11) na kuongeza kitufe (Insert → Shapes → Assign Macro).",
        "Use Relative References while recording decides whether the macro acts on the same cells or relative to the selected cell. You can edit code in the VBA editor (Alt + F11) and attach it to a button (Insert → Shapes → Assign Macro).",
      ],
      [
        "Usalama: macros zinaweza kubeba virusi. Usiwashe macros kwenye faili kutoka kwa watu usiowajua. Excel inazizuia kwa default kwenye faili kutoka internet. Kwa Google Sheets kitu sawa ni Apps Script.",
        "Security: macros can carry malware. Never enable macros in files from unknown senders. Excel blocks them by default in files from the internet. In Google Sheets the equivalent is Apps Script.",
      ],
    ],
    steps: [
      ["Washa Developer tab.", "Enable the Developer tab."],
      ["Record Macro → jina: PangaRipoti → OK.", "Record Macro → name: FormatReport → OK."],
      [
        "Fanya hatua: bold vichwa, format sarafu, AutoFit, Freeze Top Row.",
        "Do the steps: bold headers, currency format, AutoFit, Freeze Top Row.",
      ],
      ["Stop Recording.", "Stop Recording."],
      [
        "Fungua data mpya, Macros → PangaRipoti → Run.",
        "Open new data, Macros → FormatReport → Run.",
      ],
      ["Hifadhi kama .xlsm na ongeza kitufe.", "Save as .xlsm and add a button."],
    ],
    example: [
      'Msimamizi wa ghala hupokea ripoti ya stock kila siku na kutumia dakika 15 kuipanga. Macro iliyorekodiwa mara moja inafanya kila kitu kwa kubofya kitufe "Panga". Kwa mwaka anaokoa takriban saa 60.',
      'A warehouse supervisor receives a daily stock report and spends 15 minutes formatting it. A macro recorded once does everything when he clicks a "Format" button. Over a year he saves about 60 hours.',
    ],
    mistakes: [
      ["Kuhifadhi kama .xlsx na kupoteza macro.", "Saving as .xlsx and losing the macro."],
      ["Kurekodi mibofyo isiyo ya lazima.", "Recording unnecessary clicks."],
      [
        "Kuwasha macros kwenye viambatisho visivyojulikana.",
        "Enabling macros in unknown attachments.",
      ],
    ],
    practice: [
      ["Rekodi macro ya kupanga ripoti.", "Record a report-formatting macro."],
      ["Iunganishe na kitufe.", "Assign it to a button."],
      [
        "Fungua VBA editor na usome msimbo uliorekodiwa.",
        "Open the VBA editor and read the recorded code.",
      ],
    ],
  }),
  "excel-master": deep2({
    about: [
      [
        "Workbook ya kitaalamu imepangwa: sheet ya Maelezo (madhumuni, mwandishi, tarehe), sheet za Ingizo (inputs), Data, Hesabu, na Ripoti/Dashboard. Rangi moja kwa seli za ingizo (mf. bluu hafifu) ili watumiaji wajue wapi wajaze.",
        "A professional workbook is organised: a Notes sheet (purpose, author, date), Inputs, Data, Calculations, and Report/Dashboard sheets. One colour for input cells (e.g. light blue) so users know where to type.",
      ],
      [
        "Ulinzi: Format Cells → Protection → ondoa Locked kwenye seli za ingizo, kisha Review → Protect Sheet. Protect Workbook huzuia kufuta au kuongeza sheets. Kwa siri halisi, File → Info → Encrypt with Password.",
        "Protection: Format Cells → Protection → uncheck Locked on input cells, then Review → Protect Sheet. Protect Workbook stops sheets being deleted or added. For real confidentiality, File → Info → Encrypt with Password.",
      ],
      [
        "Kuchapisha: Page Layout → Print Area, Orientation, Fit to 1 page wide, Print Titles (rudia vichwa kila ukurasa), Header/Footer yenye jina la faili na tarehe. Angalia Page Break Preview kabla ya kuchapisha.",
        "Printing: Page Layout → Print Area, Orientation, Fit to 1 page wide, Print Titles (repeat headings on every page), Header/Footer with file name and date. Check Page Break Preview before printing.",
      ],
    ],
    table: [
      [
        ["Ukaguzi", "Check"],
        ["Vipi", "How"],
      ],
      [
        ["Fomula sahihi", "Formulas correct"],
        ["Jumla za kuhakiki (check totals)", "Check totals"],
      ],
      [
        ["Hakuna makosa", "No errors"],
        ["Go To Special → Formulas → Errors", "Go To Special → Formulas → Errors"],
      ],
      [
        ["Hakuna data iliyofichwa ya siri", "No hidden sensitive data"],
        "File → Info → Inspect Document",
      ],
      [
        ["Inasomeka", "Readable"],
        ["Majina ya sheets, rangi za ingizo", "Sheet names, input colours"],
      ],
      [["Inachapishwa vizuri", "Prints well"], "Page Break Preview"],
    ],
    steps: [
      ["Ongeza sheet ya Maelezo.", "Add a Notes sheet."],
      [
        "Paka seli za ingizo rangi moja na uzifungue (Unlocked).",
        "Colour input cells and unlock them.",
      ],
      ["Protect Sheet kwa nenosiri.", "Protect Sheet with a password."],
      [
        "Weka Print Area, Fit to page na Print Titles.",
        "Set Print Area, Fit to page and Print Titles.",
      ],
      ["Inspect Document na hifadhi nakala ya PDF.", "Inspect Document and save a PDF copy."],
    ],
    example: [
      "Kikokotoo cha bei kinatumwa kwa wauzaji 10. Seli za ingizo ni bluu na zimefunguliwa; fomula zimefungwa; sheet ya Maelezo inaeleza jinsi ya kutumia. Hakuna muuzaji anayeweza kuvunja fomula kwa bahati mbaya.",
      "A price calculator is sent to 10 salespeople. Input cells are blue and unlocked; formulas are locked; a Notes sheet explains how to use it. No salesperson can break a formula by accident.",
    ],
    mistakes: [
      [
        "Kufunga sheet bila kufungua seli za ingizo.",
        "Protecting the sheet without unlocking input cells.",
      ],
      [
        "Kusahau nenosiri la encryption (haliwezi kurejeshwa).",
        "Forgetting the encryption password (it can't be recovered).",
      ],
      ["Kuchapisha kurasa 40 za nguzo moja moja.", "Printing 40 pages of single columns."],
    ],
    practice: [
      ["Linda kikokotoo chako cha ankara.", "Protect your invoice calculator."],
      [
        "Andaa ripoti ichapishwe kwenye ukurasa mmoja kwa upana.",
        "Set a report to print one page wide.",
      ],
      [
        "Kagua workbook yako kwa orodha ya jedwali.",
        "Audit your workbook with the table checklist.",
      ],
    ],
  }),
};
