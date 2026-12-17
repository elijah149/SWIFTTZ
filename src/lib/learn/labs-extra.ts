import type { CalcLab, Lab, MatchLab, OrderLab } from "@/lib/learn/types";

/**
 * Hands-on labs for lessons of the original Office/Google/PDF courses that were
 * notes-only. Keyed by course slug, then lesson id. Tasks and hints are
 * bilingual [Kiswahili, English]; items are the on-screen names learners see.
 */
type B = readonly [string, string];
const order = (task: B, items: string[], hint: B): OrderLab => ({
  kind: "order",
  task,
  items,
  hint,
});
const match = (task: B, groups: string[], pairs: [string, string][], hint: B): MatchLab => ({
  kind: "match",
  task,
  groups,
  items: pairs.map(([text, group]) => ({ text, group })),
  hint,
});
const calc = (task: B, questions: CalcLab["questions"], hint: B): CalcLab => ({
  kind: "calc",
  task,
  questions,
  hint,
});

export const LAB_PATCH: Record<string, Record<string, Lab>> = {
  "microsoft-word-document-formatting": {
    "word-layout": order(
      [
        "Panga hatua za kumalizia ripoti ya Word kabla ya kuituma.",
        "Order the steps to finish a Word report before sending it.",
      ],
      [
        "Set margins and orientation (Layout)",
        "Apply Heading 1/Heading 2 styles",
        "Insert page numbers in the footer",
        "Insert the Table of Contents (References)",
        "Update the TOC (Update Table → Entire table)",
        "Save as PDF (File → Save As → PDF)",
      ],
      [
        "TOC inategemea headings, kwa hiyo weka styles kwanza. PDF ni hatua ya mwisho.",
        "The TOC depends on headings, so apply styles first. PDF comes last.",
      ],
    ),
    "word-pictures": match(
      [
        "Linganisha mpangilio wa Wrap Text na matumizi yake.",
        "Match each Wrap Text option to its best use.",
      ],
      ["In Line with Text", "Square / Tight", "Behind Text", "Top and Bottom"],
      [
        ["Small icon that should move with a sentence", "In Line with Text"],
        ["Photo beside a paragraph with text flowing around it", "Square / Tight"],
        ["Faded watermark logo under the page text", "Behind Text"],
        ["Wide chart that needs text only above and below", "Top and Bottom"],
        ["Signature image inside a table cell", "In Line with Text"],
        ["Round profile photo in a CV with text hugging it", "Square / Tight"],
        ["Background border shape for a certificate", "Behind Text"],
        ["Full-width diagram between two paragraphs", "Top and Bottom"],
      ],
      [
        "Behind Text ni ya mapambo; In Line inafanya picha iwe kama herufi moja.",
        "Behind Text is for decoration; In Line makes the picture behave like one character.",
      ],
    ),
    "word-templates": order(
      [
        "Panga hatua za kutengeneza template ya kampuni (.dotx) inayotumika tena.",
        "Order the steps to build a reusable company template (.dotx).",
      ],
      [
        "Choose theme colours and fonts (Design)",
        "Modify the Normal and Heading styles",
        "Add logo and contact details to header/footer",
        "Insert placeholder text and content controls",
        "Save as Word Template (*.dotx)",
        "Create a new document from the template to test it",
      ],
      [
        "Styles na theme kwanza ili kila kitu kingine kifuate muonekano mmoja.",
        "Theme and styles first so everything else follows one look.",
      ],
    ),
    "word-forms": match(
      [
        "Chagua content control inayofaa kwa kila sehemu ya fomu.",
        "Choose the right content control for each form field.",
      ],
      ["Date Picker", "Drop-Down List", "Check Box", "Plain Text"],
      [
        ["Date of birth", "Date Picker"],
        ["Region (Dar, Arusha, Mwanza…)", "Drop-Down List"],
        ["I agree to the terms", "Check Box"],
        ["Full name", "Plain Text"],
        ["Appointment date", "Date Picker"],
        ["Gender / course selection from fixed options", "Drop-Down List"],
        ["Has a laptop? (yes/no tick)", "Check Box"],
        ["Phone number", "Plain Text"],
      ],
      [
        "Orodha maalum = Drop-Down; tarehe = Date Picker; ndiyo/hapana = Check Box.",
        "Fixed options = Drop-Down; dates = Date Picker; yes/no = Check Box.",
      ],
    ),
    "word-master": match(
      ["Linganisha njia ya mkato (shortcut) na kazi yake.", "Match each shortcut to what it does."],
      ["Ctrl + Enter", "Ctrl + Shift + 8", "F4", "Ctrl + Shift + C / V"],
      [
        ["Start a new page (page break)", "Ctrl + Enter"],
        ["Show/hide formatting marks ¶", "Ctrl + Shift + 8"],
        ["Repeat the last action", "F4"],
        ["Copy and paste formatting only", "Ctrl + Shift + C / V"],
        ["Force the next chapter to begin on a fresh page", "Ctrl + Enter"],
        ["See hidden spaces and tabs breaking a layout", "Ctrl + Shift + 8"],
        ["Apply the same colour to several words quickly", "F4"],
        ["Make a heading look like another heading", "Ctrl + Shift + C / V"],
      ],
      [
        "F4 inarudia kitendo cha mwisho; Ctrl + Enter ni page break.",
        "F4 repeats the last action; Ctrl + Enter is a page break.",
      ],
    ),
  },
  "microsoft-excel-for-beginners": {
    "excel-tables": order(
      [
        "Panga hatua za kugeuza orodha ya mauzo kuwa Excel Table inayochujika na kusomeka.",
        "Order the steps to turn a sales list into a filterable, readable Excel Table.",
      ],
      [
        "Click any cell inside the data",
        "Press Ctrl + T and confirm 'My table has headers'",
        "Rename the table (Table Design → Table Name)",
        "Turn on the Total Row",
        "Filter the Region column to 'Arusha'",
        "Freeze the top row (View → Freeze Panes)",
      ],
      [
        "Table inaundwa kwanza; filter na Total Row zinafuata.",
        "Create the table first; filters and the Total Row come after.",
      ],
    ),
    "excel-powerquery": order(
      [
        "Panga hatua za kusafisha data kwa Power Query.",
        "Order the steps to clean data with Power Query.",
      ],
      [
        "Data → Get Data → From File (CSV)",
        "Promote first row to headers",
        "Change column data types",
        "Remove blank rows and duplicates",
        "Split the 'Name' column by delimiter",
        "Close & Load to a worksheet table",
      ],
      [
        "Headers na data types kwanza, kisha usafishaji, mwisho Load.",
        "Headers and types first, then cleaning, then Load.",
      ],
    ),
    "excel-macros": order(
      [
        "Panga hatua za kurekodi na kuendesha macro kwa usalama.",
        "Order the steps to record and run a macro safely.",
      ],
      [
        "Enable the Developer tab",
        "Click Record Macro and give it a name",
        "Perform the formatting steps once",
        "Click Stop Recording",
        "Save the workbook as .xlsm",
        "Run the macro on a copy of new data",
      ],
      [
        "Macro lazima ihifadhiwe kama .xlsm; jaribu kwenye nakala kwanza.",
        "A macro must be saved as .xlsm; test it on a copy first.",
      ],
    ),
    "excel-master": calc(
      [
        "Mipangilio ya kuchapisha: hesabu kurasa na nafasi.",
        "Print setup: work out pages and space.",
      ],
      [
        {
          label: "Rows of data: 230. Rows that fit per A4 page: 46. Pages needed",
          answer: 5,
          unit: "pages",
        },
        {
          label: "Same report with 'Fit All Rows on One Page' turned on: pages",
          answer: 1,
          unit: "page",
        },
        {
          label:
            "Report is 12 columns at 2.1 cm each. Printable width 25.5 cm (landscape). Width used (cm)",
          answer: 25.2,
          unit: "cm",
        },
      ],
      ["230 ÷ 46; fit to one page; 12 × 2.1.", "230 ÷ 46; fit to one page; 12 × 2.1."],
    ),
  },
  "powerpoint-presentation-skills": {
    "ppt-charts": match(
      [
        "Chagua aina ya chart inayofaa kwa kila data.",
        "Choose the right chart type for each data set.",
      ],
      ["Column / Bar", "Line", "Pie", "Table"],
      [
        ["Sales of 5 products this month", "Column / Bar"],
        ["Monthly visitors over a year", "Line"],
        ["Share of budget by department (adds to 100%)", "Pie"],
        ["Exact prices of 8 items for a quote", "Table"],
        ["Comparing regions' revenue", "Column / Bar"],
        ["Temperature trend across a week", "Line"],
        ["Market share of 4 networks", "Pie"],
        ["Timetable with dates and rooms", "Table"],
      ],
      [
        "Mabadiliko kwa muda = Line; sehemu za jumla = Pie; ulinganisho = Column.",
        "Change over time = Line; parts of a whole = Pie; comparison = Column.",
      ],
    ),
    "ppt-media": order(
      [
        "Panga hatua za kuweka video kwenye slide na kuhakikisha inacheza wakati wa kuwasilisha.",
        "Order the steps to add a video to a slide and make sure it plays during the talk.",
      ],
      [
        "Insert → Video → This Device",
        "Trim the video to the needed part",
        "Set Start: Automatically or On Click",
        "Add a poster frame (thumbnail)",
        "Compress media (File → Info → Compress Media)",
        "Test in Slide Show on the presentation computer",
      ],
      [
        "Trim na start settings kabla ya compress; mwisho jaribu kwenye kompyuta halisi.",
        "Trim and start settings before compressing; finally test on the real computer.",
      ],
    ),
    "ppt-master": order(
      [
        "Panga hatua za kutengeneza template ya kampuni kwa Slide Master.",
        "Order the steps to build a company template with Slide Master.",
      ],
      [
        "View → Slide Master",
        "Set theme fonts and colours",
        "Add the logo to the top master slide",
        "Adjust title and content layouts",
        "Close Master View and test new slides",
        "Save as PowerPoint Template (.potx)",
      ],
      [
        "Mabadiliko kwenye master ya juu yanaenda kwenye layouts zote.",
        "Changes on the top master flow to every layout.",
      ],
    ),
    "ppt-export": match(
      [
        "Chagua umbizo sahihi la kuhamisha (export) kwa kila hali.",
        "Choose the right export format for each situation.",
      ],
      ["PDF", "MP4 video", "PNG images", "PPTX"],
      [
        ["Email handouts that must look the same everywhere", "PDF"],
        ["Play automatically on a shop's TV screen", "MP4 video"],
        ["Post individual slides on Instagram", "PNG images"],
        ["Send to a colleague who will keep editing", "PPTX"],
        ["Submit a proposal to a tender portal", "PDF"],
        ["Share a narrated lesson on YouTube", "MP4 video"],
        ["Insert one slide as a picture in a Word report", "PNG images"],
        ["Keep animations editable for next year", "PPTX"],
      ],
      [
        "PDF haibadiliki; MP4 inacheza bila PowerPoint; PPTX inaruhusu kuhariri.",
        "PDF stays fixed; MP4 plays without PowerPoint; PPTX stays editable.",
      ],
    ),
    "ppt-expert": calc(
      [
        "Kanuni za muda na maandishi kwenye presentation ya kitaalamu.",
        "Timing and text rules for a professional presentation.",
      ],
      [
        {
          label: "Talk length 15 min, about 1.5 min per slide: number of slides",
          answer: 10,
          unit: "slides",
        },
        {
          label: "6×6 rule: maximum words of bullet text on one slide (6 bullets × 6 words)",
          answer: 36,
          unit: "words",
        },
        {
          label: "Minimum body font for a big room is 24 pt. Title is 1.5× that: title size",
          answer: 36,
          unit: "pt",
        },
      ],
      ["15 ÷ 1.5; 6 × 6; 24 × 1.5.", "15 ÷ 1.5; 6 × 6; 24 × 1.5."],
    ),
  },
  "pdf-digital-document-management": {
    "pdf-what": match(
      [
        "PDF au faili linaloharirika? Chagua umbizo bora.",
        "PDF or editable file? Choose the best format.",
      ],
      ["PDF", "Editable (DOCX/XLSX)"],
      [
        ["Signed contract sent to a client", "PDF"],
        ["Budget your team will keep updating", "Editable (DOCX/XLSX)"],
        ["Certificate to print", "PDF"],
        ["Draft report for comments and changes", "Editable (DOCX/XLSX)"],
        ["Official invoice", "PDF"],
        ["Template others will fill in many times", "Editable (DOCX/XLSX)"],
      ],
      [
        "PDF kwa nakala ya mwisho isiyobadilika; DOCX/XLSX kwa kazi inayoendelea.",
        "PDF for fixed final copies; DOCX/XLSX for work in progress.",
      ],
    ),
    "pdf-create": match(
      [
        "Linganisha chanzo na njia bora ya kutengeneza PDF.",
        "Match each source to the best way to create a PDF.",
      ],
      ["Save As / Export PDF", "Print to PDF", "Phone scanner app"],
      [
        ["Word report on your laptop", "Save As / Export PDF"],
        ["Web page receipt in the browser", "Print to PDF"],
        ["Signed paper form", "Phone scanner app"],
        ["Excel invoice", "Save As / Export PDF"],
        ["Online ticket with no download button", "Print to PDF"],
        ["Handwritten class notes", "Phone scanner app"],
      ],
      [
        "Export inahifadhi links na headings; Print to PDF kwa chochote kinachochapishwa; scanner kwa karatasi.",
        "Export keeps links and headings; Print to PDF for anything printable; scanner for paper.",
      ],
    ),
    "pdf-forms-create": order(
      [
        "Panga hatua za kutengeneza fomu ya PDF inayojazwa.",
        "Order the steps to create a fillable PDF form.",
      ],
      [
        "Design the form layout in Word or Canva",
        "Export it as PDF",
        "Open Prepare Form to detect fields",
        "Fix field types (text, checkbox, date, dropdown)",
        "Set tab order and required fields",
        "Test by filling the form and saving",
      ],
      ["Muonekano kwanza, kisha fields, mwisho jaribu.", "Layout first, then fields, then test."],
    ),
    "pdf-security": match(
      [
        "Chagua kinga sahihi ya PDF kwa kila hitaji.",
        "Choose the right PDF protection for each need.",
      ],
      ["Open password", "Permissions password", "Digital signature", "Redaction"],
      [
        ["Only HR can open salary slips", "Open password"],
        ["Allow reading but block editing and printing", "Permissions password"],
        ["Prove the contract hasn't changed since you signed", "Digital signature"],
        ["Permanently remove ID numbers before publishing", "Redaction"],
        ["Encrypt a medical report sent by email", "Open password"],
        ["Stop staff copying text from a manual", "Permissions password"],
        ["Show who approved a document and when", "Digital signature"],
        ["Delete a phone number hidden under a black box properly", "Redaction"],
      ],
      [
        "Kuficha kwa kisanduku cheusi si redaction; tumia zana ya Redact.",
        "A black box is not redaction; use the Redact tool.",
      ],
    ),
    "pdf-dms": order(
      [
        "Panga hatua za kuweka mfumo wa nyaraka za kidijitali ofisini.",
        "Order the steps to set up an office digital document system.",
      ],
      [
        "Agree a folder structure and naming rule",
        "Scan paper files to searchable PDF (OCR)",
        "Name files: YYYY-MM-DD_Type_Client",
        "Store in a shared drive with permissions",
        "Set up automatic backups",
        "Review and archive old files yearly",
      ],
      [
        "Kanuni kwanza (folders na majina), kisha kujaza, kisha usalama na backup.",
        "Rules first (folders and names), then filling it, then security and backup.",
      ],
    ),
  },
  "google-workspace-essentials": {
    "gws-overview": match(
      [
        "Linganisha kazi na programu ya Google Workspace.",
        "Match each task to the Google Workspace app.",
      ],
      ["Docs", "Sheets", "Slides", "Forms", "Meet"],
      [
        ["Write a proposal together", "Docs"],
        ["Track expenses with formulas", "Sheets"],
        ["Pitch deck for investors", "Slides"],
        ["Collect workshop registrations", "Forms"],
        ["Video call with a remote client", "Meet"],
        ["Meeting minutes with comments", "Docs"],
        ["Attendance list with totals", "Sheets"],
        ["Customer satisfaction survey", "Forms"],
      ],
      [
        "Forms hukusanya majibu; Sheets huyachambua.",
        "Forms collects responses; Sheets analyses them.",
      ],
    ),
    "gws-drive": order(
      [
        "Panga hatua za kupanga Google Drive ya mradi.",
        "Order the steps to organise a project in Google Drive.",
      ],
      [
        "Create a project folder",
        "Add subfolders (Admin, Finance, Reports)",
        "Upload or move files into the right subfolders",
        "Rename files with a clear naming rule",
        "Star the most-used folder",
        "Share the project folder with the team",
      ],
      [
        "Muundo kwanza, kisha faili, mwisho kushiriki.",
        "Structure first, then files, then sharing.",
      ],
    ),
    "gws-drive-pro": match(
      [
        "Linganisha search operator ya Drive na matokeo yake.",
        "Match each Drive search operator to what it finds.",
      ],
      ["type:pdf", "owner:me", "before:2026-01-01", '"exact phrase"'],
      [
        ["Only PDF files", "type:pdf"],
        ["Files you created", "owner:me"],
        ["Files modified before 2026", "before:2026-01-01"],
        ["Documents containing 'board meeting' exactly", '"exact phrase"'],
        ["Scanned contracts saved as PDF", "type:pdf"],
        ["Your own files, not shared ones", "owner:me"],
        ["Old reports to archive", "before:2026-01-01"],
        ["The file with 'Q3 budget' in its text", '"exact phrase"'],
      ],
      ["Unaweza kuchanganya: type:pdf owner:me.", "You can combine them: type:pdf owner:me."],
    ),
    "gws-gmail-pro": order(
      [
        "Panga hatua za kutengeneza filter ya Gmail kwa ankara (invoices).",
        "Order the steps to create a Gmail filter for invoices.",
      ],
      [
        "Search: from:(supplier.co.tz) subject:(invoice)",
        "Click 'Create filter'",
        "Choose 'Apply the label' → Invoices",
        "Tick 'Skip the Inbox (Archive it)'",
        "Tick 'Also apply filter to matching conversations'",
        "Check the Invoices label to confirm",
      ],
      ["Filter inaanza na search sahihi.", "A filter starts with the right search."],
    ),
    "gws-meet-pro": calc(
      [
        "Panga warsha ya mtandaoni kwa Google Meet na breakout rooms.",
        "Plan an online workshop with Google Meet breakout rooms.",
      ],
      [
        {
          label: "36 participants in rooms of 6: number of breakout rooms",
          answer: 6,
          unit: "rooms",
        },
        {
          label: "Workshop 90 min: intro 15, two breakouts of 25, wrap-up: wrap-up minutes",
          answer: 25,
          unit: "min",
        },
        {
          label: "Booking page offers 30-min slots from 09:00 to 12:00: slots per day",
          answer: 6,
          unit: "slots",
        },
      ],
      ["36 ÷ 6; 90 − 15 − 50; 180 ÷ 30.", "36 ÷ 6; 90 − 15 − 50; 180 ÷ 30."],
    ),
    "gws-apps-script": order(
      [
        "Panga hatua za kutengeneza Apps Script inayotuma email moja kwa moja kutoka Sheets.",
        "Order the steps to build an Apps Script that emails automatically from Sheets.",
      ],
      [
        "Open the Sheet → Extensions → Apps Script",
        "Write a function that reads the rows",
        "Use GmailApp.sendEmail for each row",
        "Run once and authorise the permissions",
        "Check the emails arrived correctly",
        "Add a time-driven trigger (e.g. daily)",
      ],
      ["Jaribu kwa mkono kwanza, trigger mwisho.", "Test manually first, add the trigger last."],
    ),
    "gws-security": match(
      ["Salama au hatari kwa akaunti ya Google?", "Safe or risky for a Google account?"],
      ["Safe", "Risky"],
      [
        ["2-Step Verification with an authenticator app", "Safe"],
        ["Sharing your password with a colleague", "Risky"],
        ["Running Security Checkup every few months", "Safe"],
        ["Giving a random quiz app access to your Drive", "Risky"],
        ["Recovery phone and email kept up to date", "Safe"],
        ["Clicking 'verify your account' links in emails", "Risky"],
      ],
      [
        "Kamwe usishiriki password; tumia 2-Step Verification.",
        "Never share passwords; use 2-Step Verification.",
      ],
    ),
  },
};

/** Fill in labs for lessons that have none. */
export function withLabs<
  T extends { slug: string; chapters: { lessons: { id: string; lab?: Lab }[] }[] },
>(c: T): T {
  const patch = LAB_PATCH[c.slug];
  if (!patch) return c;
  return {
    ...c,
    chapters: c.chapters.map((ch) => ({
      ...ch,
      lessons: ch.lessons.map((l) => (!l.lab && patch[l.id] ? { ...l, lab: patch[l.id] } : l)),
    })),
  };
}
