import { Q2 } from "@/lib/learn/deep2";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q2(
    [
      'Tangazo la kazi linataka "PDF moja isiyozidi MB 2": barua, CV na vyeti 4 (MB 8). Ufanye nini?',
      'A job advert wants "one PDF under 2 MB": letter, CV and 4 certificates (8 MB). What do you do?',
    ],
    [
      ["Merge kwa mpangilio, kisha Compress", "Merge in order, then Compress"],
      ["Tuma viambatisho 6", "Send 6 attachments"],
      ["Zip faili", "Zip the files"],
      ["Tuma picha za skrini", "Send screenshots"],
    ],
    0,
    [
      "Faili moja lililopangwa na kubanwa linakidhi masharti.",
      "One ordered, compressed file meets the requirement.",
    ],
  ),
  Q2(
    [
      "Ctrl + F haipati neno lolote kwenye PDF ya mkataba. Kwa nini?",
      "Ctrl + F finds nothing in a contract PDF. Why?",
    ],
    [
      ["Ni skani bila OCR", "It's a scan without OCR"],
      ["Fonti ni ndogo", "The font is small"],
      ["Ina nenosiri", "It has a password"],
      ["Ni PDF/A", "It's PDF/A"],
    ],
    0,
    [
      "Skani ni picha; OCR huongeza maandishi yanayotafutika.",
      "A scan is an image; OCR adds searchable text.",
    ],
  ),
  Q2(
    [
      "Lazima uchapishe mkataba mtandaoni ukificha namba za akaunti. Njia salama?",
      "You must publish a contract online hiding account numbers. Safe method?",
    ],
    [
      ["Redact + Apply, kisha Sanitize", "Redact + Apply, then Sanitize"],
      ["Kisanduku cheusi juu ya maandishi", "A black box over the text"],
      ["Highlight nyeusi", "Black highlight"],
      ["Fonti nyeupe", "White font"],
    ],
    0,
    [
      "Redaction huondoa maandishi kabisa; visanduku vinaficha tu.",
      "Redaction removes the text; boxes only cover it.",
    ],
  ),
  Q2(
    [
      "Ripoti ya fedha lazima ithibitishe aliyesaini na kuonyesha kama imebadilishwa baadaye.",
      "A financial report must prove who signed and show if it was changed later.",
    ],
    [
      ["Digital signature yenye Digital ID", "A digital signature with a Digital ID"],
      ["Picha ya saini", "A signature image"],
      ["Watermark", "A watermark"],
      ["Nenosiri la kufungua", "An open password"],
    ],
    0,
    [
      "Digital signature inakuwa invalid hati ikibadilishwa.",
      "A digital signature becomes invalid if the document changes.",
    ],
  ),
  Q2(
    [
      "Hati itahifadhiwa kwa miaka 20 kwenye kumbukumbu za taasisi. Muundo bora?",
      "A document will be archived for 20 years. Best format?",
    ],
    [
      ["PDF/A", "PDF/A"],
      ["PDF yenye JavaScript", "PDF with JavaScript"],
      ["PDF iliyosimbwa kwa nenosiri", "Password-encrypted PDF"],
      ["JPG", "JPG"],
    ],
    0,
    [
      "PDF/A imeundwa kufunguka sawasawa kwa muda mrefu.",
      "PDF/A is designed to open reliably long-term.",
    ],
  ),
  Q2(
    [
      "PDF iliyounganishwa kutoka faili 6 ina namba za kurasa zinazoanza 1 kila sehemu.",
      "A PDF merged from 6 files has page numbers restarting at 1 in each part.",
    ],
    [
      [
        "Ongeza Header & Footer mpya ya namba kwa hati nzima",
        "Add new Header & Footer numbering for the whole document",
      ],
      ["Futa kurasa", "Delete pages"],
      ["OCR", "OCR"],
      ["Rotate", "Rotate"],
    ],
    0,
    ["Namba mpya za jumla zinaondoa mkanganyiko.", "New continuous numbers remove confusion."],
  ),
  Q2(
    [
      "Umetuma PDF yenye nenosiri. Nenosiri unalituma vipi?",
      "You sent a password-protected PDF. How do you share the password?",
    ],
    [
      ["Kwa njia tofauti (mf. SMS au simu)", "Through a different channel (e.g. SMS or call)"],
      ["Kwenye email ile ile", "In the same email"],
      ["Kwenye jina la faili", "In the file name"],
      ["Kwenye subject", "In the subject"],
    ],
    0,
    [
      "Email moja ikidukuliwa, nenosiri lisiwe hapo pia.",
      "If one email is compromised, the password shouldn't be there too.",
    ],
  ),
  Q2(
    [
      "Ripoti ya kurasa 150 ni ngumu kusafiri ndani yake. Uboreshaji bora?",
      "A 150-page report is hard to navigate. Best improvement?",
    ],
    [
      ["Bookmarks kwa kila sura", "Bookmarks for each chapter"],
      ["Watermark", "Watermark"],
      ["Compress", "Compress"],
      ["Flatten", "Flatten"],
    ],
    0,
    ["Bookmarks ni yaliyomo yanayobofyeka.", "Bookmarks are a clickable contents list."],
  ),
  Q2(
    [
      "Ofisi inataka watu wajaze fomu kwenye kompyuta bila kuchapisha.",
      "An office wants people to fill a form on screen without printing.",
    ],
    [
      ["Fillable PDF form (Prepare Form)", "A fillable PDF form (Prepare Form)"],
      ["PDF iliyoskaniwa", "A scanned PDF"],
      ["Picha ya fomu", "A picture of the form"],
      ['Watermark ya "JAZA"', 'A "FILL" watermark'],
    ],
    0,
    ["Fields zinaruhusu kuandika moja kwa moja.", "Fields allow typing directly."],
  ),
  Q2(
    [
      'Unapokea PDF kutoka mtu usiyemjua inayokuomba "Enable content". Ufanye nini?',
      'You receive a PDF from a stranger asking you to "Enable content". What should you do?',
    ],
    [
      ["Usiwashe; thibitisha mtumaji kwanza", "Don't enable; verify the sender first"],
      ["Washa ili uone", "Enable to see it"],
      ["Itume kwa wenzako", "Forward it to colleagues"],
      ["Ichapishe", "Print it"],
    ],
    0,
    ["Inaweza kuwa phishing au msimbo hatari.", "It may be phishing or malicious code."],
  ),
  Q2(
    [
      "Mfumo wa nyaraka wa ofisi: faili ziitwe vipi kupangika kwa tarehe?",
      "An office document system: how should files be named to sort by date?",
    ],
    [
      ["YYYY-MM-DD_Aina_Mteja_Maelezo_v1.pdf", "YYYY-MM-DD_Type_Client_Description_v1.pdf"],
      ["final_final2.pdf", "final_final2.pdf"],
      ["scan001.pdf", "scan001.pdf"],
      ["DD-MM-YY.pdf", "DD-MM-YY.pdf"],
    ],
    0,
    [
      "Tarehe ya ISO mwanzoni inapanga kwa mpangilio wa muda.",
      "A leading ISO date sorts chronologically.",
    ],
  ),
  Q2(
    [
      "Ukurasa wa 7 wa skani umegeuka juu chini. Rekebisha kudumu?",
      "Page 7 of a scan is upside down. Permanent fix?",
    ],
    [
      ["Organize Pages → Rotate → Save", "Organize Pages → Rotate → Save"],
      ["View → Rotate", "View → Rotate"],
      ["OCR", "OCR"],
      ["Compress", "Compress"],
    ],
    0,
    ["View → Rotate hubadilisha muonekano wako tu.", "View → Rotate only changes your view."],
  ),
];
