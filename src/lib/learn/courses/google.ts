import { googleAdvanced, googleIntermediate } from "@/lib/learn/courses/google-pro";
import { l, type LearnCourse } from "@/lib/learn/types";

export const googleCourse: LearnCourse = {
  slug: "google-workspace-essentials",
  app: "google",
  title: l("Misingi ya Google Workspace", "Google Workspace Essentials"),
  tagline: l(
    "Gmail, Drive, Docs, Sheets, Calendar na Meet: fanya kazi na kushirikiana mtandaoni. Jaribu kila programu hapa hapa.",
    "Gmail, Drive, Docs, Sheets, Calendar and Meet: work and collaborate online. Try each app right here.",
  ),
  chapters: [
    {
      title: l("Akaunti na Gmail", "Your account and Gmail"),
      level: "beginner",
      lessons: [
        {
          id: "gws-overview",
          title: l("Google Workspace ni nini", "What Google Workspace is"),
          minutes: 6,
          intro: l(
            "Akaunti moja ya Google inakupa programu za ofisi zinazofanya kazi kwenye browser, zinahifadhi kila kitu mtandaoni, na zinaruhusu watu kuhariri pamoja.",
            "One Google account gives you office apps that run in the browser, save everything online, and let people edit together.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Programu", "App"), l("Kazi", "Job"), l("Inafanana na", "Similar to")],
              rows: [
                ["Gmail", l("Barua pepe", "Email"), "Outlook"],
                [
                  "Drive",
                  l("Kuhifadhi faili (15 GB bure)", "File storage (15 GB free)"),
                  "OneDrive",
                ],
                ["Docs", l("Hati", "Documents"), "Word"],
                ["Sheets", l("Majedwali", "Spreadsheets"), "Excel"],
                ["Slides", l("Mawasilisho", "Presentations"), "PowerPoint"],
                ["Forms", l("Dodoso na fomu", "Surveys and forms"), "Microsoft Forms"],
                [
                  "Calendar + Meet",
                  l("Ratiba na mikutano ya video", "Schedules and video meetings"),
                  "Outlook + Teams",
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Hakuna kitufe cha Save: Docs na Sheets zinahifadhi zenyewe kila unapoandika.",
                  "There's no Save button: Docs and Sheets save as you type.",
                ),
                l(
                  "Programu zote ziko kwenye kitufe cha vitone 9 (⋮⋮⋮) juu kulia.",
                  "All apps are under the 9-dot launcher (⋮⋮⋮) at the top right.",
                ),
                l(
                  "Washa 2-Step Verification kwenye myaccount.google.com → Security. Linda akaunti yako.",
                  "Turn on 2-Step Verification at myaccount.google.com → Security. Protect your account.",
                ),
              ],
            },
          ],
          quiz: [
            {
              q: l(
                "Google Drive inatoa nafasi kiasi gani bure?",
                "How much free storage does Google Drive give?",
              ),
              options: [
                l("5 GB", "5 GB"),
                l("15 GB", "15 GB"),
                l("100 GB", "100 GB"),
                l("1 TB", "1 TB"),
              ],
              answer: 1,
              why: l(
                "15 GB zinashirikiwa na Gmail, Drive na Photos.",
                "15 GB shared across Gmail, Drive and Photos.",
              ),
            },
            {
              q: l(
                "Programu ya Google inayofanana na Excel ni?",
                "The Google app similar to Excel is?",
              ),
              options: [
                l("Docs", "Docs"),
                l("Sheets", "Sheets"),
                l("Slides", "Slides"),
                l("Keep", "Keep"),
              ],
              answer: 1,
              why: l(
                "Sheets ni majedwali, yanatumia fomula zile zile.",
                "Sheets is spreadsheets and uses the same formulas.",
              ),
            },
            {
              q: l(
                "Njia muhimu ya kulinda akaunti ni?",
                "An important way to protect your account is?",
              ),
              options: [
                l("2-Step Verification", "2-Step Verification"),
                l("Kubadili picha", "Changing your photo"),
                l("Kufuta barua", "Deleting mail"),
                l("Kuzima kompyuta", "Turning off the computer"),
              ],
              answer: 0,
              why: l(
                "Hata nenosiri likiibwa, mwizi anahitaji simu yako.",
                "Even if your password is stolen, the thief also needs your phone.",
              ),
            },
          ],
        },
        {
          id: "gws-gmail",
          title: l(
            "Gmail: kuandika barua pepe ya kitaalamu",
            "Gmail: writing a professional email",
          ),
          minutes: 9,
          intro: l(
            "Barua pepe nzuri ina mpokeaji sahihi, kichwa kinachoeleza, salamu, ujumbe mfupi wazi, na kiambatisho kama kinahitajika.",
            "A good email has the right recipient, a clear subject, a greeting, a short clear message, and an attachment if needed.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Sehemu", "Field"), l("Maana", "Meaning")],
              rows: [
                [
                  l("To", "To"),
                  l(
                    "Mpokeaji mkuu, anayetakiwa kuchukua hatua",
                    "The main recipient, who should act",
                  ),
                ],
                [
                  l("Cc", "Cc"),
                  l(
                    "Anayepewa nakala kwa taarifa; wote wanamwona",
                    "Copied for information; everyone can see them",
                  ),
                ],
                [
                  l("Bcc", "Bcc"),
                  l(
                    "Nakala ya siri; wapokeaji wengine hawamwoni",
                    "Blind copy; other recipients can't see them",
                  ),
                ],
                [
                  l("Subject", "Subject"),
                  l(
                    "Kichwa kifupi kinachoeleza barua inahusu nini",
                    "A short line saying what it's about",
                  ),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  'Kichwa kizuri: "Maombi ya Internship – Asha Mwakyusa". Kibaya: "Habari".',
                  'A good subject: "Internship application – Asha Mwakyusa". A bad one: "Hello".',
                ),
                l(
                  "Ambatisha kwa kitufe cha karatasi (📎). Faili kubwa kuliko 25 MB linatumwa kama kiungo cha Drive.",
                  "Attach with the paperclip (📎). Files over 25 MB are sent as a Drive link.",
                ),
                l(
                  "Weka sahihi (Settings → Signature): jina, cheo, namba ya simu.",
                  "Set a signature (Settings → Signature): name, title, phone number.",
                ),
                l(
                  "Undo Send inakupa sekunde chache kurudisha barua uliyotuma kwa makosa.",
                  "Undo Send gives you a few seconds to pull back an email sent by mistake.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Kabla ya kubonyeza Tuma, jiulize: mpokeaji sahihi? kichwa kinaeleweka? kiambatisho kipo?",
                "Before you press Send ask: right recipient? clear subject? attachment there?",
              ),
            },
          ],
          lab: {
            kind: "gmail",
            task: l(
              'Tuma CV yako kwa hr@kampuni.co.tz, weka nakala (Cc) kwa mentor@swifttech.co.tz, kichwa chenye neno "Internship", na ambatisha faili la CV.',
              'Send your CV to hr@kampuni.co.tz, copy (Cc) mentor@swifttech.co.tz, use a subject containing "Internship", and attach the CV file.',
            ),
            checks: [
              {
                field: "to",
                includes: "hr@kampuni.co.tz",
                label: l("To: hr@kampuni.co.tz", "To: hr@kampuni.co.tz"),
              },
              {
                field: "cc",
                includes: "mentor@swifttech.co.tz",
                label: l("Cc: mentor@swifttech.co.tz", "Cc: mentor@swifttech.co.tz"),
              },
              {
                field: "subject",
                includes: "Internship",
                label: l('Kichwa kina "Internship"', 'The subject contains "Internship"'),
              },
              {
                field: "attachment",
                includes: "CV",
                label: l("CV imeambatishwa", "The CV is attached"),
              },
            ],
            hint: l(
              "Bofya Cc Bcc kuonyesha sehemu ya Cc. Bofya 📎 kuchagua faili, kisha Tuma.",
              "Click Cc Bcc to show the Cc field. Click 📎 to pick the file, then Send.",
            ),
          },
          quiz: [
            {
              q: l(
                "Kutuma tangazo kwa watu 50 bila wao kuona anwani za wenzao unatumia?",
                "To email 50 people without them seeing each other's addresses you use?",
              ),
              options: [l("To", "To"), l("Cc", "Cc"), l("Bcc", "Bcc"), l("Subject", "Subject")],
              answer: 2,
              why: l("Bcc inaficha wapokeaji.", "Bcc hides the recipients."),
            },
            {
              q: l(
                "Faili kubwa kuliko 25 MB kwenye Gmail linatumwaje?",
                "How does Gmail send a file over 25 MB?",
              ),
              options: [
                l("Haliwezi kutumwa", "It can't be sent"),
                l("Kama kiungo cha Google Drive", "As a Google Drive link"),
                l("Linabanwa lenyewe", "It is compressed automatically"),
                l("Kwa SMS", "By SMS"),
              ],
              answer: 1,
              why: l(
                "Gmail inaliweka Drive na kutuma kiungo.",
                "Gmail puts it in Drive and sends a link.",
              ),
            },
            {
              q: l("Kichwa kipi ni bora?", "Which subject line is best?"),
              options: [
                l("Habari", "Hi"),
                l("Maombi ya Internship – Asha Mwakyusa", "Internship application – Asha Mwakyusa"),
                l("Muhimu!!!", "Important!!!"),
                l("(hakuna kichwa)", "(no subject)"),
              ],
              answer: 1,
              why: l("Kinaeleza ni nini na ni nani.", "It says what it is and who it's from."),
            },
          ],
        },
        {
          id: "gws-gmail-organise",
          title: l("Gmail: kupanga na kutafuta", "Gmail: organising and searching"),
          minutes: 7,
          intro: l(
            "Inbox iliyojaa inapoteza muda. Labels, filters na search operators zinakusaidia kupata barua yoyote kwa sekunde.",
            "A full inbox wastes time. Labels, filters and search operators help you find any email in seconds.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Labels ni kama folda, lakini barua moja inaweza kuwa na label kadhaa.",
                  "Labels are like folders, but one email can have several labels.",
                ),
                l(
                  "Archive inaondoa barua kwenye Inbox bila kuifuta. Utaipata kwa kutafuta.",
                  "Archive removes an email from the Inbox without deleting it. You can still search for it.",
                ),
                l(
                  'Filters: Settings → Filters → Create a new filter, mf. barua zote kutoka shule zipewe label "Shule".',
                  'Filters: Settings → Filters → Create a new filter, e.g. give every email from school the label "School".',
                ),
                l("Star ⭐ barua unazohitaji kujibu.", "Star ⭐ emails you need to answer."),
              ],
            },
            {
              k: "table",
              head: [l("Tafuta kwa", "Search with"), l("Inapata", "Finds")],
              rows: [
                ["from:asha@gmail.com", l("Barua kutoka kwa Asha", "Mail from Asha")],
                ["subject:ripoti", l('Kichwa chenye "ripoti"', 'Subject contains "ripoti"')],
                ["has:attachment", l("Zenye viambatisho", "With attachments")],
                ["filename:pdf", l("Zenye PDF", "With a PDF attached")],
                ["after:2026/12/01", l("Baada ya tarehe hiyo", "After that date")],
                ["is:unread", l("Ambazo hujasoma", "Unread")],
              ],
            },
            {
              k: "tip",
              t: l(
                "Changanya: from:hr@kampuni.co.tz has:attachment after:2026/11/01 inapata viambatisho vya HR tangu Novemba.",
                "Combine them: from:hr@kampuni.co.tz has:attachment after:2026/11/01 finds HR attachments since November.",
              ),
            },
          ],
          lab: {
            kind: "gmail",
            task: l(
              'Tuma tangazo la mkutano: To ni anwani yako (wewe@swifttech.co.tz), na wanatimu asha@swifttech.co.tz na juma@swifttech.co.tz wawekwe kwenye Bcc. Kichwa kiwe na neno "Meeting".',
              'Send a meeting notice: To is your own address (wewe@swifttech.co.tz), and team members asha@swifttech.co.tz and juma@swifttech.co.tz go in Bcc. The subject must contain "Meeting".',
            ),
            checks: [
              {
                field: "to",
                includes: "wewe@swifttech.co.tz",
                label: l("To ni anwani yako", "To is your own address"),
              },
              {
                field: "bcc",
                includes: "asha@swifttech.co.tz",
                label: l("Asha yuko kwenye Bcc", "Asha is in Bcc"),
              },
              {
                field: "bcc",
                includes: "juma@swifttech.co.tz",
                label: l("Juma yuko kwenye Bcc", "Juma is in Bcc"),
              },
              {
                field: "subject",
                includes: "Meeting",
                label: l('Kichwa kina "Meeting"', 'The subject contains "Meeting"'),
              },
            ],
            hint: l(
              "Kwenye Bcc tenganisha anwani mbili kwa koma.",
              "In Bcc separate the two addresses with a comma.",
            ),
          },
          quiz: [
            {
              q: l("Archive inafanya nini kwa barua?", "What does Archive do to an email?"),
              options: [
                l("Inaifuta kabisa", "Deletes it forever"),
                l(
                  "Inaiondoa kwenye Inbox lakini inabaki",
                  "Removes it from the Inbox but keeps it",
                ),
                l("Inaituma tena", "Sends it again"),
                l("Inaiweka Spam", "Marks it spam"),
              ],
              answer: 1,
              why: l(
                "Iko kwenye All Mail, unaweza kuitafuta.",
                "It's in All Mail and you can search for it.",
              ),
            },
            {
              q: l(
                "Kupata barua zenye viambatisho unaandika?",
                "To find emails with attachments you type?",
              ),
              options: [
                l("is:file", "is:file"),
                l("has:attachment", "has:attachment"),
                l("attach:yes", "attach:yes"),
                l("with:file", "with:file"),
              ],
              answer: 1,
              why: l(
                "has:attachment ni operator rasmi ya Gmail.",
                "has:attachment is the official Gmail operator.",
              ),
            },
            {
              q: l("Tofauti ya label na folda ni?", "How is a label different from a folder?"),
              options: [
                l("Hakuna", "No difference"),
                l("Barua moja inaweza kuwa na label nyingi", "One email can have many labels"),
                l("Labels zinafuta barua", "Labels delete mail"),
                l("Labels ni za Spam tu", "Labels are only for spam"),
              ],
              answer: 1,
              why: l(
                'Barua inaweza kuwa "Kazi" na "Muhimu" kwa wakati mmoja.',
                'An email can be both "Work" and "Important".',
              ),
            },
          ],
        },
      ],
    },
    {
      title: l("Drive na kushirikiana", "Drive and collaboration"),
      level: "beginner",
      lessons: [
        {
          id: "gws-drive",
          title: l(
            "Google Drive: kuhifadhi na kupanga faili",
            "Google Drive: storing and organising files",
          ),
          minutes: 6,
          intro: l(
            "Drive ni kabati lako mtandaoni. Faili zako zinapatikana kwenye simu, kompyuta yoyote, na hazipotei kompyuta ikiharibika.",
            "Drive is your online filing cabinet. Your files are on your phone and any computer, and they survive a broken laptop.",
          ),
          blocks: [
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "New → Folder: tengeneza folda kwa kila mradi au somo.",
                  "New → Folder: make a folder for each project or course.",
                ),
                l(
                  "New → File upload au buruta faili kutoka kompyuta kwenda kwenye browser.",
                  "New → File upload, or drag files from your computer into the browser.",
                ),
                l(
                  "Bofya kulia → Organize → Move kuhamisha faili.",
                  "Right-click → Organize → Move to move a file.",
                ),
                l(
                  "Starred ⭐ kwa faili unazotumia kila siku.",
                  "Starred ⭐ for files you use every day.",
                ),
              ],
            },
            {
              k: "table",
              head: [l("Sehemu", "Section"), l("Ina nini", "What's there")],
              rows: [
                [
                  "My Drive",
                  l("Faili ulizotengeneza au kupakia wewe", "Files you created or uploaded"),
                ],
                [
                  "Shared with me",
                  l("Faili ulizoshirikishwa na wengine", "Files others shared with you"),
                ],
                ["Recent", l("Ulizofungua karibuni", "Recently opened")],
                [
                  "Trash",
                  l(
                    "Zilizofutwa; zinafutika kabisa baada ya siku 30",
                    "Deleted; gone for good after 30 days",
                  ),
                ],
              ],
            },
            {
              k: "tip",
              t: l(
                "Faili za Word unazopakia zinaweza kufunguliwa na kuhaririwa moja kwa moja kwenye Google Docs, bila kubadilisha muundo.",
                "Word files you upload can be opened and edited straight in Google Docs without converting them.",
              ),
            },
          ],
          quiz: [
            {
              q: l(
                "Faili ulizoshirikishwa na wengine ziko wapi?",
                "Where are files others shared with you?",
              ),
              options: [
                l("My Drive", "My Drive"),
                l("Shared with me", "Shared with me"),
                l("Trash", "Trash"),
                l("Starred", "Starred"),
              ],
              answer: 1,
              why: l("Hazichukui nafasi yako ya GB 15.", "They don't use your 15 GB."),
            },
            {
              q: l(
                "Faili kwenye Trash zinafutika kabisa baada ya?",
                "Files in Trash are deleted for good after?",
              ),
              options: [
                l("Siku 7", "7 days"),
                l("Siku 30", "30 days"),
                l("Mwaka 1", "1 year"),
                l("Hazifutiki", "Never"),
              ],
              answer: 1,
              why: l("Una siku 30 kurejesha faili.", "You have 30 days to restore a file."),
            },
            {
              q: l("Kuhamisha faili kwenda folda nyingine?", "To move a file into another folder?"),
              options: [
                l("Bofya kulia → Organize → Move", "Right-click → Organize → Move"),
                l("Ctrl + P", "Ctrl + P"),
                l("Ifute kisha uipakie", "Delete and re-upload"),
                l("Haiwezekani", "Not possible"),
              ],
              answer: 0,
              why: l("Au buruta faili juu ya folda.", "Or drag the file onto the folder."),
            },
          ],
        },
        {
          id: "gws-sharing",
          title: l("Kushiriki na ruhusa", "Sharing and permissions"),
          minutes: 8,
          intro: l(
            "Kushiriki vibaya kunaweza kuvujisha taarifa au kumruhusu mtu kufuta kazi yako. Mpe kila mtu ruhusa anayohitaji tu.",
            "Sharing carelessly can leak information or let someone delete your work. Give each person only the access they need.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Ruhusa", "Role"), l("Anaweza", "Can")],
              rows: [
                [l("Mtazamaji (Viewer)", "Viewer"), l("Kusoma tu", "Read only")],
                [
                  l("Mtoa maoni (Commenter)", "Commenter"),
                  l("Kusoma na kuandika maoni", "Read and comment"),
                ],
                [
                  l("Mhariri (Editor)", "Editor"),
                  l(
                    "Kubadilisha, kushiriki zaidi, kufuta maudhui",
                    "Change, re-share, delete content",
                  ),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Restricted: walioongezwa kwa barua pepe tu ndio wanaoweza kufungua.",
                  "Restricted: only people added by email can open it.",
                ),
                l(
                  "Anyone with the link: yeyote mwenye kiungo. Tumia kwa vitu visivyo vya siri tu.",
                  "Anyone with the link: anyone who has the link. Use only for non-sensitive things.",
                ),
                l(
                  "Mhakiki (mwalimu, msimamizi) mpe Commenter, si Editor.",
                  "Give a reviewer (teacher, supervisor) Commenter, not Editor.",
                ),
              ],
            },
            {
              k: "warn",
              t: l(
                'Kiungo cha "Anyone with the link – Editor" kikisambaa WhatsApp, mtu yeyote anaweza kubadilisha au kufuta hati yako.',
                'If an "Anyone with the link – Editor" link spreads on WhatsApp, anyone can change or wipe your document.',
              ),
            },
          ],
          lab: {
            kind: "share",
            task: l(
              "Shiriki ripoti: asha@swifttech.co.tz awe Mhariri, mwalimu@dit.ac.tz awe Mtoa maoni, na ufikiaji wa jumla ubaki Imezuiliwa.",
              "Share the report: asha@swifttech.co.tz as Editor, mwalimu@dit.ac.tz as Commenter, and keep general access Restricted.",
            ),
            file: "Ripoti_ya_Mradi.docx",
            checks: [
              {
                type: "person",
                email: "asha@swifttech.co.tz",
                role: "editor",
                label: l("Asha ni Mhariri", "Asha is an Editor"),
              },
              {
                type: "person",
                email: "mwalimu@dit.ac.tz",
                role: "commenter",
                label: l("Mwalimu ni Mtoa maoni", "The teacher is a Commenter"),
              },
              {
                type: "link",
                access: "restricted",
                label: l("Ufikiaji wa jumla ni Imezuiliwa", "General access is Restricted"),
              },
            ],
            hint: l(
              "Chagua ruhusa kwenye menyu iliyo karibu na kisanduku cha barua pepe kabla ya kubofya Ongeza.",
              "Pick the role in the menu next to the email box before clicking Add.",
            ),
          },
          quiz: [
            {
              q: l(
                "Mwalimu anayekagua ripoti yako apewe ruhusa ipi?",
                "What role should a teacher reviewing your report get?",
              ),
              options: [
                l("Editor", "Editor"),
                l("Commenter", "Commenter"),
                l("Owner", "Owner"),
                l("Hakuna", "None"),
              ],
              answer: 1,
              why: l(
                "Anaweza kutoa maoni bila kubadilisha maandishi yako.",
                "They can comment without changing your text.",
              ),
            },
            {
              q: l('"Restricted" inamaanisha?', '"Restricted" means?'),
              options: [
                l("Yeyote anaweza kufungua", "Anyone can open"),
                l("Walioongezwa tu wanaweza kufungua", "Only people added can open"),
                l("Faili limefutwa", "The file is deleted"),
                l("Ni la kusoma tu", "It's read-only"),
              ],
              answer: 1,
              why: l(
                "Kiungo hakifanyi kazi kwa wasioongezwa.",
                "The link doesn't work for people not added.",
              ),
            },
            {
              q: l(
                'Hatari ya "Anyone with the link – Editor" ni?',
                'The risk of "Anyone with the link – Editor" is?',
              ),
              options: [
                l("Faili linakuwa kubwa", "The file grows"),
                l(
                  "Yeyote mwenye kiungo anaweza kubadilisha au kufuta",
                  "Anyone with the link can change or delete it",
                ),
                l("Halifunguki kwenye simu", "It won't open on phones"),
                l("Hakuna hatari", "No risk"),
              ],
              answer: 1,
              why: l(
                "Viungo husambaa kuliko unavyotarajia.",
                "Links spread further than you expect.",
              ),
            },
          ],
        },
        {
          id: "gws-docs",
          title: l("Google Docs: kuandika pamoja", "Google Docs: writing together"),
          minutes: 8,
          intro: l(
            "Docs inaruhusu watu kadhaa kuandika hati moja kwa wakati mmoja. Maoni na Suggesting mode zinafanya ushirikiano uwe wa mpangilio.",
            "Docs lets several people write the same document at once. Comments and Suggesting mode keep collaboration organised.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Comment (Ctrl + Alt + M): chagua maneno, andika maoni. Taja mtu kwa +jina@email ili apate taarifa.",
                  "Comment (Ctrl + Alt + M): select words, write a comment. Mention someone with +name@email to notify them.",
                ),
                l(
                  "Suggesting mode (juu kulia, ikoni ya kalamu): mabadiliko yanaonekana kama mapendekezo mwenye hati anayakubali au kukataa.",
                  "Suggesting mode (top right, pencil icon): edits appear as suggestions the owner accepts or rejects.",
                ),
                l(
                  "Version history (File → Version history): rudi kwenye toleo lolote la zamani.",
                  "Version history (File → Version history): go back to any earlier version.",
                ),
                l(
                  "Explore na Voice typing (Tools) zinasaidia kutafuta na kuandika kwa sauti.",
                  "Explore and Voice typing (Tools) help you research and type by voice.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + Alt + 1 / 2", "Heading 1 / Heading 2"],
                ["Ctrl + Alt + M", l("Ongeza maoni", "Add a comment")],
                ["Ctrl + K", l("Weka kiungo", "Insert link")],
                ["Ctrl + /", l("Orodha ya njia zote za mkato", "List of all shortcuts")],
              ],
            },
            {
              k: "tip",
              t: l(
                "Kwa kazi ya kikundi: kila mtu aandike sehemu yake chini ya Heading yake. Mwisho, mtumie Document outline (kushoto) kuona muundo wote.",
                "For group work: each person writes their part under their own heading. Then use the Document outline (left) to see the whole structure.",
              ),
            },
          ],
          lab: {
            kind: "doc",
            flavor: "gdocs",
            task: l(
              'Fanya mstari wa kwanza (wenye 2026) kuwa Heading 1, kisha chagua neno "bajeti" (budget) na uongeze maoni (comment) juu yake.',
              'Make the first line (with 2026) Heading 1, then select the word "budget" and add a comment on it.',
            ),
            html: l(
              "<p>Mpango wa Klabu ya Teknolojia 2026</p><p>Klabu itakutana kila Jumamosi. Tunahitaji kukubaliana kuhusu bajeti ya vifaa kabla ya Januari.</p>",
              "<p>Tech Club Plan 2026</p><p>The club will meet every Saturday. We need to agree on the budget for parts before January.</p>",
            ),
            checks: [
              {
                type: "tag",
                tag: "h1",
                text: "2026",
                label: l("Kichwa ni Heading 1", "The title is Heading 1"),
              },
              {
                type: "comment",
                label: l("Kuna maoni (comment) kwenye hati", "The document has a comment"),
              },
            ],
            hint: l(
              "Kuongeza maoni: chagua neno kwa kipanya kwanza, kisha bofya kitufe cha maoni (💬+).",
              "To comment: select the word with the mouse first, then click the comment button (💬+).",
            ),
          },
          quiz: [
            {
              q: l(
                "Ili mapendekezo yako yakubaliwe au kukataliwa na mwenye hati, unatumia?",
                "So the owner can accept or reject your edits, you use?",
              ),
              options: [
                l("Editing mode", "Editing mode"),
                l("Suggesting mode", "Suggesting mode"),
                l("Viewing mode", "Viewing mode"),
                l("Print preview", "Print preview"),
              ],
              answer: 1,
              why: l(
                "Suggesting mode inaonyesha mabadiliko kwa rangi.",
                "Suggesting mode shows changes in colour.",
              ),
            },
            {
              q: l(
                "Mtu amefuta sehemu ya hati kwa makosa. Unairudisha kupitia?",
                "Someone deleted part of the document by mistake. You recover it with?",
              ),
              options: [
                l("Trash", "Trash"),
                l("Version history", "Version history"),
                l("Undo Send", "Undo Send"),
                l("Haiwezekani", "Impossible"),
              ],
              answer: 1,
              why: l(
                "File → Version history ina kila toleo.",
                "File → Version history keeps every version.",
              ),
            },
            {
              q: l(
                "Kumjulisha mwenzako kwenye maoni unaandika?",
                "To notify a teammate in a comment you type?",
              ),
              options: [
                l("#jina", "#name"),
                l("+email yao", "+their email"),
                l("!jina", "!name"),
                l("*jina", "*name"),
              ],
              answer: 1,
              why: l(
                "+ au @ na barua pepe yao inawatumia taarifa.",
                "+ or @ with their email sends them a notification.",
              ),
            },
          ],
        },
        {
          id: "gws-sheets",
          title: l("Google Sheets: bajeti na fomula", "Google Sheets: budgets and formulas"),
          minutes: 9,
          intro: l(
            "Sheets inatumia fomula zile zile za Excel. Faida kubwa ni kushirikiana na kuunganisha na Google Forms.",
            "Sheets uses the same formulas as Excel. Its big advantages are collaboration and linking with Google Forms.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "=SUM, =AVERAGE, =IF, =VLOOKUP, =COUNTIF zote zinafanya kazi kama Excel.",
                  "=SUM, =AVERAGE, =IF, =VLOOKUP, =COUNTIF all work just like Excel.",
                ),
                l(
                  "Format → Number → Percent kuonyesha 0.25 kama 25%.",
                  "Format → Number → Percent to show 0.25 as 25%.",
                ),
                l(
                  "Data → Create a filter, na Insert → Chart kama Excel.",
                  "Data → Create a filter, and Insert → Chart, just like Excel.",
                ),
                l(
                  "Majibu ya Google Forms yanaingia kwenye Sheet moja kwa moja.",
                  "Google Forms responses flow straight into a Sheet.",
                ),
              ],
            },
            {
              k: "code",
              code: "=B2/$B$7",
              t: l("Sehemu ya kila kitu kwenye jumla", "Each item's share of the total"),
            },
            {
              k: "tip",
              t: l(
                'Sheets ina functions za kipekee: =GOOGLETRANSLATE(A2,"en","sw") inatafsiri, na =GOOGLEFINANCE("CURRENCY:USDTZS") inaleta kiwango cha ubadilishaji.',
                'Sheets has unique functions: =GOOGLETRANSLATE(A2,"en","sw") translates, and =GOOGLEFINANCE("CURRENCY:USDTZS") fetches an exchange rate.',
              ),
            },
          ],
          lab: {
            kind: "sheet",
            flavor: "gsheets",
            task: l(
              "B7: jumla ya bajeti kwa SUM. C2: sehemu ya Rent kwenye jumla (=B2/$B$7), kisha inakili hadi C6.",
              "B7: the budget total with SUM. C2: Rent's share of the total (=B2/$B$7), then copy it down to C6.",
            ),
            cols: 4,
            rows: 8,
            cells: {
              A1: "Item",
              B1: "Amount",
              C1: "Share",
              A2: "Rent",
              B2: "150000",
              A3: "Food",
              B3: "120000",
              A4: "Transport",
              B4: "60000",
              A5: "Internet",
              B5: "30000",
              A6: "Savings",
              B6: "40000",
              A7: "Total",
            },
            checks: [
              {
                cell: "B7",
                value: 400000,
                formulaHas: ["SUM("],
                label: l("B7 = 400,000 kwa SUM", "B7 = 400,000 using SUM"),
              },
              {
                cell: "C2",
                value: 0.375,
                formulaHas: ["$B$7"],
                label: l("C2 = 0.375 (inatumia $B$7)", "C2 = 0.375 (uses $B$7)"),
              },
              {
                cell: "C6",
                value: 0.1,
                formulaHas: ["B6", "$B$7"],
                label: l("C6 = 0.1", "C6 = 0.1"),
              },
            ],
            hint: l(
              "B7: =SUM(B2:B6). C2: =B2/$B$7, chagua C2:C6, Ctrl + D.",
              "B7: =SUM(B2:B6). C2: =B2/$B$7, select C2:C6, Ctrl + D.",
            ),
            solution: {
              B7: "=SUM(B2:B6)",
              C2: "=B2/$B$7",
              C3: "=B3/$B$7",
              C4: "=B4/$B$7",
              C5: "=B5/$B$7",
              C6: "=B6/$B$7",
            },
          },
          quiz: [
            {
              q: l(
                "Fomula za Sheets zinatofautiana na za Excel?",
                "Are Sheets formulas different from Excel's?",
              ),
              options: [
                l("Kabisa", "Completely"),
                l("Hapana, nyingi ni zile zile", "No, most are the same"),
                l("Sheets haina fomula", "Sheets has no formulas"),
                l("Zinaanza na #", "They start with #"),
              ],
              answer: 1,
              why: l("Ukijua Excel, unajua Sheets.", "If you know Excel, you know Sheets."),
            },
            {
              q: l(
                "Majibu ya Google Forms yanakwenda wapi?",
                "Where do Google Forms responses go?",
              ),
              options: [
                l("Gmail", "Gmail"),
                l("Google Sheets", "Google Sheets"),
                l("Slides", "Slides"),
                l("Trash", "Trash"),
              ],
              answer: 1,
              why: l(
                "Kila jibu linakuwa mstari mpya kwenye Sheet.",
                "Each response becomes a new row in a Sheet.",
              ),
            },
            {
              q: l("Kwa nini $B$7 badala ya B7 kwenye C2?", "Why $B$7 instead of B7 in C2?"),
              options: [
                l("Inaonekana vizuri", "It looks nicer"),
                l(
                  "Ili jumla isisogee unaponakili chini",
                  "So the total doesn't move when copied down",
                ),
                l("Ni lazima kila mara", "Always required"),
                l("Inazidisha", "It multiplies"),
              ],
              answer: 1,
              why: l(
                "Kila mstari unagawanya kwa jumla ile ile.",
                "Every row divides by the same total.",
              ),
            },
          ],
        },
        {
          id: "gws-calendar",
          title: l("Calendar na Meet: kupanga mikutano", "Calendar and Meet: scheduling meetings"),
          minutes: 7,
          intro: l(
            "Calendar inapanga ratiba yako na kuwatumia wageni mwaliko. Ukiongeza Google Meet, kila mmoja anapata kiungo cha video.",
            "Calendar organises your schedule and sends invitations. Add Google Meet and everyone gets a video link.",
          ),
          blocks: [
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "Bofya Create (au bofya muda kwenye kalenda).",
                  "Click Create (or click a time on the calendar).",
                ),
                l(
                  'Andika kichwa wazi: "Warsha ya Arduino".',
                  'Type a clear title: "Arduino Workshop".',
                ),
                l(
                  "Chagua tarehe, saa ya kuanza na kuisha.",
                  "Choose the date, start and end time.",
                ),
                l("Add Google Meet video conferencing.", "Add Google Meet video conferencing."),
                l(
                  "Ongeza wageni kwa barua pepe, kisha Save → Send.",
                  "Add guests by email, then Save → Send.",
                ),
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Weka notification ya dakika 10 au 30 kabla.",
                  "Set a notification 10 or 30 minutes before.",
                ),
                l(
                  "Find a time inaonyesha muda ambao wageni wote wako huru (kwa akaunti za kazi/shule).",
                  "Find a time shows when all guests are free (work/school accounts).",
                ),
                l(
                  "Kwenye Meet: Present now kuonyesha skrini, Record (kwa baadhi ya akaunti), na Captions kwa manukuu.",
                  "In Meet: Present now to share your screen, Record (some accounts), and Captions for subtitles.",
                ),
              ],
            },
          ],
          lab: {
            kind: "calendar",
            task: l(
              'Tengeneza tukio "Arduino Workshop" tarehe 15/12/2026 saa 14:00 kwa dakika 90, ongeza juma@swifttech.co.tz kama mgeni, na uweke Google Meet.',
              'Create an "Arduino Workshop" event on 15/12/2026 at 14:00 for 90 minutes, add juma@swifttech.co.tz as a guest, and add Google Meet.',
            ),
            date: "2026-12-14",
            checks: [
              {
                type: "title",
                includes: "Arduino",
                label: l('Kichwa kina "Arduino"', 'The title contains "Arduino"'),
              },
              {
                type: "date",
                value: "2026-12-15",
                label: l("Tarehe ni 15/12/2026", "The date is 15/12/2026"),
              },
              {
                type: "time",
                start: "14:00",
                minutes: 90,
                label: l("14:00 hadi 15:30", "14:00 to 15:30"),
              },
              {
                type: "guest",
                email: "juma@swifttech.co.tz",
                label: l("Juma amealikwa", "Juma is invited"),
              },
              {
                type: "meet",
                label: l("Kiungo cha Google Meet kimeongezwa", "A Google Meet link is added"),
              },
            ],
            hint: l(
              "Dakika 90 baada ya 14:00 ni 15:30. Usisahau kubofya Hifadhi.",
              "90 minutes after 14:00 is 15:30. Don't forget to click Save.",
            ),
          },
          quiz: [
            {
              q: l(
                "Ili wageni wapate kiungo cha video unafanya nini?",
                "So guests get a video link you…",
              ),
              options: [
                l("Unawatumia WhatsApp", "Send them WhatsApp"),
                l("Unaongeza Google Meet kwenye tukio", "Add Google Meet to the event"),
                l("Unachapisha mwaliko", "Print the invite"),
                l("Hakuna njia", "There's no way"),
              ],
              answer: 1,
              why: l(
                "Kiungo kinaingia kwenye mwaliko wa kila mgeni.",
                "The link goes into every guest's invitation.",
              ),
            },
            {
              q: l(
                "Kuonyesha slaidi zako kwenye Meet unabofya?",
                "To show your slides in Meet you click?",
              ),
              options: [
                l("Raise hand", "Raise hand"),
                l("Present now", "Present now"),
                l("Captions", "Captions"),
                l("Leave call", "Leave call"),
              ],
              answer: 1,
              why: l(
                "Present now inashiriki skrini au dirisha.",
                "Present now shares your screen or a window.",
              ),
            },
            {
              q: l(
                "Mkutano wa 09:30 hadi 11:00 una dakika ngapi?",
                "A meeting from 09:30 to 11:00 lasts how many minutes?",
              ),
              options: [l("60", "60"), l("90", "90"), l("120", "120"), l("150", "150")],
              answer: 1,
              why: l("Saa 1 na nusu = dakika 90.", "One and a half hours = 90 minutes."),
            },
          ],
        },
      ],
    },
    googleIntermediate,
    googleAdvanced,
  ],
};
