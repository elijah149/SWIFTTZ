import { l, type Chapter } from "@/lib/learn/types";

export const googleIntermediate: Chapter = {
  title: l("Ngazi ya kati: Forms, Sheets na Slides", "Intermediate: Forms, Sheets and Slides"),
  level: "intermediate",
  lessons: [
    {
      id: "gws-forms",
      title: l(
        "Google Forms: dodoso, usajili na majaribio",
        "Google Forms: surveys, registrations and quizzes",
      ),
      minutes: 11,
      intro: l(
        "Forms inakusanya majibu ya mamia ya watu na kuyaweka kwenye Sheet moja kwa moja. Ukiwasha Quiz, inasahihisha na kutoa alama yenyewe.",
        "Forms collects answers from hundreds of people straight into a Sheet. Turn on Quiz and it marks and scores by itself.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Aina ya swali", "Question type"), l("Tumia kwa", "Use for")],
          rows: [
            [
              l("Short answer", "Short answer"),
              l(
                "Jina, simu, barua pepe (weka Response validation)",
                "Name, phone, email (add Response validation)",
              ),
            ],
            [l("Paragraph", "Paragraph"), l("Maoni marefu", "Long comments")],
            [
              l("Multiple choice", "Multiple choice"),
              l("Jibu moja kati ya mengi", "One answer from many"),
            ],
            [
              l("Checkboxes", "Checkboxes"),
              l(
                'Majibu mengi ("chagua yote yanayohusika")',
                'Several answers ("tick all that apply")',
              ),
            ],
            [
              l("Dropdown", "Dropdown"),
              l("Orodha ndefu: mikoa, kozi", "Long lists: regions, courses"),
            ],
            [
              l("Linear scale / Rating", "Linear scale / Rating"),
              l("Kuridhika 1–5", "Satisfaction 1–5"),
            ],
            [
              l("File upload", "File upload"),
              l(
                "CV, picha (inahitaji akaunti ya Google)",
                "CV, photos (requires a Google account)",
              ),
            ],
          ],
        },
        {
          k: "list",
          items: [
            l(
              'Required (*) kwa maswali muhimu. Sections + "Go to section based on answer" kwa maswali yanayotegemea jibu.',
              'Required (*) for key questions. Sections + "Go to section based on answer" for branching.',
            ),
            l(
              "Settings → Make this a quiz → Answer key: chagua jibu sahihi na alama, ongeza maelezo ya jibu.",
              "Settings → Make this a quiz → Answer key: pick the correct answer and points, add feedback.",
            ),
            l(
              "Responses → Link to Sheets: majibu yanaingia kwenye Google Sheet kwa uchambuzi.",
              "Responses → Link to Sheets: answers go into a Google Sheet for analysis.",
            ),
            l(
              "Settings → Responses: kusanya barua pepe, jibu mara moja tu, funga fomu tarehe fulani.",
              "Settings → Responses: collect emails, limit to one response, close the form on a date.",
            ),
            l(
              "Send → kiungo kifupi, QR code (kupitia Chrome: Share → QR), au kuweka (embed) kwenye tovuti.",
              "Send → short link, QR code (via Chrome: Share → QR), or embed on a website.",
            ),
          ],
        },
      ],
      lab: {
        kind: "forms",
        task: l(
          'Tengeneza jaribio: kichwa chenye neno "Quiz", maswali 3 au zaidi, angalau swali moja la Multiple choice lenye machaguo 3+, maswali 2 yawe Required, na washa Quiz ukiweka jibu sahihi na alama.',
          'Build a quiz: a title containing "Quiz", 3 or more questions, at least one Multiple choice question with 3+ options, 2 questions Required, and turn on Quiz with a correct answer and points.',
        ),
        checks: [
          {
            type: "title",
            includes: "Quiz",
            label: l('Kichwa kina "Quiz"', 'The title contains "Quiz"'),
          },
          { type: "count", min: 3, label: l("Maswali 3+", "3+ questions") },
          {
            type: "question",
            qtype: "multiple",
            minOptions: 3,
            label: l("Multiple choice yenye machaguo 3+", "Multiple choice with 3+ options"),
          },
          {
            type: "required",
            min: 2,
            label: l("Maswali 2 ni Required", "2 questions are Required"),
          },
          {
            type: "quiz",
            label: l(
              "Quiz imewashwa na jibu sahihi + alama",
              "Quiz is on with a correct answer + points",
            ),
          },
        ],
        hint: l(
          'Washa "Fanya kuwa jaribio" juu, kisha kwenye swali la multiple choice bofya "Weka jibu" na uweke Alama 1+.',
          'Turn on "Make this a quiz" at the top, then on the multiple-choice question click "Set answer" and give 1+ points.',
        ),
      },
      quiz: [
        {
          q: l(
            "Majibu ya Form yanaenda wapi kwa uchambuzi?",
            "Where do Form responses go for analysis?",
          ),
          options: [
            l("Google Sheets", "Google Sheets"),
            l("Gmail", "Gmail"),
            l("Keep", "Keep"),
            l("Slides", "Slides"),
          ],
          answer: 0,
          why: l("Responses → Link to Sheets.", "Responses → Link to Sheets."),
        },
        {
          q: l(
            'Swali la "chagua yote yanayohusika" linatumia aina gani?',
            'A "tick all that apply" question uses?',
          ),
          options: [
            l("Multiple choice", "Multiple choice"),
            l("Checkboxes", "Checkboxes"),
            l("Dropdown", "Dropdown"),
            l("Short answer", "Short answer"),
          ],
          answer: 1,
          why: l("Checkboxes zinaruhusu majibu mengi.", "Checkboxes allow several answers."),
        },
        {
          q: l(
            "Kumpeleka mtu kwenye maswali tofauti kulingana na jibu lake unatumia?",
            "To send people to different questions based on their answer you use?",
          ),
          options: [
            l(
              "Sections + Go to section based on answer",
              "Sections + Go to section based on answer",
            ),
            l("Required", "Required"),
            l("Quiz", "Quiz"),
            l("Theme", "Theme"),
          ],
          answer: 0,
          why: l("Inaitwa branching / skip logic.", "It's called branching / skip logic."),
        },
      ],
    },
    {
      id: "gws-sheets-pro",
      title: l(
        "Google Sheets ya kati: FILTER, QUERY, IMPORTRANGE",
        "Intermediate Google Sheets: FILTER, QUERY, IMPORTRANGE",
      ),
      minutes: 11,
      intro: l(
        "Sheets ina fomula zenye nguvu ambazo Excel ya zamani haina: QUERY inayofanana na SQL, IMPORTRANGE ya kuunganisha faili, na GOOGLETRANSLATE.",
        "Sheets has powerful formulas that older Excel lacks: SQL-like QUERY, IMPORTRANGE to link files, and GOOGLETRANSLATE.",
      ),
      blocks: [
        { k: "code", code: '=FILTER(A2:D100, A2:A100="Dar")' },
        { k: "code", code: "=SORT(UNIQUE(B2:B100))" },
        {
          k: "code",
          code: '=QUERY(A1:D100, "select A, sum(D) where D > 50000 group by A order by sum(D) desc", 1)',
          t: l(
            "Muhtasari kama PivotTable kwa fomula moja",
            "A PivotTable-style summary in one formula",
          ),
        },
        {
          k: "code",
          code: '=IMPORTRANGE("https://docs.google.com/spreadsheets/d/…", "Sales!A1:D100")',
          t: l(
            "Leta data kutoka Sheet nyingine (bofya Allow access mara ya kwanza)",
            "Pull data from another Sheet (click Allow access the first time)",
          ),
        },
        {
          k: "code",
          code: "=ARRAYFORMULA(B2:B100*C2:C100)",
          t: l("Fomula moja kwa safu nzima", "One formula for a whole column"),
        },
        { k: "code", code: '=GOOGLETRANSLATE(A2,"en","sw")' },
        {
          k: "list",
          items: [
            l(
              "Filter views: kila mtu anachuja bila kubadilisha mwonekano wa wenzake.",
              "Filter views: each person filters without changing everyone else's view.",
            ),
            l(
              "Data → Data validation na Format → Conditional formatting zinafanya kazi kama Excel.",
              "Data → Data validation and Format → Conditional formatting work like Excel.",
            ),
            l(
              "Protect range: zuia wengine kubadilisha fomula au vichwa.",
              "Protected ranges: stop others editing formulas or headers.",
            ),
            l(
              "Explore (chini kulia): uliza swali kwa lugha ya kawaida, upate chati na majibu.",
              "Explore (bottom right): ask a question in plain language and get charts and answers.",
            ),
          ],
        },
      ],
      lab: {
        kind: "sheet",
        flavor: "gsheets",
        task: l(
          'F2: orodha ya wauzaji iliyopangwa bila kurudia: =SORT(UNIQUE(B2:B9)). H2: mauzo ya Dar yaliyopangwa kutoka kubwa: SORT(FILTER(D2:D9, A2:A9="Dar"),1,-1).',
          'F2: a sorted list of reps without repeats: =SORT(UNIQUE(B2:B9)). H2: Dar sales sorted largest first: SORT(FILTER(D2:D9, A2:A9="Dar"),1,-1).',
        ),
        cols: 9,
        rows: 10,
        formats: { "D2:D9": "#,##0", "H2:H9": "#,##0" },
        cells: {
          A1: "Region",
          B1: "Rep",
          C1: "Product",
          D1: "Amount",
          A2: "Dar",
          B2: "Juma",
          C2: "Arduino",
          D2: "120000",
          A3: "Arusha",
          B3: "Asha",
          C3: "ESP32",
          D3: "80000",
          A4: "Dar",
          B4: "Neema",
          C4: "Sensor",
          D4: "45000",
          A5: "Mwanza",
          B5: "Asha",
          C5: "Arduino",
          D5: "60000",
          A6: "Dar",
          B6: "Juma",
          C6: "ESP32",
          D6: "30000",
          A7: "Arusha",
          B7: "Neema",
          C7: "Arduino",
          D7: "95000",
          A8: "Mwanza",
          B8: "Juma",
          C8: "Sensor",
          D8: "25000",
          A9: "Dar",
          B9: "Asha",
          C9: "ESP32",
          D9: "70000",
        },
        checks: [
          {
            cell: "F2",
            value: "Asha",
            formulaHas: ["UNIQUE(", "SORT("],
            label: l("F2 = Asha (iliyopangwa)", "F2 = Asha (sorted)"),
          },
          { cell: "F4", value: "Neema", label: l("Majina 3 bila kurudia", "3 names, no repeats") },
          {
            cell: "H2",
            value: 120000,
            formulaHas: ["FILTER("],
            label: l("H2 = 120,000 (kubwa kwanza)", "H2 = 120,000 (largest first)"),
          },
          {
            cell: "H5",
            value: 30000,
            label: l("H5 = 30,000 (ndogo mwisho)", "H5 = 30,000 (smallest last)"),
          },
        ],
        hint: l(
          'H2: =SORT(FILTER(D2:D9,A2:A9="Dar"),1,-1).',
          'H2: =SORT(FILTER(D2:D9,A2:A9="Dar"),1,-1).',
        ),
        solution: { F2: "=SORT(UNIQUE(B2:B9))", H2: '=SORT(FILTER(D2:D9,A2:A9="Dar"),1,-1)' },
      },
      quiz: [
        {
          q: l(
            "Kuleta data kutoka faili jingine la Google Sheets unatumia?",
            "To pull data from another Google Sheets file you use?",
          ),
          options: [
            l("VLOOKUP", "VLOOKUP"),
            l("IMPORTRANGE", "IMPORTRANGE"),
            l("QUERY tu", "QUERY alone"),
            l("Copy Paste kila siku", "Copy-paste daily"),
          ],
          answer: 1,
          why: l('IMPORTRANGE(url, "Sheet!range").', 'IMPORTRANGE(url, "Sheet!range").'),
        },
        {
          q: l("Lugha ya QUERY inafanana na?", "QUERY's language resembles?"),
          options: [l("HTML", "HTML"), l("SQL", "SQL"), l("Python", "Python"), l("VBA", "VBA")],
          answer: 1,
          why: l("select, where, group by, order by.", "select, where, group by, order by."),
        },
        {
          q: l(
            "Watu kadhaa wanataka kuchuja bila kuathiri wengine. Wanatumia?",
            "Several people want to filter without affecting others. They use?",
          ),
          options: [
            l("Filter views", "Filter views"),
            l("Protect range", "Protect range"),
            l("Freeze", "Freeze"),
            l("Hide", "Hide"),
          ],
          answer: 0,
          why: l("Kila filter view ni ya mtumiaji wake.", "Each filter view belongs to its user."),
        },
      ],
    },
    {
      id: "gws-slides",
      title: l("Google Slides na kuwasilisha mtandaoni", "Google Slides and presenting online"),
      minutes: 9,
      intro: l(
        "Slides ni PowerPoint ya mtandaoni: timu inaandaa wasilisho moja pamoja, na unaweza kuliwasilisha moja kwa moja ndani ya Google Meet.",
        "Slides is PowerPoint in the browser: the team builds one presentation together, and you can present it straight inside Google Meet.",
      ),
      blocks: [
        {
          k: "list",
          items: [
            l(
              "Slide → New slide (Ctrl + M), chagua Layout; Theme upande wa kulia.",
              "Slide → New slide (Ctrl + M), choose a Layout; Theme on the right.",
            ),
            l(
              "Insert → Image, Chart (kutoka Sheets na inasasishwa), Diagram, Video ya YouTube.",
              "Insert → Image, Chart (linked to Sheets and refreshable), Diagram, YouTube video.",
            ),
            l(
              "Slide → Transition; Insert → Animation: kidirisha cha Motion.",
              "Slide → Transition; Insert → Animation: the Motion panel.",
            ),
            l(
              "Speaker notes chini ya slaidi; Presenter view inaonyesha notes na muda kwako tu.",
              "Speaker notes under the slide; Presenter view shows notes and a timer only to you.",
            ),
            l(
              "Q&A ya hadhira (Presenter view → Audience tools) inaruhusu watu kuuliza maswali kwa simu.",
              "Audience Q&A (Presenter view → Audience tools) lets people ask questions from their phones.",
            ),
            l(
              "Kila mtu anaweza kuwa na slaidi yake: weka jina kwenye kona na tumia comments kwa maoni.",
              "Give each teammate their own slides: put a name in the corner and use comments for feedback.",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            'Chati zilizoingizwa kutoka Sheets zinaonyesha kitufe cha "Update" data ikibadilika. Hakuna tena kunakili chati upya kila wiki.',
            'Charts inserted from Sheets show an "Update" button when the data changes. No more re-pasting charts every week.',
          ),
        },
      ],
      lab: {
        kind: "slides",
        flavor: "gslides",
        task: l(
          'Andaa wasilisho la slaidi 3: slaidi ya 1 kichwa chenye "Klabu ya Teknolojia" (Tech Club), slaidi ya 2 iwe Title and Content yenye pointi 3, chagua Theme isiyo Office, na weka Transition kwenye slaidi zote.',
          'Build a 3-slide deck: slide 1 with a title containing "Tech Club", slide 2 as Title and Content with 3 points, pick a Theme other than Office, and add a Transition to all slides.',
        ),
        slides: [{ layout: "title", title: "", body: "" }],
        checks: [
          { type: "count", min: 3, label: l("Slaidi 3+", "3+ slides") },
          {
            type: "title",
            index: 0,
            includes: "Tech Club",
            label: l('Slaidi 1: "Tech Club"', 'Slide 1: "Tech Club"'),
          },
          {
            type: "layout",
            index: 1,
            layout: "title-content",
            label: l("Slaidi 2: Title and Content", "Slide 2: Title and Content"),
          },
          {
            type: "bullets",
            index: 1,
            min: 3,
            label: l("Slaidi 2 ina pointi 3", "Slide 2 has 3 points"),
          },
          { type: "theme", label: l("Theme imebadilishwa", "A theme is applied") },
          {
            type: "transition",
            all: true,
            label: l("Transition kwenye slaidi zote", "Transition on every slide"),
          },
        ],
        hint: l(
          'Andika "Tech Club" kwenye kichwa cha slaidi 1 (kwa Kiswahili: "Klabu ya Teknolojia – Tech Club"). Slaidi mpya ▾ → Kichwa na maudhui. Transitions → Fade → Tumia kwa slaidi zote.',
          'Type "Tech Club" in slide 1\'s title. New slide ▾ → Title and Content. Transitions → Fade → Apply to all slides.',
        ),
      },
      quiz: [
        {
          q: l(
            "Njia ya mkato ya slaidi mpya kwenye Google Slides ni?",
            "The new-slide shortcut in Google Slides is?",
          ),
          options: [
            l("Ctrl + N", "Ctrl + N"),
            l("Ctrl + M", "Ctrl + M"),
            l("Ctrl + S", "Ctrl + S"),
            l("Ctrl + T", "Ctrl + T"),
          ],
          answer: 1,
          why: l("Ctrl + M (kama PowerPoint).", "Ctrl + M (as in PowerPoint)."),
        },
        {
          q: l(
            "Chati kutoka Sheets ikibadilika, unaisasisha vipi kwenye Slides?",
            "When a chart from Sheets changes, how do you refresh it in Slides?",
          ),
          options: [
            l("Kubandika upya", "Paste again"),
            l("Bofya Update kwenye chati", "Click Update on the chart"),
            l("Haisasishwi", "It can't"),
            l("Kufuta slaidi", "Delete the slide"),
          ],
          answer: 1,
          why: l("Chati imeunganishwa (linked) na Sheet.", "The chart is linked to the Sheet."),
        },
        {
          q: l(
            "Kuruhusu hadhira kuuliza maswali kwa simu unatumia?",
            "To let the audience ask questions from their phones you use?",
          ),
          options: [
            l("Audience Q&A", "Audience Q&A"),
            l("Comments", "Comments"),
            l("Gmail", "Gmail"),
            l("Forms tu", "Forms only"),
          ],
          answer: 0,
          why: l("Presenter view → Audience tools.", "Presenter view → Audience tools."),
        },
      ],
    },
    {
      id: "gws-drive-pro",
      title: l(
        "Drive ya kitaalamu: Shared drives, matoleo na utafutaji",
        "Drive like a pro: shared drives, versions and search",
      ),
      minutes: 8,
      intro: l(
        "Faili za timu zisikae kwenye Drive ya mtu mmoja. Mtu akiondoka, faili zinaweza kupotea. Shared drives zinatatua hilo.",
        "Team files shouldn't live in one person's Drive. When that person leaves, files can vanish. Shared drives solve that.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("", ""), "My Drive", "Shared drive"],
          rows: [
            [
              l("Mmiliki wa faili", "File owner"),
              l("Mtu binafsi", "An individual"),
              l("Timu/shirika", "The team/organisation"),
            ],
            [
              l("Mtu akiondoka", "When someone leaves"),
              l("Faili zinaweza kufutwa na akaunti yake", "Files can go with their account"),
              l("Faili zinabaki", "Files stay"),
            ],
            [
              l("Inapatikana kwa", "Available on"),
              l("Akaunti zote", "All accounts"),
              l("Workspace (kazi/shule)", "Workspace (work/school)"),
            ],
          ],
        },
        {
          k: "list",
          items: [
            l(
              "Manage versions (bofya kulia faili lililopakiwa): pakia toleo jipya, kiungo kile kile.",
              "Manage versions (right-click an uploaded file): upload a new version, same link.",
            ),
            l(
              'Utafutaji: type:pdf owner:me before:2026-06-01 "ankara".',
              'Search: type:pdf owner:me before:2026-06-01 "invoice".',
            ),
            l(
              "Offline (Settings): fungua Docs/Sheets bila mtandao, zinasawazishwa ukirudi mtandaoni.",
              "Offline (Settings): open Docs/Sheets without internet; they sync when you're back.",
            ),
            l(
              'Storage: drive.google.com/settings/storage → faili kubwa kwanza; Gmail "has:attachment larger:10M".',
              'Storage: drive.google.com/settings/storage → largest first; in Gmail "has:attachment larger:10M".',
            ),
            l(
              "Google Drive for desktop: Drive kama folda kwenye kompyuta yako.",
              "Google Drive for desktop: Drive as a folder on your computer.",
            ),
          ],
        },
      ],
      quiz: [
        {
          q: l(
            "Kwa nini Shared drive ni bora kwa timu?",
            "Why is a shared drive better for a team?",
          ),
          options: [
            l("Ni ya bure zaidi", "It's freer"),
            l(
              "Faili ni za timu, hazipotei mtu akiondoka",
              "Files belong to the team and stay when someone leaves",
            ),
            l("Inabana faili", "It compresses files"),
            l("Haina ruhusa", "No permissions"),
          ],
          answer: 1,
          why: l("Umiliki ni wa shirika.", "Ownership is the organisation's."),
        },
        {
          q: l(
            "Kupakia toleo jipya bila kubadilisha kiungo unatumia?",
            "To upload a new version without changing the link you use?",
          ),
          options: [
            l("Manage versions", "Manage versions"),
            l("Make a copy", "Make a copy"),
            l("Move", "Move"),
            l("Trash", "Trash"),
          ],
          answer: 0,
          why: l(
            "Wote wenye kiungo wanaona toleo jipya.",
            "Everyone with the link sees the new version.",
          ),
        },
        {
          q: l(
            "Kutafuta PDF ulizomiliki wewe tu unaandika?",
            "To find only PDFs you own you type?",
          ),
          options: [
            l("type:pdf owner:me", "type:pdf owner:me"),
            l("pdf mine", "pdf mine"),
            l("*.pdf", "*.pdf"),
            l("is:pdf", "is:pdf"),
          ],
          answer: 0,
          why: l("Operators za Drive zinafanana na za Gmail.", "Drive operators mirror Gmail's."),
        },
      ],
    },
  ],
};

export const googleAdvanced: Chapter = {
  title: l(
    "Ngazi ya juu: tija, automation na usalama",
    "Advanced: productivity, automation and security",
  ),
  level: "advanced",
  lessons: [
    {
      id: "gws-gmail-pro",
      title: l(
        "Gmail ya mtaalamu: templates, schedule send, filters",
        "Gmail like an expert: templates, schedule send, filters",
      ),
      minutes: 9,
      intro: l(
        "Unaweza kupunguza muda wa barua pepe kwa nusu: majibu yaliyohifadhiwa, kutuma kwa ratiba, filters zinazopanga barua zenyewe, na njia za mkato.",
        "You can halve your email time: saved replies, scheduled sending, filters that sort mail for you, and shortcuts.",
      ),
      blocks: [
        {
          k: "table",
          head: [l("Kipengele", "Feature"), l("Mahali", "Where"), l("Kwa nini", "Why")],
          rows: [
            [
              "Templates",
              l(
                "Settings → Advanced → Templates; kisha ⋮ → Templates kwenye compose",
                "Settings → Advanced → Templates; then ⋮ → Templates in compose",
              ),
              l("Majibu yanayorudiwa kwa kubofya", "Repeated replies in one click"),
            ],
            [
              "Schedule send",
              l("Kishale karibu na Send", "Arrow next to Send"),
              l(
                "Tuma saa 2 asubuhi hata ukiandika usiku",
                "Send at 8 am even if you write at night",
              ),
            ],
            [
              "Snooze",
              l("Saa kwenye barua", "Clock on the message"),
              l("Barua irudi Inbox wakati unaoutaka", "Bring a message back when you need it"),
            ],
            [
              "Confidential mode",
              l("Kufuli kwenye compose", "Lock in compose"),
              l(
                "Tarehe ya kuisha, kuzuia kusambaza/kupakua",
                "Expiry date, block forward/download",
              ),
            ],
            [
              "Filters",
              l("Search → Create filter", "Search → Create filter"),
              l("Label, archive, star au forward zenyewe", "Auto-label, archive, star or forward"),
            ],
            [
              "Delegation",
              l("Settings → Accounts", "Settings → Accounts"),
              l("Msaidizi asome/ajibu kwa niaba yako", "An assistant reads/replies on your behalf"),
            ],
          ],
        },
        {
          k: "keys",
          rows: [
            ["c", l("Barua mpya", "Compose")],
            ["r / a / f", l("Jibu / jibu wote / sambaza", "Reply / reply all / forward")],
            ["e", "Archive"],
            ["/", l("Tafuta", "Search")],
            ["g i", l("Nenda Inbox", "Go to Inbox")],
            ["Ctrl + Enter", l("Tuma", "Send")],
          ],
        },
        {
          k: "tip",
          t: l(
            "Washa Keyboard shortcuts kwenye Settings → General kwanza. Bonyeza ? kuona orodha kamili.",
            "Turn on Keyboard shortcuts in Settings → General first. Press ? to see the full list.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Umeandika barua usiku lakini unataka ifike asubuhi. Unatumia?",
            "You wrote at night but want it delivered in the morning. You use?",
          ),
          options: [
            l("Snooze", "Snooze"),
            l("Schedule send", "Schedule send"),
            l("Draft", "Draft"),
            l("Archive", "Archive"),
          ],
          answer: 1,
          why: l("Kishale karibu na Send → Schedule send.", "Arrow next to Send → Schedule send."),
        },
        {
          q: l(
            "Kujibu maswali yale yale kila siku kwa haraka unatumia?",
            "To answer the same questions daily, fast, you use?",
          ),
          options: [
            l("Templates", "Templates"),
            l("Labels", "Labels"),
            l("Spam", "Spam"),
            l("Snooze", "Snooze"),
          ],
          answer: 0,
          why: l("Templates (zamani Canned responses).", "Templates (formerly Canned responses)."),
        },
        {
          q: l("Njia ya mkato ya Archive ni?", "The Archive shortcut is?"),
          options: [l("a", "a"), l("e", "e"), l("r", "r"), l("d", "d")],
          answer: 1,
          why: l(
            "e = archive (baada ya kuwasha shortcuts).",
            "e = archive (once shortcuts are on).",
          ),
        },
      ],
    },
    {
      id: "gws-meet-pro",
      title: l(
        "Meet na Calendar za juu: breakout rooms, polls, booking",
        "Advanced Meet and Calendar: breakout rooms, polls, booking",
      ),
      minutes: 9,
      intro: l(
        "Mikutano ya mtandaoni yenye tija ina ajenda, muda, ushiriki wa watu, na kumbukumbu. Meet na Calendar zina zana za hayo yote.",
        "Productive online meetings have an agenda, timing, participation and a record. Meet and Calendar have tools for all of it.",
      ),
      blocks: [
        {
          k: "list",
          items: [
            l(
              "Breakout rooms: gawanya washiriki kwenye vikundi vidogo, kisha warudishe wote.",
              "Breakout rooms: split attendees into small groups, then bring everyone back.",
            ),
            l(
              "Polls na Q&A (Activities): kura za haraka na maswali yaliyopangwa.",
              "Polls and Q&A (Activities): quick votes and ordered questions.",
            ),
            l(
              "Recording na transcripts (akaunti za kazi/shule): zinahifadhiwa Drive, kiungo kinatumwa kwa mwandaaji.",
              "Recording and transcripts (work/school accounts): saved to Drive, linked to the organiser.",
            ),
            l(
              "Attendance tracking: ripoti ya waliohudhuria kwenye Sheet.",
              "Attendance tracking: a Sheet report of who joined.",
            ),
            l(
              "Calendar → Appointment schedule: ukurasa wa kuweka miadi (kama Calendly) kwa wateja au wanafunzi.",
              "Calendar → Appointment schedule: a booking page (like Calendly) for clients or students.",
            ),
            l(
              "Working hours & location, time zones mbili, na Focus time kuzuia mikutano.",
              "Working hours & location, two time zones, and Focus time to block meetings.",
            ),
          ],
        },
        {
          k: "tip",
          t: l(
            "Kanuni ya mkutano mzuri: ajenda kwenye maelezo ya tukio, dakika 25 au 50 (si 30/60), na kumbukumbu za maamuzi kwenye Google Doc iliyoambatishwa.",
            "Good-meeting rule: agenda in the event description, 25 or 50 minutes (not 30/60), and decision notes in an attached Google Doc.",
          ),
        },
      ],
      quiz: [
        {
          q: l(
            "Kugawanya darasa la watu 40 kwenye vikundi vya watu 5 kwenye Meet unatumia?",
            "To split a class of 40 into groups of 5 in Meet you use?",
          ),
          options: [
            l("Polls", "Polls"),
            l("Breakout rooms", "Breakout rooms"),
            l("Captions", "Captions"),
            l("Raise hand", "Raise hand"),
          ],
          answer: 1,
          why: l("Activities → Breakout rooms.", "Activities → Breakout rooms."),
        },
        {
          q: l(
            "Ukurasa unaowaruhusu wateja kuchagua muda wa miadi ni?",
            "The page that lets clients pick a meeting slot is?",
          ),
          options: [
            l("Appointment schedule", "Appointment schedule"),
            l("Tasks", "Tasks"),
            l("Keep", "Keep"),
            l("Forms", "Forms"),
          ],
          answer: 0,
          why: l(
            "Calendar → Create → Appointment schedule.",
            "Calendar → Create → Appointment schedule.",
          ),
        },
        {
          q: l("Kwa nini mikutano ya dakika 25/50?", "Why 25/50-minute meetings?"),
          options: [
            l("Ni sheria ya Google", "Google requires it"),
            l("Kuacha muda wa kupumzika kati ya mikutano", "To leave a break between meetings"),
            l("Ni bure zaidi", "It's cheaper"),
            l("Hakuna sababu", "No reason"),
          ],
          answer: 1,
          why: l(
            'Calendar ina mpangilio wa "Speedy meetings".',
            'Calendar has a "Speedy meetings" setting.',
          ),
        },
      ],
    },
    {
      id: "gws-apps-script",
      title: l(
        "Apps Script: automation ya Google Workspace",
        "Apps Script: automating Google Workspace",
      ),
      minutes: 12,
      intro: l(
        "Apps Script ni JavaScript inayoendesha Sheets, Gmail, Drive, Calendar na Forms. Kazi ya kujirudia kila siku inaweza kufanyika yenyewe.",
        "Apps Script is JavaScript that drives Sheets, Gmail, Drive, Calendar and Forms. A daily repetitive task can run by itself.",
      ),
      blocks: [
        {
          k: "list",
          ordered: true,
          items: [
            l("Kwenye Sheet: Extensions → Apps Script.", "In a Sheet: Extensions → Apps Script."),
            l(
              "Andika function, bofya Run, kubali ruhusa (Review permissions).",
              "Write a function, click Run, approve permissions (Review permissions).",
            ),
            l(
              "Triggers (saa ⏰): endesha kila siku saa 8, au kila fomu inapojazwa.",
              "Triggers (⏰): run daily at 8, or on every form submit.",
            ),
          ],
        },
        {
          k: "code",
          code: 'function sendReminders() {\n  const rows = SpreadsheetApp.getActiveSheet().getDataRange().getValues();\n  rows.slice(1).forEach(([name, email, due, paid]) => {\n    if (!paid) {\n      GmailApp.sendEmail(email, "Kumbusho la malipo",\n        `Habari ${name}, malipo yako yanadaiwa tarehe ${due}.`);\n    }\n  });\n}',
          t: l("Tuma kumbusho kwa kila asiyelipa", "Email a reminder to everyone who hasn't paid"),
        },
        {
          k: "code",
          code: "/** Bei pamoja na VAT 18%. @customfunction */\nfunction WITHVAT(amount) {\n  return amount * 1.18;\n}",
          t: l(
            "Function yako mwenyewe: =WITHVAT(B2) kwenye Sheet",
            "Your own function: =WITHVAT(B2) in the Sheet",
          ),
        },
        {
          k: "warn",
          t: l(
            "Script inaendesha kwa ruhusa zako: inaweza kutuma barua na kufuta faili. Usiendeshe script uliyotumiwa na mtu usiyemwamini, na Gmail ina kikomo cha barua kwa siku.",
            "A script runs with your permissions: it can send mail and delete files. Don't run scripts from people you don't trust, and Gmail has a daily sending limit.",
          ),
        },
      ],
      quiz: [
        {
          q: l("Apps Script inatumia lugha gani?", "Which language does Apps Script use?"),
          options: [
            l("VBA", "VBA"),
            l("JavaScript", "JavaScript"),
            l("Python", "Python"),
            l("SQL", "SQL"),
          ],
          answer: 1,
          why: l("Ni JavaScript yenye huduma za Google.", "It's JavaScript with Google services."),
        },
        {
          q: l(
            "Kuendesha script kila siku saa 2 asubuhi unatumia?",
            "To run a script every day at 8 am you use?",
          ),
          options: [
            l("Trigger ya muda", "A time-driven trigger"),
            l("Macro", "A macro"),
            l("Filter", "A filter"),
            l("Bookmark", "A bookmark"),
          ],
          answer: 0,
          why: l("Triggers → Add Trigger → Time-driven.", "Triggers → Add Trigger → Time-driven."),
        },
        {
          q: l(
            "Kwa nini kuwa makini na script za watu wengine?",
            "Why be careful with other people's scripts?",
          ),
          options: [
            l("Ni ndefu", "They're long"),
            l(
              "Zinaendesha kwa ruhusa zako (barua, faili)",
              "They run with your permissions (mail, files)",
            ),
            l("Hazifanyi kazi", "They don't work"),
            l("Ni za kulipia", "They cost money"),
          ],
          answer: 1,
          why: l("Soma ruhusa kabla ya kukubali.", "Read the permissions before approving."),
        },
      ],
    },
    {
      id: "gws-security",
      title: l("Usalama wa akaunti na mfumo wa tija", "Account security and a productivity system"),
      minutes: 9,
      intro: l(
        "Akaunti ya Google ndiyo ufunguo wa barua, faili na picha zako. Ukiilinda vizuri na kupanga kazi zako, Workspace inakuwa ofisi kamili.",
        "Your Google account is the key to your mail, files and photos. Protect it well and organise your work, and Workspace becomes a full office.",
      ),
      blocks: [
        { k: "h", t: l("Usalama", "Security") },
        {
          k: "list",
          items: [
            l(
              "myaccount.google.com → Security Checkup: vifaa, programu zenye ruhusa, onyo.",
              "myaccount.google.com → Security Checkup: devices, apps with access, warnings.",
            ),
            l(
              "2-Step Verification + Passkeys; namba ya simu na barua pepe ya kurejesha akaunti.",
              "2-Step Verification + Passkeys; recovery phone and email.",
            ),
            l(
              'Kagua faili zilizoshirikiwa na "Anyone with the link" mara kwa mara.',
              'Review files shared with "Anyone with the link" regularly.',
            ),
            l(
              "Google Takeout: pakua nakala ya data yako (backup).",
              "Google Takeout: download a copy of your data (backup).",
            ),
            l(
              'Usibofye viungo vya "akaunti yako itafungwa": fungua Gmail mwenyewe na angalia.',
              'Don\'t click "your account will be closed" links: open Gmail yourself and check.',
            ),
          ],
        },
        { k: "h", t: l("Mfumo wa tija", "A productivity system") },
        {
          k: "list",
          items: [
            l(
              "Inbox: kila barua — jibu (dakika 2), weka kwenye Tasks, au Archive. Lengo: Inbox tupu.",
              "Inbox: every message — reply (2 min), add to Tasks, or Archive. Goal: an empty inbox.",
            ),
            l(
              "Tasks: kazi zenye tarehe zinaonekana kwenye Calendar.",
              "Tasks: dated to-dos appear on Calendar.",
            ),
            l(
              "Calendar time blocking: tenga saa za kazi ya kina (Focus time).",
              "Calendar time blocking: reserve deep-work hours (Focus time).",
            ),
            l(
              "Keep: notes za haraka, orodha, picha za ubao; zinaingia Docs kwa kubofya.",
              "Keep: quick notes, lists, whiteboard photos; drop them into Docs in one click.",
            ),
            l(
              "Drive: muundo mmoja wa folda kwa miradi yote, majina ya faili yenye tarehe.",
              "Drive: one folder structure for all projects, dated file names.",
            ),
          ],
        },
      ],
      quiz: [
        {
          q: l(
            "Kuona vifaa na programu zenye ruhusa kwenye akaunti yako unatumia?",
            "To see devices and apps with access to your account you use?",
          ),
          options: [
            l("Security Checkup", "Security Checkup"),
            l("Gmail search", "Gmail search"),
            l("Drive storage", "Drive storage"),
            l("Keep", "Keep"),
          ],
          answer: 0,
          why: l("myaccount.google.com → Security.", "myaccount.google.com → Security."),
        },
        {
          q: l(
            "Kupakua nakala ya data zako zote za Google unatumia?",
            "To download a copy of all your Google data you use?",
          ),
          options: [
            l("Takeout", "Takeout"),
            l("Export PDF", "Export PDF"),
            l("Print", "Print"),
            l("Archive", "Archive"),
          ],
          answer: 0,
          why: l("takeout.google.com.", "takeout.google.com."),
        },
        {
          q: l(
            'Barua inasema "Akaunti yako itafungwa, bofya hapa". Ufanye nini?',
            'An email says "Your account will be closed, click here". What do you do?',
          ),
          options: [
            l("Bofya haraka", "Click quickly"),
            l(
              "Usibofye; fungua akaunti mwenyewe kuangalia",
              "Don't click; open your account yourself to check",
            ),
            l("Jibu na nenosiri", "Reply with your password"),
            l("Isambaze", "Forward it"),
          ],
          answer: 1,
          why: l("Ni ishara ya kawaida ya phishing.", "It's a classic phishing sign."),
        },
      ],
    },
  ],
};
