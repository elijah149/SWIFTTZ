import { deep2 } from "@/lib/learn/deep2";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "gws-overview": deep2({
    about: [
      [
        "Akaunti ya Google ya bure (@gmail.com) inakupa Gmail, Drive (GB 15 zinazoshirikiwa na Gmail na Photos), Docs, Sheets, Slides, Forms, Calendar, Meet na Keep. Google Workspace ya kulipia (kwa biashara na taasisi) inaongeza barua pepe ya jina la kampuni (asha@kampuni.co.tz), hifadhi zaidi, Shared drives na udhibiti wa admin.",
        "A free Google account (@gmail.com) gives you Gmail, Drive (15 GB shared with Gmail and Photos), Docs, Sheets, Slides, Forms, Calendar, Meet and Keep. Paid Google Workspace (for businesses and institutions) adds email on the company domain (asha@company.co.tz), more storage, Shared drives and admin controls.",
      ],
      [
        "Faida kuu: kila kitu kinahifadhiwa mtandaoni kiotomatiki (hakuna Save), unaweza kufanya kazi kwenye simu au kompyuta yoyote, watu wengi wanahariri faili moja kwa wakati mmoja, na Version history inahifadhi matoleo yote. Offline mode (Drive settings) inaruhusu kuhariri bila internet.",
        "Main benefits: everything saves online automatically (no Save button), you can work from any phone or computer, many people edit one file at once, and Version history keeps every version. Offline mode (Drive settings) allows editing without internet.",
      ],
      [
        "Programu za Google zinasoma na kuhifadhi faili za Microsoft Office (.docx, .xlsx, .pptx). Unaweza kufungua faili la Word kwenye Docs, kulihariri, na kulipakua tena kama .docx au PDF (File → Download).",
        "Google apps read and save Microsoft Office files (.docx, .xlsx, .pptx). You can open a Word file in Docs, edit it, and download it again as .docx or PDF (File → Download).",
      ],
    ],
    table: [
      [
        ["App", "App"],
        ["Inafanana na", "Similar to"],
        ["Tumia kwa", "Use for"],
      ],
      ["Docs", "Word", ["Ripoti, barua, notes", "Reports, letters, notes"]],
      ["Sheets", "Excel", ["Bajeti, orodha, data", "Budgets, lists, data"]],
      ["Slides", "PowerPoint", ["Mawasilisho", "Presentations"]],
      ["Forms", "—", ["Tafiti, usajili, majaribio", "Surveys, registration, quizzes"]],
      ["Meet", "Zoom/Teams", ["Mikutano ya video", "Video meetings"]],
    ],
    steps: [
      ["Ingia kwenye akaunti yako kwenye drive.google.com.", "Sign in to drive.google.com."],
      [
        "Bofya gridi ya programu (vitone 9) kuona apps zote.",
        "Click the app grid (9 dots) to see all apps.",
      ],
      ["Unda Doc, Sheet na Slide mpya kutoka New.", "Create a new Doc, Sheet and Slide from New."],
      ["Pakia faili la Word na ulifungue kwenye Docs.", "Upload a Word file and open it in Docs."],
      [
        "Sakinisha Drive, Docs na Sheets kwenye simu.",
        "Install Drive, Docs and Sheets on your phone.",
      ],
    ],
    example: [
      "Kikundi cha wanafunzi 5 kinaandika ripoti moja. Badala ya kutumiana faili za Word kwa WhatsApp (ripoti_v3_final_Juma.docx), wanatumia Google Doc moja. Kila mtu anaandika sehemu yake kwa wakati mmoja, na mwalimu anapata link moja.",
      "A group of 5 students writes one report. Instead of passing Word files over WhatsApp (report_v3_final_Juma.docx), they use one Google Doc. Everyone writes their part at the same time, and the lecturer gets one link.",
    ],
    mistakes: [
      [
        "Kujaza GB 15 kwa video na picha za WhatsApp.",
        "Filling 15 GB with WhatsApp videos and photos.",
      ],
      ["Kutumia akaunti ya mtu mwingine.", "Using someone else's account."],
      [
        "Kupakua na kupakia upya badala ya kushiriki link.",
        "Downloading and re-uploading instead of sharing a link.",
      ],
    ],
    practice: [
      [
        "Angalia hifadhi yako kwenye one.google.com/storage.",
        "Check your storage at one.google.com/storage.",
      ],
      ["Washa Offline mode kwenye Drive.", "Turn on Offline mode in Drive."],
      [
        "Fungua faili la Excel kwenye Sheets na ulipakue kama .xlsx.",
        "Open an Excel file in Sheets and download it as .xlsx.",
      ],
    ],
  }),
  "gws-gmail": deep2({
    about: [
      [
        "To ni kwa wanaotakiwa kuchukua hatua; Cc kwa wanaopaswa kujua tu; Bcc kwa wapokeaji wengi wasioonane (mf. tangazo kwa wateja). Reply humjibu mtumaji tu; Reply all humjibu kila mtu; tumia Reply all kwa makini.",
        "To is for people who must act; Cc for those who only need to know; Bcc for many recipients who shouldn't see each other (e.g. an announcement to customers). Reply answers only the sender; Reply all answers everyone; use Reply all carefully.",
      ],
      [
        'Muundo wa email ya kitaalamu: Subject wazi ("Maombi ya nafasi ya Technician – Asha Mwakyusa"), salamu ("Habari Bw. Juma,"), sentensi ya kwanza inayoeleza lengo, aya fupi 2–3, ombi au hatua inayofuata, shukrani, na saini yenye jina, cheo na simu.',
        'Professional email structure: a clear Subject ("Application for Technician position – Asha Mwakyusa"), a greeting ("Dear Mr Juma,"), a first sentence stating the purpose, 2–3 short paragraphs, the request or next step, thanks, and a signature with name, title and phone.',
      ],
      [
        "Viambatisho hadi MB 25; zaidi ya hapo Gmail inaweka link ya Drive. Andika ndani ya email kwamba kuna kiambatisho. Weka saini kwenye Settings → See all settings → General → Signature.",
        "Attachments up to 25 MB; above that Gmail inserts a Drive link. Mention the attachment in the email. Set a signature in Settings → See all settings → General → Signature.",
      ],
    ],
    steps: [
      ["Compose → andika anwani ya mpokeaji.", "Compose → enter the recipient's address."],
      ["Andika Subject inayoeleza lengo.", "Write a Subject that states the purpose."],
      [
        "Andika salamu, lengo, maelezo mafupi na hatua inayofuata.",
        "Write greeting, purpose, brief details and next step.",
      ],
      ["Ambatisha PDF na uitaje kwenye maandishi.", "Attach the PDF and mention it in the text."],
      ["Soma tena, hakikisha anwani sahihi, kisha Send.", "Re-read, check addresses, then Send."],
    ],
    example: [
      'Subject: "Ombi la nukuu ya bei – vifaa 20 vya ESP32". Mwili: "Habari, naomba nukuu ya ESP32 DevKit 20 pamoja na gharama ya usafirishaji kwenda Mwenge. Tunahitaji kufikia 18 Desemba. Asante, Neema Moshi, SwiftTech Tz, 0676 100 171." Msambazaji anaelewa ombi mara moja.',
      'Subject: "Price quote request – 20 ESP32 boards". Body: "Hello, please send a quote for 20 ESP32 DevKits including delivery to Mwenge. We need them by 18 December. Thank you, Neema Moshi, SwiftTech Tz, 0676 100 171." The supplier understands the request immediately.',
    ],
    mistakes: [
      ['Subject tupu au "Habari".', 'Empty subject or "Hello".'],
      ["Kusahau kiambatisho.", "Forgetting the attachment."],
      [
        "Kuweka wateja wote kwenye To/Cc badala ya Bcc.",
        "Putting all customers in To/Cc instead of Bcc.",
      ],
    ],
    practice: [
      ["Weka saini ya kitaalamu kwenye Gmail yako.", "Set a professional Gmail signature."],
      [
        "Andika email ya maombi ya kazi yenye CV ya PDF.",
        "Write a job application email with a PDF CV.",
      ],
      ["Tuma tangazo kwa watu 5 kwa Bcc.", "Send an announcement to 5 people with Bcc."],
    ],
  }),
  "gws-gmail-organise": deep2({
    about: [
      [
        'Gmail hutumia labels badala ya folda: email moja inaweza kuwa na labels nyingi ("Wateja" na "Ankara"). Archive huondoa email kwenye Inbox bila kuifuta; bado inapatikana kwa search na kwenye label zake. Star na Important huonyesha vipaumbele.',
        'Gmail uses labels instead of folders: one email can have many labels ("Clients" and "Invoices"). Archive removes email from the Inbox without deleting it; it\'s still found by search and in its labels. Star and Important mark priorities.',
      ],
      [
        "Search operators hupata email haraka: from:asha@… , to:, subject:ankara, has:attachment, filename:pdf, after:2026/11/01 before:2026/12/01, larger:10M, label:wateja, is:unread. Unaweza kuyaunganisha: from:benki has:attachment after:2026/01/01.",
        "Search operators find email fast: from:asha@… , to:, subject:invoice, has:attachment, filename:pdf, after:2026/11/01 before:2026/12/01, larger:10M, label:clients, is:unread. You can combine them: from:bank has:attachment after:2026/01/01.",
      ],
      [
        "Kufuta nafasi: tafuta larger:10M au has:attachment older_than:2y, futa zisizohitajika, kisha Empty Trash. Hii inarudisha hifadhi ya Drive pia kwa sababu GB 15 zinashirikiwa.",
        "Freeing space: search larger:10M or has:attachment older_than:2y, delete what you don't need, then Empty Trash. This frees Drive space too because the 15 GB is shared.",
      ],
    ],
    table: [
      [
        ["Lengo", "Goal"],
        ["Search", "Search"],
      ],
      [["Ankara zote za PDF", "All PDF invoices"], "subject:ankara filename:pdf"],
      [["Barua za benki mwaka huu", "This year's bank emails"], "from:benki after:2026/01/01"],
      [["Email kubwa za kufuta", "Large emails to delete"], "larger:10M"],
      [["Zisizosomwa za mteja", "Unread from a client"], "from:client@… is:unread"],
    ],
    steps: [
      ["Unda labels: Wateja, Ankara, Shule.", "Create labels: Clients, Invoices, School."],
      ["Weka label kwenye email 5 na Archive.", "Label 5 emails and Archive them."],
      [
        "Jaribu search operators 3 kutoka kwenye jedwali.",
        "Try 3 search operators from the table.",
      ],
      [
        "Tafuta larger:10M na ufute zisizohitajika.",
        "Search larger:10M and delete what isn't needed.",
      ],
      ["Empty Trash na angalia hifadhi.", "Empty Trash and check storage."],
    ],
    example: [
      "Mhasibu anahitaji ankara zote za msambazaji mmoja za mwaka 2026 kwa ukaguzi. from:msambazaji@… filename:pdf after:2026/01/01 inazipata 46 kwa sekunde, na anazipakua zote.",
      "An accountant needs all 2026 invoices from one supplier for an audit. from:supplier@… filename:pdf after:2026/01/01 finds 46 in seconds, and she downloads them all.",
    ],
    mistakes: [
      ["Kufuta email muhimu badala ya Archive.", "Deleting important email instead of archiving."],
      ["Inbox yenye email 10,000 zisizosomwa.", "An inbox with 10,000 unread emails."],
      ["Labels nyingi mno zisizotumika.", "Too many unused labels."],
    ],
    practice: [
      [
        "Fikia Inbox safi kwa kuweka labels na Archive.",
        "Reach a clean inbox by labelling and archiving.",
      ],
      ["Tafuta email zote zenye PDF za mwezi uliopita.", "Find all last month's emails with PDFs."],
      ["Futa MB 500 za email kubwa za zamani.", "Delete 500 MB of old large emails."],
    ],
  }),
  "gws-drive": deep2({
    about: [
      [
        "My Drive ni hifadhi yako binafsi; Shared with me ni faili ulizoshirikiwa (hazitumii hifadhi yako); Recent, Starred, na Trash (faili zinakaa siku 30 kabla ya kufutwa kabisa). Faili za Google (Docs, Sheets, Slides) hazitumii hifadhi ukilinganisha na faili zilizopakiwa.",
        "My Drive is your personal storage; Shared with me holds files others shared (they don't use your storage); Recent, Starred, and Trash (files stay 30 days before permanent deletion). Native Google files (Docs, Sheets, Slides) use little storage compared to uploaded files.",
      ],
      [
        "Panga kwa folda zenye majina ya wazi na namba za mpangilio (01_Shule, 02_Kazi, 03_Biashara). Tumia rangi za folda kwa vipaumbele. Drive for desktop (Windows/Mac) husawazisha folda za kompyuta na Drive; kwenye Ubuntu unaweza kutumia browser au zana kama rclone.",
        "Organise with clearly named, numbered folders (01_School, 02_Work, 03_Business). Use folder colours for priorities. Drive for desktop (Windows/Mac) syncs computer folders with Drive; on Ubuntu use the browser or tools like rclone.",
      ],
      [
        "Search ya Drive inatafuta hata maandishi ndani ya PDF na picha (OCR). Tumia vichujio: type:pdf, owner:me, au bofya Search options kwa tarehe na aina.",
        "Drive search finds text even inside PDFs and images (OCR). Use filters: type:pdf, owner:me, or click Search options for date and type.",
      ],
    ],
    steps: [
      ["Unda folda 3 kuu zenye namba.", "Create 3 numbered main folders."],
      ["Pakia faili kwa kuburuta kwenye folda.", "Upload files by dragging into folders."],
      ["Ongeza rangi na Star kwa folda muhimu.", "Add colours and Star important folders."],
      [
        "Washa backup ya picha kwenye Google Photos ya simu (ukipenda).",
        "Turn on phone photo backup in Google Photos (optional).",
      ],
      ["Jaribu search ya maandishi ndani ya PDF.", "Try searching text inside a PDF."],
    ],
    example: [
      "Laptop ya mwanafunzi inaharibika wiki mbili kabla ya kuwasilisha mradi. Kwa kuwa folda ya mradi ilikuwa inasawazishwa na Drive, anaingia kwenye kompyuta ya maktaba na kuendelea pale alipoachia bila kupoteza chochote.",
      "A student's laptop breaks two weeks before a project deadline. Because the project folder synced to Drive, she signs in on a library computer and continues where she left off without losing anything.",
    ],
    mistakes: [
      ["Faili zote kwenye My Drive bila folda.", "Everything in My Drive with no folders."],
      [
        "Kusahau kuondoka (sign out) kwenye kompyuta za umma.",
        "Forgetting to sign out on public computers.",
      ],
      [
        "Kufuta faili zilizoshirikiwa ukifikiri ni nakala yako.",
        "Deleting shared files thinking they're your copy.",
      ],
    ],
    practice: [
      ["Panga Drive yako kwa folda kuu 4.", "Organise your Drive into 4 main folders."],
      ["Tafuta PDF zako zote kwa type:pdf.", "Find all your PDFs with type:pdf."],
      ["Rejesha faili kutoka Trash.", "Restore a file from Trash."],
    ],
  }),
  "gws-sharing": deep2({
    about: [
      [
        "Ruhusa tatu: Viewer (anaona tu), Commenter (anaona na kuweka comments/suggestions), Editor (anabadilisha, na kwa default anaweza kushiriki na wengine). Owner ndiye mwenye faili na anaweza kulifuta au kuhamisha umiliki.",
        "Three roles: Viewer (sees only), Commenter (sees and adds comments/suggestions), Editor (changes, and by default can share with others). The Owner owns the file and can delete it or transfer ownership.",
      ],
      [
        'General access: Restricted (watu walioongezwa tu), Anyone with the link (yeyote mwenye link, bila kuingia), au shirika lako (kwa Workspace). Link ya "Anyone with the link – Editor" ni hatari: yeyote akipata link anaweza kubadilisha au kufuta maudhui.',
        'General access: Restricted (only added people), Anyone with the link (anyone with the link, no sign-in), or your organisation (Workspace). An "Anyone with the link – Editor" link is risky: whoever gets it can change or erase the content.',
      ],
      [
        "Settings (gia kwenye dirisha la Share): zuia Editors kubadilisha ruhusa, zuia Viewers kupakua/kuchapisha/kunakili. Kwa Workspace unaweza kuweka tarehe ya kuisha kwa ruhusa. Kagua mara kwa mara faili ulizoshiriki kwa umma.",
        "Settings (gear in the Share dialog): stop Editors changing permissions, stop Viewers downloading/printing/copying. In Workspace you can set access expiry dates. Regularly review files you've shared publicly.",
      ],
    ],
    table: [
      [
        ["Hali", "Situation"],
        ["Ruhusa inayofaa", "Right access"],
      ],
      [["Mwalimu anasoma ripoti", "Lecturer reads a report"], "Viewer / Commenter"],
      [["Mwenzako wa kikundi", "Group member"], "Editor"],
      [["Bango la tukio kwa umma", "Public event poster"], "Anyone with the link – Viewer"],
      [["Mteja anatoa maoni", "Client gives feedback"], "Commenter"],
      [
        ["Orodha ya mishahara", "Payroll sheet"],
        ["Restricted, watu wachache", "Restricted, few people"],
      ],
    ],
    steps: [
      ["Bofya Share kwenye faili.", "Click Share on a file."],
      [
        "Ongeza email ya mtu na chagua Viewer/Commenter/Editor.",
        "Add a person's email and choose Viewer/Commenter/Editor.",
      ],
      ["Andika ujumbe mfupi na Send.", "Write a short message and Send."],
      ["Badilisha General access kulingana na hitaji.", "Set General access as needed."],
      [
        "Fungua Settings na zuia kupakua kwa Viewers kama ni nyeti.",
        "Open Settings and block downloads for Viewers if sensitive.",
      ],
    ],
    example: [
      'Mwanafunzi anashiriki ripoti ya kikundi kwa "Anyone with the link – Editor" kwenye group la WhatsApp la darasa. Mtu anafuta sura nzima kwa bahati mbaya. Kwa Version history wanairejesha, na baadaye wanabadilisha kuwa Restricted na kuongeza wanakikundi tu kama Editors.',
      'A student shares a group report as "Anyone with the link – Editor" in the class WhatsApp group. Someone accidentally deletes a whole chapter. They restore it with Version history, then switch to Restricted and add only group members as Editors.',
    ],
    mistakes: [
      ["Kushiriki kwa umma kama Editor.", "Sharing publicly as Editor."],
      ["Kushiriki taarifa nyeti kwa link ya umma.", "Sharing sensitive data via a public link."],
      ["Kutoondoa watu walioondoka kwenye timu.", "Not removing people who left the team."],
    ],
    practice: [
      [
        "Shiriki faili kwa ruhusa tatu tofauti kwa marafiki 3.",
        "Share a file with three different roles to 3 friends.",
      ],
      ["Badilisha link ya umma kuwa Restricted.", "Change a public link to Restricted."],
      [
        'Angalia "Shared with me" na uondoe usiyohitaji.',
        'Review "Shared with me" and remove what you don\'t need.',
      ],
    ],
  }),
  "gws-docs": deep2({
    about: [
      [
        "Docs ina Editing, Suggesting na Viewing modes (kona ya juu kulia). Suggesting ni kama Track Changes: mabadiliko yanaonekana kama mapendekezo ambayo mwenye hati anakubali au kukataa. Comments (Ctrl + Alt + M) zinaweza kumtaja mtu kwa @jina, na kumpa kazi (Assign to).",
        "Docs has Editing, Suggesting and Viewing modes (top right). Suggesting is like Track Changes: edits appear as suggestions the owner accepts or rejects. Comments (Ctrl + Alt + M) can mention someone with @name and assign them a task (Assign to).",
      ],
      [
        "Docs ina Headings (Normal text, Heading 1, 2, 3), Table of contents (Insert → Table of contents), Document outline (kushoto), Explore, Voice typing (Tools → Voice typing, inafaa kuandika kwa sauti), na Word count (Ctrl + Shift + C). Pageless mode huondoa kurasa kwa hati za mtandaoni.",
        "Docs has Headings (Normal text, Heading 1, 2, 3), a Table of contents (Insert → Table of contents), Document outline (left), Explore, Voice typing (Tools → Voice typing, handy for dictation), and Word count (Ctrl + Shift + C). Pageless mode removes page breaks for online documents.",
      ],
      [
        "Version history (File → Version history, Ctrl + Alt + Shift + H) inaonyesha nani alibadilisha nini na lini, na unaweza kurejesha toleo lolote au kulipa jina (Name current version).",
        "Version history (File → Version history, Ctrl + Alt + Shift + H) shows who changed what and when, and you can restore any version or name it (Name current version).",
      ],
    ],
    steps: [
      [
        "Unda Doc na weka Headings kwa sehemu kuu.",
        "Create a Doc and apply Headings to main sections.",
      ],
      ["Insert → Table of contents.", "Insert → Table of contents."],
      [
        "Shiriki na mwenzako kama Editor; mwombe atumie Suggesting.",
        "Share with a classmate as Editor; ask them to use Suggesting.",
      ],
      ["Kubali/kataa mapendekezo; jibu comments.", "Accept/reject suggestions; reply to comments."],
      ['Name current version "Rasimu ya kwanza".', 'Name current version "First draft".'],
      ["File → Download → PDF au .docx.", "File → Download → PDF or .docx."],
    ],
    example: [
      "Timu ya watu 4 inaandika pendekezo la mradi. Kila mmoja amepewa sehemu kwa comment yenye @jina na Assign. Kiongozi anaona kwenye comments nani amemaliza, anapitia mapendekezo kwa Suggesting, na anahifadhi toleo lililowasilishwa kwa jina.",
      "A team of 4 writes a project proposal. Each member is assigned a section via an @mention comment with Assign. The leader sees in comments who has finished, reviews edits in Suggesting mode, and names the submitted version.",
    ],
    mistakes: [
      ["Kuhariri hati ya mtu bila Suggesting.", "Editing someone's document without Suggesting."],
      [
        'Kunakili Doc kila mara ("Copy of Copy of…") badala ya Version history.',
        'Copying the Doc repeatedly ("Copy of Copy of…") instead of using Version history.',
      ],
      ["Kutumia bold badala ya Headings.", "Using bold instead of Headings."],
    ],
    practice: [
      ["Tumia Voice typing kuandika aya moja.", "Use Voice typing to write one paragraph."],
      ["Mpe mwenzako kazi kwa comment ya Assign.", "Assign a classmate a task via comment."],
      ["Rejesha toleo la zamani la Doc.", "Restore an older version of a Doc."],
    ],
  }),
  "gws-sheets": deep2({
    about: [
      [
        "Sheets inatumia fomula karibu zote za Excel (SUM, IF, VLOOKUP, XLOOKUP, SUMIFS, FILTER, SORT, UNIQUE). Faida zake: kushirikiana live, historia ya matoleo, kuunganishwa na Forms, na functions maalum kama GOOGLEFINANCE, GOOGLETRANSLATE, IMPORTRANGE na QUERY.",
        "Sheets uses almost all Excel formulas (SUM, IF, VLOOKUP, XLOOKUP, SUMIFS, FILTER, SORT, UNIQUE). Its advantages: live collaboration, version history, Forms integration, and special functions like GOOGLEFINANCE, GOOGLETRANSLATE, IMPORTRANGE and QUERY.",
      ],
      [
        "Kwa bajeti: nguzo za Tarehe, Maelezo, Aina (drop-down: Chakula, Usafiri, Ada, Mawasiliano…), Kiasi. Muhtasari kwa SUMIF ya kila aina, na chati ya pie au bar. Data → Data validation huunda drop-downs; Format → Conditional formatting huonyesha matumizi makubwa.",
        "For a budget: columns Date, Description, Category (drop-down: Food, Transport, Fees, Airtime…), Amount. Summarise with SUMIF per category and a pie or bar chart. Data → Data validation creates drop-downs; Format → Conditional formatting highlights big spends.",
      ],
      [
        "Protected ranges (Data → Protect sheets and ranges) huzuia watu kubadilisha fomula au vichwa kwenye faili linaloshirikiwa. Filter views humruhusu kila mtu kuchuja bila kubadilisha muonekano wa wengine.",
        "Protected ranges (Data → Protect sheets and ranges) stop people changing formulas or headers in a shared file. Filter views let each person filter without changing what others see.",
      ],
    ],
    steps: [
      [
        "Tengeneza vichwa: Tarehe, Maelezo, Aina, Kiasi.",
        "Create headers: Date, Description, Category, Amount.",
      ],
      ["Data validation → drop-down ya aina.", "Data validation → category drop-down."],
      ["Jaza matumizi ya wiki moja.", "Fill in one week of spending."],
      ["Muhtasari: =SUMIF(C:C,F2,D:D) kwa kila aina.", "Summary: =SUMIF(C:C,F2,D:D) per category."],
      ["Insert → Chart → pie ya muhtasari.", "Insert → Chart → pie of the summary."],
      ["Linda nguzo ya fomula.", "Protect the formula column."],
    ],
    example: [
      "Mwanafunzi anagundua kupitia bajeti ya Sheets kwamba 32% ya fedha zake za mwezi zinaenda kwenye vifurushi vya data. Anabadilisha kifurushi cha wiki kuwa cha mwezi na kuokoa takriban TSh 15,000 kwa mwezi.",
      "Through a Sheets budget, a student discovers 32% of his monthly money goes to data bundles. He switches from weekly to monthly bundles and saves about TSh 15,000 a month.",
    ],
    mistakes: [
      [
        'Aina zilizoandikwa kwa njia tofauti ("chakula", "Chakula ").',
        'Categories typed differently ("food", "Food ").',
      ],
      [
        "Kushiriki bajeti ya familia kama Editor kwa kila mtu bila kulinda fomula.",
        "Sharing a family budget as Editor for all without protecting formulas.",
      ],
      ["Kuandika jumla kwa mkono.", "Typing totals by hand."],
    ],
    practice: [
      [
        "Tengeneza bajeti ya mwezi yenye drop-down na chati.",
        "Build a monthly budget with a drop-down and chart.",
      ],
      ["Tumia GOOGLETRANSLATE kutafsiri orodha ya maneno.", "Use GOOGLETRANSLATE on a word list."],
      ["Unda Filter view yako binafsi.", "Create your own Filter view."],
    ],
  }),
  "gws-calendar": deep2({
    about: [
      [
        "Tukio la Calendar lina kichwa, tarehe na saa, mahali, maelezo, wageni (guests), ukumbusho (notifications), na link ya Google Meet (Add Google Meet video conferencing). Wageni wanapokea mwaliko kwa email na wanajibu Yes/No/Maybe.",
        "A Calendar event has a title, date and time, location, description, guests, reminders (notifications), and a Google Meet link (Add Google Meet video conferencing). Guests receive an email invitation and reply Yes/No/Maybe.",
      ],
      [
        "Matukio yanayojirudia (Does not repeat → Weekly on Monday) yanafaa kwa vipindi vya darasa na mikutano ya timu. Find a time inaonyesha ratiba za wageni (kwa Workspace) ili kuchagua muda wote wanapatikana. Kalenda tofauti (Kazi, Shule, Binafsi) zenye rangi tofauti husaidia kuona maisha yote kwa mtazamo mmoja.",
        "Recurring events (Does not repeat → Weekly on Monday) suit classes and team meetings. Find a time shows guests' schedules (in Workspace) to choose a time everyone is free. Separate calendars (Work, School, Personal) in different colours help you see your whole life at a glance.",
      ],
      [
        "Saa za eneo: Calendar inatumia time zone ya kifaa chako (Tanzania: EAT, UTC+3). Kwa mikutano na watu wa nchi nyingine, Calendar inaonyesha muda kwa saa zao wenyewe; ongeza secondary time zone kwenye Settings.",
        "Time zones: Calendar uses your device's time zone (Tanzania: EAT, UTC+3). For meetings with people abroad, Calendar shows the time in their own zone; add a secondary time zone in Settings.",
      ],
    ],
    steps: [
      ["Bofya siku/saa → More options.", "Click a day/time → More options."],
      [
        "Andika kichwa, mahali na maelezo (agenda).",
        "Enter title, location and description (agenda).",
      ],
      ["Ongeza Google Meet na wageni.", "Add Google Meet and guests."],
      [
        "Weka notifications dakika 30 na siku 1 kabla.",
        "Set notifications 30 minutes and 1 day before.",
      ],
      ["Save → Send kwa wageni.", "Save → Send to guests."],
    ],
    example: [
      "Klabu ya teknolojia inaweka mkutano wa kila Jumatano saa 10 jioni wenye link ya Meet ya kudumu na agenda kwenye maelezo. Wanachama wapya wanaongezwa kwenye mfululizo mzima, na hakuna anayesahau kwa sababu ya ukumbusho.",
      "A tech club sets a weekly Wednesday 4 pm meeting with a permanent Meet link and agenda in the description. New members are added to the whole series, and nobody forgets thanks to reminders.",
    ],
    mistakes: [
      [
        "Kutuma link ya Meet kwa WhatsApp badala ya mwaliko wa Calendar.",
        "Sending a Meet link via WhatsApp instead of a Calendar invite.",
      ],
      ["Mikutano bila agenda.", "Meetings without an agenda."],
      ["Saa zisizo sahihi kwa wageni wa nchi nyingine.", "Wrong times for guests abroad."],
    ],
    practice: [
      [
        "Tengeneza ratiba ya darasa inayojirudia kila wiki.",
        "Create a weekly recurring class schedule.",
      ],
      [
        "Tuma mwaliko wenye Meet na agenda kwa marafiki 2.",
        "Send an invite with Meet and agenda to 2 friends.",
      ],
      ["Tengeneza kalenda 2 zenye rangi tofauti.", "Create 2 calendars with different colours."],
    ],
  }),
  "gws-forms": deep2({
    about: [
      [
        "Aina za maswali: Short answer, Paragraph, Multiple choice, Checkboxes, Dropdown, Linear scale (1–5), Multiple choice grid, Date, Time, na File upload (inahitaji wajibuji kuingia Google). Required huhakikisha swali linajibiwa; Response validation hukagua (mf. namba ya simu tarakimu 10, email sahihi).",
        "Question types: Short answer, Paragraph, Multiple choice, Checkboxes, Dropdown, Linear scale (1–5), Multiple choice grid, Date, Time, and File upload (requires respondents to sign in). Required ensures an answer; Response validation checks it (e.g. 10-digit phone, valid email).",
      ],
      [
        'Sections na "Go to section based on answer" huunda fomu zenye matawi: mf. ukichagua "Mwanafunzi" unaenda sehemu ya chuo, ukichagua "Mfanyakazi" unaenda sehemu ya kampuni. Settings → Make this a quiz huweka majibu sahihi, alama na maelezo (feedback).',
        'Sections and "Go to section based on answer" create branching forms: e.g. choosing "Student" goes to a college section, "Employee" to a company section. Settings → Make this a quiz sets correct answers, points and feedback.',
      ],
      [
        "Responses → Link to Sheets hupeleka kila jibu kwenye Google Sheet kwa wakati halisi, ambapo unaweza kuchuja, kuchambua, au kutumia Mail Merge. Limit to 1 response huzuia mtu kujibu mara mbili (inahitaji kuingia).",
        "Responses → Link to Sheets sends each answer to a Google Sheet in real time, where you can filter, analyse, or mail-merge. Limit to 1 response stops duplicates (requires sign-in).",
      ],
    ],
    steps: [
      [
        "Unda Form: kichwa na maelezo ya madhumuni.",
        "Create a Form: title and purpose description.",
      ],
      [
        "Ongeza maswali: Jina, Simu (validation), Kozi (dropdown), Tarehe.",
        "Add questions: Name, Phone (validation), Course (dropdown), Date.",
      ],
      ["Weka Required kwenye maswali muhimu.", "Mark key questions Required."],
      ["Responses → Link to Sheets.", "Responses → Link to Sheets."],
      [
        "Send → link fupi au QR code; jaribu kujibu mwenyewe.",
        "Send → short link or QR code; test it yourself.",
      ],
    ],
    example: [
      "Warsha ya Arduino inapokea usajili wa watu 180 kupitia Form yenye QR kwenye bango. Sheet iliyounganishwa inaonyesha idadi kwa kila chuo, na orodha inatumika kutengeneza vyeti kwa Mail Merge baada ya warsha.",
      "An Arduino workshop collects 180 registrations through a Form with a QR code on the poster. The linked Sheet shows counts per college, and the list later feeds Mail Merge certificates.",
    ],
    mistakes: [
      ["Maswali mengi yasiyo ya lazima.", "Too many unnecessary questions."],
      [
        "Short answer badala ya dropdown kwa majibu yanayojulikana.",
        "Short answer instead of dropdown for known options.",
      ],
      [
        "Kukusanya taarifa nyeti bila kueleza matumizi yake.",
        "Collecting sensitive data without explaining its use.",
      ],
    ],
    practice: [
      [
        "Tengeneza fomu ya usajili yenye validation ya simu.",
        "Build a registration form with phone validation.",
      ],
      ["Tengeneza quiz ya maswali 5 yenye feedback.", "Create a 5-question quiz with feedback."],
      ["Ongeza sections zenye matawi.", "Add branching sections."],
    ],
  }),
  "gws-sheets-pro": deep2({
    about: [
      [
        "QUERY inatumia lugha kama SQL ndani ya Sheets: =QUERY(A1:E500,\"select B, sum(E) where C='Dar' group by B order by sum(E) desc\",1). Inachuja, kujumlisha na kupanga kwa fomula moja, kama PivotTable inayojisasisha.",
        "QUERY uses an SQL-like language inside Sheets: =QUERY(A1:E500,\"select B, sum(E) where C='Dar' group by B order by sum(E) desc\",1). It filters, aggregates and sorts in one formula, like a self-updating PivotTable.",
      ],
      [
        'IMPORTRANGE("url_ya_sheet","Sheet1!A1:D100") huleta data kutoka faili jingine (lazima ubofye Allow access mara ya kwanza). Inafaa kwa dashboard inayokusanya data za matawi kadhaa. ARRAYFORMULA huendesha fomula kwenye nguzo nzima, na inafanya kazi vizuri na majibu ya Forms yanayoongezeka.',
        'IMPORTRANGE("sheet_url","Sheet1!A1:D100") pulls data from another file (click Allow access the first time). It suits a dashboard combining several branches\' data. ARRAYFORMULA runs a formula over a whole column and works well with growing Forms responses.',
      ],
      [
        'Functions nyingine muhimu: GOOGLEFINANCE("CURRENCY:USDTZS") kwa kiwango cha ubadilishaji, SPARKLINE kwa chati ndogo ndani ya seli, IMAGE kuweka picha kwenye seli, na REGEXEXTRACT kutoa sehemu za maandishi.',
        'Other useful functions: GOOGLEFINANCE("CURRENCY:USDTZS") for exchange rates, SPARKLINE for in-cell mini charts, IMAGE to put pictures in cells, and REGEXEXTRACT to pull parts of text.',
      ],
    ],
    table: [
      [
        ["Lengo", "Goal"],
        ["Fomula", "Formula"],
      ],
      [["Jumla kwa mkoa", "Total by region"], '=QUERY(A:E,"select C, sum(E) group by C",1)'],
      [["Data ya tawi jingine", "Another branch's data"], '=IMPORTRANGE("https://…","Sales!A:E")'],
      [
        ["Bei × idadi kwa nguzo nzima", "Price × qty for whole column"],
        '=ARRAYFORMULA(IF(B2:B="",,B2:B*C2:C))',
      ],
      [["Kiwango cha USD→TZS", "USD→TZS rate"], '=GOOGLEFINANCE("CURRENCY:USDTZS")'],
      [["Chati ndogo", "Mini chart"], "=SPARKLINE(B2:M2)"],
    ],
    steps: [
      ["Unganisha Form na Sheet ya majibu.", "Link a Form to a responses Sheet."],
      ["Sheet mpya: ripoti kwa QUERY ya group by.", "New sheet: a report with a group-by QUERY."],
      ["Ongeza ARRAYFORMULA kwa nguzo ya hesabu.", "Add ARRAYFORMULA for a calculated column."],
      [
        "Tengeneza dashboard file inayotumia IMPORTRANGE.",
        "Build a dashboard file using IMPORTRANGE.",
      ],
      ["Ongeza SPARKLINE kwa mwenendo wa kila safu.", "Add SPARKLINE for each row's trend."],
    ],
    example: [
      "Matawi 3 ya duka yana Sheets zao za mauzo. Dashboard ya mmiliki inatumia IMPORTRANGE kuleta zote, QUERY kuzijumlisha kwa bidhaa na tawi, na GOOGLEFINANCE kubadilisha bei za dola. Inajisasisha yenyewe kila tawi likiingiza mauzo.",
      "Three shop branches keep their own sales Sheets. The owner's dashboard uses IMPORTRANGE to pull them, QUERY to total by product and branch, and GOOGLEFINANCE to convert dollar prices. It updates itself whenever a branch records a sale.",
    ],
    mistakes: [
      ["Kusahau Allow access ya IMPORTRANGE.", "Forgetting to Allow access for IMPORTRANGE."],
      [
        "Majina ya nguzo kwenye QUERY (tumia herufi A, B, C au Col1).",
        "Using header names in QUERY (use letters A, B, C or Col1).",
      ],
      ["ARRAYFORMULA isiyoshughulikia safu tupu.", "ARRAYFORMULA not handling blank rows."],
    ],
    practice: [
      ["Andika QUERY ya bidhaa 5 bora.", "Write a QUERY for the top 5 products."],
      ["Unganisha faili 2 kwa IMPORTRANGE.", "Link 2 files with IMPORTRANGE."],
      ["Tumia ARRAYFORMULA kwenye majibu ya Forms.", "Use ARRAYFORMULA on Forms responses."],
    ],
  }),
  "gws-slides": deep2({
    about: [
      [
        "Slides inafanya kazi kama PowerPoint: themes, layouts, transitions, animations, speaker notes. Faida kuu ni kushirikiana: timu inajenga wasilisho moja, kila mtu slaidi zake, na comments kwenye slaidi. Theme builder (Slide → Edit theme) ni kama Slide Master.",
        "Slides works like PowerPoint: themes, layouts, transitions, animations, speaker notes. The main advantage is collaboration: the team builds one deck, each person their slides, with comments on slides. The Theme builder (Slide → Edit theme) is like the Slide Master.",
      ],
      [
        "Kuwasilisha: Present → Presenter view (notes, saa, slaidi inayofuata). Kwenye Google Meet, Present now → A tab ili kushiriki tab ya Slides tu. Q&A ya hadhira (Presenter view → Audience tools) inawaruhusu watu kutuma maswali kwa link wakati wa wasilisho.",
        "Presenting: Present → Presenter view (notes, timer, next slide). In Google Meet, Present now → A tab to share only the Slides tab. Audience Q&A (Presenter view → Audience tools) lets people send questions via a link during the talk.",
      ],
      [
        "Unaweza kuingiza chati kutoka Sheets zinazojisasisha (Insert → Chart → From Sheets → Linked). Ukibadilisha data, bofya Update kwenye chati ya slaidi.",
        "You can insert charts from Sheets that stay linked (Insert → Chart → From Sheets → Linked). When the data changes, click Update on the slide chart.",
      ],
    ],
    steps: [
      ["Unda wasilisho na chagua theme.", "Create a deck and choose a theme."],
      [
        "Shiriki na timu; kila mtu achukue slaidi zake.",
        "Share with the team; each person takes their slides.",
      ],
      ["Ingiza chati iliyounganishwa kutoka Sheets.", "Insert a linked chart from Sheets."],
      ["Andika speaker notes.", "Write speaker notes."],
      [
        "Present → Presenter view; washa Audience Q&A.",
        "Present → Presenter view; start Audience Q&A.",
      ],
    ],
    example: [
      "Timu ya mradi inawasilisha mtandaoni kwa jopo la majaji. Kila mwanatimu anaongea kuhusu slaidi zake, chati ya matokeo imeunganishwa na Sheet yao ya data, na majaji wanatuma maswali kupitia Q&A bila kukatiza.",
      "A project team presents online to a judging panel. Each member speaks to their own slides, the results chart is linked to their data Sheet, and judges send questions through Q&A without interrupting.",
    ],
    mistakes: [
      [
        "Kushiriki skrini nzima na kuonyesha notifications binafsi.",
        "Sharing the whole screen and exposing private notifications.",
      ],
      ["Kila mtu anatumia theme na fonti zake.", "Each person using their own theme and fonts."],
      ["Chati zilizonakiliwa kama picha zisizojisasisha.", "Charts pasted as static pictures."],
    ],
    practice: [
      ["Jenga wasilisho la kikundi la slaidi 6.", "Build a 6-slide group deck."],
      ["Ingiza chati iliyounganishwa na uisasishe.", "Insert a linked chart and update it."],
      ["Wasilisha kwenye Meet ukishiriki tab tu.", "Present on Meet sharing only a tab."],
    ],
  }),
  "gws-drive-pro": deep2({
    about: [
      [
        "Shared drives (Workspace) ni hifadhi ya timu: faili ni mali ya timu, si ya mtu mmoja. Mfanyakazi akiondoka, faili zinabaki. Majukumu ya wanachama: Manager, Content manager, Contributor, Commenter, Viewer.",
        "Shared drives (Workspace) are team storage: files belong to the team, not one person. When an employee leaves, files remain. Member roles: Manager, Content manager, Contributor, Commenter, Viewer.",
      ],
      [
        "Version history kwa faili zilizopakiwa (Manage versions) huhifadhi matoleo ya PDF au Word unazopakia upya kwa jina lile lile; link inabaki ile ile. Shortcuts (Add shortcut to Drive) huweka faili sehemu kadhaa bila kunakili.",
        "Version history for uploaded files (Manage versions) keeps versions of PDFs or Word files you re-upload with the same name; the link stays the same. Shortcuts (Add shortcut to Drive) place a file in several locations without copying.",
      ],
      [
        'Search ya juu: type:spreadsheet owner:me before:2026-06-01, au "neno kamili". Approvals (Workspace) huruhusu kuomba idhini rasmi ya faili. Activity panel (i) inaonyesha nani alifungua au kubadilisha nini.',
        'Advanced search: type:spreadsheet owner:me before:2026-06-01, or "exact phrase". Approvals (Workspace) let you request formal sign-off on a file. The Activity panel (i) shows who opened or changed what.',
      ],
    ],
    steps: [
      [
        "Unda Shared drive ya timu (Workspace) au folda ya pamoja (akaunti ya bure).",
        "Create a team Shared drive (Workspace) or a shared folder (free account).",
      ],
      ["Ongeza wanachama kwa majukumu sahihi.", "Add members with the right roles."],
      ["Hamisha faili za timu kutoka My Drive.", "Move team files from My Drive."],
      ["Pakia toleo jipya kwa Manage versions.", "Upload a new version via Manage versions."],
      [
        "Ongeza shortcut ya folda muhimu kwenye My Drive yako.",
        "Add a shortcut to a key folder in My Drive.",
      ],
    ],
    example: [
      "Mhasibu wa kampuni anaondoka na akaunti yake inafungwa. Faili za fedha za miaka 3 zilikuwa kwenye My Drive yake, na zinapotea mpaka admin azirudishe. Kampuni inaanzisha Shared drive ya Fedha ili isitokee tena.",
      "A company accountant leaves and her account is closed. Three years of finance files were in her My Drive and vanish until an admin restores them. The company creates a Finance Shared drive so it never happens again.",
    ],
    mistakes: [
      [
        "Faili za kampuni kwenye My Drive ya mfanyakazi.",
        "Company files in an employee's My Drive.",
      ],
      ["Nakala nyingi badala ya shortcuts.", "Many copies instead of shortcuts."],
      [
        "Kupakia toleo jipya kama faili jipya (link mpya).",
        "Uploading a new version as a new file (new link).",
      ],
    ],
    practice: [
      ["Panga folda ya timu yenye majukumu 3.", "Set up a team folder with 3 roles."],
      ["Tumia Manage versions kwenye PDF.", "Use Manage versions on a PDF."],
      ["Tafuta faili kwa search operators 3.", "Find files with 3 search operators."],
    ],
  }),
  "gws-gmail-pro": deep2({
    about: [
      [
        'Templates (Settings → Advanced → Templates: Enable) huhifadhi majibu unayoandika mara kwa mara ("Asante kwa oda yako…"). Schedule send (mshale karibu na Send) hutuma email wakati unaoutaka, mf. Jumatatu saa 2 asubuhi.',
        'Templates (Settings → Advanced → Templates: Enable) store replies you write often ("Thank you for your order…"). Schedule send (arrow next to Send) sends at a time you choose, e.g. Monday 8 am.',
      ],
      [
        'Filters (search → Create filter) huchukua hatua zenyewe: weka label, archive, star, peleka mbele (forward), au futa. Mfano: from:noreply@benki → label "Benki" na Skip the Inbox. Kwa pamoja na Inbox categories (Primary, Promotions, Social), Inbox inabaki na muhimu tu.',
        'Filters (search → Create filter) act automatically: apply a label, archive, star, forward, or delete. Example: from:noreply@bank → label "Bank" and Skip the Inbox. With Inbox categories (Primary, Promotions, Social), the Inbox keeps only what matters.',
      ],
      [
        "Shortcuts (Settings → Keyboard shortcuts on): c (andika), r (jibu), a (jibu wote), e (archive), # (futa), / (search), g i (Inbox). Undo send (sekunde 5–30) hukupa muda wa kurudisha email uliyotuma kwa haraka.",
        "Shortcuts (Settings → Keyboard shortcuts on): c (compose), r (reply), a (reply all), e (archive), # (delete), / (search), g i (Inbox). Undo send (5–30 seconds) gives time to recall a hasty email.",
      ],
    ],
    steps: [
      [
        "Washa Templates na hifadhi jibu la kawaida.",
        "Enable Templates and save a standard reply.",
      ],
      [
        "Tengeneza filter ya barua za benki → label + skip Inbox.",
        "Create a bank-email filter → label + skip Inbox.",
      ],
      [
        "Washa keyboard shortcuts na Undo send ya sekunde 30.",
        "Turn on keyboard shortcuts and 30-second Undo send.",
      ],
      [
        "Andika email na Schedule send kesho asubuhi.",
        "Write an email and Schedule send for tomorrow morning.",
      ],
      [
        "Tumia e na # kusafisha Inbox kwa dakika 5.",
        "Use e and # to clean the inbox in 5 minutes.",
      ],
    ],
    example: [
      "Duka la mtandaoni linapokea maswali 40 kwa siku kuhusu bei na usafirishaji. Kwa templates 5 (bei, usafirishaji, malipo, dhamana, mahali), muda wa kujibu unashuka kutoka saa 2 hadi dakika 30 kwa siku.",
      "An online shop receives 40 daily questions about prices and delivery. With 5 templates (prices, delivery, payment, warranty, location), reply time drops from 2 hours to 30 minutes a day.",
    ],
    mistakes: [
      [
        'Templates zisizobinafsishwa ("Habari [Jina]").',
        'Unpersonalised templates ("Dear [Name]").',
      ],
      ["Filters zinazofuta email muhimu.", "Filters that delete important email."],
      [
        "Kutuma email za kazi usiku wa manane bila Schedule send.",
        "Sending work email at midnight without Schedule send.",
      ],
    ],
    practice: [
      ["Unda templates 3 za majibu ya wateja.", "Create 3 customer-reply templates."],
      ["Tengeneza filters 2 za Inbox safi.", "Create 2 filters for a clean inbox."],
      ["Jifunze shortcuts 6 na uzitumie siku 3.", "Learn 6 shortcuts and use them for 3 days."],
    ],
  }),
  "gws-meet-pro": deep2({
    about: [
      [
        "Mkutano mzuri wa mtandaoni: agenda kwenye mwaliko, muda wa kuanza na kumaliza, mwenyekiti na mwandishi wa kumbukumbu, kamera kwa wanaoongea, mics zimezimwa wasipoongea, na muhtasari wa maamuzi na kazi mwishoni.",
        "A good online meeting: an agenda in the invite, start and end times, a chair and a note-taker, cameras on for speakers, mics muted when not speaking, and a summary of decisions and tasks at the end.",
      ],
      [
        "Zana za Meet (baadhi kwa Workspace): Breakout rooms (vikundi vidogo), Polls, Q&A, Hand raise, Captions, Recording, Attendance tracking, na Background blur. Kwa akaunti za bure, mikutano ya watu 3+ ina kikomo cha dakika 60.",
        "Meet tools (some Workspace-only): Breakout rooms, Polls, Q&A, Hand raise, Captions, Recording, Attendance tracking, and Background blur. On free accounts, meetings of 3+ people are limited to 60 minutes.",
      ],
      [
        "Appointment schedule (Calendar → Create → Appointment schedule) inaunda ukurasa wa kujiwekea muda: wateja au wanafunzi wanachagua nafasi wazi na tukio linaingia kwenye kalenda yako lenye link ya Meet.",
        "Appointment schedule (Calendar → Create → Appointment schedule) creates a booking page: clients or students pick a free slot and the event lands in your calendar with a Meet link.",
      ],
    ],
    steps: [
      [
        "Weka agenda yenye muda kwenye maelezo ya tukio.",
        "Put a timed agenda in the event description.",
      ],
      [
        "Anza mkutano dakika 5 mapema na jaribu sauti/kamera.",
        "Start 5 minutes early and test audio/camera.",
      ],
      ["Tumia Poll kupata maoni haraka.", "Use a Poll for quick opinions."],
      [
        "Gawanya washiriki kwa Breakout rooms kwa majadiliano.",
        "Split participants into Breakout rooms for discussion.",
      ],
      [
        "Maliza kwa muhtasari wa maamuzi; tuma notes kwa email.",
        "Close with a decisions summary; email the notes.",
      ],
      [
        "Tengeneza Appointment schedule ya saa za ushauri.",
        "Create an Appointment schedule for office hours.",
      ],
    ],
    example: [
      "Mkufunzi wa mtandaoni anaendesha darasa la watu 40: dakika 15 za kufundisha, dakika 15 kwenye breakout rooms za watu 5 kutatua zoezi, poll ya kuangalia uelewa, na Q&A. Wanafunzi wanabaki makini kwa sababu wanashiriki.",
      "An online trainer runs a 40-person class: 15 minutes of teaching, 15 minutes in 5-person breakout rooms solving an exercise, a poll to check understanding, and Q&A. Students stay engaged because they participate.",
    ],
    mistakes: [
      ["Mikutano isiyo na agenda wala muda wa kuisha.", "Meetings with no agenda or end time."],
      ["Kurekodi bila kuwajulisha washiriki.", "Recording without telling participants."],
      ["Kutuma link kwa WhatsApp dakika 1 kabla.", "Sending the link on WhatsApp a minute before."],
    ],
    practice: [
      [
        "Endesha mkutano wa dakika 20 wenye agenda na poll.",
        "Run a 20-minute meeting with an agenda and poll.",
      ],
      ["Tengeneza ukurasa wa Appointment schedule.", "Create an Appointment schedule page."],
      [
        "Andika kumbukumbu za mkutano na kazi za kila mtu.",
        "Write meeting notes with action items per person.",
      ],
    ],
  }),
  "gws-apps-script": deep2({
    about: [
      [
        "Apps Script (Extensions → Apps Script) ni JavaScript inayoendeshwa kwenye seva za Google. Inaweza kusoma na kuandika Sheets, kutuma Gmail, kuunda Docs, kudhibiti Calendar na Drive, na kujibu matukio ya Forms. Ni bure kwa akaunti zote, ingawa kuna vikomo vya kila siku (mf. idadi ya email).",
        "Apps Script (Extensions → Apps Script) is JavaScript running on Google's servers. It can read and write Sheets, send Gmail, create Docs, control Calendar and Drive, and respond to Forms. It's free for all accounts, with daily quotas (e.g. number of emails).",
      ],
      [
        "Triggers huendesha script yenyewe: kwa muda (kila siku saa 2 asubuhi), onFormSubmit (mtu akijibu fomu), onEdit (seli ikibadilishwa), au onOpen (kuongeza menyu maalum). Mara ya kwanza script inaomba ruhusa (Authorize); soma kwa makini inachoomba.",
        "Triggers run scripts automatically: time-driven (every day at 8 am), onFormSubmit (when someone answers a form), onEdit (when a cell changes), or onOpen (to add a custom menu). The first run asks for permission (Authorize); read carefully what it requests.",
      ],
    ],
    steps: [
      ["Fungua Sheet → Extensions → Apps Script.", "Open a Sheet → Extensions → Apps Script."],
      [
        "Andika function inayosoma safu na kutuma email.",
        "Write a function that reads rows and sends email.",
      ],
      ["Run → Authorize → angalia Execution log.", "Run → Authorize → check the Execution log."],
      ["Ongeza trigger ya kila siku au onFormSubmit.", "Add a daily or onFormSubmit trigger."],
      [
        "Jaribu kwa email yako kwanza kabla ya kutuma kwa wengine.",
        "Test with your own email before sending to others.",
      ],
    ],
    example: [
      'Kila mtu anayejisajili kwa Form ya warsha anapokea email ya uthibitisho yenye jina lake, tarehe na link ya Meet. Script yenye onFormSubmit inasoma jibu la mwisho na kutuma GmailApp.sendEmail(email, "Usajili umekamilika", ujumbe). Mratibu haandiki email hata moja kwa mkono.',
      'Everyone who registers through the workshop Form receives a confirmation email with their name, date and Meet link. An onFormSubmit script reads the latest response and calls GmailApp.sendEmail(email, "Registration confirmed", message). The organiser writes no email by hand.',
    ],
    mistakes: [
      [
        "Kuidhinisha scripts kutoka vyanzo usivyoviamini.",
        "Authorising scripts from untrusted sources.",
      ],
      [
        "Kutuma email nyingi kwa majaribio kwa watu halisi.",
        "Sending many test emails to real people.",
      ],
      ["Kutoweka log au kushughulikia makosa.", "No logging or error handling."],
    ],
    practice: [
      [
        "Andika script inayoongeza menyu maalum kwenye Sheet.",
        "Write a script that adds a custom menu to a Sheet.",
      ],
      [
        "Tuma email ya uthibitisho kwa onFormSubmit.",
        "Send a confirmation email with onFormSubmit.",
      ],
      [
        "Weka trigger ya kila siku inayoandika tarehe kwenye seli.",
        "Set a daily trigger that writes the date to a cell.",
      ],
    ],
  }),
  "gws-security": deep2({
    about: [
      [
        "2-Step Verification (myaccount.google.com → Security) inahitaji kitu cha pili zaidi ya nenosiri: Google prompt kwenye simu, programu ya authenticator, au passkey. Hata nenosiri likiibwa, mwizi hawezi kuingia. Hifadhi backup codes mahali salama.",
        "2-Step Verification (myaccount.google.com → Security) requires a second factor beyond the password: a Google prompt on your phone, an authenticator app, or a passkey. Even if the password is stolen, the thief can't sign in. Store backup codes somewhere safe.",
      ],
      [
        "Security Checkup inaonyesha vifaa vilivyoingia, programu zenye ruhusa kwenye akaunti yako, na nenosiri lililovuja. Ondoa vifaa usivyovijua na programu usizotumia. Weka recovery phone na email sahihi. Jihadhari na phishing: Google haitakuomba nenosiri kwa email au SMS.",
        "Security Checkup shows signed-in devices, apps with access to your account, and leaked passwords. Remove unknown devices and unused apps. Keep a correct recovery phone and email. Beware of phishing: Google never asks for your password by email or SMS.",
      ],
      [
        "Mfumo wa tija: Inbox safi (labels na filters), kalenda yenye vizuizi vya muda wa kazi (time blocking), Google Tasks/Keep kwa orodha ya kazi, na Drive iliyopangwa. Kagua kila Ijumaa: email zilizobaki, kazi za wiki ijayo, faili za kupanga.",
        "A productivity system: a clean inbox (labels and filters), a calendar with time blocks for focused work, Google Tasks/Keep for to-dos, and an organised Drive. Review every Friday: remaining emails, next week's tasks, files to file.",
      ],
    ],
    table: [
      [
        ["Usalama", "Security"],
        ["Hatua", "Action"],
      ],
      [
        ["Nenosiri", "Password"],
        ["Refu, la kipekee, kwenye password manager", "Long, unique, in a password manager"],
      ],
      [
        ["2-Step Verification", "2-Step Verification"],
        ["Washa; hifadhi backup codes", "Turn on; save backup codes"],
      ],
      [
        ["Vifaa", "Devices"],
        ["Ondoa usivyovijua", "Remove unknown ones"],
      ],
      [
        ["Programu za nje", "Third-party apps"],
        ["Ondoa usizotumia", "Remove unused ones"],
      ],
      [
        ["Phishing", "Phishing"],
        ['Usibofye links za "thibitisha akaunti"', 'Don\'t click "verify your account" links'],
      ],
    ],
    steps: [
      [
        "Fanya Security Checkup na fuata mapendekezo.",
        "Run Security Checkup and follow the recommendations.",
      ],
      [
        "Washa 2-Step Verification kwa Google prompt.",
        "Turn on 2-Step Verification with Google prompt.",
      ],
      ["Pakua na hifadhi backup codes.", "Download and store backup codes."],
      ["Ondoa vifaa na programu zisizohitajika.", "Remove unneeded devices and apps."],
      [
        "Panga ratiba ya Ijumaa ya kukagua kazi kwenye Calendar.",
        "Schedule a Friday review block in Calendar.",
      ],
    ],
    example: [
      'Mwanafunzi anapokea SMS "Akaunti yako ya Google itafungwa, ingia hapa". Anaingia kwenye tovuti feki na kutoa nenosiri. Kwa sababu ana 2-Step Verification, mwizi anakwama, na Google inamtumia tahadhari. Anabadilisha nenosiri mara moja.',
      'A student gets an SMS: "Your Google account will be closed, sign in here". He enters his password on the fake site. Because he has 2-Step Verification, the thief is stopped and Google alerts him. He changes his password at once.',
    ],
    mistakes: [
      ["Nenosiri moja kwa akaunti zote.", "One password for every account."],
      [
        "Kutohifadhi backup codes na kupoteza simu.",
        "Not saving backup codes and losing the phone.",
      ],
      [
        "Kubaki umeingia kwenye kompyuta za internet café.",
        "Staying signed in on internet café computers.",
      ],
    ],
    practice: [
      ["Washa 2-Step Verification leo.", "Turn on 2-Step Verification today."],
      [
        "Fanya Security Checkup na ondoa vitu 2 visivyohitajika.",
        "Run Security Checkup and remove 2 unneeded items.",
      ],
      [
        "Tengeneza time blocks 3 za kazi ya umakini wiki hii.",
        "Create 3 focus-work time blocks this week.",
      ],
    ],
  }),
};
