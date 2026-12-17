import { l, type LearnCourse } from "@/lib/learn/types";

export const powerpointCourse: LearnCourse = {
  slug: "powerpoint-presentation-skills",
  app: "powerpoint",
  title: l("PowerPoint: Ujuzi wa Mawasilisho", "PowerPoint: Presentation Skills"),
  tagline: l(
    "Kutoka slaidi ya kwanza hadi pitch deck ya kitaalamu: muundo, chati, animation, Slide Master na kuwasilisha kwa kujiamini. Kila somo lina mhariri wa slaidi wa kujaribu.",
    "From your first slide to a professional pitch deck: design, charts, animation, Slide Master and confident delivery. Every lesson has a slide editor to try.",
  ),
  chapters: [
    {
      title: l("Misingi ya PowerPoint", "PowerPoint basics"),
      level: "beginner",
      lessons: [
        {
          id: "ppt-interface",
          title: l("Kuifahamu PowerPoint", "Getting to know PowerPoint"),
          minutes: 8,
          intro: l(
            "PowerPoint inakusaidia kueleza wazo kwa picha na maneno machache. Slaidi ni msaada kwa mzungumzaji, si hati ya kusomwa.",
            "PowerPoint helps you explain an idea with visuals and few words. Slides support the speaker; they are not a document to read.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Sehemu", "Part"), l("Kazi yake", "What it does")],
              rows: [
                [
                  l("Slide pane (kushoto)", "Slide pane (left)"),
                  l("Picha ndogo za slaidi; buruta kupanga", "Slide thumbnails; drag to reorder"),
                ],
                [
                  l("Slaidi (katikati)", "Slide (centre)"),
                  l("Placeholders za kichwa na maudhui", "Title and content placeholders"),
                ],
                [
                  l("Notes (chini)", "Notes (bottom)"),
                  l(
                    "Maelezo yako ya kuzungumza (hayaonekani kwa hadhira)",
                    "Your talking points (hidden from the audience)",
                  ),
                ],
                [
                  l("Ribbon", "Ribbon"),
                  l(
                    "Home, Insert, Design, Transitions, Animations, Slide Show",
                    "Home, Insert, Design, Transitions, Animations, Slide Show",
                  ),
                ],
              ],
            },
            {
              k: "table",
              head: [l("View", "View"), l("Tumia kwa", "Use for")],
              rows: [
                ["Normal", l("Kuandaa slaidi moja moja", "Building slides one by one")],
                [
                  "Slide Sorter",
                  l("Kuona na kupanga slaidi zote", "Seeing and reordering every slide"),
                ],
                ["Outline", l("Kuandika maudhui kama orodha", "Writing content as an outline")],
                [
                  "Notes Page",
                  l("Kuchapisha slaidi pamoja na notes", "Printing slides with notes"),
                ],
                ["Reading View / Slide Show", l("Kuhakiki / kuwasilisha", "Preview / present")],
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + M", l("Slaidi mpya", "New slide")],
                ["Ctrl + D", l("Nakili slaidi au kitu", "Duplicate slide or object")],
                ["F5", l("Anza onyesho kutoka mwanzo", "Start show from the beginning")],
                ["Shift + F5", l("Anza kutoka slaidi ya sasa", "Start from the current slide")],
                ["Ctrl + S", l("Hifadhi (.pptx)", "Save (.pptx)")],
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              'Ongeza slaidi mpya ya aina Kichwa na maudhui (Title and Content), iipe kichwa "Agenda" na uandike pointi 3.',
              'Add a new Title and Content slide, give it the title "Agenda" and write 3 points.',
            ),
            slides: [{ layout: "title", title: "SwiftTech Tz", body: "Academy 2026" }],
            checks: [
              { type: "count", min: 2, label: l("Kuna slaidi 2+", "There are 2+ slides") },
              {
                type: "layout",
                index: 1,
                layout: "title-content",
                label: l("Slaidi 2 ni Title and Content", "Slide 2 is Title and Content"),
              },
              {
                type: "title",
                index: 1,
                includes: "Agenda",
                label: l('Kichwa ni "Agenda"', 'The title is "Agenda"'),
              },
              { type: "bullets", index: 1, min: 3, label: l("Pointi 3", "3 points") },
            ],
            hint: l(
              'Bofya "+ Slaidi mpya ▾" → Kichwa na maudhui. Kila pointi kwenye mstari wake.',
              'Click "+ New slide ▾" → Title and Content. Each point on its own line.',
            ),
          },
          quiz: [
            {
              q: l("Njia ya mkato ya slaidi mpya ni?", "The new-slide shortcut is?"),
              options: [
                l("Ctrl + N", "Ctrl + N"),
                l("Ctrl + M", "Ctrl + M"),
                l("Ctrl + D", "Ctrl + D"),
                l("F5", "F5"),
              ],
              answer: 1,
              why: l(
                "Ctrl + N inafungua faili jipya; Ctrl + M ni slaidi.",
                "Ctrl + N opens a new file; Ctrl + M adds a slide.",
              ),
            },
            {
              q: l(
                "Kuona na kupanga slaidi zote kwa pamoja unatumia?",
                "To see and reorder all slides at once you use?",
              ),
              options: [
                l("Slide Sorter", "Slide Sorter"),
                l("Notes Page", "Notes Page"),
                l("Outline", "Outline"),
                l("Reading View", "Reading View"),
              ],
              answer: 0,
              why: l("View → Slide Sorter.", "View → Slide Sorter."),
            },
            {
              q: l(
                "Kuanza onyesho kutoka slaidi uliyopo unabonyeza?",
                "To start the show from the current slide press?",
              ),
              options: [
                l("F5", "F5"),
                l("Shift + F5", "Shift + F5"),
                l("Ctrl + F5", "Ctrl + F5"),
                l("Esc", "Esc"),
              ],
              answer: 1,
              why: l(
                "F5 = mwanzo; Shift + F5 = hapa.",
                "F5 = from the start; Shift + F5 = from here.",
              ),
            },
          ],
        },
        {
          id: "ppt-layouts",
          title: l("Layouts, kupanga slaidi na sections", "Layouts, ordering slides and sections"),
          minutes: 8,
          intro: l(
            "Layout ni kiolezo cha slaidi: Title Slide, Title and Content, Two Content, Section Header… Ukitumia layouts, muundo unabaki sawa wasilisho zima.",
            "A layout is a slide template: Title Slide, Title and Content, Two Content, Section Header… Using layouts keeps the whole deck consistent.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Layout", "Layout"), l("Tumia kwa", "Use for")],
              rows: [
                [
                  "Title Slide",
                  l("Slaidi ya kwanza: kichwa, jina, tarehe", "First slide: title, name, date"),
                ],
                [
                  "Title and Content",
                  l("Pointi, picha, chati au jedwali", "Points, a picture, chart or table"),
                ],
                [
                  "Two Content",
                  l(
                    "Kulinganisha: kabla/baada, faida/hasara",
                    "Comparisons: before/after, pros/cons",
                  ),
                ],
                [
                  "Section Header",
                  l("Kuanza sehemu mpya ya wasilisho", "Starting a new part of the talk"),
                ],
                [
                  "Title Only / Blank",
                  l("Picha kubwa, mchoro, au video", "A big picture, diagram, or video"),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Home → Layout kubadilisha layout ya slaidi iliyopo.",
                  "Home → Layout to change an existing slide's layout.",
                ),
                l(
                  "Buruta slaidi kwenye slide pane au Slide Sorter kubadilisha mpangilio.",
                  "Drag slides in the slide pane or Slide Sorter to reorder.",
                ),
                l(
                  "Bofya kulia → Add Section: gawanya wasilisho refu (Utangulizi, Matokeo, Hitimisho).",
                  "Right-click → Add Section: split a long deck (Intro, Results, Conclusion).",
                ),
                l(
                  "Bofya kulia → Hide Slide: ficha slaidi ya ziada bila kuifuta.",
                  "Right-click → Hide Slide: hide a backup slide without deleting it.",
                ),
                l(
                  "Reset: inarudisha placeholders mahali pake kama umeziharibu.",
                  "Reset: puts placeholders back if you've moved them around.",
                ),
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              "Slaidi zimechanganyika. Zipange kwa mpangilio: Utangulizi (Introduction), Tatizo (Problem), Suluhisho (Solution), Hitimisho (Conclusion). Kisha badilisha slaidi ya Suluhisho kuwa Section Header.",
              "The slides are mixed up. Put them in order: Introduction, Problem, Solution, Conclusion. Then change the Solution slide to a Section Header.",
            ),
            slides: [
              {
                layout: "title-content",
                title: "Problem",
                body: "Wanafunzi hawana vifaa\nGharama kubwa",
              },
              { layout: "title", title: "Introduction", body: "SwiftTech Tz" },
              { layout: "title-content", title: "Conclusion", body: "Tuanze leo" },
              { layout: "title-content", title: "Solution", body: "Simulation Lab bure" },
            ],
            checks: [
              {
                type: "order",
                titles: ["Introduction", "Problem", "Solution", "Conclusion"],
                label: l("Mpangilio sahihi wa slaidi", "Slides in the right order"),
              },
              {
                type: "layout",
                index: 2,
                layout: "section",
                label: l("Solution ni Section Header", "Solution is a Section Header"),
              },
            ],
            hint: l(
              "Chagua slaidi kisha tumia mishale ↑ ↓ kwenye toolbar. Badilisha layout kwenye menyu iliyo chini ya slaidi.",
              "Select a slide and use the ↑ ↓ arrows in the toolbar. Change the layout in the menu under the slide.",
            ),
          },
          quiz: [
            {
              q: l(
                "Kulinganisha mambo mawili kando kwa kando unatumia layout ipi?",
                "To compare two things side by side you use which layout?",
              ),
              options: [
                l("Title Slide", "Title Slide"),
                l("Two Content", "Two Content"),
                l("Blank", "Blank"),
                l("Section Header", "Section Header"),
              ],
              answer: 1,
              why: l("Two Content ina placeholders mbili.", "Two Content has two placeholders."),
            },
            {
              q: l(
                "Kuficha slaidi ya ziada bila kuifuta unatumia?",
                "To hide a backup slide without deleting it you use?",
              ),
              options: [
                l("Delete", "Delete"),
                l("Hide Slide", "Hide Slide"),
                l("Reset", "Reset"),
                l("Section", "Section"),
              ],
              answer: 1,
              why: l(
                "Inabaki kwenye faili lakini hairuki kwenye onyesho.",
                "It stays in the file but is skipped in the show.",
              ),
            },
            {
              q: l("Sections zinasaidia nini?", "What do sections help with?"),
              options: [
                l("Kupanga wasilisho refu kwa sehemu", "Organising a long deck into parts"),
                l("Kubadilisha rangi", "Changing colours"),
                l("Kuchapisha", "Printing"),
                l("Animation", "Animation"),
              ],
              answer: 0,
              why: l(
                "Unaweza kuhamisha au kukunja sehemu nzima.",
                "You can move or collapse a whole section.",
              ),
            },
          ],
        },
        {
          id: "ppt-text",
          title: l("Maandishi kwenye slaidi: kanuni za muundo", "Text on slides: design rules"),
          minutes: 9,
          intro: l(
            "Kosa kubwa la mawasilisho ni slaidi zilizojaa maandishi. Hadhira inasoma au inakusikiliza, haiwezi kufanya yote mawili.",
            "The biggest presentation mistake is slides packed with text. An audience can read or listen to you, not both.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Kanuni ya 6×6: si zaidi ya pointi 6, kila moja maneno ≤ 6. Chache zaidi ni bora.",
                  "The 6×6 rule: no more than 6 points, each ≤ 6 words. Fewer is better.",
                ),
                l(
                  "Ukubwa wa herufi: vichwa 36–44, maandishi 24 au zaidi. Kama huwezi kuisoma kutoka nyuma ya darasa, ni ndogo mno.",
                  "Font size: titles 36–44, body 24 or more. If it can't be read from the back of the room, it's too small.",
                ),
                l(
                  "Fonti 1–2 tu (mf. Calibri/Segoe UI); epuka herufi kubwa zote na mlalo mrefu.",
                  "Only 1–2 fonts (e.g. Calibri/Segoe UI); avoid all caps and long italics.",
                ),
                l(
                  "Tofauti ya rangi (contrast): maandishi meusi kwenye mandhari nyeupe, au meupe kwenye nyeusi.",
                  "Contrast: dark text on light backgrounds, or light on dark.",
                ),
                l(
                  'Kichwa cha slaidi kiwe sentensi inayoeleza ujumbe: "Mauzo yalipanda 40% mwaka 2026".',
                  'Make the title a sentence stating the message: "Sales grew 40% in 2026".',
                ),
                l(
                  "Maelezo marefu yaende kwenye Speaker Notes au kitini (handout).",
                  "Long explanations belong in Speaker Notes or a handout.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                [
                  "Tab / Shift + Tab",
                  l("Shusha / pandisha ngazi ya pointi", "Demote / promote a bullet level"),
                ],
                [
                  "Ctrl + Shift + > / <",
                  l("Ongeza / punguza ukubwa wa herufi", "Bigger / smaller font"),
                ],
                ["Ctrl + E / L / R", l("Katikati / kushoto / kulia", "Centre / left / right")],
                ["Ctrl + Space", l("Ondoa mpangilio wa herufi", "Clear character formatting")],
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              "Slaidi ya 2 ina pointi 9, ni nyingi mno. Gawanya ziwe kwenye slaidi mbili ili hakuna slaidi yenye pointi zaidi ya 6 (nakili slaidi, kisha futa pointi za ziada kwenye kila moja).",
              "Slide 2 has 9 points, far too many. Split them over two slides so no slide has more than 6 points (duplicate the slide, then delete extra points on each).",
            ),
            slides: [
              { layout: "title", title: "Simulation Lab", body: "SwiftTech Tz" },
              {
                layout: "title-content",
                title: "Features",
                body: "Rover 3D\nCircuit Lab\nRC Scope\nLogic Gates\nSolar 24h\nGoals\nNotes\nFull screen\nFavourites",
              },
            ],
            checks: [
              {
                type: "maxBullets",
                max: 6,
                label: l(
                  "Hakuna slaidi yenye pointi zaidi ya 6",
                  "No slide has more than 6 points",
                ),
              },
              { type: "count", min: 3, label: l("Kuna slaidi 3+", "There are 3+ slides") },
            ],
            hint: l(
              "Chagua slaidi ya 2 → kitufe cha Nakili slaidi. Kwenye ya kwanza baki na pointi 5 za mwanzo, kwenye nakala baki na 4 za mwisho.",
              "Select slide 2 → Duplicate slide. Keep the first 5 points on one and the last 4 on the copy.",
            ),
          },
          quiz: [
            {
              q: l(
                "Ukubwa wa chini wa herufi za maandishi ya slaidi unaopendekezwa ni?",
                "The recommended minimum body font size on slides is?",
              ),
              options: [l("12", "12"), l("18", "18"), l("24", "24"), l("60", "60")],
              answer: 2,
              why: l("24+ inasomeka kutoka mbali.", "24+ reads from a distance."),
            },
            {
              q: l("Kichwa bora cha slaidi ni?", "The best slide title is?"),
              options: [
                l("Matokeo", "Results"),
                l("Slaidi ya 7", "Slide 7"),
                l(
                  "Wanafunzi 85% walifaulu baada ya mafunzo",
                  "85% of students passed after training",
                ),
                l("Data", "Data"),
              ],
              answer: 2,
              why: l("Kichwa kinasema ujumbe mkuu.", "The title states the key message."),
            },
            {
              q: l("Maelezo marefu ya kusema yaweke wapi?", "Where should long talking points go?"),
              options: [
                l("Kwenye slaidi", "On the slide"),
                l("Speaker Notes", "Speaker Notes"),
                l("Footer", "Footer"),
                l("Title", "Title"),
              ],
              answer: 1,
              why: l(
                "Wewe unaziona kwenye Presenter View; hadhira haizioni.",
                "You see them in Presenter View; the audience doesn't.",
              ),
            },
          ],
        },
        {
          id: "ppt-themes",
          title: l("Themes, Designer na rangi", "Themes, Designer and colour"),
          minutes: 7,
          intro: l(
            "Theme inaweka rangi, fonti na mandhari kwa slaidi zote kwa mara moja. Ni njia ya haraka zaidi ya kupata muonekano wa kitaalamu.",
            "A theme sets colours, fonts and backgrounds for every slide at once. It's the fastest way to look professional.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Design → Themes: chagua theme; Variants: badilisha rangi za theme hiyo.",
                  "Design → Themes: choose a theme; Variants: switch its colour set.",
                ),
                l(
                  "Design → Designer (Design Ideas): PowerPoint inapendekeza mipangilio ya picha na maandishi.",
                  "Design → Designer (Design Ideas): PowerPoint suggests layouts for your pictures and text.",
                ),
                l(
                  "Format Background: rangi moja, gradient, au picha; Apply to All.",
                  "Format Background: solid, gradient, or picture; Apply to All.",
                ),
                l(
                  "Rangi 3 zinatosha: kuu, ya pili, na ya msisitizo (accent).",
                  "Three colours are enough: primary, secondary, and an accent.",
                ),
                l(
                  "Eyedropper: chukua rangi kutoka kwenye nembo ya kampuni.",
                  "Eyedropper: pick colours straight from a company logo.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Theme za SwiftTech Tz: kijani (#2f9e66) kama rangi kuu, mandhari meupe au ya kijani kilichokolea, na rangi ya dhahabu kwa msisitizo.",
                "SwiftTech Tz style: green (#2f9e66) as primary, white or deep-green backgrounds, and gold as the accent.",
              ),
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              'Chagua Theme isiyo Office (mf. Savanna au Kitenge) kwenye kidirisha cha Muundo, kisha hakikisha slaidi ya kwanza ni Title Slide yenye kichwa "SwiftTech".',
              'Pick a theme other than Office (e.g. Savanna or Kitenge) in the Design panel, then make sure slide 1 is a Title Slide with the title "SwiftTech".',
            ),
            slides: [
              { layout: "title-content", title: "", body: "" },
              {
                layout: "title-content",
                title: "Huduma zetu",
                body: "Ukarabati\nPCB design\nMafunzo",
              },
            ],
            checks: [
              { type: "theme", label: l("Theme imebadilishwa", "A theme is applied") },
              {
                type: "layout",
                index: 0,
                layout: "title",
                label: l("Slaidi 1 ni Title Slide", "Slide 1 is a Title Slide"),
              },
              {
                type: "title",
                index: 0,
                includes: "SwiftTech",
                label: l('Kichwa kina "SwiftTech"', 'The title has "SwiftTech"'),
              },
            ],
            hint: l(
              "Kidirisha cha kulia → Muundo → bofya theme. Chagua slaidi 1 → layout: Slaidi ya kichwa.",
              "Right panel → Design → click a theme. Select slide 1 → layout: Title Slide.",
            ),
          },
          quiz: [
            {
              q: l(
                "Designer (Design Ideas) inafanya nini?",
                "What does Designer (Design Ideas) do?",
              ),
              options: [
                l("Inaandika maandishi", "Writes text"),
                l("Inapendekeza mipangilio ya slaidi", "Suggests slide layouts"),
                l("Inatafsiri", "Translates"),
                l("Inarekodi sauti", "Records audio"),
              ],
              answer: 1,
              why: l(
                "Inatumia picha na maandishi yako kupendekeza muundo.",
                "It uses your pictures and text to suggest designs.",
              ),
            },
            {
              q: l(
                "Kuchukua rangi halisi ya nembo unatumia?",
                "To grab a logo's exact colour you use?",
              ),
              options: [
                l("Eyedropper", "Eyedropper"),
                l("Crop", "Crop"),
                l("Zoom", "Zoom"),
                l("Morph", "Morph"),
              ],
              answer: 0,
              why: l("Inapatikana kwenye menyu za rangi.", "It's in every colour menu."),
            },
            {
              q: l(
                "Idadi nzuri ya rangi kwenye wasilisho ni?",
                "A good number of colours in a deck is?",
              ),
              options: [
                l("1", "1"),
                l("3 hivi", "About 3"),
                l("8", "8"),
                l("Nyingi iwezekanavyo", "As many as possible"),
              ],
              answer: 1,
              why: l("Kuu, ya pili, na accent.", "Primary, secondary, accent."),
            },
          ],
        },
      ],
    },
    {
      title: l("Ngazi ya kati: picha, chati na mwendo", "Intermediate: visuals, charts and motion"),
      level: "intermediate",
      lessons: [
        {
          id: "ppt-visuals",
          title: l(
            "Picha, icons, SmartArt na kupanga vitu",
            "Pictures, icons, SmartArt and arranging objects",
          ),
          minutes: 10,
          intro: l(
            "Picha moja nzuri inaeleza zaidi ya pointi tano. Lakini picha zilizowekwa ovyo zinaharibu slaidi. Siri ni kupanga (align) na nafasi sawa.",
            "One good picture explains more than five bullets. But messy pictures ruin a slide. The secret is alignment and even spacing.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Insert → Pictures, Icons (bure ndani ya Office), Shapes, SmartArt, Screenshot.",
                  "Insert → Pictures, Icons (free inside Office), Shapes, SmartArt, Screenshot.",
                ),
                l(
                  "Picture Format → Crop to Shape, Aspect Ratio 16:9 au 1:1, Remove Background.",
                  "Picture Format → Crop to Shape, Aspect Ratio 16:9 or 1:1, Remove Background.",
                ),
                l(
                  "Arrange → Align (Left, Center, Middle) na Distribute (nafasi sawa).",
                  "Arrange → Align (Left, Center, Middle) and Distribute (equal spacing).",
                ),
                l(
                  "Group (Ctrl + G) vitu vinavyoenda pamoja; Selection Pane kupata vitu vilivyofichwa.",
                  "Group (Ctrl + G) items that belong together; Selection Pane to find hidden objects.",
                ),
                l(
                  "Smart Guides (mistari myekundu) zinaonekana ukisogeza kitu, zinakusaidia kupanga.",
                  "Smart Guides (red lines) appear as you drag, helping you align.",
                ),
                l(
                  "Tumia picha zenye leseni au zako mwenyewe; Office Stock Images na Insert → Icons ni salama.",
                  "Use licensed or your own photos; Office Stock Images and Insert → Icons are safe.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + G / Ctrl + Shift + G", l("Group / Ungroup", "Group / Ungroup")],
                [
                  "Shift + kuburuta",
                  l(
                    "Sogeza moja kwa moja au badilisha ukubwa bila kupotosha",
                    "Move straight or resize without distorting",
                  ),
                ],
                ["Ctrl + kuburuta", l("Nakili kitu", "Copy an object")],
                ["Alt + F10", "Selection Pane"],
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              'Kwenye slaidi ya 2 "Rover 3D": ingiza picha (kitufe cha picha) ili maandishi na picha vikae kando kwa kando, na hakikisha ina pointi 2 au zaidi.',
              'On slide 2 "Rover 3D": insert a picture (picture button) so text and picture sit side by side, and make sure it has 2 or more points.',
            ),
            slides: [
              { layout: "title", title: "Simulation Lab", body: "SwiftTech Tz" },
              { layout: "title-content", title: "Rover 3D", body: "Inakwepa vizuizi yenyewe" },
            ],
            checks: [
              { type: "image", index: 1, label: l("Slaidi 2 ina picha", "Slide 2 has a picture") },
              { type: "bullets", index: 1, min: 2, label: l("Pointi 2+", "2+ points") },
            ],
            hint: l(
              'Chagua slaidi 2 → kitufe cha "Ingiza picha". Ongeza mstari wa pili wa pointi.',
              'Select slide 2 → "Insert picture" button. Add a second line of points.',
            ),
          },
          quiz: [
            {
              q: l(
                "Kuweka vitu vitatu kwa nafasi sawa kati yao unatumia?",
                "To space three objects evenly you use?",
              ),
              options: [
                l("Group", "Group"),
                l("Distribute", "Distribute"),
                l("Crop", "Crop"),
                l("Bring Forward", "Bring Forward"),
              ],
              answer: 1,
              why: l(
                "Arrange → Align → Distribute Horizontally.",
                "Arrange → Align → Distribute Horizontally.",
              ),
            },
            {
              q: l(
                "Kubadilisha ukubwa wa picha bila kuipotosha unashikilia?",
                "To resize a picture without distorting it you hold?",
              ),
              options: [l("Ctrl", "Ctrl"), l("Shift", "Shift"), l("Alt", "Alt"), l("Tab", "Tab")],
              answer: 1,
              why: l("Shift inafunga uwiano.", "Shift locks the proportions."),
            },
            {
              q: l(
                "Kupata kitu kilichofichwa nyuma ya kingine unatumia?",
                "To find an object hidden behind another you use?",
              ),
              options: [
                l("Selection Pane", "Selection Pane"),
                l("Zoom", "Zoom"),
                l("Slide Sorter", "Slide Sorter"),
                l("Designer", "Designer"),
              ],
              answer: 0,
              why: l("Alt + F10.", "Alt + F10."),
            },
          ],
        },
        {
          id: "ppt-charts",
          title: l("Chati na majedwali kutoka Excel", "Charts and tables from Excel"),
          minutes: 9,
          intro: l(
            "Chati kwenye slaidi inapaswa kusomeka kwa sekunde 5. Ondoa kila kitu kisicho na kazi na eleza ujumbe kwenye kichwa.",
            "A chart on a slide must read in 5 seconds. Strip everything that doesn't help and state the message in the title.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Njia", "Method"), l("Matokeo", "Result")],
              rows: [
                [
                  "Insert → Chart",
                  l("Data inakaa ndani ya PowerPoint", "Data lives inside PowerPoint"),
                ],
                [
                  "Paste → Use Destination Theme & Embed",
                  l(
                    "Nakala ya chati ya Excel, inafuata rangi za theme",
                    "A copy of the Excel chart, styled by the theme",
                  ),
                ],
                [
                  "Paste → Keep Source Formatting & Link Data",
                  l(
                    "Imeunganishwa na Excel; Refresh Data inasasisha",
                    "Linked to Excel; Refresh Data updates it",
                  ),
                ],
                [
                  "Paste as Picture",
                  l("Haibadiliki tena (salama kwa kutuma)", "Frozen (safe to send)"),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Weka namba moja au mbili muhimu kwa rangi ya msisitizo; nyingine kijivu.",
                  "Highlight one or two key numbers in the accent colour; grey for the rest.",
                ),
                l(
                  "Data labels badala ya gridlines nyingi.",
                  "Data labels instead of heavy gridlines.",
                ),
                l(
                  "Jedwali kubwa? Onyesha mistari 3–5 muhimu tu, mengine kwenye kiambatisho.",
                  "A big table? Show only the 3–5 key rows; the rest goes to an appendix.",
                ),
                l(
                  "Animation ya chati: Wipe → Effect Options → By Series, kueleza hatua kwa hatua.",
                  "Chart animation: Wipe → Effect Options → By Series, to explain step by step.",
                ),
              ],
            },
          ],
          quiz: [
            {
              q: l(
                "Ili chati ya PowerPoint isasishwe Excel ikibadilika unatumia?",
                "So a PowerPoint chart updates when Excel changes, you use?",
              ),
              options: [
                l("Paste as Picture", "Paste as Picture"),
                l("Link Data", "Link Data"),
                l("Screenshot", "Screenshot"),
                l("Embed", "Embed"),
              ],
              answer: 1,
              why: l("Kisha Chart Design → Refresh Data.", "Then Chart Design → Refresh Data."),
            },
            {
              q: l(
                "Chati kwenye slaidi inapaswa kusomeka kwa muda gani?",
                "How quickly should a slide chart be readable?",
              ),
              options: [
                l("Sekunde 5", "5 seconds"),
                l("Dakika 2", "2 minutes"),
                l("Saa 1", "1 hour"),
                l("Haijalishi", "Doesn't matter"),
              ],
              answer: 0,
              why: l("Hadhira inakusikiliza pia.", "The audience is also listening to you."),
            },
            {
              q: l(
                "Kuonyesha mfululizo mmoja wa chati kwa wakati unatumia?",
                "To reveal one chart series at a time you use?",
              ),
              options: [
                l(
                  "Animation → Effect Options → By Series",
                  "Animation → Effect Options → By Series",
                ),
                l("Transition", "Transition"),
                l("Hide Slide", "Hide Slide"),
                l("Morph", "Morph"),
              ],
              answer: 0,
              why: l("Inakuwezesha kueleza hatua kwa hatua.", "It lets you explain step by step."),
            },
          ],
        },
        {
          id: "ppt-transitions",
          title: l("Transitions na Morph", "Transitions and Morph"),
          minutes: 7,
          intro: l(
            "Transition ni jinsi slaidi moja inavyobadilika kwenda nyingine. Kidogo ni bora: Fade au Morph zinaonekana za kitaalamu, Vortex hazifai.",
            "A transition is how one slide changes to the next. Less is more: Fade or Morph look professional, Vortex does not.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Transitions → chagua athari → Effect Options → Duration (0.5–1 sekunde).",
                  "Transitions → pick an effect → Effect Options → Duration (0.5–1 s).",
                ),
                l(
                  "Apply To All kutumia transition ile ile kwa slaidi zote.",
                  "Apply To All to use the same transition everywhere.",
                ),
                l(
                  "Morph: nakili slaidi (Ctrl + D), sogeza au badilisha ukubwa wa vitu kwenye nakala, weka Morph kwenye slaidi ya pili. PowerPoint inahuisha mabadiliko.",
                  "Morph: duplicate a slide (Ctrl + D), move or resize objects on the copy, apply Morph to the second slide. PowerPoint animates the change.",
                ),
                l(
                  "Advance Slide → After 00:05 kwa maonyesho yanayojiendesha (mf. skrini ya mapokezi).",
                  "Advance Slide → After 00:05 for self-running shows (e.g. a reception screen).",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                'Kwa Morph, vitu lazima viwe na jina lile lile kwenye slaidi zote mbili (Selection Pane). Ukitaja kitu "!!Logo" kwenye slaidi mbili, Morph inakihamisha hata kama ni tofauti kidogo.',
                'For Morph, objects must share the same name on both slides (Selection Pane). Name an object "!!Logo" on two slides and Morph will move it even if it differs slightly.',
              ),
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + D", l("Nakili slaidi kwa Morph", "Duplicate a slide for Morph")],
                [
                  "Alt + K",
                  l(
                    "Fungua tabo ya Transitions kwa kibodi",
                    "Open the Transitions tab by keyboard",
                  ),
                ],
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              'Weka transition ya Fade kwenye slaidi zote kwa kitufe cha "Tumia kwa slaidi zote".',
              'Apply a Fade transition to every slide with the "Apply to all slides" button.',
            ),
            slides: [
              { layout: "title", title: "Ripoti ya Mwaka", body: "2026" },
              { layout: "title-content", title: "Mafanikio", body: "Wanafunzi 1,200\nKozi 42" },
              { layout: "title-content", title: "Malengo 2027", body: "Mikoa 5\nKozi 60" },
            ],
            checks: [
              {
                type: "transition",
                effect: "Fade",
                all: true,
                label: l("Fade kwenye slaidi zote", "Fade on every slide"),
              },
            ],
            hint: l(
              "Kidirisha cha kulia → Transitions → Fade → Tumia kwa slaidi zote.",
              "Right panel → Transitions → Fade → Apply to all slides.",
            ),
          },
          quiz: [
            {
              q: l(
                "Transition inayohuisha vitu vilivyosogezwa kati ya slaidi mbili ni?",
                "The transition that animates objects moved between two slides is?",
              ),
              options: [
                l("Fade", "Fade"),
                l("Morph", "Morph"),
                l("Push", "Push"),
                l("Vortex", "Vortex"),
              ],
              answer: 1,
              why: l(
                "Morph inalinganisha vitu vya slaidi mbili.",
                "Morph matches objects across two slides.",
              ),
            },
            {
              q: l("Muda unaofaa wa transition ni?", "A suitable transition duration is?"),
              options: [
                l("0.5–1 sekunde", "0.5–1 second"),
                l("Sekunde 5", "5 seconds"),
                l("Dakika 1", "1 minute"),
                l("0", "0"),
              ],
              answer: 0,
              why: l("Fupi na laini.", "Short and smooth."),
            },
            {
              q: l(
                "Onyesho linalojiendesha kwenye skrini ya mapokezi linatumia?",
                "A self-running show on a reception screen uses?",
              ),
              options: [
                l("Advance Slide → After", "Advance Slide → After"),
                l("Hide Slide", "Hide Slide"),
                l("Sections", "Sections"),
                l("Comments", "Comments"),
              ],
              answer: 0,
              why: l(
                "Pamoja na Slide Show → Set Up → Loop continuously.",
                "Together with Slide Show → Set Up → Loop continuously.",
              ),
            },
          ],
        },
        {
          id: "ppt-animations",
          title: l("Animations na Animation Pane", "Animations and the Animation Pane"),
          minutes: 10,
          intro: l(
            "Animation inaonyesha kitu kimoja kwa wakati, ili hadhira ifuate unachosema. Itumie kueleza, si kupamba.",
            "Animation reveals one thing at a time so the audience follows what you say. Use it to explain, not to decorate.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Aina", "Type"), l("Rangi", "Colour"), l("Mfano", "Example")],
              rows: [
                ["Entrance", l("Kijani", "Green"), "Appear, Fade, Fly In, Wipe"],
                ["Emphasis", l("Njano", "Yellow"), "Pulse, Grow/Shrink"],
                ["Exit", l("Nyekundu", "Red"), "Fade Out, Fly Out"],
                [
                  "Motion Paths",
                  l("Mstari", "Path"),
                  l("Kitu kinatembea njia uliyochora", "Object follows a drawn path"),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Animations → Animation Pane: ona mpangilio wote; buruta kubadilisha mpangilio.",
                  "Animations → Animation Pane: see the whole sequence; drag to reorder.",
                ),
                l(
                  "Start: On Click, With Previous, After Previous.",
                  "Start: On Click, With Previous, After Previous.",
                ),
                l(
                  "Text: Effect Options → By Paragraph ili pointi zionekane moja moja.",
                  "Text: Effect Options → By Paragraph so bullets appear one by one.",
                ),
                l(
                  "Animation Painter: nakili animation kwenda kitu kingine.",
                  "Animation Painter: copy an animation to another object.",
                ),
                l(
                  "Triggers: animation inaanza ukibofya kitu fulani (nzuri kwa maswali ya darasani).",
                  "Triggers: an animation starts when a specific object is clicked (great for classroom quizzes).",
                ),
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              "Kwenye slaidi ya 2: weka animation ya Fade kwenye Kichwa, kisha Fly In kwenye Maudhui. Kichwa kitokee kwanza. Kisha bofya Onyesha (F5) kuona.",
              "On slide 2: add a Fade animation to the Title, then Fly In to the Content. The title must appear first. Then click Present (F5) to watch.",
            ),
            slides: [
              { layout: "title", title: "Arduino 101", body: "Somo la 1" },
              {
                layout: "title-content",
                title: "Unahitaji nini?",
                body: "Arduino Uno\nLED\nResistor 220Ω\nKebo ya USB",
              },
            ],
            checks: [
              {
                type: "animation",
                index: 1,
                target: "title",
                effect: "Fade",
                label: l("Kichwa: Fade", "Title: Fade"),
              },
              {
                type: "animation",
                index: 1,
                target: "body",
                effect: "Fly In",
                label: l("Maudhui: Fly In", "Content: Fly In"),
              },
              {
                type: "animOrder",
                index: 1,
                first: "title",
                label: l("Kichwa kinatokea kwanza", "Title appears first"),
              },
            ],
            hint: l(
              "Chagua slaidi 2 → Animations → Kitu: Kichwa, Athari: Fade → Ongeza. Kisha Maudhui + Fly In → Ongeza.",
              "Select slide 2 → Animations → Object: Title, Effect: Fade → Add. Then Content + Fly In → Add.",
            ),
          },
          quiz: [
            {
              q: l(
                "Animation za Entrance zina rangi gani kwenye menyu?",
                "What colour are Entrance animations in the menu?",
              ),
              options: [
                l("Kijani", "Green"),
                l("Njano", "Yellow"),
                l("Nyekundu", "Red"),
                l("Bluu", "Blue"),
              ],
              answer: 0,
              why: l(
                "Kijani = kuingia, njano = msisitizo, nyekundu = kutoka.",
                "Green = enter, yellow = emphasis, red = exit.",
              ),
            },
            {
              q: l(
                "Pointi zionekane moja baada ya nyingine kwa kubofya unatumia?",
                "To show bullets one at a time on click you use?",
              ),
              options: [
                l("By Paragraph", "By Paragraph"),
                l("As One Object", "As One Object"),
                l("Morph", "Morph"),
                l("Loop", "Loop"),
              ],
              answer: 0,
              why: l("Effect Options → By Paragraph.", "Effect Options → By Paragraph."),
            },
            {
              q: l(
                "Kuona na kupanga animation zote za slaidi unatumia?",
                "To see and reorder all animations on a slide you use?",
              ),
              options: [
                l("Animation Pane", "Animation Pane"),
                l("Selection Pane", "Selection Pane"),
                l("Slide Sorter", "Slide Sorter"),
                l("Outline", "Outline"),
              ],
              answer: 0,
              why: l("Animations → Animation Pane.", "Animations → Animation Pane."),
            },
          ],
        },
        {
          id: "ppt-media",
          title: l("Video, sauti, viungo na Zoom", "Video, audio, links and Zoom"),
          minutes: 8,
          intro: l(
            "Video fupi au kiungo kinachoruka kwenye sehemu fulani kinafanya wasilisho liwe hai na lisilo la mstari mmoja.",
            "A short video or a link that jumps to a section makes a presentation lively and non-linear.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Insert → Video → This Device (inahifadhiwa ndani ya faili) au Online Video (inahitaji mtandao).",
                  "Insert → Video → This Device (stored in the file) or Online Video (needs internet).",
                ),
                l(
                  "Playback → Trim Video, Start: Automatically, Play Full Screen.",
                  "Playback → Trim Video, Start: Automatically, Play Full Screen.",
                ),
                l(
                  "Insert → Screen Recording: rekodi skrini yako kwa mafunzo ya programu.",
                  "Insert → Screen Recording: record your screen for software tutorials.",
                ),
                l(
                  "Insert → Link (Ctrl + K) kwenda tovuti au slaidi nyingine; Action buttons kwa urambazaji.",
                  "Insert → Link (Ctrl + K) to a website or another slide; Action buttons for navigation.",
                ),
                l(
                  "Insert → Zoom → Summary/Section/Slide Zoom: menyu ya picha inayoruka kwenye sehemu na kurudi.",
                  "Insert → Zoom → Summary/Section/Slide Zoom: a visual menu that jumps to sections and back.",
                ),
              ],
            },
            {
              k: "warn",
              t: l(
                "Video kubwa zinaongeza ukubwa wa faili. File → Info → Compress Media kabla ya kutuma, na jaribu kwenye kompyuta ya ukumbi kabla ya siku ya wasilisho.",
                "Big videos bloat the file. File → Info → Compress Media before sending, and test on the venue computer before the day.",
              ),
            },
          ],
          quiz: [
            {
              q: l(
                "Menyu ya picha ya kuruka kwenye sehemu za wasilisho inaitwa?",
                "The visual menu that jumps to sections is called?",
              ),
              options: [
                l("Summary Zoom", "Summary Zoom"),
                l("Morph", "Morph"),
                l("Slide Master", "Slide Master"),
                l("Outline", "Outline"),
              ],
              answer: 0,
              why: l("Insert → Zoom → Summary Zoom.", "Insert → Zoom → Summary Zoom."),
            },
            {
              q: l(
                "Kupunguza ukubwa wa faili lenye video unatumia?",
                "To shrink a file with videos you use?",
              ),
              options: [
                l("Compress Media", "Compress Media"),
                l("Hide Slide", "Hide Slide"),
                l("Crop", "Crop"),
                l("Save as PDF", "Save as PDF"),
              ],
              answer: 0,
              why: l("File → Info → Compress Media.", "File → Info → Compress Media."),
            },
            {
              q: l(
                "Video ya YouTube kwenye slaidi inahitaji nini wakati wa kuwasilisha?",
                "A YouTube video on a slide needs what during the talk?",
              ),
              options: [
                l("Mtandao", "Internet"),
                l("Printer", "A printer"),
                l("Hakuna", "Nothing"),
                l("Bluetooth", "Bluetooth"),
              ],
              answer: 0,
              why: l(
                "Online video inacheza kutoka mtandaoni.",
                "Online video streams from the internet.",
              ),
            },
          ],
        },
      ],
    },
    {
      title: l(
        "Ngazi ya juu: Slide Master, kuwasilisha na pitch decks",
        "Advanced: Slide Master, delivery and pitch decks",
      ),
      level: "advanced",
      lessons: [
        {
          id: "ppt-master",
          title: l("Slide Master na template ya kampuni", "Slide Master and a company template"),
          minutes: 10,
          intro: l(
            "Slide Master inadhibiti muonekano wa slaidi zote: nembo, fonti, rangi, mahali pa placeholders. Ukibadilisha hapo, slaidi zote zinabadilika.",
            "The Slide Master controls the look of every slide: logo, fonts, colours, placeholder positions. Change it there and every slide follows.",
          ),
          blocks: [
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "View → Slide Master. Slaidi kubwa ya juu ni Master; chini yake ni layouts.",
                  "View → Slide Master. The big top slide is the Master; layouts sit below it.",
                ),
                l(
                  "Weka nembo kwenye Master ili ionekane kwenye kila layout.",
                  "Put the logo on the Master so it appears on every layout.",
                ),
                l(
                  "Slide Master → Fonts / Colors: weka fonti na rangi za kampuni.",
                  "Slide Master → Fonts / Colors: set the company fonts and colours.",
                ),
                l(
                  "Insert Layout → Insert Placeholder (Picture, Chart, Text) kutengeneza layout yako.",
                  "Insert Layout → Insert Placeholder (Picture, Chart, Text) to build your own layout.",
                ),
                l(
                  "Insert → Header & Footer → Slide number, tarehe, footer kwa slaidi zote.",
                  "Insert → Header & Footer → Slide number, date, footer on all slides.",
                ),
                l(
                  "File → Save As → PowerPoint Template (.potx). Kila mtu anaanza kutoka hapo.",
                  "File → Save As → PowerPoint Template (.potx). Everyone starts from it.",
                ),
              ],
            },
            {
              k: "tip",
              t: l(
                "Kama unajikuta ukinakili nembo kwenye kila slaidi au kupanga kichwa upya kila mara, hiyo ni ishara kwamba kazi hiyo ni ya Slide Master.",
                "If you find yourself pasting the logo on every slide or re-positioning titles each time, that's a job for the Slide Master.",
              ),
            },
          ],
          quiz: [
            {
              q: l(
                "Nembo inayoonekana kwenye kila slaidi iwekwe wapi?",
                "Where should a logo that appears on every slide go?",
              ),
              options: [
                l("Kwenye kila slaidi", "On every slide"),
                l("Slide Master", "Slide Master"),
                l("Notes", "Notes"),
                l("Footer ya Word", "A Word footer"),
              ],
              answer: 1,
              why: l("Mara moja, slaidi zote.", "Once, every slide."),
            },
            {
              q: l(
                "Template ya PowerPoint inahifadhiwa kama?",
                "A PowerPoint template is saved as?",
              ),
              options: [
                l(".pptx", ".pptx"),
                l(".potx", ".potx"),
                l(".ppsx", ".ppsx"),
                l(".pdf", ".pdf"),
              ],
              answer: 1,
              why: l(
                ".ppsx ni onyesho linaloanza moja kwa moja.",
                ".ppsx is a show that opens straight into presenting.",
              ),
            },
            {
              q: l(
                "Kuongeza namba za slaidi kwa slaidi zote unatumia?",
                "To add slide numbers on all slides you use?",
              ),
              options: [
                l("Insert → Header & Footer", "Insert → Header & Footer"),
                l("Kuandika kwa mkono", "Type them"),
                l("Animations", "Animations"),
                l("Designer", "Designer"),
              ],
              answer: 0,
              why: l("Chagua Slide number → Apply to All.", "Tick Slide number → Apply to All."),
            },
          ],
        },
        {
          id: "ppt-delivery",
          title: l(
            "Kuwasilisha: Presenter View, notes na kujiandaa",
            "Delivering: Presenter View, notes and rehearsal",
          ),
          minutes: 11,
          intro: l(
            "Slaidi nzuri ni nusu ya kazi. Nusu nyingine ni jinsi unavyozungumza: kujiandaa, muda, na kushirikiana na hadhira.",
            "Good slides are half the job. The other half is how you speak: preparation, timing, and engaging the audience.",
          ),
          blocks: [
            {
              k: "list",
              items: [
                l(
                  "Presenter View: wewe unaona slaidi ya sasa, inayofuata, notes na saa; hadhira inaona slaidi tu.",
                  "Presenter View: you see the current and next slide, notes and a timer; the audience sees only the slide.",
                ),
                l(
                  'Slide Show → Rehearse with Coach: inakupa maoni kuhusu kasi, maneno ya kujaza ("aah"), na kusoma slaidi.',
                  'Slide Show → Rehearse with Coach: feedback on pace, filler words ("umm") and reading slides.',
                ),
                l(
                  "Rehearse Timings: pima muda wa kila slaidi.",
                  "Rehearse Timings: time every slide.",
                ),
                l(
                  "Anza kwa swali au hadithi fupi, sema ujumbe mkuu mara 3 (mwanzo, katikati, mwisho), malizia kwa ombi (call to action).",
                  "Open with a question or short story, repeat the key message 3 times (start, middle, end), close with a call to action.",
                ),
                l(
                  "Angalia watu, si skrini. Simama upande, si mbele ya projector.",
                  "Look at people, not the screen. Stand to the side, not in front of the projector.",
                ),
                l(
                  "Kuwa na nakala ya PDF kwenye USB na cloud endapo kompyuta itagoma.",
                  "Carry a PDF copy on USB and in the cloud in case the computer fails.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                [
                  "F5 / Shift + F5",
                  l("Anza onyesho / kutoka slaidi hii", "Start show / from this slide"),
                ],
                [
                  "B / W",
                  l(
                    "Skrini nyeusi / nyeupe (kuvuta umakini kwako)",
                    "Black / white screen (draw attention to you)",
                  ),
                ],
                ["5 + Enter", l("Ruka hadi slaidi ya 5", "Jump to slide 5")],
                ["Ctrl + L", l("Laser pointer", "Laser pointer")],
                [
                  "Ctrl + P / E",
                  l(
                    "Kalamu / kifutio cha kuandika juu ya slaidi",
                    "Pen / eraser to draw on slides",
                  ),
                ],
                ["Esc", l("Maliza onyesho", "End the show")],
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              "Andika Speaker Notes (angalau herufi 20) kwenye slaidi ya 1 na ya 2, kisha bofya Onyesha (F5) na upitie onyesho lote hadi mwisho.",
              "Write Speaker Notes (at least 20 characters) on slides 1 and 2, then click Present (F5) and go through the whole show to the end.",
            ),
            slides: [
              { layout: "title", title: "Karibu SwiftTech Tz", body: "Ubunifu Bila Mipaka" },
              { layout: "title-content", title: "Tunachofanya", body: "Vifaa\nMafunzo\nHuduma" },
              { layout: "section", title: "Asante!", body: "Maswali?" },
            ],
            checks: [
              {
                type: "notes",
                index: 0,
                min: 20,
                label: l("Notes za slaidi 1", "Notes on slide 1"),
              },
              {
                type: "notes",
                index: 1,
                min: 20,
                label: l("Notes za slaidi 2", "Notes on slide 2"),
              },
              {
                type: "presented",
                label: l("Umewasilisha hadi mwisho", "You presented to the end"),
              },
            ],
            hint: l(
              'Notes ziko chini ya slaidi ("Bofya kuongeza Speaker Notes"). Kwenye onyesho bofya au bonyeza → mpaka liishe.',
              'Notes are under the slide ("Click to add Speaker Notes"). In the show, click or press → until it ends.',
            ),
          },
          quiz: [
            {
              q: l(
                "Kufanya skrini kuwa nyeusi ili watu wakuangalie wewe unabonyeza?",
                "To black out the screen so people look at you, press?",
              ),
              options: [l("B", "B"), l("W", "W"), l("Esc", "Esc"), l("F5", "F5")],
              answer: 0,
              why: l("B = black; bonyeza tena kurudi.", "B = black; press again to return."),
            },
            {
              q: l(
                "Zana inayokupa maoni kuhusu kasi na maneno ya kujaza ni?",
                "The tool that gives feedback on pace and filler words is?",
              ),
              options: [
                l("Rehearse with Coach", "Rehearse with Coach"),
                l("Designer", "Designer"),
                l("Morph", "Morph"),
                l("Spell check", "Spell check"),
              ],
              answer: 0,
              why: l("Slide Show → Rehearse with Coach.", "Slide Show → Rehearse with Coach."),
            },
            {
              q: l(
                "Kujiandaa kwa hitilafu ya kompyuta ukumbini, unabeba?",
                "To prepare for a venue computer failure, you carry?",
              ),
              options: [
                l("Nakala ya PDF kwenye USB/cloud", "A PDF copy on USB/cloud"),
                l("Kalamu", "A pen"),
                l("Hakuna", "Nothing"),
                l("Picha za skrini", "Screenshots"),
              ],
              answer: 0,
              why: l("PDF inafunguka karibu kila kompyuta.", "A PDF opens on almost any computer."),
            },
          ],
        },
        {
          id: "ppt-pitch",
          title: l("Hadithi na pitch deck ya startup", "Storytelling and a startup pitch deck"),
          minutes: 12,
          intro: l(
            "Wawekezaji na majaji wa mashindano wanaona mamia ya mawasilisho. Pitch deck yenye muundo unaojulikana na hadithi wazi inakufanya ukumbukwe.",
            "Investors and competition judges see hundreds of decks. A pitch with a familiar structure and a clear story makes you memorable.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Slaidi", "Slide"), l("Swali linalojibiwa", "Question it answers")],
              rows: [
                [
                  "Problem",
                  l(
                    "Tatizo gani, la nani, ni kubwa kiasi gani?",
                    "What problem, for whom, how big?",
                  ),
                ],
                [
                  "Solution",
                  l("Mnalitatuaje? Onyesha bidhaa", "How do you solve it? Show the product"),
                ],
                [
                  "Market",
                  l("Wateja wangapi? (TAM, SAM, SOM)", "How many customers? (TAM, SAM, SOM)"),
                ],
                ["Business model", l("Mnapataje pesa?", "How do you make money?")],
                [
                  "Traction",
                  l("Ushahidi: watumiaji, mauzo, washirika", "Proof: users, sales, partners"),
                ],
                ["Competition", l("Mnatofautianaje?", "How are you different?")],
                ["Team", l("Kwa nini nyinyi?", "Why you?")],
                [
                  "Ask",
                  l("Mnahitaji nini na kwa matumizi gani?", "What do you need, and for what?"),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Kanuni ya 10/20/30 (Guy Kawasaki): slaidi 10, dakika 20, herufi 30+.",
                  "The 10/20/30 rule (Guy Kawasaki): 10 slides, 20 minutes, 30+ point font.",
                ),
                l(
                  "Assertion-evidence: kichwa ni sentensi ya dai, mwili ni ushahidi (picha/chati), si pointi.",
                  "Assertion-evidence: the title is a claim sentence, the body is evidence (picture/chart), not bullets.",
                ),
                l(
                  'Hadithi: mhusika (mteja), changamoto, suluhisho, mabadiliko. Anza na mtu halisi: "Mama Neema wa Kariakoo…"',
                  'Story: a character (customer), a struggle, a solution, a change. Start with a real person: "Mama Neema in Kariakoo…"',
                ),
                l(
                  "Namba moja kubwa kwa slaidi inakumbukwa kuliko jedwali.",
                  "One big number per slide sticks better than a table.",
                ),
              ],
            },
          ],
          lab: {
            kind: "slides",
            task: l(
              "Tengeneza pitch deck ya slaidi 5 zenye vichwa kwa mpangilio huu (maneno ya Kiingereza): Problem, Solution, Market, Team, Ask. Weka Theme na transition kwenye slaidi zote.",
              "Build a 5-slide pitch deck with titles in this order: Problem, Solution, Market, Team, Ask. Apply a Theme and a transition to all slides.",
            ),
            slides: [{ layout: "title-content", title: "Problem", body: "" }],
            checks: [
              {
                type: "order",
                titles: ["Problem", "Solution", "Market", "Team", "Ask"],
                label: l(
                  "Problem → Solution → Market → Team → Ask",
                  "Problem → Solution → Market → Team → Ask",
                ),
              },
              { type: "theme", label: l("Theme imewekwa", "A theme is applied") },
              {
                type: "transition",
                all: true,
                label: l("Transition kwenye slaidi zote", "Transition on every slide"),
              },
            ],
            hint: l(
              'Tumia "+ Slaidi mpya" mara 4, andika vichwa, kisha Muundo na Transitions → Tumia kwa slaidi zote.',
              'Use "+ New slide" 4 times, type the titles, then Design and Transitions → Apply to all slides.',
            ),
          },
          quiz: [
            {
              q: l("Kwenye kanuni ya 10/20/30, 30 inamaanisha?", "In the 10/20/30 rule, 30 means?"),
              options: [
                l("Slaidi 30", "30 slides"),
                l("Dakika 30", "30 minutes"),
                l("Ukubwa wa herufi 30+", "30+ point font"),
                l("Rangi 30", "30 colours"),
              ],
              answer: 2,
              why: l("Herufi kubwa zinalazimisha maneno machache.", "Big fonts force fewer words."),
            },
            {
              q: l('Slaidi ya "Traction" inaonyesha nini?', 'What does the "Traction" slide show?'),
              options: [
                l(
                  "Ushahidi wa maendeleo (watumiaji, mauzo)",
                  "Evidence of progress (users, sales)",
                ),
                l("Timu", "The team"),
                l("Nembo", "The logo"),
                l("Bei", "Prices"),
              ],
              answer: 0,
              why: l(
                "Inathibitisha kwamba suluhisho linafanya kazi.",
                "It proves the solution works.",
              ),
            },
            {
              q: l("Mtindo wa assertion-evidence ni?", "The assertion-evidence style is?"),
              options: [
                l("Kichwa cha dai + ushahidi wa picha/chati", "Claim headline + visual evidence"),
                l("Pointi 10 kwa slaidi", "10 bullets per slide"),
                l("Slaidi bila kichwa", "No titles"),
                l("Video tu", "Video only"),
              ],
              answer: 0,
              why: l(
                "Inasaidia hadhira kuelewa na kukumbuka.",
                "It helps audiences understand and remember.",
              ),
            },
          ],
        },
        {
          id: "ppt-export",
          title: l("Kushiriki, kuhamisha na accessibility", "Sharing, exporting and accessibility"),
          minutes: 8,
          intro: l(
            "Kabla ya kutuma wasilisho: chagua muundo sahihi, punguza ukubwa, na hakikisha kila mtu anaweza kulisoma.",
            "Before sending a deck: pick the right format, shrink it, and make sure everyone can read it.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Muundo", "Format"), l("Tumia kwa", "Use for")],
              rows: [
                [
                  "PDF",
                  l(
                    "Kutuma kusoma; mpangilio hautabadilika",
                    "Sending to read; layout won't shift",
                  ),
                ],
                [
                  l("Video (MP4)", "Video (MP4)"),
                  l(
                    "Mitandao ya kijamii, skrini za maonyesho (Export → Create a Video)",
                    "Social media, display screens (Export → Create a Video)",
                  ),
                ],
                [
                  "Handouts",
                  l(
                    "Kuchapisha slaidi 3 kwa ukurasa na mistari ya notes",
                    "Printing 3 slides per page with note lines",
                  ),
                ],
                [
                  ".ppsx",
                  l("Inafunguka moja kwa moja kwenye onyesho", "Opens straight into the show"),
                ],
                [
                  l("Kiungo cha OneDrive", "OneDrive link"),
                  l(
                    "Kushirikiana na kuhariri pamoja (co-authoring)",
                    "Collaborating and co-authoring",
                  ),
                ],
              ],
            },
            {
              k: "list",
              items: [
                l(
                  "Review → Check Accessibility: Alt Text kwa picha, mpangilio wa kusoma, rangi zenye tofauti ya kutosha, vichwa vya kipekee.",
                  "Review → Check Accessibility: Alt Text on pictures, reading order, enough colour contrast, unique slide titles.",
                ),
                l(
                  "Picture Format → Compress Pictures (150 ppi) kupunguza ukubwa.",
                  "Picture Format → Compress Pictures (150 ppi) to reduce size.",
                ),
                l(
                  "Subtitles (Slide Show → Always Use Subtitles) kwa hadhira yenye changamoto za kusikia.",
                  "Subtitles (Slide Show → Always Use Subtitles) for audiences with hearing difficulties.",
                ),
              ],
            },
          ],
          quiz: [
            {
              q: l(
                "Kugeuza wasilisho kuwa video unatumia?",
                "To turn a deck into a video you use?",
              ),
              options: [
                l("File → Export → Create a Video", "File → Export → Create a Video"),
                l("Save as PDF", "Save as PDF"),
                l("Screenshot", "Screenshot"),
                l("Print", "Print"),
              ],
              answer: 0,
              why: l(
                "Inatumia timings na narration ulizorekodi.",
                "It uses your recorded timings and narration.",
              ),
            },
            {
              q: l(
                "Faili linalofunguka moja kwa moja kwenye onyesho lina muundo gani?",
                "A file that opens straight into the show is?",
              ),
              options: [
                l(".pptx", ".pptx"),
                l(".ppsx", ".ppsx"),
                l(".potx", ".potx"),
                l(".docx", ".docx"),
              ],
              answer: 1,
              why: l("s = show.", "s = show."),
            },
            {
              q: l(
                "Accessibility Checker inaangalia nini?",
                "What does the Accessibility Checker look for?",
              ),
              options: [
                l("Alt Text, mpangilio wa kusoma, contrast", "Alt Text, reading order, contrast"),
                l("Tahajia tu", "Only spelling"),
                l("Ukubwa wa faili", "File size"),
                l("Transitions", "Transitions"),
              ],
              answer: 0,
              why: l(
                "Inahakikisha kila mtu anaweza kutumia wasilisho.",
                "It makes sure everyone can use the deck.",
              ),
            },
          ],
        },
        {
          id: "ppt-expert",
          title: l("Orodha ya mtaalamu wa PowerPoint", "The PowerPoint expert checklist"),
          minutes: 8,
          intro: l(
            "Tumia orodha hii kabla ya kila wasilisho muhimu. Mtaalamu si yule mwenye animation nyingi, ni yule ambaye ujumbe wake unaeleweka na kukumbukwa.",
            "Use this checklist before every important talk. An expert isn't the one with the most animation; it's the one whose message is understood and remembered.",
          ),
          blocks: [
            { k: "h", t: l("Maudhui", "Content") },
            {
              k: "list",
              items: [
                l(
                  "Ujumbe mkuu mmoja unaoweza kuusema kwa sentensi moja.",
                  "One key message you can say in one sentence.",
                ),
                l(
                  "Kila slaidi ina wazo moja; kichwa ni sentensi ya ujumbe.",
                  "Each slide has one idea; the title is a message sentence.",
                ),
                l(
                  "Namba zimethibitishwa, vyanzo vimetajwa chini ya slaidi.",
                  "Numbers checked, sources cited at the bottom of the slide.",
                ),
              ],
            },
            { k: "h", t: l("Muundo", "Design") },
            {
              k: "list",
              items: [
                l(
                  "Theme/Slide Master moja, fonti 2, rangi 3, nembo kwenye Master.",
                  "One theme/Slide Master, 2 fonts, 3 colours, logo on the Master.",
                ),
                l(
                  "Vitu vimepangwa (Align/Distribute), nafasi nyeupe ya kutosha.",
                  "Objects aligned (Align/Distribute), plenty of white space.",
                ),
                l(
                  "Picha zenye ubora na leseni, Alt Text kwa kila moja.",
                  "Quality, licensed pictures, each with Alt Text.",
                ),
              ],
            },
            { k: "h", t: l("Kuwasilisha", "Delivery") },
            {
              k: "list",
              items: [
                l("Umefanya mazoezi mara 3, ukipima muda.", "Rehearsed 3 times, timed."),
                l(
                  "Presenter View imejaribiwa kwenye projector; clicker ina betri.",
                  "Presenter View tested on the projector; clicker has batteries.",
                ),
                l(
                  "Nakala: .pptx + PDF kwenye USB na cloud; video zimepachikwa (embedded), si viungo.",
                  "Backups: .pptx + PDF on USB and cloud; videos embedded, not linked.",
                ),
              ],
            },
            {
              k: "keys",
              rows: [
                ["Ctrl + D", l("Nakili", "Duplicate")],
                ["Ctrl + G", "Group"],
                ["Alt + F10", "Selection Pane"],
                [
                  "Alt + Shift + ← →",
                  l("Pandisha/shusha ngazi ya pointi", "Promote/demote a bullet"),
                ],
                ["Ctrl + Shift + C / V", l("Nakili/bandika mpangilio", "Copy/paste formatting")],
                ["Shift + F9", l("Washa/zima gridlines", "Toggle gridlines")],
              ],
            },
          ],
          quiz: [
            {
              q: l(
                "Idadi ya fonti inayopendekezwa kwenye wasilisho ni?",
                "The recommended number of fonts in a deck is?",
              ),
              options: [
                l("1–2", "1–2"),
                l("5", "5"),
                l("10", "10"),
                l("Kila slaidi yake", "One per slide"),
              ],
              answer: 0,
              why: l("Uthabiti unaonekana kitaalamu.", "Consistency looks professional."),
            },
            {
              q: l(
                "Video zinapaswa kuwa vipi kwa usalama wa siku ya wasilisho?",
                "For safety on the day, videos should be?",
              ),
              options: [
                l("Zimepachikwa ndani ya faili", "Embedded in the file"),
                l("Viungo vya mtandaoni tu", "Online links only"),
                l("Kwenye simu", "On your phone"),
                l("Hazihitajiki", "Not needed"),
              ],
              answer: 0,
              why: l("Ukumbini mtandao unaweza kukosekana.", "The venue may have no internet."),
            },
            {
              q: l("Kanuni kuu ya slaidi ni?", "The core rule for a slide is?"),
              options: [
                l("Wazo moja kwa slaidi", "One idea per slide"),
                l("Maneno mengi iwezekanavyo", "As many words as possible"),
                l("Animation kila kitu", "Animate everything"),
                l("Rangi nyingi", "Lots of colour"),
              ],
              answer: 0,
              why: l(
                "Hadhira inaelewa jambo moja kwa wakati.",
                "Audiences take in one thing at a time.",
              ),
            },
          ],
        },
      ],
    },
  ],
};
