import { deep2 } from "@/lib/learn/deep2";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "pdf-what": deep2({
    about: [
      [
        "PDF ilianzishwa na Adobe mwaka 1993 na sasa ni kiwango cha kimataifa (ISO 32000). Faili la PDF linabeba fonti, picha na mpangilio wake ndani yake, ndiyo maana linaonekana sawa kila mahali, na ni vigumu kulibadilisha kwa bahati mbaya.",
        "PDF was created by Adobe in 1993 and is now an international standard (ISO 32000). A PDF file carries its fonts, images and layout inside it, which is why it looks the same everywhere and is hard to change by accident.",
      ],
      [
        "Kuna aina mbili kuu: PDF ya kidijitali (iliyotengenezwa kutoka Word, Excel, tovuti) yenye maandishi halisi unayoweza kutafuta na kunakili; na PDF iliyoskaniwa ambayo ni picha za kurasa, hivyo haitafutiki mpaka ufanye OCR. Jaribu Ctrl + F: kama neno halipatikani, huenda ni skani.",
        "There are two main kinds: digital PDFs (made from Word, Excel, websites) with real text you can search and copy; and scanned PDFs that are images of pages, so they aren't searchable until you run OCR. Try Ctrl + F: if a word can't be found, it's probably a scan.",
      ],
      [
        "Programu za kusoma na kuhariri: Adobe Acrobat Reader (bure: kusoma, kujaza, kusaini, comments), Acrobat Pro (kulipia: kuhariri, OCR, kulinda, kulinganisha), browser (Chrome/Edge husoma na kujaza), na zana za bure kama PDF24, LibreOffice Draw, Okular na PDF Arranger (Ubuntu).",
        "Reading and editing tools: Adobe Acrobat Reader (free: read, fill, sign, comment), Acrobat Pro (paid: edit, OCR, protect, compare), browsers (Chrome/Edge read and fill), and free tools like PDF24, LibreOffice Draw, Okular and PDF Arranger (Ubuntu).",
      ],
    ],
    table: [
      [
        ["Tumia PDF kwa", "Use PDF for"],
        ["Tumia faili asili kwa", "Use the original file for"],
      ],
      [
        ["CV na barua za maombi", "CVs and application letters"],
        ["Hati inayohaririwa na timu", "Documents the team is editing"],
      ],
      [
        ["Ankara na risiti", "Invoices and receipts"],
        ["Data ya kuchambua (Excel)", "Data to analyse (Excel)"],
      ],
      [
        ["Fomu za kujaza", "Forms to fill"],
        ["Wasilisho la kuwasilisha live", "A deck you present live"],
      ],
      [
        ["Kuhifadhi kumbukumbu", "Archiving records"],
        ["Rasimu zinazobadilika", "Changing drafts"],
      ],
    ],
    steps: [
      [
        "Fungua PDF kwenye browser au Acrobat Reader.",
        "Open a PDF in a browser or Acrobat Reader.",
      ],
      [
        "Bonyeza Ctrl + F kutafuta neno kujua kama ni la kidijitali.",
        "Press Ctrl + F to search a word and see if it's digital.",
      ],
      [
        "Angalia File → Properties: ukubwa, idadi ya kurasa, toleo la PDF, fonti.",
        "Check File → Properties: size, pages, PDF version, fonts.",
      ],
      ["Tumia Thumbnails kuona kurasa zote.", "Use Thumbnails to see all pages."],
      ["Jaribu kunakili maandishi kwenda Word.", "Try copying text into Word."],
    ],
    example: [
      "Mwombaji wa kazi anatuma CV kama .docx; kwenye kompyuta ya HR fonti inabadilika na ukurasa wa pili unakuwa na mstari mmoja tu. Akiituma kama PDF, inaonekana kama alivyoipanga, na HR wanaweza kutafuta ujuzi wake kwa Ctrl + F.",
      "A job applicant sends a CV as .docx; on HR's computer the font changes and page two has a single line. Sent as a PDF, it looks exactly as designed, and HR can search for skills with Ctrl + F.",
    ],
    mistakes: [
      [
        "Kutuma hati za kuhaririwa kama PDF kwa timu.",
        "Sending documents to be edited as PDF to a team.",
      ],
      [
        "Kudhani PDF haiwezi kubadilishwa (inaweza; tumia saini za kidijitali kwa uhakika).",
        "Assuming PDFs can't be altered (they can; use digital signatures for trust).",
      ],
      [
        "Kuskani hati za kidijitali badala ya kuzihifadhi moja kwa moja kama PDF.",
        "Scanning digital documents instead of saving them directly as PDF.",
      ],
    ],
    practice: [
      [
        "Linganisha PDF ya kidijitali na ya skani kwa Ctrl + F.",
        "Compare a digital and a scanned PDF with Ctrl + F.",
      ],
      [
        "Sakinisha msomaji wa PDF wa bure na ujaribu comments.",
        "Install a free PDF reader and try comments.",
      ],
      ["Angalia Properties ya PDF 3 tofauti.", "Check the Properties of 3 different PDFs."],
    ],
  }),
  "pdf-create": deep2({
    about: [
      [
        "Njia rahisi: File → Save As → PDF (Word, Excel, PowerPoint, LibreOffice), au Print → Microsoft Print to PDF / Save as PDF (kutoka programu yoyote, ikiwemo browser). Kwenye simu, Print → Save as PDF, au programu za skani kama Microsoft Lens, Adobe Scan na Google Drive scan.",
        "The easy ways: File → Save As → PDF (Word, Excel, PowerPoint, LibreOffice), or Print → Microsoft Print to PDF / Save as PDF (from any app, including browsers). On phones, Print → Save as PDF, or scanner apps like Microsoft Lens, Adobe Scan and Google Drive scan.",
      ],
      [
        "Save As PDF kutoka Word ni bora kuliko Print to PDF kwa sababu inahifadhi links, bookmarks kutoka headings (Options → Create bookmarks using Headings) na maandishi yanayofikika (accessibility tags). Kwenye Excel, chagua Print Area na Fit to page kwanza ili jedwali lisigawanyike vibaya.",
        "Save As PDF from Word is better than Print to PDF because it keeps links, bookmarks from headings (Options → Create bookmarks using Headings) and accessible text (tags). In Excel, set the Print Area and Fit to page first so tables don't split badly.",
      ],
      [
        "Unapoiskani hati kwa simu: weka karatasi kwenye uso mweusi wenye mwanga mzuri, shikilia simu sambamba na karatasi, acha programu ikate kingo, chagua mode ya Document (nyeusi na nyeupe), na hifadhi kurasa zote kwenye PDF moja.",
        "When scanning with a phone: put the paper on a dark surface in good light, hold the phone parallel to the page, let the app crop the edges, choose Document mode (black and white), and save all pages in one PDF.",
      ],
    ],
    steps: [
      [
        "Word: File → Save As → PDF → Options → Create bookmarks using Headings.",
        "Word: File → Save As → PDF → Options → Create bookmarks using Headings.",
      ],
      [
        "Excel: weka Print Area → Fit to 1 page wide → Save As PDF.",
        "Excel: set Print Area → Fit to 1 page wide → Save As PDF.",
      ],
      [
        "Browser: Ctrl + P → Save as PDF kwa ukurasa wa tovuti.",
        "Browser: Ctrl + P → Save as PDF for a web page.",
      ],
      [
        "Simu: Adobe Scan/Lens → piga picha kurasa → Save PDF.",
        "Phone: Adobe Scan/Lens → capture pages → Save PDF.",
      ],
      ["Fungua PDF kuhakiki kabla ya kutuma.", "Open the PDF to check before sending."],
    ],
    example: [
      "Mwanafunzi anahitaji kuwasilisha cheti cha kidato cha nne na kitambulisho kwenye mfumo wa udahili. Kwa Adobe Scan anaskani vyote viwili kwenye mwanga wa dirisha, programu inakata kingo na kunyoosha, na anapata PDF safi ya kurasa 2 yenye MB 0.6.",
      "A student must upload a Form Four certificate and ID to an admissions portal. With Adobe Scan she scans both by a window, the app crops and straightens them, and she gets a clean 2-page, 0.6 MB PDF.",
    ],
    mistakes: [
      ["Picha za skrini (screenshots) badala ya PDF.", "Screenshots instead of a PDF."],
      ["Skani zenye vivuli, zilizopinda au giza.", "Scans with shadows, skew or darkness."],
      [
        "Kila ukurasa kama PDF tofauti badala ya faili moja.",
        "Each page as a separate PDF instead of one file.",
      ],
    ],
    practice: [
      [
        "Hifadhi ripoti ya Word kama PDF yenye bookmarks.",
        "Save a Word report as a PDF with bookmarks.",
      ],
      ["Skani hati ya kurasa 3 kwa simu.", "Scan a 3-page document with your phone."],
      ["Hifadhi ukurasa wa tovuti kama PDF.", "Save a web page as PDF."],
    ],
  }),
  "pdf-organize": deep2({
    about: [
      [
        "Organize Pages (Acrobat) au zana za bure (PDF24 Organize, ILovePDF, PDF Arranger) zinaonyesha kurasa kama picha ndogo. Unaweza kuzungusha (rotate), kufuta, kusogeza kwa kuburuta, kuingiza kurasa kutoka faili jingine, na kubadilisha ukurasa (replace).",
        "Organize Pages (Acrobat) or free tools (PDF24 Organize, ILovePDF, PDF Arranger) show pages as thumbnails. You can rotate, delete, drag to reorder, insert pages from another file, and replace a page.",
      ],
      [
        "Kuzungusha kwenye msomaji (View → Rotate) hubadilisha muonekano wako tu; ili kuhifadhi kudumu tumia Organize → Rotate kisha Save. Kwa skani zilizopinda kidogo, tumia zana ya Enhance Scans / Deskew.",
        "Rotating in a viewer (View → Rotate) only changes your view; to save it permanently use Organize → Rotate then Save. For slightly tilted scans, use Enhance Scans / Deskew.",
      ],
    ],
    steps: [
      ["Fungua PDF kwenye Organize Pages.", "Open the PDF in Organize Pages."],
      ["Zungusha kurasa zilizogeuka.", "Rotate upside-down pages."],
      ["Futa kurasa tupu.", "Delete blank pages."],
      ["Buruta kurasa kwenye mpangilio sahihi.", "Drag pages into the right order."],
      ["Save As kwa jina jipya.", "Save As with a new name."],
    ],
    example: [
      "Ripoti ya kurasa 24 iliskaniwa na ukurasa 7 umegeuka, kurasa 2 ni tupu, na ukurasa 15 uko kabla ya 14. Ndani ya dakika 2 kwenye Organize Pages, ripoti inakuwa ya kurasa 22 zilizopangwa sawa.",
      "A 24-page report was scanned with page 7 upside down, 2 blank pages, and page 15 before 14. In 2 minutes in Organize Pages, it becomes 22 correctly ordered pages.",
    ],
    mistakes: [
      ["Kuzungusha kwenye view tu bila kuhifadhi.", "Rotating the view only without saving."],
      ["Kuhifadhi juu ya faili la asili bila nakala.", "Overwriting the original without a copy."],
      ["Kuacha kurasa tupu za skani.", "Leaving blank scanned pages."],
    ],
    practice: [
      ["Panga upya PDF ya kurasa 10 iliyochanganyika.", "Reorder a shuffled 10-page PDF."],
      ["Ingiza ukurasa kutoka PDF nyingine.", "Insert a page from another PDF."],
      ["Badilisha ukurasa wenye kosa kwa toleo jipya.", "Replace a wrong page with a new version."],
    ],
  }),
  "pdf-merge-split": deep2({
    about: [
      [
        "Merge (Combine Files) huunganisha PDF kadhaa (na hata picha au Word) kuwa faili moja kwa mpangilio unaochagua. Split au Extract Pages hutoa kurasa fulani au hugawanya faili kwa idadi ya kurasa, ukubwa, au bookmarks.",
        "Merge (Combine Files) joins several PDFs (even images or Word files) into one, in the order you choose. Split or Extract Pages pulls out certain pages or divides a file by page count, size, or bookmarks.",
      ],
      [
        'Kwa maombi ya kazi, mpangilio wa kawaida ni: barua ya maombi, CV, kisha vyeti kuanzia kipya hadi cha zamani, kisha kitambulisho. Jina la faili liwe wazi: "Asha-Mwakyusa-Maombi-Technician.pdf".',
        'For job applications, a typical order is: cover letter, CV, then certificates from newest to oldest, then ID. Make the file name clear: "Asha-Mwakyusa-Application-Technician.pdf".',
      ],
      [
        "Kwenye Ubuntu, unaweza kutumia PDF Arranger (programu ya picha) au amri: qpdf --empty --pages barua.pdf cv.pdf vyeti.pdf -- maombi.pdf. Kwenye simu, programu kama Adobe Acrobat au PDF24 zinaweza ku-merge.",
        "On Ubuntu you can use PDF Arranger (graphical) or a command: qpdf --empty --pages letter.pdf cv.pdf certs.pdf -- application.pdf. On phones, apps like Adobe Acrobat or PDF24 can merge.",
      ],
    ],
    steps: [
      ["Kusanya PDF zote kwenye folda moja.", "Collect all PDFs in one folder."],
      [
        "Fungua zana ya Merge/Combine na ongeza faili.",
        "Open the Merge/Combine tool and add files.",
      ],
      ["Buruta kwa mpangilio sahihi.", "Drag into the correct order."],
      ["Merge na hifadhi kwa jina la wazi.", "Merge and save with a clear name."],
      [
        "Kagua idadi ya kurasa na ukubwa (punguza kama ni zaidi ya kikomo).",
        "Check page count and size (compress if above the limit).",
      ],
    ],
    example: [
      'Tangazo la ajira linataka "PDF moja isiyozidi MB 2". Mwombaji anaunganisha barua, CV na vyeti 4 (MB 7.8 jumla), kisha anatumia Compress na kupata MB 1.6. Faili linapakiwa bila tatizo.',
      'A job advert asks for "one PDF not exceeding 2 MB". The applicant merges a letter, CV and 4 certificates (7.8 MB total), then compresses to 1.6 MB. The upload succeeds.',
    ],
    mistakes: [
      [
        "Kutuma viambatisho 8 tofauti badala ya PDF moja.",
        "Sending 8 separate attachments instead of one PDF.",
      ],
      ["Mpangilio usio wa kimantiki.", "Illogical order."],
      ['Majina ya faili kama "scan001.pdf".', 'File names like "scan001.pdf".'],
    ],
    practice: [
      ["Unganisha faili 4 za maombi ya kazi.", "Merge 4 job-application files."],
      [
        "Toa kurasa 3–5 kutoka ripoti kuwa PDF mpya.",
        "Extract pages 3–5 from a report into a new PDF.",
      ],
      [
        "Gawanya PDF ya kurasa 20 kuwa faili za kurasa 5.",
        "Split a 20-page PDF into 5-page files.",
      ],
    ],
  }),
  "pdf-sign": deep2({
    about: [
      [
        "Fill & Sign (Acrobat Reader bure) inakuwezesha kuandika juu ya PDF yoyote, hata isiyo na visanduku: bofya mahali, andika, rekebisha ukubwa. Alama za tiki, X na tarehe zipo kwenye toolbar. Fomu zenye visanduku (fillable) hujazwa moja kwa moja kwa kubofya.",
        "Fill & Sign (free Acrobat Reader) lets you type on any PDF, even without fields: click a spot, type, adjust size. Tick, cross and date marks are in the toolbar. Forms with fields (fillable) are filled directly by clicking them.",
      ],
      [
        "Saini ya picha (electronic signature): chora kwa kipanya/kidole, andika, au pakia picha ya saini yako (iandike kwa kalamu nyeusi kwenye karatasi nyeupe, ipige picha, iondolee mandharinyuma). Hii inakubalika kwa hati nyingi za kila siku, lakini si uthibitisho mkali wa utambulisho.",
        "An image signature (electronic signature): draw with mouse/finger, type, or upload a picture of your signature (sign in black pen on white paper, photograph it, remove the background). It's accepted for many everyday documents but isn't strong proof of identity.",
      ],
      [
        "Baada ya kujaza na kusaini, hifadhi nakala mpya (Save As) na, ikiwezekana, Flatten ili maandishi yasiweze kusogezwa. Usitume saini yako kama picha peke yake kwa watu usiowajua.",
        "After filling and signing, save a new copy (Save As) and, if possible, Flatten so the text can't be moved. Don't send your signature image on its own to people you don't know.",
      ],
    ],
    steps: [
      [
        "Fungua PDF kwenye Acrobat Reader → Fill & Sign.",
        "Open the PDF in Acrobat Reader → Fill & Sign.",
      ],
      ["Bofya kila mahali pa kujaza na uandike.", "Click each place to fill and type."],
      ["Sign → Add Signature → Draw/Type/Image.", "Sign → Add Signature → Draw/Type/Image."],
      ["Weka saini na tarehe mahali sahihi.", "Place the signature and date correctly."],
      ["Save As kwa jina jipya na uhakiki.", "Save As with a new name and check."],
    ],
    example: [
      "Mkataba wa kupangisha nyumba unatumwa kwa email. Badala ya kuuchapisha, kusaini na kuuskani (saa nzima na gharama ya printa), mpangaji anajaza jina na tarehe kwa Fill & Sign, anaweka saini aliyohifadhi, na anarudisha kwa dakika 5.",
      "A rental agreement arrives by email. Instead of printing, signing and scanning (an hour plus printing costs), the tenant fills in name and date with Fill & Sign, adds a saved signature, and returns it in 5 minutes.",
    ],
    mistakes: [
      [
        "Saini yenye mandharinyuma ya kijivu ya picha.",
        "Signature images with a grey photo background.",
      ],
      ["Kuhifadhi juu ya fomu tupu ya asili.", "Saving over the blank original form."],
      ["Kusaini kabla ya kusoma hati yote.", "Signing before reading the whole document."],
    ],
    practice: [
      ["Unda saini yako ya kidijitali na uihifadhi.", "Create and save your digital signature."],
      ["Jaza fomu ya PDF isiyo na visanduku.", "Fill a PDF form that has no fields."],
      ["Jaza fomu yenye visanduku kwenye browser.", "Fill a fillable form in a browser."],
    ],
  }),
  "pdf-protect": deep2({
    about: [
      [
        "Compress (Reduce File Size / Optimize PDF) hupunguza ubora wa picha na kuondoa data isiyohitajika. Kwa hati za maandishi, ukubwa unaweza kupungua kwa 70–90%. Kwa picha nyingi chagua ubora wa kati (150 dpi) ili maandishi yabaki yanasomeka.",
        "Compress (Reduce File Size / Optimize PDF) lowers image quality and removes unneeded data. For text documents, size can drop 70–90%. For image-heavy files choose medium quality (150 dpi) so text stays readable.",
      ],
      [
        "Nenosiri la PDF lina aina mbili: Open password (huwezi kufungua bila nenosiri) na Permissions password (unaweza kufungua lakini huwezi kuchapisha, kunakili au kuhariri). Tumia AES-256 na nenosiri refu; tuma nenosiri kwa njia tofauti na faili (mf. SMS).",
        "PDF passwords come in two types: Open password (can't open without it) and Permissions password (can open but can't print, copy or edit). Use AES-256 and a long password; send the password through a different channel than the file (e.g. SMS).",
      ],
      [
        "Redaction huondoa kabisa taarifa za siri (namba za akaunti, majina, anwani). Kuweka kisanduku cheusi juu ya maandishi SI redaction: maandishi bado yapo chini na yanaweza kunakiliwa. Tumia zana ya Redact kisha Apply, na Sanitize kuondoa metadata.",
        "Redaction permanently removes sensitive information (account numbers, names, addresses). Drawing a black box over text is NOT redaction: the text is still underneath and can be copied. Use the Redact tool then Apply, and Sanitize to remove metadata.",
      ],
    ],
    table: [
      [
        ["Lengo", "Goal"],
        ["Zana", "Tool"],
      ],
      [
        ["Faili dogo kwa fomu ya mtandaoni", "Small file for an online form"],
        ["Compress", "Compress"],
      ],
      [
        ["Wasiohusika wasifungue", "Keep strangers out"],
        ["Open password", "Open password"],
      ],
      [
        ["Wasinakili/kuchapisha", "Prevent copy/print"],
        ["Permissions password", "Permissions password"],
      ],
      [
        ["Kuficha taarifa milele", "Hide information permanently"],
        ["Redact + Apply", "Redact + Apply"],
      ],
    ],
    steps: [
      [
        "Compress PDF na linganisha ukubwa kabla/baada.",
        "Compress the PDF and compare sizes before/after.",
      ],
      [
        "Protect → Encrypt with Password → weka Open password.",
        "Protect → Encrypt with Password → set an Open password.",
      ],
      [
        "Kwa hati za umma: Redact → chagua maandishi → Apply.",
        "For public documents: Redact → select text → Apply.",
      ],
      [
        "Sanitize Document kuondoa metadata na maandishi yaliyofichwa.",
        "Sanitize Document to remove metadata and hidden text.",
      ],
      [
        "Jaribu kunakili eneo lililoredactiwa kuhakiki.",
        "Try copying the redacted area to verify.",
      ],
    ],
    example: [
      "Taasisi inachapisha mkataba mtandaoni lakini lazima ifiche namba za akaunti za benki. Mfanyakazi mmoja aliweka visanduku vyeusi kwa Word; mtu alinakili maandishi na kuona namba. Kwa Redact + Apply, namba zinaondolewa kabisa.",
      "An organisation publishes a contract online but must hide bank account numbers. One employee drew black boxes in Word; someone copied the text and saw the numbers. With Redact + Apply, the numbers are removed for good.",
    ],
    mistakes: [
      ["Kisanduku cheusi badala ya redaction.", "A black box instead of redaction."],
      ["Kutuma nenosiri kwenye email ile ile.", "Sending the password in the same email."],
      [
        "Compress kupita kiasi hadi maandishi hayasomeki.",
        "Over-compressing until text is unreadable.",
      ],
    ],
    practice: [
      ["Punguza PDF ya MB 10 hadi chini ya MB 2.", "Compress a 10 MB PDF below 2 MB."],
      ["Linda PDF kwa nenosiri la kufungua.", "Protect a PDF with an open password."],
      [
        "Redact namba ya simu na uhakiki haiwezi kunakiliwa.",
        "Redact a phone number and verify it can't be copied.",
      ],
    ],
  }),
  "pdf-ocr": deep2({
    about: [
      [
        "OCR (Optical Character Recognition) hutambua herufi kwenye picha ya ukurasa na kuongeza tabaka la maandishi lisiloonekana. Baada ya OCR unaweza kutafuta (Ctrl + F), kunakili na kuhariri. Ubora unategemea skani: mwanga mzuri, kiwango cha 300 dpi, na lugha sahihi ya OCR.",
        "OCR (Optical Character Recognition) recognises characters in a page image and adds an invisible text layer. After OCR you can search (Ctrl + F), copy and edit. Quality depends on the scan: good light, 300 dpi resolution, and the correct OCR language.",
      ],
      [
        "Kuhariri maandishi (Edit PDF) kunafaa kwa marekebisho madogo: kosa la tahajia, tarehe. Kwa mabadiliko makubwa, badilisha PDF kuwa Word (Export PDF → Word), hariri, kisha uhifadhi tena kama PDF. Mpangilio unaweza kuhitaji marekebisho baada ya kubadilisha.",
        "Editing text (Edit PDF) suits small fixes: a typo, a date. For big changes, convert the PDF to Word (Export PDF → Word), edit, then save as PDF again. The layout may need fixing after conversion.",
      ],
      [
        "Majedwali ya PDF yanaweza kutolewa kwenda Excel (Export PDF → Spreadsheet). Kwa PDF za kidijitali matokeo ni mazuri; kwa skani, OCR kwanza na kagua namba kwa makini.",
        "PDF tables can be exported to Excel (Export PDF → Spreadsheet). Digital PDFs give good results; for scans, run OCR first and check numbers carefully.",
      ],
    ],
    steps: [
      [
        "Fungua PDF iliyoskaniwa → Scan & OCR → Recognize Text.",
        "Open a scanned PDF → Scan & OCR → Recognize Text.",
      ],
      [
        "Chagua lugha (English, au nyingine inapopatikana).",
        "Choose the language (English, or another if available).",
      ],
      [
        "Bonyeza Ctrl + F kuhakiki maandishi yanatafutika.",
        "Press Ctrl + F to check text is searchable.",
      ],
      [
        "Export PDF → Microsoft Word kwa mabadiliko makubwa.",
        "Export PDF → Microsoft Word for big changes.",
      ],
      ["Kagua makosa ya OCR (0/O, 1/l, 5/S).", "Check OCR errors (0/O, 1/l, 5/S)."],
    ],
    example: [
      "Ofisi ina mikataba 300 iliyoskaniwa bila OCR; kupata mkataba wa mteja fulani kunachukua saa. Baada ya OCR ya kundi (Action Wizard), utafutaji wa jina unapata mkataba kwa sekunde.",
      "An office has 300 scanned contracts without OCR; finding one client's contract takes an hour. After batch OCR (Action Wizard), a name search finds it in seconds.",
    ],
    mistakes: [
      [
        "Kutegemea OCR ya namba za fedha bila kukagua.",
        "Trusting OCR'd financial numbers without checking.",
      ],
      ["Skani za ubora mdogo (picha za WhatsApp).", "Low-quality scans (WhatsApp photos)."],
      [
        "Kuhariri PDF kubwa badala ya faili asili.",
        "Editing a large PDF instead of the source file.",
      ],
    ],
    practice: [
      [
        "Fanya OCR kwenye hati uliyoskani na tafuta neno.",
        "OCR a document you scanned and search a word.",
      ],
      [
        "Badilisha PDF kuwa Word na rekebisha mpangilio.",
        "Convert a PDF to Word and fix the layout.",
      ],
      ["Toa jedwali la PDF kwenda Excel.", "Export a PDF table to Excel."],
    ],
  }),
  "pdf-finish": deep2({
    about: [
      [
        'Watermark (Edit PDF → Watermark) huweka maandishi au picha nyuma au mbele ya kurasa: "RASIMU", "SIRI", "NAKALA", au nembo. Weka uwazi (opacity) 20–40% ili maudhui yasomeke.',
        'A watermark (Edit PDF → Watermark) adds text or an image behind or over pages: "DRAFT", "CONFIDENTIAL", "COPY", or a logo. Set opacity to 20–40% so content stays readable.',
      ],
      [
        "Header & Footer na Bates Numbering huongeza namba za kurasa kwa PDF zilizounganishwa ambazo kila moja ilikuwa na namba zake. Bates numbering (mf. DIT-000001) hutumika kwenye nyaraka za kisheria na ukaguzi.",
        "Header & Footer and Bates Numbering add page numbers to merged PDFs that each had their own numbering. Bates numbering (e.g. DIT-000001) is used in legal and audit documents.",
      ],
      [
        "Bookmarks ni jedwali la yaliyomo linalobofyeka pembeni. Huundwa yenyewe kutoka headings za Word, au unaongeza kwa mkono: nenda ukurasa → Bookmarks → New. Kwa PDF ndefu, bookmarks ni lazima.",
        "Bookmarks are a clickable contents list on the side. They are created automatically from Word headings, or added by hand: go to a page → Bookmarks → New. For long PDFs, bookmarks are essential.",
      ],
    ],
    steps: [
      [
        'Edit PDF → Watermark → Add → "RASIMU", 30% opacity, diagonal.',
        'Edit PDF → Watermark → Add → "DRAFT", 30% opacity, diagonal.',
      ],
      [
        "Header & Footer → Add → Page <<1>> of <<n>> chini katikati.",
        "Header & Footer → Add → Page <<1>> of <<n>> bottom centre.",
      ],
      ["Ongeza bookmarks kwa kila sehemu kuu.", "Add bookmarks for each main section."],
      [
        "Weka Initial View → Bookmarks Panel and Page (Document Properties).",
        "Set Initial View → Bookmarks Panel and Page (Document Properties).",
      ],
      ["Hifadhi na fungua tena kuhakiki.", "Save and reopen to check."],
    ],
    example: [
      'Kitabu cha mafunzo cha kurasa 120 kimeundwa kutoka PDF 8. Namba za kurasa zinarudia 1 kila sura. Kwa Header & Footer mpya na bookmarks 8, wanafunzi wanaweza kwenda moja kwa moja kwenye sura na marejeo ya "ukurasa 74" yana maana.',
      'A 120-page training manual was built from 8 PDFs. Page numbers restart at 1 in every chapter. With new Header & Footer and 8 bookmarks, students can jump to chapters and references to "page 74" make sense.',
    ],
    mistakes: [
      ["Watermark nzito inayoficha maandishi.", "Heavy watermarks hiding text."],
      ["Namba za kurasa zinazogongana na zilizopo.", "Page numbers clashing with existing ones."],
      ["PDF ndefu bila bookmarks.", "Long PDFs without bookmarks."],
    ],
    practice: [
      ['Ongeza watermark ya "NAKALA" kwenye cheti.', 'Add a "COPY" watermark to a certificate.'],
      ["Weka namba za kurasa kwenye PDF iliyounganishwa.", "Number pages of a merged PDF."],
      ["Ongeza bookmarks 5 kwenye ripoti.", "Add 5 bookmarks to a report."],
    ],
  }),
  "pdf-forms-create": deep2({
    about: [
      [
        'Prepare Form (Acrobat Pro) hutambua mistari na visanduku na kuunda fields zenyewe. Unaweza kuongeza Text field, Check box, Radio buttons (chaguo moja kati ya kadhaa), Dropdown, Date, Signature field na Buttons (kama "Submit" au "Reset").',
        'Prepare Form (Acrobat Pro) detects lines and boxes and creates fields automatically. You can add Text fields, Check boxes, Radio buttons (one choice among several), Dropdowns, Dates, Signature fields and Buttons (like "Submit" or "Reset").',
      ],
      [
        "Properties za field: jina (bila nafasi, mf. jina_kamili), Required, Format (namba, tarehe, simu), Validate (mipaka), na Calculate (jumla ya fields nyingine). Hii inafanya fomu za ankara au maombi kujihesabu.",
        "Field properties: name (no spaces, e.g. full_name), Required, Format (number, date, phone), Validate (limits), and Calculate (sum of other fields). This makes invoice or application forms calculate themselves.",
      ],
      [
        "Njia za bure: LibreOffice Writer (Form Controls, kisha Export as PDF → Create PDF Form), au kutumia Google Forms kama data inahitajika kukusanywa kwa wingi.",
        "Free routes: LibreOffice Writer (Form Controls, then Export as PDF → Create PDF Form), or Google Forms when you need to collect data at scale.",
      ],
    ],
    steps: [
      ["Tengeneza fomu kwenye Word na uihifadhi PDF.", "Design the form in Word and save as PDF."],
      ["Acrobat → Prepare Form → Start.", "Acrobat → Prepare Form → Start."],
      [
        "Rekebisha majina na aina za fields zilizotambuliwa.",
        "Fix the names and types of detected fields.",
      ],
      ["Ongeza dropdown ya kozi na date field.", "Add a course dropdown and a date field."],
      ["Weka Required kwenye fields muhimu.", "Mark key fields Required."],
      ["Preview, jaza, na hifadhi.", "Preview, fill, and save."],
    ],
    example: [
      "Chuo kinatumia fomu ya PDF ya maombi ya likizo. Ina jina, idara (dropdown), tarehe za kuanza/kumaliza (date), siku (Calculate: tofauti ya tarehe), na saini. Wafanyakazi wanaijaza kwenye kompyuta bila kuchapisha.",
      "A college uses a PDF leave-request form. It has name, department (dropdown), start/end dates (date), days (Calculate: date difference), and signature. Staff fill it on screen without printing.",
    ],
    mistakes: [
      [
        "Fields zenye majina ya default (Text1, Text2).",
        "Fields with default names (Text1, Text2).",
      ],
      ["Visanduku vidogo sana kwa majina marefu.", "Boxes too small for long names."],
      ["Kutojaribu fomu kwenye simu.", "Not testing the form on a phone."],
    ],
    practice: [
      ["Tengeneza fomu ya usajili yenye fields 6.", "Build a 6-field registration form."],
      ["Ongeza field inayojumlisha bei za bidhaa 3.", "Add a field summing 3 item prices."],
      ["Tengeneza fomu hiyo hiyo kwa LibreOffice.", "Build the same form in LibreOffice."],
    ],
  }),
  "pdf-security": deep2({
    about: [
      [
        'Digital signature inatumia cheti cha kidijitali (Digital ID) na usimbaji fiche (cryptography). Inathibitisha (1) aliyesaini ni nani, kwa kuwa cheti kimetolewa na mamlaka inayoaminika, na (2) hati haijabadilishwa tangu isainiwe; badiliko lolote linaonyeshwa kama "signature invalid".',
        'A digital signature uses a digital certificate (Digital ID) and cryptography. It proves (1) who signed, because the certificate is issued by a trusted authority, and (2) the document hasn\'t changed since signing; any change shows as "signature invalid".',
      ],
      [
        "Digital ID inaweza kuwa ya kujitengenezea (self-signed, nzuri kwa majaribio na ndani ya ofisi) au kutoka mamlaka za vyeti (CA). Kisheria, nchi nyingi zinatambua saini za kielektroniki; kwa Tanzania, Sheria ya Miamala ya Kielektroniki (Electronic Transactions Act) inatoa msingi. Kwa mikataba muhimu, fuata taratibu za taasisi yako.",
        "A Digital ID can be self-signed (fine for testing and internal use) or from a certificate authority (CA). Legally, many countries recognise electronic signatures; in Tanzania, the Electronic Transactions Act provides the basis. For important contracts, follow your institution's procedures.",
      ],
      [
        'Usalama wa PDF: usifungue PDF kutoka kwa watu usiowajua zenye maombi ya "Enable content"; PDF zinaweza kuwa na JavaScript au viungo vya kuiba taarifa. Sasisha msomaji wako wa PDF, na zima JavaScript kama huitaji (Preferences → JavaScript).',
        "PDF safety: don't open PDFs from strangers that ask you to \"Enable content\"; PDFs can carry JavaScript or phishing links. Keep your PDF reader updated, and turn off JavaScript if you don't need it (Preferences → JavaScript).",
      ],
    ],
    steps: [
      [
        "Acrobat → Use a certificate → Digitally Sign.",
        "Acrobat → Use a certificate → Digitally Sign.",
      ],
      ["Chora eneo la saini.", "Draw the signature area."],
      ["Chagua au unda Digital ID.", "Choose or create a Digital ID."],
      [
        "Weka PIN/nenosiri na Sign; hifadhi faili jipya.",
        "Enter PIN/password and Sign; save a new file.",
      ],
      [
        "Badilisha kitu kidogo na uone saini ikiwa invalid.",
        "Change something small and see the signature become invalid.",
      ],
    ],
    example: [
      'Mhasibu anatuma ripoti ya fedha iliyosainiwa kidijitali. Mtu katikati anabadilisha namba moja kwenye PDF. Mkurugenzi anapoifungua, Acrobat inaonyesha "The document has been altered since it was signed", na udanganyifu unagundulika.',
      'An accountant sends a digitally signed financial report. Someone in between changes one number in the PDF. When the director opens it, Acrobat shows "The document has been altered since it was signed", exposing the fraud.',
    ],
    mistakes: [
      [
        "Kudhani picha ya saini ni sawa na digital signature.",
        "Assuming a signature image equals a digital signature.",
      ],
      ["Kushiriki Digital ID na nenosiri lake.", "Sharing a Digital ID and its password."],
      [
        "Kufungua PDF za kutiliwa shaka na kuwasha content.",
        "Opening suspicious PDFs and enabling content.",
      ],
    ],
    practice: [
      [
        "Unda self-signed Digital ID na usaini PDF.",
        "Create a self-signed Digital ID and sign a PDF.",
      ],
      [
        "Badilisha PDF iliyosainiwa na uangalie hali ya saini.",
        "Modify a signed PDF and check the signature status.",
      ],
      ["Zima JavaScript kwenye msomaji wako wa PDF.", "Turn off JavaScript in your PDF reader."],
    ],
  }),
  "pdf-archive": deep2({
    about: [
      [
        "PDF/A ni toleo la kuhifadhi kwa muda mrefu: fonti zote zimeingizwa, hakuna viungo vya nje, video, JavaScript wala usimbaji fiche, ili faili lifunguke sawasawa baada ya miaka 20+. Mahakama, maktaba na serikali nyingi zinahitaji PDF/A.",
        "PDF/A is the long-term archiving version: all fonts embedded, no external links, video, JavaScript or encryption, so the file opens the same way in 20+ years. Courts, libraries and many governments require PDF/A.",
      ],
      [
        "PDF/X ni kwa uchapishaji wa kitaalamu (rangi za CMYK, bleed, fonti zilizoingizwa). PDF/UA ni kwa ufikivu: tags, mpangilio wa kusoma, alt text, lugha ya hati. Kila matumizi yana mipangilio yake ya Save As/Export.",
        "PDF/X is for professional printing (CMYK colours, bleed, embedded fonts). PDF/UA is for accessibility: tags, reading order, alt text, document language. Each use has its own Save As/Export settings.",
      ],
    ],
    table: [
      [
        ["Matumizi", "Use"],
        ["Mipangilio", "Settings"],
      ],
      [
        ["Kuhifadhi kumbukumbu", "Archiving"],
        ["PDF/A-2b", "PDF/A-2b"],
      ],
      [
        ["Kuchapisha (print shop)", "Print shop"],
        ["PDF/X-1a au X-4, bleed 3 mm", "PDF/X-1a or X-4, 3 mm bleed"],
      ],
      [
        ["Wavuti / email", "Web / email"],
        ["Optimize, 150 dpi, Fast Web View", "Optimize, 150 dpi, Fast Web View"],
      ],
      [
        ["WhatsApp", "WhatsApp"],
        ["Compress, chini ya MB 5", "Compress, under 5 MB"],
      ],
      [
        ["Ufikivu", "Accessibility"],
        ["Tags, alt text, PDF/UA", "Tags, alt text, PDF/UA"],
      ],
    ],
    steps: [
      [
        "Word: Save As PDF → Options → PDF/A compliant.",
        "Word: Save As PDF → Options → PDF/A compliant.",
      ],
      [
        "Acrobat: Accessibility → Full Check na rekebisha.",
        "Acrobat: Accessibility → Full Check and fix.",
      ],
      ["Optimize PDF kwa toleo la wavuti.", "Optimize PDF for the web version."],
      [
        "Hifadhi matoleo tofauti kwa majina yanayoeleza matumizi.",
        "Save different versions with names describing their use.",
      ],
      [
        "Thibitisha PDF/A kwa Preflight au veraPDF (bure).",
        "Validate PDF/A with Preflight or veraPDF (free).",
      ],
    ],
    example: [
      "Shule inahifadhi matokeo ya wanafunzi ya miaka 10. Ikiyahifadhi kama PDF/A yenye fonti zilizoingizwa, faili zitafunguka sawasawa hata kompyuta na programu zikibadilika.",
      "A school archives 10 years of student results. Saved as PDF/A with embedded fonts, the files will open correctly even as computers and software change.",
    ],
    mistakes: [
      [
        "Kuhifadhi kumbukumbu kama PDF zilizosimbwa kwa nenosiri lililosahaulika.",
        "Archiving encrypted PDFs with forgotten passwords.",
      ],
      ["Kutuma PDF ya print (MB 80) kwa WhatsApp.", "Sending an 80 MB print PDF over WhatsApp."],
      ["PDF bila tags kwa watumiaji wa screen reader.", "Untagged PDFs for screen-reader users."],
    ],
    practice: [
      ["Hifadhi ripoti kama PDF/A na uithibitishe.", "Save a report as PDF/A and validate it."],
      ["Tengeneza matoleo 3: print, web, WhatsApp.", "Make 3 versions: print, web, WhatsApp."],
      [
        "Endesha accessibility check na rekebisha makosa 3.",
        "Run an accessibility check and fix 3 issues.",
      ],
    ],
  }),
  "pdf-dms": deep2({
    about: [
      [
        "Mfumo wa usimamizi wa nyaraka (DMS) ni zaidi ya kuhifadhi PDF: ni sheria za kutaja faili, muundo wa folda, matoleo (versions), ruhusa, nakala za ziada (backups) na muda wa kuhifadhi (retention). Unaweza kuanza na Google Drive au OneDrive/SharePoint.",
        "A document management system (DMS) is more than storing PDFs: it is naming rules, folder structure, versions, permissions, backups and retention periods. You can start with Google Drive or OneDrive/SharePoint.",
      ],
      [
        "Kanuni ya majina: TAREHE (YYYY-MM-DD) - AINA - MTEJA/MRADI - MAELEZO - TOLEO. Mfano: 2026-12-11_Ankara_SwiftTech_INV-0142_v1.pdf. Tarehe ya mwanzo inapanga faili kwa mpangilio wa muda kiotomatiki.",
        "Naming rule: DATE (YYYY-MM-DD) - TYPE - CLIENT/PROJECT - DESCRIPTION - VERSION. Example: 2026-12-11_Invoice_SwiftTech_INV-0142_v1.pdf. The leading date sorts files chronologically automatically.",
      ],
      [
        "Backup 3-2-1: nakala 3, kwenye aina 2 za hifadhi, 1 nje ya ofisi (cloud). Weka ruhusa kwa vikundi (Fedha, HR) badala ya watu mmoja mmoja, na kagua ruhusa kila robo mwaka.",
        "3-2-1 backup: 3 copies, on 2 types of storage, 1 off-site (cloud). Grant permissions to groups (Finance, HR) instead of individuals, and review them every quarter.",
      ],
    ],
    table: [
      [
        ["Folda", "Folder"],
        ["Mfano wa yaliyomo", "Example contents"],
      ],
      ["01_Utawala / Admin", ["Leseni, sera, mikataba", "Licences, policies, contracts"]],
      ["02_Fedha / Finance", ["Ankara, risiti, ripoti", "Invoices, receipts, reports"]],
      ["03_HR", ["Mikataba ya wafanyakazi, likizo", "Staff contracts, leave"]],
      ["04_Wateja / Clients", ["Folda kwa kila mteja", "A folder per client"]],
      ["99_Archive", ["Nyaraka za miaka iliyopita", "Previous years' documents"]],
    ],
    steps: [
      [
        "Andika sheria ya majina na muundo wa folda kwenye hati moja.",
        "Write the naming rule and folder structure in one document.",
      ],
      [
        "Tengeneza folda kwenye Drive ya pamoja (Shared drive).",
        "Create folders on a Shared drive.",
      ],
      ["Weka ruhusa kwa vikundi.", "Set permissions by group."],
      [
        "Hamisha na badilisha majina ya nyaraka za zamani kwa awamu.",
        "Move and rename old documents in batches.",
      ],
      [
        "Weka backup ya kila wiki na ujaribu kurejesha faili moja.",
        "Set up weekly backups and test restoring one file.",
      ],
    ],
    example: [
      "Ofisi ndogo ina nyaraka kwenye kompyuta 4, WhatsApp na makabati. Baada ya kuanzisha Shared drive yenye folda 5, sheria ya majina, na skani + OCR za nyaraka muhimu, kupata mkataba wowote kunachukua chini ya dakika moja, na kompyuta ikiibiwa hakuna kinachopotea.",
      "A small office has documents across 4 computers, WhatsApp and cabinets. After setting up a Shared drive with 5 folders, a naming rule, and scans + OCR of key documents, any contract can be found in under a minute, and nothing is lost if a computer is stolen.",
    ],
    mistakes: [
      ['Majina kama "final_final2.pdf".', 'Names like "final_final2.pdf".'],
      ["Nyaraka za kampuni kwenye Drive ya mtu binafsi.", "Company documents in a personal Drive."],
      ["Backup isiyowahi kujaribiwa.", "Backups never tested."],
    ],
    practice: [
      [
        "Tengeneza sheria ya majina kwa nyaraka zako za shule.",
        "Create a naming rule for your school documents.",
      ],
      [
        "Panga folda zako za Drive kwa muundo wa jedwali.",
        "Organise your Drive folders like the table.",
      ],
      ["Badilisha majina ya faili 20 kufuata sheria.", "Rename 20 files to follow the rule."],
    ],
  }),
};
