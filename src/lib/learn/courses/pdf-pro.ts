import { l, type Chapter } from "@/lib/learn/types";

export const pdfIntermediate: Chapter = {
  title: l(
    "Ngazi ya kati: OCR, kubadilisha na kuandaa",
    "Intermediate: OCR, converting and preparing",
  ),
  level: "intermediate",
  lessons: [
    {
      id: "pdf-ocr",
      title: l(
        "OCR, kuhariri maandishi na kubadilisha PDF",
        "OCR, editing text and converting PDFs",
      ),
      minutes: 9,
      intro: l(
        "PDF iliyoscanwa ni picha. OCR inaigeuza kuwa maandishi halisi, kisha unaweza kutafuta, kunakili, kuhariri au kuihamisha kwenda Word na Excel.",
        "A scanned PDF is a picture. OCR turns it into real text so you can search, copy, edit or export it to Word and Excel.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Acrobat: Scan & OCR → Recognize Text → In This File. Chagua lugha sahihi (English; kwa Kiswahili matokeo yanatofautiana).",
              "Acrobat: Scan & OCR → Recognize Text → In This File. Pick the right language.",
            ),
            l(
              "Edit PDF: bofya aya kubadilisha maneno, fonti, au kuhamisha picha.",
              "Edit PDF: click a paragraph to change words, fonts, or move pictures.",
            ),
            l(
              "Export PDF → Microsoft Word (.docx) au Spreadsheet (.xlsx) kwa majedwali.",
              "Export PDF → Microsoft Word (.docx) or Spreadsheet (.xlsx) for tables.",
            ),
            l(
              "Bila Acrobat: fungua PDF kwenye Word (File → Open), au Google Drive → Open with → Google Docs (inafanya OCR).",
              "Without Acrobat: open the PDF in Word (File → Open), or Google Drive → Open with → Google Docs (it runs OCR).",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Ubora wa OCR unategemea scan: 300 dpi, mwanga mzuri, karatasi iliyonyooka. Kagua namba na majina kila mara baada ya OCR.",
            "OCR quality depends on the scan: 300 dpi, good light, a straight page. Always double-check numbers and names after OCR.",
          ),
        },
        {
          k: "warn",
          t: l(
            "Majedwali magumu mara nyingi yanaharibika yakihamishiwa Word. Kwa majedwali tumia Export to Excel, kisha safisha.",
            "Complex tables often break when exported to Word. For tables use Export to Excel, then clean up.",
          ),
        },
      ],
      lab: {
        kind: "pdf",
        task: l(
          "Invoices.pdf ni scan (alama SCAN). Fanya OCR ili maandishi yatafutike, kisha hamisha faili kwenda Excel ili kuchambua ankara.",
          "Invoices.pdf is a scan (SCAN badge). Run OCR so the text becomes searchable, then export the file to Excel to analyse the invoices.",
        ),
        tools: ["ocr", "export"],
        files: [
          {
            name: "Invoices.pdf",
            sizeKb: 3200,
            pages: [
              { id: "i1", title: l("Ankara #101", "Invoice #101"), scanned: true },
              { id: "i2", title: l("Ankara #102", "Invoice #102"), scanned: true },
              { id: "i3", title: l("Ankara #103", "Invoice #103"), scanned: true },
            ],
          },
        ],
        checks: [
          { type: "ocr", label: l("Kurasa zote zimefanyiwa OCR", "Every page has been OCR'd") },
          {
            type: "exported",
            format: "xlsx",
            label: l("Imehamishwa kwenda Excel", "Exported to Excel"),
          },
        ],
        hint: l('Bofya OCR, kisha "Hamisha → Excel".', 'Click OCR, then "Export → Excel".'),
      },
      quiz: [
        {
          q: l(
            "Kwa nini huwezi kutafuta neno ndani ya PDF iliyoscanwa?",
            "Why can't you search a scanned PDF?",
          ),
          options: [
            l("Ina nenosiri", "It has a password"),
            l("Ni picha, haina maandishi halisi", "It's a picture with no real text"),
            l("Ni kubwa mno", "It's too large"),
            l("Ni ya zamani", "It's old"),
          ],
          answer: 1,
          why: l("OCR inahitajika kwanza.", "OCR is needed first."),
        },
        {
          q: l(
            "Jedwali kutoka PDF linahamishwa vizuri zaidi kwenda?",
            "A table from a PDF exports best to?",
          ),
          options: [
            l("Word", "Word"),
            l("Excel", "Excel"),
            l("PowerPoint", "PowerPoint"),
            l("Notepad", "Notepad"),
          ],
          answer: 1,
          why: l("Excel inahifadhi mistari na safu.", "Excel keeps rows and columns."),
        },
        {
          q: l(
            "Azimio (resolution) linalofaa kwa scan ya OCR ni?",
            "A good scan resolution for OCR is?",
          ),
          options: [
            l("72 dpi", "72 dpi"),
            l("300 dpi", "300 dpi"),
            l("10 dpi", "10 dpi"),
            l("Haijalishi", "Doesn't matter"),
          ],
          answer: 1,
          why: l(
            "300 dpi ni kiwango cha kawaida cha nyaraka.",
            "300 dpi is the standard for documents.",
          ),
        },
      ],
    },
    {
      id: "pdf-finish",
      title: l("Watermark, namba za kurasa na bookmarks", "Watermarks, page numbers and bookmarks"),
      minutes: 8,
      intro: l(
        'Kumalizia PDF kitaalamu: alama ya "SIRI" au "RASIMU", namba za kurasa kwa hati zilizounganishwa, na bookmarks za kuruka kwenye sura.',
        'Finishing a PDF professionally: a "CONFIDENTIAL" or "DRAFT" mark, page numbers on merged documents, and bookmarks to jump to chapters.',
      ),
      blocks: [
        {
          k: "table",
          head: [l("Kipengele", "Feature"), l("Acrobat", "Acrobat"), l("Kwa nini", "Why")],
          rows: [
            [
              "Watermark",
              "Edit PDF → Watermark → Add",
              l("Kuonyesha hali (RASIMU) au umiliki", "Show status (DRAFT) or ownership"),
            ],
            [
              l("Header/Footer + namba", "Header/Footer + numbers"),
              "Edit PDF → Header & Footer",
              l(
                "Hati iliyounganishwa ina namba moja inayoendelea",
                "A merged document gets one continuous numbering",
              ),
            ],
            [
              "Bates numbering",
              "Tools → Bates Numbering",
              l(
                "Nyaraka za kisheria: ABC000001, ABC000002…",
                "Legal documents: ABC000001, ABC000002…",
              ),
            ],
            [
              "Bookmarks",
              l("Kidirisha cha Bookmarks → New", "Bookmarks panel → New"),
              l("Kuruka moja kwa moja kwenye sura", "Jump straight to a chapter"),
            ],
            [
              "Links",
              "Edit PDF → Link",
              l("Kubofya kwenda ukurasa au tovuti", "Click to go to a page or website"),
            ],
          ],
        },
        {
          k: "tip",
          t: l(
            'Ukihifadhi PDF kutoka Word ukiwa umetumia Heading styles, chagua Options → "Create bookmarks using Headings". Bookmarks zinajitengeneza zenyewe.',
            'When saving a PDF from Word with Heading styles, choose Options → "Create bookmarks using Headings". Bookmarks are created automatically.',
          ),
        },
      ],
      lab: {
        kind: "pdf",
        task: l(
          'Weka watermark "SIRI" kwenye Report.pdf, washa namba za kurasa, na ongeza bookmark kwenye ukurasa wa Matokeo.',
          'Add a "CONFIDENTIAL" watermark to Report.pdf, turn on page numbers, and add a bookmark on the Results page.',
        ),
        tools: ["watermark", "pageNumbers", "bookmark"],
        files: [
          {
            name: "Report.pdf",
            sizeKb: 980,
            pages: [
              { id: "r1", title: l("Jalada", "Cover") },
              { id: "r2", title: l("Utangulizi", "Introduction") },
              { id: "r3", title: l("Matokeo", "Results") },
              { id: "r4", title: l("Hitimisho", "Conclusion") },
            ],
          },
        ],
        checks: [
          { type: "watermark", text: "", label: l("Watermark imewekwa", "A watermark is applied") },
          { type: "pageNumbers", label: l("Namba za kurasa zimewashwa", "Page numbers are on") },
          {
            type: "bookmark",
            id: "r3",
            label: l("Ukurasa wa Matokeo una bookmark", "The Results page has a bookmark"),
          },
        ],
        hint: l(
          "Watermark → andika SIRI → Hifadhi. Namba za kurasa. Chagua ukurasa wa 3 → Bookmark → andika Matokeo → Hifadhi.",
          "Watermark → type CONFIDENTIAL → Save. Page numbers. Select page 3 → Bookmark → type Results → Save.",
        ),
      },
      quiz: [
        {
          q: l(
            "Namba za kurasa za kisheria kama ABC000123 zinaitwa?",
            "Legal page numbers like ABC000123 are called?",
          ),
          options: [
            l("Bookmarks", "Bookmarks"),
            l("Bates numbering", "Bates numbering"),
            l("Watermark", "Watermark"),
            l("OCR", "OCR"),
          ],
          answer: 1,
          why: l(
            "Bates numbering inatambulisha kila ukurasa kwa namba ya kipekee.",
            "Bates numbering gives every page a unique ID.",
          ),
        },
        {
          q: l(
            "Njia rahisi ya kupata bookmarks kutoka Word ni?",
            "The easy way to get bookmarks from Word is?",
          ),
          options: [
            l("Kuziandika kwa mkono", "Type them by hand"),
            l(
              'Kutumia Headings na "Create bookmarks using Headings"',
              'Use Headings and "Create bookmarks using Headings"',
            ),
            l("Kuprint", "Printing"),
            l("Haziwezekani", "Impossible"),
          ],
          answer: 1,
          why: l("Headings zinakuwa bookmarks za PDF.", "Headings become PDF bookmarks."),
        },
        {
          q: l(
            'Watermark ya "RASIMU" inaonyesha nini?',
            'What does a "DRAFT" watermark tell readers?',
          ),
          options: [
            l("Hati imekamilika", "The document is final"),
            l("Hati bado si ya mwisho", "The document is not final"),
            l("Ni ya siri", "It's secret"),
            l("Imelipwa", "It's paid"),
          ],
          answer: 1,
          why: l(
            "Inazuia toleo la rasimu kuchukuliwa kama la mwisho.",
            "It stops a draft being mistaken for the final version.",
          ),
        },
      ],
    },
    {
      id: "pdf-forms-create",
      title: l("Kutengeneza fomu za PDF zinazojazwa", "Creating fillable PDF forms"),
      minutes: 8,
      intro: l(
        "Fomu ya PDF inayojazwa inamwezesha mtu kuandika kwenye kompyuta badala ya kuchapisha. Acrobat inatambua visanduku vingi yenyewe.",
        "A fillable PDF form lets people type on screen instead of printing. Acrobat detects most fields automatically.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l(
              "Tengeneza fomu Word kwanza (mistari ____ na visanduku ☐), hifadhi kama PDF.",
              "Design the form in Word first (lines ____ and boxes ☐), save as PDF.",
            ),
            l(
              "Acrobat: Prepare Form → Start. Inaweka text fields na check boxes yenyewe.",
              "Acrobat: Prepare Form → Start. It adds text fields and check boxes automatically.",
            ),
            l(
              "Rekebisha: badilisha majina ya fields (Jina, Simu), weka Required, Format (Number, Date, Email).",
              "Adjust: rename fields (Name, Phone), set Required, Format (Number, Date, Email).",
            ),
            l(
              'Ongeza Dropdown, Radio buttons, Signature field, na kitufe cha "Submit" au "Print".',
              'Add Dropdowns, Radio buttons, a Signature field, and a "Submit" or "Print" button.',
            ),
            l(
              "Calculate: sehemu ya jumla inaweza kujumlisha fields nyingine (mf. Bei × Idadi).",
              "Calculate: a total field can add other fields (e.g. Price × Quantity).",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Kama unahitaji majibu ya watu wengi yaingie kwenye jedwali moja kwa moja, Google Forms au Microsoft Forms ni bora kuliko fomu ya PDF.",
            "If you need many people's answers to land in one table automatically, Google Forms or Microsoft Forms beats a PDF form.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Kipengele cha Acrobat kinachogundua visanduku vya fomu ni?",
            "The Acrobat feature that detects form fields is?",
          ),
          options: [
            l("Prepare Form", "Prepare Form"),
            l("Combine Files", "Combine Files"),
            l("Redact", "Redact"),
            l("Compress", "Compress"),
          ],
          answer: 0,
          why: l("Prepare Form → Start.", "Prepare Form → Start."),
        },
        {
          q: l(
            "Kuhakikisha sehemu ya barua pepe inajazwa kwa usahihi unaweka?",
            "To make sure an email field is filled correctly you set?",
          ),
          options: [
            l("Rangi", "A colour"),
            l("Format/validation ya Email na Required", "Email format/validation and Required"),
            l("Watermark", "A watermark"),
            l("Bookmark", "A bookmark"),
          ],
          answer: 1,
          why: l("Properties → Format na Options.", "Properties → Format and Options."),
        },
        {
          q: l(
            "Kukusanya majibu ya wanafunzi 300 kwenye jedwali moja ni bora kutumia?",
            "To collect 300 students' answers into one table it's better to use?",
          ),
          options: [
            l("Fomu ya PDF", "A PDF form"),
            l("Google Forms / Microsoft Forms", "Google Forms / Microsoft Forms"),
            l("Barua pepe 300", "300 emails"),
            l("Karatasi", "Paper"),
          ],
          answer: 1,
          why: l(
            "Majibu yanaingia kwenye Sheet/Excel yenyewe.",
            "Answers flow into a Sheet/Excel automatically.",
          ),
        },
      ],
    },
  ],
};

export const pdfAdvanced: Chapter = {
  title: l(
    "Ngazi ya juu: usalama, kumbukumbu na mifumo ya nyaraka",
    "Advanced: security, archiving and document systems",
  ),
  level: "advanced",
  lessons: [
    {
      id: "pdf-security",
      title: l(
        "Sahihi za kidijitali, vyeti na usalama wa PDF",
        "Digital signatures, certificates and PDF security",
      ),
      minutes: 10,
      intro: l(
        "Sahihi ya kidijitali (digital signature) inathibitisha nani amesaini na kwamba hati haijabadilishwa baadaye. Ni zaidi ya picha ya sahihi.",
        "A digital signature proves who signed and that the document hasn't changed since. It is much more than a picture of a signature.",
      ),
      blocks: [
        {
          k: "table",
          head: [
            l("Aina", "Type"),
            l("Inathibitisha nini", "What it proves"),
            l("Mfano", "Example"),
          ],
          rows: [
            [
              l("Sahihi ya picha / e-signature rahisi", "Image / simple e-signature"),
              l("Nia ya kusaini tu", "Only intent to sign"),
              l("Fill & Sign", "Fill & Sign"),
            ],
            [
              l("Huduma ya e-signature", "E-signature service"),
              l(
                "Barua pepe, muda, IP, historia (audit trail)",
                "Email, time, IP, history (audit trail)",
              ),
              "DocuSign, Adobe Acrobat Sign",
            ],
            [
              l("Digital signature (cheti)", "Digital signature (certificate)"),
              l(
                "Utambulisho kwa cheti + hati haijabadilishwa",
                "Identity via certificate + document unchanged",
              ),
              l(
                "Cheti kutoka mamlaka ya vyeti (CA)",
                "Certificate from a certificate authority (CA)",
              ),
            ],
          ],
        },
        {
          k: "list",
          items: [
            l(
              'Ukibadilisha hati baada ya digital signature, Acrobat inaonyesha onyo: "Document has been modified".',
              'If a digitally signed document is changed, Acrobat warns: "Document has been modified".',
            ),
            l(
              "Signature Panel inaonyesha nani alisaini, lini, na kama cheti kinaaminika.",
              "The Signature Panel shows who signed, when, and whether the certificate is trusted.",
            ),
            l(
              "Permissions password inazuia kuchapisha/kunakili; Open password inazuia kufungua. Zote zinaweza kutumika pamoja.",
              "A permissions password blocks printing/copying; an open password blocks opening. Both can be used together.",
            ),
            l(
              "Sanitize Document (Acrobat Pro) inaondoa metadata, maandishi yaliyofichwa na viambatisho kabla ya kuchapisha hadharani.",
              "Sanitize Document (Acrobat Pro) removes metadata, hidden text and attachments before publishing.",
            ),
          ],
        },
        {
          k: "warn",
          t: l(
            "Usikubali kusaini hati iliyotumwa kupitia kiungo cha ajabu kinachouliza nenosiri lako la barua pepe. Huduma halali za e-signature hazikuombi nenosiri la barua pepe.",
            "Never sign through a strange link that asks for your email password. Genuine e-signature services never ask for your email password.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Faida kuu ya digital signature yenye cheti ni?",
            "The main benefit of a certificate-based digital signature is?",
          ),
          options: [
            l("Inaonekana nzuri", "It looks nice"),
            l(
              "Inathibitisha utambulisho na kwamba hati haijabadilishwa",
              "It proves identity and that the document is unchanged",
            ),
            l("Inabana faili", "It compresses the file"),
            l("Inatafsiri", "It translates"),
          ],
          answer: 1,
          why: l("Mabadiliko yoyote yanavunja uthibitisho.", "Any change breaks the validation."),
        },
        {
          q: l(
            "Kuondoa metadata na maandishi yaliyofichwa kabla ya kuchapisha hadharani unatumia?",
            "To remove metadata and hidden text before publishing you use?",
          ),
          options: [
            l("Sanitize Document", "Sanitize Document"),
            l("Watermark", "Watermark"),
            l("OCR", "OCR"),
            l("Merge", "Merge"),
          ],
          answer: 0,
          why: l("Inasafisha taarifa zisizoonekana.", "It cleans invisible information."),
        },
        {
          q: l(
            'Kiungo kinakuomba nenosiri la barua pepe ili "usaini mkataba". Ni nini?',
            'A link asks for your email password to "sign a contract". What is it?',
          ),
          options: [
            l("Huduma halali", "A real service"),
            l("Inawezekana ni ulaghai (phishing)", "Likely phishing"),
            l("Ni lazima", "Required"),
            l("Ni OCR", "OCR"),
          ],
          answer: 1,
          why: l(
            "Huduma halali hazihitaji nenosiri lako la barua pepe.",
            "Genuine services don't need your email password.",
          ),
        },
      ],
    },
    {
      id: "pdf-archive",
      title: l(
        "PDF/A, accessibility na kubana kwa matumizi tofauti",
        "PDF/A, accessibility and optimising for each use",
      ),
      minutes: 9,
      intro: l(
        "PDF ya kuhifadhi kwa miaka 20, ya kusomwa na screen reader, ya kuchapishwa kiwandani, na ya kutumwa WhatsApp, kila moja inahitaji mipangilio yake.",
        "A PDF kept for 20 years, read by a screen reader, sent to a print shop, or shared on WhatsApp: each needs its own settings.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Lengo", "Goal"), l("Muundo / mpangilio", "Format / setting")],
          rows: [
            [
              l("Kumbukumbu za muda mrefu", "Long-term archive"),
              l(
                "PDF/A (fonti zimo ndani, hakuna viungo vya nje)",
                "PDF/A (fonts embedded, no external links)",
              ),
            ],
            [
              l("Uchapishaji wa kitaalamu", "Professional printing"),
              l(
                "PDF/X, picha 300 dpi, CMYK, bleed 3 mm",
                "PDF/X, 300 dpi images, CMYK, 3 mm bleed",
              ),
            ],
            [
              l("Barua pepe / WhatsApp", "Email / WhatsApp"),
              l(
                "Compress / Reduce File Size, picha ~150 dpi",
                "Compress / Reduce File Size, images ~150 dpi",
              ),
            ],
            [
              l("Wasioona / screen readers", "Screen readers"),
              l(
                "Tagged PDF, reading order, Alt Text, lugha ya hati",
                "Tagged PDF, reading order, Alt Text, document language",
              ),
            ],
          ],
        },
        {
          k: "list",
          items: [
            l(
              "Acrobat: Accessibility → Full Check inaonyesha matatizo; Autotag Document inaongeza tags.",
              "Acrobat: Accessibility → Full Check lists problems; Autotag Document adds tags.",
            ),
            l(
              'Kutoka Word: File → Save As → PDF → Options → "ISO 19005-1 compliant (PDF/A)" na "Document structure tags for accessibility".',
              'From Word: File → Save As → PDF → Options → "ISO 19005-1 compliant (PDF/A)" and "Document structure tags for accessibility".',
            ),
            l(
              "Action Wizard (Acrobat Pro): rudia hatua zile zile kwa faili 100 (mf. watermark + compress + PDF/A).",
              "Action Wizard (Acrobat Pro): repeat the same steps on 100 files (e.g. watermark + compress + PDF/A).",
            ),
          ],
        },
      ],
      lab: {
        kind: "pdf",
        task: l(
          "Thesis.pdf itahifadhiwa kwenye maktaba ya chuo kwa miaka mingi. Weka bookmark kwenye ukurasa wa Sura 1, kisha hamisha kama PDF/A.",
          "Thesis.pdf will be stored in the college library for years. Add a bookmark on the Chapter 1 page, then export it as PDF/A.",
        ),
        tools: ["bookmark", "export"],
        files: [
          {
            name: "Thesis.pdf",
            sizeKb: 4200,
            pages: [
              { id: "t1", title: l("Jalada", "Cover") },
              { id: "t2", title: l("Muhtasari", "Abstract") },
              { id: "t3", title: l("Sura 1: Utangulizi", "Chapter 1: Introduction") },
              { id: "t4", title: l("Sura 2: Mbinu", "Chapter 2: Method") },
            ],
          },
        ],
        checks: [
          {
            type: "bookmark",
            id: "t3",
            label: l("Sura 1 ina bookmark", "Chapter 1 has a bookmark"),
          },
          {
            type: "exported",
            format: "pdfa",
            label: l("Imehifadhiwa kama PDF/A", "Saved as PDF/A"),
          },
        ],
        hint: l(
          "Chagua ukurasa wa 3 → Bookmark → Hifadhi. Kisha bofya PDF/A.",
          "Select page 3 → Bookmark → Save. Then click PDF/A.",
        ),
      },
      quiz: [
        {
          q: l(
            "Muundo wa PDF wa kumbukumbu za muda mrefu ni?",
            "The PDF format for long-term archiving is?",
          ),
          options: [l("PDF/X", "PDF/X"), l("PDF/A", "PDF/A"), l("PDF/E", "PDF/E"), l("XPS", "XPS")],
          answer: 1,
          why: l("A = Archive.", "A = Archive."),
        },
        {
          q: l(
            "PDF inayosomeka vizuri na screen reader inahitaji?",
            "A PDF that works with screen readers needs?",
          ),
          options: [
            l("Picha kubwa", "Big pictures"),
            l("Tags, reading order na Alt Text", "Tags, reading order and Alt Text"),
            l("Nenosiri", "A password"),
            l("Watermark", "A watermark"),
          ],
          answer: 1,
          why: l("Hizi zinaeleza muundo wa hati.", "These describe the document's structure."),
        },
        {
          q: l(
            "Kurudia hatua zile zile kwa faili 100 unatumia?",
            "To repeat the same steps on 100 files you use?",
          ),
          options: [
            l("Action Wizard", "Action Wizard"),
            l("OCR", "OCR"),
            l("Print", "Print"),
            l("Bookmarks", "Bookmarks"),
          ],
          answer: 0,
          why: l("Batch processing ndani ya Acrobat Pro.", "Batch processing inside Acrobat Pro."),
        },
      ],
    },
    {
      id: "pdf-dms",
      title: l(
        "Mfumo wa kusimamia nyaraka za kidijitali",
        "Running a digital document management system",
      ),
      minutes: 10,
      intro: l(
        "Ofisi isiyo na karatasi inahitaji zaidi ya PDF: majina ya faili yanayoeleweka, folda zenye mpangilio, matoleo, ruhusa na nakala rudufu (backups).",
        "A paperless office needs more than PDFs: clear file names, organised folders, versions, permissions and backups.",
      ),
      blocks: [
        { k: "h", t: l("Kanuni ya majina ya faili", "File naming convention") },
        {
          k: "code",
          code: "2026-12-15_Mkataba_ABC-Ltd_v02_SIGNED.pdf",
          t: l("TAREHE_Aina_Mhusika_Toleo_Hali", "DATE_Type_Party_Version_Status"),
        },
        {
          k: "list",
          items: [
            l(
              "Tarehe kwanza kwa mtindo YYYY-MM-DD ili faili zijipange kwa mpangilio wa muda.",
              "Date first as YYYY-MM-DD so files sort in time order.",
            ),
            l(
              'Usitumie nafasi wala alama kama / \\ : * ? " < > |. Tumia _ au -.',
              'Avoid spaces and symbols like / \\ : * ? " < > |. Use _ or -.',
            ),
            l(
              "Toleo v01, v02… na neno FINAL au SIGNED kwa toleo la mwisho tu.",
              "Versions v01, v02… and FINAL or SIGNED only on the last one.",
            ),
          ],
        },
        { k: "h", t: l("Muundo wa folda", "Folder structure") },
        {
          k: "code",
          code: "SwiftTech/\n  01_Fedha/ 2026/ Ankara/ Risiti/\n  02_Wateja/ ABC-Ltd/ Mikataba/ Barua/\n  03_Wafanyakazi/ (siri: ruhusa ndogo)\n  04_Miradi/ Robot-Car/\n  99_Archive/",
        },
        {
          k: "list",
          items: [
            l(
              "Kanuni ya 3-2-1 ya backup: nakala 3, kwenye aina 2 za hifadhi, 1 nje ya ofisi (cloud).",
              "The 3-2-1 backup rule: 3 copies, on 2 kinds of storage, 1 off-site (cloud).",
            ),
            l(
              "Ruhusa kwa kundi (Fedha, HR), si kwa mtu mmoja mmoja.",
              "Permissions by group (Finance, HR), not person by person.",
            ),
            l(
              "Sera ya kuhifadhi: mf. ankara miaka 5, kisha kuhamishia Archive au kufuta kwa usalama.",
              "A retention policy: e.g. keep invoices 5 years, then archive or securely delete.",
            ),
            l(
              "Scan siku ile ile, OCR, jina sahihi, hifadhi, kisha karatasi kwenye sanduku lenye namba.",
              "Scan the same day, OCR, name it right, file it, then box the paper with a number.",
            ),
          ],
        },
      ],
      quiz: [
        {
          q: l(
            "Kwa nini tarehe ianze na mwaka (2026-12-15)?",
            "Why start dates with the year (2026-12-15)?",
          ),
          options: [
            l("Ni ndefu", "It's longer"),
            l("Faili zinajipanga kwa mpangilio wa muda", "Files sort chronologically"),
            l("Windows inahitaji", "Windows requires it"),
            l("Hakuna sababu", "No reason"),
          ],
          answer: 1,
          why: l("Mpangilio wa herufi = mpangilio wa muda.", "Alphabetical order = time order."),
        },
        {
          q: l("Kanuni ya 3-2-1 inahusu?", "The 3-2-1 rule is about?"),
          options: [
            l("Majina ya faili", "File names"),
            l("Backups", "Backups"),
            l("Kurasa", "Pages"),
            l("Nenosiri", "Passwords"),
          ],
          answer: 1,
          why: l("Nakala 3, aina 2, 1 nje ya ofisi.", "3 copies, 2 media, 1 off-site."),
        },
        {
          q: l("Jina bora la faili ni?", "The best file name is?"),
          options: [
            l("scan 5 final FINAL.pdf", "scan 5 final FINAL.pdf"),
            l("2026-12-15_Ankara_ABC-Ltd_v01.pdf", "2026-12-15_Invoice_ABC-Ltd_v01.pdf"),
            l("Document1.pdf", "Document1.pdf"),
            l("ankara/abc?.pdf", "invoice/abc?.pdf"),
          ],
          answer: 1,
          why: l(
            "Inaeleza tarehe, aina, mhusika na toleo.",
            "It states date, type, party and version.",
          ),
        },
      ],
    },
  ],
};
