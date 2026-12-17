import { deep2 } from "@/lib/learn/deep2";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "ppt-interface": deep2({
    about: [
      [
        "PowerPoint ina maeneo matatu: Slide pane (picha ndogo za slaidi kushoto), slaidi kubwa katikati unayohariri, na Notes pane chini kwa maelezo ya mzungumzaji. Views (View tab): Normal kwa kuhariri, Slide Sorter kwa kupanga upya, Reading View kuangalia, na Slide Show (F5) kuwasilisha.",
        "PowerPoint has three areas: the Slide pane (thumbnails on the left), the large slide you edit in the middle, and the Notes pane below for speaker notes. Views (View tab): Normal for editing, Slide Sorter for reordering, Reading View to preview, and Slide Show (F5) to present.",
      ],
      [
        "Slaidi imejengwa kwa placeholders: visanduku vya kichwa, maandishi, picha au chati vinavyotoka kwenye layout. Kuandika ndani ya placeholders (si text boxes za kuongeza) kunahakikisha maandishi yanaonekana kwenye Outline view na yanapata muundo wa theme.",
        "A slide is built from placeholders: title, text, picture or chart boxes that come from the layout. Typing inside placeholders (not added text boxes) ensures text appears in Outline view and gets the theme's formatting.",
      ],
      [
        "Kanuni ya msingi: slaidi zinamsaidia mzungumzaji; si hati ya kusomwa. Ujumbe mmoja kwa kila slaidi, maneno machache, picha au chati kubwa, na maelezo kamili kwenye notes.",
        "The basic rule: slides support the speaker; they are not a document to read. One message per slide, few words, a big picture or chart, and the full explanation in the notes.",
      ],
    ],
    table: [
      [
        ["Njia ya mkato", "Shortcut"],
        ["Kazi", "Action"],
      ],
      ["Ctrl + M", ["Slaidi mpya", "New slide"]],
      ["Ctrl + D", ["Nakili kitu/slaidi", "Duplicate object/slide"]],
      [
        "F5 / Shift + F5",
        ["Anza mwanzo / kutoka slaidi hii", "Start from beginning / current slide"],
      ],
      ["B / W", ["Skrini nyeusi / nyeupe wakati wa show", "Black / white screen in show"]],
      ["Ctrl + G", ["Group", "Group"]],
    ],
    steps: [
      ["Fungua PowerPoint → Blank Presentation.", "Open PowerPoint → Blank Presentation."],
      [
        "Andika kichwa na jina lako kwenye placeholders.",
        "Type a title and your name in the placeholders.",
      ],
      [
        "Ctrl + M kuongeza slaidi ya Title and Content.",
        "Ctrl + M to add a Title and Content slide.",
      ],
      ["Andika notes chini ya slaidi.", "Type notes under the slide."],
      ["Bonyeza F5 kuwasilisha, Esc kutoka.", "Press F5 to present, Esc to exit."],
    ],
    example: [
      "Mwanafunzi anaandaa wasilisho la dakika 5 la mradi wa umeme wa jua. Slaidi 6, kila moja na kichwa cha ujumbe na picha moja; maelezo yote yamo kwenye notes. Wakati wa kuwasilisha anaangalia hadhira, si skrini.",
      "A student prepares a 5-minute talk on a solar power project. Six slides, each with a message title and one picture; all explanations are in the notes. While presenting she looks at the audience, not the screen.",
    ],
    mistakes: [
      ["Kuandika aya nzima kwenye slaidi.", "Writing whole paragraphs on slides."],
      ["Kutumia text boxes badala ya placeholders.", "Using text boxes instead of placeholders."],
      [
        "Kumpa mgongo hadhira na kusoma skrini.",
        "Turning your back to the audience to read the screen.",
      ],
    ],
    practice: [
      ["Tengeneza slaidi 5 za mada unayoijua.", "Make 5 slides about a topic you know."],
      ["Andika notes kwa kila slaidi.", "Write notes for every slide."],
      [
        "Wasilisha kwa F5 na utumie B kuweka skrini nyeusi.",
        "Present with F5 and use B for a black screen.",
      ],
    ],
  }),
  "ppt-layouts": deep2({
    about: [
      [
        "Layouts (Home → Layout) ni mipangilio iliyoandaliwa: Title Slide, Title and Content, Section Header, Two Content, Comparison, Title Only, Blank, Picture with Caption. Kutumia layouts sahihi kunaleta usawa: vichwa viko sehemu moja kwenye kila slaidi.",
        "Layouts (Home → Layout) are ready arrangements: Title Slide, Title and Content, Section Header, Two Content, Comparison, Title Only, Blank, Picture with Caption. Using the right layouts gives consistency: titles sit in the same place on every slide.",
      ],
      [
        "Ukisogeza vitu kwa mkono na slaidi ikaharibika, Home → Reset hurudisha placeholders kwenye nafasi za layout. Sections (bofya kulia kati ya slaidi → Add Section) hupanga wasilisho refu katika sehemu zenye majina, kama sura za kitabu.",
        "If you move things by hand and the slide gets messy, Home → Reset returns placeholders to the layout positions. Sections (right-click between slides → Add Section) organise long decks into named parts, like chapters.",
      ],
      [
        "Slide Sorter (View) inaonyesha slaidi zote kama gridi; buruta kupanga upya, chagua nyingi kwa Ctrl kuzinakili au kuzificha (Hide Slide) bila kuzifuta.",
        "Slide Sorter (View) shows all slides as a grid; drag to reorder, select many with Ctrl to duplicate or hide them (Hide Slide) without deleting.",
      ],
    ],
    steps: [
      [
        "Panga muhtasari: Utangulizi, Tatizo, Suluhisho, Matokeo, Hitimisho.",
        "Outline: Intro, Problem, Solution, Results, Conclusion.",
      ],
      ["Ongeza Section Header kwa kila sehemu.", "Add a Section Header for each part."],
      [
        "Tumia Two Content au Comparison kulinganisha vitu viwili.",
        "Use Two Content or Comparison to compare two things.",
      ],
      ["Ongeza Sections zenye majina kwenye Slide pane.", "Add named Sections in the Slide pane."],
      ["Fungua Slide Sorter na upange upya.", "Open Slide Sorter and reorder."],
    ],
    example: [
      "Wasilisho la slaidi 30 kwa semina linagawanywa katika sections 4. Mtangazaji anaombwa kufupisha hadi dakika 10, kwa hiyo anaficha section moja nzima (Hide Slide) badala ya kufuta, ili aweze kuirudisha kwenye maswali.",
      "A 30-slide seminar deck is split into 4 sections. The presenter is asked to cut to 10 minutes, so she hides one whole section (Hide Slide) instead of deleting it, so she can bring it back during questions.",
    ],
    mistakes: [
      ["Kutumia Blank layout kwa kila kitu.", "Using the Blank layout for everything."],
      ["Vichwa vinavyoruka nafasi kati ya slaidi.", "Titles jumping position between slides."],
      ["Kufuta slaidi badala ya kuzificha.", "Deleting slides instead of hiding them."],
    ],
    practice: [
      [
        "Tengeneza wasilisho la slaidi 8 lenye layouts 5 tofauti.",
        "Build an 8-slide deck using 5 different layouts.",
      ],
      ["Ongeza sections 3 na uzipange upya.", "Add 3 sections and reorder them."],
      ["Tumia Reset kwenye slaidi iliyovurugika.", "Use Reset on a messy slide."],
    ],
  }),
  "ppt-text": deep2({
    about: [
      [
        'Kanuni maarufu: 6×6 — si zaidi ya mistari 6 na maneno 6 kwa mstari. Kanuni bora zaidi: kichwa cha slaidi kiwe sentensi ya ujumbe ("Mauzo yalipanda 30% baada ya kampeni") na mwili uwe ushahidi (chati, picha, au vitone 3).',
        'A popular rule: 6×6 — no more than 6 lines and 6 words per line. An even better rule: the slide title is a message sentence ("Sales rose 30% after the campaign") and the body is the evidence (a chart, picture or 3 bullets).',
      ],
      [
        "Ukubwa wa herufi: vichwa 32–44 pt, maandishi angalau 24 pt (18 pt ndogo kabisa). Fonti rahisi za sans-serif (Calibri, Segoe UI, Arial, Inter) zinasomeka vizuri kwenye projector. Contrast kubwa: maandishi meusi kwenye mandhari nyepesi au kinyume chake.",
        "Font size: titles 32–44 pt, body at least 24 pt (18 pt absolute minimum). Simple sans-serif fonts (Calibri, Segoe UI, Arial, Inter) read well on projectors. High contrast: dark text on light background or the reverse.",
      ],
      [
        "Tumia Outline View (View → Outline) kuandika maudhui yote haraka kama muhtasari; kila mstari wa ngazi ya juu unakuwa kichwa cha slaidi. Hii inakusaidia kuona hadithi kabla ya kubuni.",
        "Use Outline View (View → Outline) to write all content quickly as an outline; every top-level line becomes a slide title. This helps you see the story before designing.",
      ],
    ],
    table: [
      [
        ["Badala ya", "Instead of"],
        ["Andika", "Write"],
      ],
      [
        ['"Matokeo"', '"Results"'],
        [
          '"Mfano ulitabiri nguvu kwa usahihi wa 92%"',
          '"The model predicted output with 92% accuracy"',
        ],
      ],
      [
        ["Aya ya mistari 8", "8-line paragraph"],
        ["Vitone 3 + maelezo kwenye notes", "3 bullets + details in notes"],
      ],
      [
        ["Fonti 14 pt", "14 pt font"],
        ["24 pt au zaidi", "24 pt or larger"],
      ],
    ],
    steps: [
      [
        "Andika ujumbe mkuu wa kila slaidi kama sentensi.",
        "Write each slide's key message as a sentence.",
      ],
      ["Weka sentensi hiyo kama kichwa.", "Put that sentence as the title."],
      ["Ondoa maneno yasiyo ya lazima kwenye mwili.", "Remove unnecessary words from the body."],
      ["Hamisha maelezo marefu kwenye notes.", "Move long explanations to notes."],
      [
        "Simama mita 3 kutoka skrini uhakiki inasomeka.",
        "Stand 3 m from the screen to check readability.",
      ],
    ],
    example: [
      'Slaidi ya "Matokeo" yenye vitone 9 inabadilishwa kuwa kichwa "Paneli safi zilizalisha 18% zaidi", chati moja ya columns mbili, na kitone kimoja cha chanzo cha data. Wajumbe wa jopo wanaelewa matokeo bila kusoma.',
      'A "Results" slide with 9 bullets becomes the title "Clean panels produced 18% more", one two-column chart, and one bullet citing the data source. The panel understands the result without reading.',
    ],
    mistakes: [
      ["Kusoma slaidi neno kwa neno.", "Reading slides word for word."],
      ["Fonti ndogo ili kuingiza maneno mengi.", "Tiny fonts to fit more words."],
      ["Vichwa vya neno moja visivyo na ujumbe.", "One-word titles with no message."],
    ],
    practice: [
      ["Andika upya vichwa 5 kuwa sentensi za ujumbe.", "Rewrite 5 titles as message sentences."],
      [
        "Punguza slaidi yenye maandishi mengi hadi vitone 3.",
        "Cut a text-heavy slide to 3 bullets.",
      ],
      [
        "Andika wasilisho zima kwanza kwenye Outline View.",
        "Draft a whole deck in Outline View first.",
      ],
    ],
  }),
  "ppt-themes": deep2({
    about: [
      [
        "Theme (Design tab) ina sehemu tatu: rangi (seti ya rangi 12 za theme), fonti (moja ya vichwa, moja ya mwili) na effects. Variants hutoa matoleo ya rangi ya theme hiyo hiyo. Ukitumia rangi za theme badala ya rangi za kawaida, kubadilisha theme kunabadilisha kila kitu kwa pamoja.",
        "A theme (Design tab) has three parts: colours (a set of 12 theme colours), fonts (one for headings, one for body) and effects. Variants offer colour versions of the same theme. If you use theme colours rather than standard colours, changing the theme updates everything together.",
      ],
      [
        "Designer (Design → Designer, Microsoft 365) hupendekeza mipangilio ya kitaalamu kwa slaidi yenye picha au orodha. Ni mwanzo mzuri; badilisha ili ilingane na ujumbe wako.",
        "Designer (Design → Designer, Microsoft 365) suggests professional layouts for slides with pictures or lists. It's a good starting point; adjust it to fit your message.",
      ],
      [
        "Rangi za kampuni: Design → Variants → Colors → Customize Colors, weka HEX za brand (mf. kijani #2F9E66, kijani-giza #0F3D2E, dhahabu #F5B041). Hifadhi theme (Save Current Theme) uitumie kwenye mawasilisho yote.",
        "Brand colours: Design → Variants → Colors → Customize Colors, enter brand HEX codes (e.g. green #2F9E66, dark green #0F3D2E, gold #F5B041). Save the theme (Save Current Theme) to use in every deck.",
      ],
    ],
    steps: [
      ["Design → chagua theme rahisi.", "Design → choose a simple theme."],
      ["Chagua Variant inayofaa.", "Choose a suitable Variant."],
      ["Customize Colors kwa rangi za kampuni.", "Customize Colors with brand colours."],
      ["Customize Fonts: vichwa na mwili.", "Customize Fonts: headings and body."],
      [
        "Save Current Theme na uitumie kwenye wasilisho jipya.",
        "Save Current Theme and apply it to a new deck.",
      ],
    ],
    example: [
      "Timu ya watu 4 inaunganisha slaidi zao na kila sehemu ina rangi na fonti tofauti. Kwa kutumia theme moja ya kampuni kwenye wasilisho zima, slaidi zote zinachukua rangi na fonti sawa mara moja, na inaonekana kama kazi ya mtu mmoja.",
      "A team of 4 combines their slides and each part has different colours and fonts. By applying one company theme to the whole deck, every slide takes the same colours and fonts at once, and it looks like one person's work.",
    ],
    mistakes: [
      [
        "Kutumia rangi za kawaida badala ya rangi za theme.",
        "Using standard colours instead of theme colours.",
      ],
      ["Mandhari yenye picha nzito nyuma ya maandishi.", "Busy picture backgrounds behind text."],
      ["Themes tofauti katika wasilisho moja.", "Different themes in one deck."],
    ],
    practice: [
      ["Tengeneza theme ya rangi za biashara yako.", "Create a theme in your business's colours."],
      [
        "Badilisha theme ya wasilisho na uone kinachobadilika.",
        "Change a deck's theme and see what updates.",
      ],
      ["Jaribu Designer kwenye slaidi 3.", "Try Designer on 3 slides."],
    ],
  }),
  "ppt-visuals": deep2({
    about: [
      [
        "Picha moja kubwa yenye maana ni bora kuliko picha ndogo nyingi. Tumia picha zenye ubora wa juu (zako au za leseni), zijaze slaidi au nusu ya slaidi, na zisiwe zimenyooshwa. Crop to Shape na Picture Styles huongeza mguso bila kupita kiasi.",
        "One large meaningful picture beats many small ones. Use high-quality pictures (your own or licensed), fill the slide or half of it, and never stretch them. Crop to Shape and Picture Styles add a touch without overdoing it.",
      ],
      [
        "Arrange (Home → Arrange au Shape Format): Align Left/Center/Top, Distribute Horizontally/Vertically kwa nafasi sawa, Bring Forward/Send Backward, Group, na Selection Pane (Alt + F10) kuona na kuficha vitu vyote. Smart Guides (mistari nyekundu) huonekana ukisogeza vitu.",
        "Arrange (Home → Arrange or Shape Format): Align Left/Center/Top, Distribute Horizontally/Vertically for equal spacing, Bring Forward/Send Backward, Group, and the Selection Pane (Alt + F10) to see and hide every object. Smart Guides (red lines) appear while moving objects.",
      ],
      [
        "SmartArt na Icons (Insert) hubadilisha orodha kuwa michoro. Icons ni vector: unaweza kubadilisha rangi na ukubwa bila kupoteza ubora. Tumia mtindo mmoja wa icons katika wasilisho zima.",
        "SmartArt and Icons (Insert) turn lists into diagrams. Icons are vectors: you can recolour and resize them without losing quality. Use one icon style across the whole deck.",
      ],
    ],
    steps: [
      [
        "Insert → Pictures; weka picha nusu ya slaidi.",
        "Insert → Pictures; place a picture on half the slide.",
      ],
      ["Ongeza icons 3 kwa vitone 3.", "Add 3 icons for 3 bullets."],
      [
        "Chagua icons zote → Align Top → Distribute Horizontally.",
        "Select all icons → Align Top → Distribute Horizontally.",
      ],
      ["Group icons na maandishi yao.", "Group icons with their text."],
      [
        "Fungua Selection Pane na upe vitu majina.",
        "Open the Selection Pane and name the objects.",
      ],
    ],
    example: [
      'Slaidi ya "Huduma zetu" ina icons 4 zilizowekwa kwa mkono, zenye ukubwa na nafasi tofauti. Kwa Align Top, Distribute Horizontally na ukubwa sawa (Height 1.5 cm), slaidi inaonekana safi na ya kitaalamu mara moja.',
      'A "Our services" slide has 4 icons placed by hand with different sizes and gaps. With Align Top, Distribute Horizontally and equal size (Height 1.5 cm), the slide instantly looks clean and professional.',
    ],
    mistakes: [
      ["Picha zilizonyooshwa au zenye watermark.", "Stretched or watermarked pictures."],
      ["Mitindo tofauti ya icons.", "Mixed icon styles."],
      ["Vitu visivyopangwa kwa usawa.", "Unaligned objects."],
    ],
    practice: [
      [
        "Tengeneza slaidi ya huduma 4 zenye icons zilizopangwa.",
        "Make a 4-service slide with aligned icons.",
      ],
      ["Tumia Crop to Shape kwa picha ya timu.", "Use Crop to Shape on a team photo."],
      [
        "Badilisha orodha ya hatua kuwa SmartArt ya mchakato.",
        "Turn a list of steps into a process SmartArt.",
      ],
    ],
  }),
  "ppt-charts": deep2({
    about: [
      [
        "Insert → Chart hufungua dirisha dogo la Excel ndani ya PowerPoint. Kwa data iliyopo Excel, nakili chati kutoka Excel na ubandike kwa chaguo: Use Destination Theme & Embed (inachukua rangi za wasilisho), au Keep Source & Link Data (inajisasisha Excel ikibadilika).",
        "Insert → Chart opens a mini Excel window inside PowerPoint. For data already in Excel, copy the chart from Excel and paste with an option: Use Destination Theme & Embed (takes the deck's colours), or Keep Source & Link Data (updates when Excel changes).",
      ],
      [
        "Chati ya slaidi inahitaji kurahisishwa zaidi ya chati ya ripoti: ondoa gridlines, ongeza data labels, ondoa legend kama kuna mfululizo mmoja, angaza thamani moja muhimu kwa rangi ya brand na nyingine kijivu. Kichwa cha slaidi kieleze kinachoonekana.",
        "A slide chart needs more simplification than a report chart: remove gridlines, add data labels, remove the legend for a single series, highlight the key value in brand colour and grey out the rest. The slide title should state what to see.",
      ],
      [
        "Majedwali kwenye slaidi: si zaidi ya safu 5–6 na nguzo 4–5. Kwa data nyingi, onyesha muhtasari kwenye slaidi na uweke jedwali kamili kwenye kiambatisho au handout.",
        "Tables on slides: no more than 5–6 rows and 4–5 columns. For lots of data, show a summary on the slide and put the full table in an appendix or handout.",
      ],
    ],
    steps: [
      ["Tengeneza au nakili chati kutoka Excel.", "Create or copy a chart from Excel."],
      ["Bandika kwa Use Destination Theme.", "Paste with Use Destination Theme."],
      ["Ondoa gridlines na legend isiyohitajika.", "Remove gridlines and unnecessary legend."],
      ["Ongeza data labels na angaza bar moja.", "Add data labels and highlight one bar."],
      [
        "Andika kichwa cha slaidi kama ujumbe wa chati.",
        "Write the slide title as the chart's message.",
      ],
    ],
    example: [
      'Slaidi ya mauzo ya mikoa 6 inatumia bar chart iliyopangwa kubwa–ndogo. Dar iko juu kwa kijani, mingine kijivu, na kichwa ni "Dar inaleta 45% ya mauzo". Hadhira inaona jibu bila maelezo ya ziada.',
      'A slide of sales across 6 regions uses a bar chart sorted largest to smallest. Dar is on top in green, others grey, with the title "Dar brings 45% of sales". The audience sees the answer without extra explanation.',
    ],
    mistakes: [
      ["Kubandika jedwali kubwa la Excel kama picha.", "Pasting a huge Excel table as a picture."],
      ["Chati za 3D na rangi nyingi.", "3D charts with many colours."],
      ["Chati bila kichwa cha ujumbe.", "Charts without a message title."],
    ],
    practice: [
      [
        "Rahisisha chati moja ya Excel kwa matumizi ya slaidi.",
        "Simplify an Excel chart for a slide.",
      ],
      [
        "Bandika chati kama linked na badilisha data Excel uone ikibadilika.",
        "Paste a linked chart and change Excel data to see it update.",
      ],
      [
        "Badilisha jedwali la safu 15 kuwa slaidi ya muhtasari.",
        "Turn a 15-row table into a summary slide.",
      ],
    ],
  }),
  "ppt-transitions": deep2({
    about: [
      [
        "Transitions (Transitions tab) hutokea kati ya slaidi. Za kitaalamu ni rahisi: Fade, Push, Wipe, na Morph. Za kuvutia (Vortex, Origami, Curtains) huvuruga hadhira na kufanya wasilisho kuonekana si la kitaalamu.",
        "Transitions (Transitions tab) happen between slides. Professional ones are subtle: Fade, Push, Wipe and Morph. Showy ones (Vortex, Origami, Curtains) distract audiences and make a deck look unprofessional.",
      ],
      [
        "Morph (Microsoft 365, PowerPoint 2019+) huhuisha vitu vilivyo kwenye slaidi mbili mfululizo: kitu kilekile kikihamia nafasi au ukubwa tofauti, kinasogea kwa ulaini. Nakili slaidi (Ctrl + D), badilisha nafasi/ukubwa wa vitu kwenye nakala, weka Morph kwenye slaidi ya pili.",
        "Morph (Microsoft 365, PowerPoint 2019+) animates objects that appear on two consecutive slides: if the same object moves or resizes, it glides smoothly. Duplicate a slide (Ctrl + D), change positions/sizes on the copy, apply Morph to the second slide.",
      ],
      [
        "Muda (Duration) wa 0.5–1 s unatosha. Apply To All huweka transition moja kwenye slaidi zote; hili ni bora kuliko aina tofauti kwa kila slaidi.",
        "A Duration of 0.5–1 s is enough. Apply To All puts one transition on every slide, which is better than a different type per slide.",
      ],
    ],
    steps: [
      ["Chagua slaidi → Transitions → Fade.", "Select a slide → Transitions → Fade."],
      ["Weka Duration 0.7 s → Apply To All.", "Set Duration 0.7 s → Apply To All."],
      ["Nakili slaidi yenye picha na kichwa.", "Duplicate a slide with a picture and title."],
      [
        "Kwenye nakala, kuza picha na uhamishe kichwa.",
        "On the copy, enlarge the picture and move the title.",
      ],
      [
        "Weka Morph kwenye nakala na uangalie kwa F5.",
        "Apply Morph to the copy and watch with F5.",
      ],
    ],
    example: [
      'Wasilisho la mfumo wa IoT linaonyesha mchoro mzima kwenye slaidi moja. Kwa Morph, slaidi zinazofuata "zinakuza" sehemu ya sensor, kisha gateway, kisha cloud. Hadhira inafuata safari ya data bila kupotea.',
      'An IoT system talk shows the full diagram on one slide. With Morph, the following slides "zoom" into the sensor, then the gateway, then the cloud. The audience follows the data\'s journey without getting lost.',
    ],
    mistakes: [
      ["Transition tofauti kwa kila slaidi.", "A different transition on every slide."],
      ["Muda mrefu (3 s) unaochelewesha wasilisho.", "Long durations (3 s) that slow the talk."],
      [
        "Morph kwenye vitu vyenye majina tofauti (haviungani).",
        "Morph on objects with different names (they don't link).",
      ],
    ],
    practice: [
      ["Weka Fade kwenye wasilisho zima.", "Apply Fade to a whole deck."],
      ["Tengeneza zoom kwenye mchoro kwa Morph.", "Create a diagram zoom with Morph."],
      [
        "Linganisha Fade na Vortex mbele ya rafiki.",
        "Compare Fade and Vortex in front of a friend.",
      ],
    ],
  }),
  "ppt-animations": deep2({
    about: [
      [
        "Animations zina makundi manne: Entrance (kuingia), Emphasis (kusisitiza), Exit (kutoka) na Motion Paths (njia ya kusogea). Kwa wasilisho la kitaalamu, Fade, Appear na Wipe za Entrance zinatosha karibu kila mara.",
        "Animations come in four groups: Entrance, Emphasis, Exit and Motion Paths. For professional talks, Fade, Appear and Wipe entrances are enough almost every time.",
      ],
      [
        "Animation Pane (Animations → Animation Pane) inaonyesha mpangilio wa animations zote. Start: On Click (kwa kubofya), With Previous (pamoja na iliyotangulia), After Previous (baada yake). Effect Options → By Paragraph huonyesha vitone kimoja kimoja.",
        "The Animation Pane (Animations → Animation Pane) shows the order of all animations. Start: On Click, With Previous, After Previous. Effect Options → By Paragraph reveals bullets one at a time.",
      ],
      [
        "Animation Painter hunakili animation kwenda vitu vingine. Triggers huruhusu kitu kuanimate ukibofya kitu kingine, kinachofaa kwa maswali ya darasani (bofya jibu kuona kama ni sahihi).",
        "Animation Painter copies an animation to other objects. Triggers let an object animate when another object is clicked, useful for classroom quizzes (click an answer to reveal if it's right).",
      ],
    ],
    steps: [
      [
        "Chagua placeholder ya vitone → Animations → Fade.",
        "Select the bullet placeholder → Animations → Fade.",
      ],
      ["Effect Options → By Paragraph.", "Effect Options → By Paragraph."],
      ["Fungua Animation Pane na upange mpangilio.", "Open the Animation Pane and set the order."],
      [
        "Weka chati ianze After Previous na delay 0.3 s.",
        "Set the chart to start After Previous with a 0.3 s delay.",
      ],
      ["Jaribu kwa Shift + F5.", "Test with Shift + F5."],
    ],
    example: [
      "Mhadhiri anaeleza mzunguko wa umeme hatua kwa hatua: betri inaonekana kwanza, kisha waya, kisha LED, kisha mshale wa mkondo. Kila kitu kinaingia kwa Fade anapobofya, ili wanafunzi wasisome mbele.",
      "A lecturer explains a circuit step by step: the battery appears first, then wires, then the LED, then the current arrow. Each item fades in on click so students don't read ahead.",
    ],
    mistakes: [
      [
        "Animations za kuruka na kuzunguka kila mahali.",
        "Bouncing and spinning animations everywhere.",
      ],
      ["Animation za kuchelewa zinazokulazimu kusubiri.", "Slow animations that make you wait."],
      ["Kusahau mpangilio katika Animation Pane.", "Ignoring the order in the Animation Pane."],
    ],
    practice: [
      ["Onyesha vitone 4 kimoja kimoja.", "Reveal 4 bullets one at a time."],
      ["Jenga mchoro hatua kwa hatua kwa Fade.", "Build a diagram step by step with Fade."],
      [
        "Tengeneza swali la chaguo lenye triggers.",
        "Make a multiple-choice question with triggers.",
      ],
    ],
  }),
  "ppt-media": deep2({
    about: [
      [
        "Insert → Video → This Device huweka video ndani ya wasilisho (embed), hivyo inasafiri na faili. Playback tab: Trim Video, Start Automatically/On Click, Play Full Screen, Fade In/Out. Online Videos huhitaji internet wakati wa kuwasilisha.",
        "Insert → Video → This Device embeds a video in the deck so it travels with the file. Playback tab: Trim Video, Start Automatically/On Click, Play Full Screen, Fade In/Out. Online Videos need internet while presenting.",
      ],
      [
        "Links (Ctrl + K) zinaweza kuelekeza kwenye tovuti au slaidi nyingine ndani ya wasilisho. Zoom (Insert → Zoom) huunda slaidi ya muhtasari yenye picha ndogo za sections; ukibofya unaruka huko na kurudi, ikifanya wasilisho kuwa lisilo la mstari mmoja.",
        "Links (Ctrl + K) can point to websites or other slides in the deck. Zoom (Insert → Zoom) creates a summary slide with section thumbnails; click one to jump there and back, making the talk non-linear.",
      ],
      [
        "Kabla ya kuwasilisha mahali pengine, File → Info → Compress Media (na Optimize Compatibility) hupunguza ukubwa na kuhakikisha video zinacheza kwenye kompyuta nyingine.",
        "Before presenting elsewhere, File → Info → Compress Media (and Optimize Compatibility) shrinks the file and makes sure videos play on other computers.",
      ],
    ],
    steps: [
      [
        "Insert → Video → This Device, chagua video fupi.",
        "Insert → Video → This Device, choose a short clip.",
      ],
      ["Playback → Trim Video hadi sekunde muhimu.", "Playback → Trim Video to the key seconds."],
      ["Weka Start: When Clicked On.", "Set Start: When Clicked On."],
      ["Insert → Zoom → Summary Zoom kwa sections.", "Insert → Zoom → Summary Zoom for sections."],
      [
        "Compress Media na jaribu kwenye kompyuta nyingine.",
        "Compress Media and test on another computer.",
      ],
    ],
    example: [
      "Wasilisho la mradi wa roboti linaonyesha video ya sekunde 15 ya roboti ikitembea badala ya kueleza kwa maneno. Video imeembeddiwa na kubanwa hadi MB 8, na inacheza vizuri kwenye kompyuta ya ukumbi bila internet.",
      "A robotics project talk shows a 15-second video of the robot moving instead of describing it. The video is embedded and compressed to 8 MB, and plays smoothly on the venue computer without internet.",
    ],
    mistakes: [
      [
        "Kutegemea YouTube bila internet ya uhakika.",
        "Relying on YouTube without reliable internet.",
      ],
      ["Video ndefu zisizokatwa.", "Long untrimmed videos."],
      ["Kutojaribu sauti kwenye ukumbi.", "Not testing sound in the venue."],
    ],
    practice: [
      ["Embed na kata video ya sekunde 20.", "Embed and trim a 20-second video."],
      ["Tengeneza Summary Zoom ya sections 3.", "Create a Summary Zoom for 3 sections."],
      ["Bana media na linganisha ukubwa wa faili.", "Compress media and compare file sizes."],
    ],
  }),
  "ppt-master": deep2({
    about: [
      [
        "Slide Master (View → Slide Master) ni slaidi ya juu kabisa inayodhibiti layouts zote chini yake. Ukiweka nembo, fonti au rangi kwenye master, inaonekana kwenye kila slaidi. Kila layout chini yake inaweza kubadilishwa peke yake.",
        "The Slide Master (View → Slide Master) is the top slide controlling all layouts beneath it. Put a logo, font or colour on the master and it appears on every slide. Each layout beneath can be changed individually.",
      ],
      [
        "Unaweza kuunda layouts mpya (Insert Layout) zenye placeholders maalum: picha upande wa kushoto, maandishi kulia, au nafasi ya video. Rename Layout ili watumiaji wajue matumizi yake.",
        "You can create new layouts (Insert Layout) with custom placeholders: a picture on the left and text on the right, or a video slot. Rename Layout so users know what it's for.",
      ],
      [
        "Hifadhi kama PowerPoint Template (.potx). Wafanyakazi wakiifungua, wanapata wasilisho jipya lenye layouts za kampuni na hawawezi kubadilisha template ya asili kwa bahati mbaya.",
        "Save as a PowerPoint Template (.potx). When staff open it they get a new deck with company layouts and can't accidentally change the original template.",
      ],
    ],
    steps: [
      ["View → Slide Master.", "View → Slide Master."],
      [
        "Kwenye master ya juu: weka theme fonts/colors na nembo kona ya chini kulia.",
        "On the top master: set theme fonts/colours and a logo in the bottom-right corner.",
      ],
      [
        "Badilisha Title Slide layout kwa mandhari ya brand.",
        "Change the Title Slide layout to a brand background.",
      ],
      [
        "Insert Layout → ongeza Picture placeholder kushoto.",
        "Insert Layout → add a Picture placeholder on the left.",
      ],
      ["Close Master View → Save As .potx.", "Close Master View → Save As .potx."],
    ],
    example: [
      "Kampuni inabadilisha nembo. Kwa kuwa wasilisho la mauzo la slaidi 60 limejengwa kwa Slide Master, wanabadilisha nembo mara moja kwenye master na slaidi zote 60 zinasasishwa.",
      "A company changes its logo. Because the 60-slide sales deck is built on the Slide Master, they replace the logo once on the master and all 60 slides update.",
    ],
    mistakes: [
      [
        "Kunakili nembo kwenye kila slaidi kwa mkono.",
        "Copying the logo onto every slide by hand.",
      ],
      [
        "Kuhariri vitu vya master kwenye slaidi za kawaida (haviwezi kuchaguliwa).",
        "Trying to edit master items on normal slides (they can't be selected).",
      ],
      [
        "Layouts nyingi zisizotumika zinazochanganya watumiaji.",
        "Many unused layouts confusing users.",
      ],
    ],
    practice: [
      [
        "Tengeneza template ya wasilisho la shule au kampuni.",
        "Build a deck template for a school or company.",
      ],
      ['Ongeza layout maalum ya "Picha + Ujumbe".', 'Add a custom "Picture + Message" layout.'],
      [
        "Hifadhi kama .potx na uunde wasilisho jipya kutoka hapo.",
        "Save as .potx and create a new deck from it.",
      ],
    ],
  }),
  "ppt-delivery": deep2({
    about: [
      [
        "Presenter View (Slide Show → Use Presenter View) inaonyesha slaidi ya sasa, inayofuata, notes na saa kwenye skrini yako, wakati hadhira inaona slaidi tu. Inahitaji skrini mbili (kompyuta + projector) zilizowekwa Extend, si Duplicate (Windows + P).",
        "Presenter View (Slide Show → Use Presenter View) shows the current slide, the next one, notes and a timer on your screen, while the audience sees only the slide. It needs two displays (laptop + projector) set to Extend, not Duplicate (Windows + P).",
      ],
      [
        "Rehearse Timings hurekodi muda wa kila slaidi; unaona wapi unatumia muda mwingi. Kanuni ya jumla: dakika 1–2 kwa slaidi. Jifunze sentensi za kwanza na za mwisho kwa moyo; ndizo zinazokumbukwa zaidi.",
        "Rehearse Timings records time per slide; you see where you spend too long. A general rule: 1–2 minutes per slide. Memorise your opening and closing sentences; they are remembered most.",
      ],
      [
        "Lugha ya mwili: simama upande wa skrini, angalia watu (si skrini), tumia mikono kwa uwazi, sauti ya kutosha, na pumzika kidogo baada ya ujumbe muhimu. Tumia clicker au simu kama remote ili usisimame kwenye kompyuta.",
        "Body language: stand beside the screen, look at people (not the screen), use open gestures, speak loudly enough, and pause briefly after key points. Use a clicker or phone remote so you aren't stuck at the laptop.",
      ],
    ],
    table: [
      [
        ["Wakati wa show", "During the show"],
        ["Njia ya mkato", "Shortcut"],
      ],
      [["Nenda slaidi namba 7", "Go to slide 7"], "7 + Enter"],
      [["Skrini nyeusi", "Black screen"], "B"],
      [["Kalamu ya kuchora", "Pen"], "Ctrl + P"],
      [["Laser pointer", "Laser pointer"], "Ctrl + L"],
      [["Zoom sehemu ya slaidi", "Zoom into slide"], "+ / −"],
    ],
    steps: [
      ["Andika notes kwa maneno makuu, si aya.", "Write notes as key words, not paragraphs."],
      [
        "Slide Show → Rehearse Timings na uangalie muda wa jumla.",
        "Slide Show → Rehearse Timings and check the total time.",
      ],
      [
        "Jizoeze mara 3, mara moja mbele ya rafiki.",
        "Rehearse 3 times, once in front of a friend.",
      ],
      [
        "Fika mapema ukumbini; jaribu projector na Extend.",
        "Arrive early; test the projector with Extend.",
      ],
      [
        "Weka nakala ya PDF kwenye flash na kwenye cloud.",
        "Keep a PDF backup on a flash drive and in the cloud.",
      ],
    ],
    example: [
      "Katika mashindano ya mawazo ya biashara, mshiriki ana dakika 5. Rehearse Timings inaonyesha slaidi ya soko inachukua dakika 2. Anaipunguza hadi namba 3 muhimu, anamaliza ndani ya muda, na anatumia dakika iliyobaki kwa demo.",
      "In a business idea competition, a contestant has 5 minutes. Rehearse Timings shows the market slide takes 2 minutes. She cuts it to 3 key numbers, finishes on time, and uses the spare minute for a demo.",
    ],
    mistakes: [
      ["Kutojizoeza na kuzidi muda.", "Not rehearsing and running over time."],
      [
        "Kuduplicate skrini na kuonyesha notes kwa hadhira.",
        "Duplicating screens and showing notes to the audience.",
      ],
      ["Kutokuwa na mpango B projector ikishindwa.", "No plan B if the projector fails."],
    ],
    practice: [
      ["Rekodi muda wa wasilisho lako la dakika 5.", "Time your 5-minute talk."],
      [
        "Jizoeze Presenter View ukitumia TV au skrini ya pili.",
        "Practise Presenter View with a TV or second screen.",
      ],
      [
        "Jaribu njia za mkato za show (B, namba + Enter, Ctrl + L).",
        "Try show shortcuts (B, number + Enter, Ctrl + L).",
      ],
    ],
  }),
  "ppt-pitch": deep2({
    about: [
      [
        "Pitch deck ni hadithi fupi yenye muundo unaojulikana kwa wawekezaji na majaji: Tatizo, Suluhisho, Soko, Bidhaa (demo), Mfumo wa biashara (unapata pesa vipi), Ushindani, Mafanikio (traction), Timu, Fedha na Ombi (kiasi na matumizi). Slaidi 10–12 zinatosha.",
        "A pitch deck is a short story with a structure investors and judges know: Problem, Solution, Market, Product (demo), Business model (how you make money), Competition, Traction, Team, Financials and the Ask (amount and use). 10–12 slides are enough.",
      ],
      [
        'Anza na mtu halisi na tatizo halisi: "Mama lishe Jangwani anatupa 20% ya chakula kila siku kwa sababu hajui wateja wangapi watakuja." Hii inavutia zaidi kuliko takwimu za jumla. Kisha onyesha suluhisho kwa demo au picha za bidhaa.',
        'Start with a real person and a real problem: "A food vendor in Jangwani throws away 20% of her food daily because she can\'t predict customers." This grabs attention more than general statistics. Then show the solution with a demo or product screenshots.',
      ],
      [
        "Namba zinahitaji chanzo na uhalisia: TAM/SAM/SOM kwa soko, gharama ya kumpata mteja, mapato kwa mteja, na makadirio ya miaka 3. Majaji huuliza maswali magumu; andaa slaidi za ziada (appendix) kwa majibu.",
        "Numbers need sources and realism: TAM/SAM/SOM for the market, customer acquisition cost, revenue per customer, and a 3-year projection. Judges ask hard questions; prepare appendix slides with answers.",
      ],
    ],
    steps: [
      [
        "Andika sentensi moja ya kila slaidi ya muundo wa pitch.",
        "Write one sentence for each pitch slide.",
      ],
      ["Tafuta data ya soko na vyanzo vyake.", "Find market data and its sources."],
      ["Tengeneza demo au mockups za bidhaa.", "Create a demo or product mockups."],
      [
        "Jenga slaidi 10–12 kwa kanuni za maandishi machache.",
        "Build 10–12 slides with minimal text.",
      ],
      ["Jizoeze pitch ya dakika 3 na ya dakika 5.", "Rehearse a 3-minute and a 5-minute version."],
      [
        "Andaa slaidi za appendix kwa maswali yanayotarajiwa.",
        "Prepare appendix slides for expected questions.",
      ],
    ],
    example: [
      "Timu ya wanafunzi inawasilisha mfumo wa kuratibu taka Kariakoo. Wanaanza na picha ya mtaa uliojaa taka na mfanyabiashara anayelalamika, wanaonyesha app inayowaunganisha wakusanyaji na wauzaji, takwimu za soko la Dar, mfumo wa malipo ya TSh 5,000 kwa mwezi, na ombi la TSh 15M kwa mwaka wa kwanza.",
      "A student team pitches a waste coordination system for Kariakoo. They open with a photo of a street full of waste and a complaining trader, show an app linking collectors and traders, Dar market numbers, a TSh 5,000/month payment model, and an ask of TSh 15M for the first year.",
    ],
    mistakes: [
      [
        "Kuanza na historia ya kampuni badala ya tatizo.",
        "Opening with company history instead of the problem.",
      ],
      [
        'Takwimu kubwa zisizo na chanzo ("soko la TSh trilioni").',
        'Huge unsourced numbers ("a trillion-shilling market").',
      ],
      ["Kutosema wazi unaomba nini.", "Not stating clearly what you are asking for."],
    ],
    practice: [
      [
        "Andika pitch ya slaidi 10 kwa wazo lako la biashara.",
        "Write a 10-slide pitch for your business idea.",
      ],
      [
        "Wasilisha kwa dakika 3 kwa marafiki na ukusanye maswali.",
        "Pitch in 3 minutes to friends and collect questions.",
      ],
      [
        "Tengeneza slaidi 3 za appendix kujibu maswali hayo.",
        "Make 3 appendix slides answering those questions.",
      ],
    ],
  }),
  "ppt-export": deep2({
    about: [
      [
        "Chagua muundo kulingana na matumizi: .pptx kwa kuhariri; PDF kwa kusambaza au kuchapisha (fonti na mpangilio hubaki); Video (MP4) kwa wasilisho linalojiendesha au mitandao; Handouts (Export → Create Handouts) kwa notes kwenye Word; .ppsx kufungua moja kwa moja kwenye show.",
        "Choose the format by use: .pptx for editing; PDF for sharing or printing (fonts and layout stay); Video (MP4) for self-running or social media; Handouts (Export → Create Handouts) for notes in Word; .ppsx to open straight into the show.",
      ],
      [
        "Kupunguza ukubwa: Compress Pictures (punguza hadi 150 ppi kwa email), Compress Media kwa video, futa slaidi za ziada na picha zilizokatwa (Delete cropped areas). Faili zaidi ya MB 25 haziwezi kutumwa kwa email; tumia link ya OneDrive au Google Drive.",
        "Reduce size: Compress Pictures (down to 150 ppi for email), Compress Media for video, delete extra slides and cropped areas (Delete cropped areas). Files over 25 MB can't be emailed; use a OneDrive or Google Drive link.",
      ],
      [
        "Accessibility (Review → Check Accessibility): alt text kwa picha, kila slaidi iwe na kichwa cha kipekee, mpangilio wa kusoma (Selection Pane), contrast ya kutosha, na captions kwa video. Huwasaidia wasioona vizuri na watumiaji wa screen readers.",
        "Accessibility (Review → Check Accessibility): alt text for pictures, a unique title on every slide, reading order (Selection Pane), enough contrast, and captions for videos. It helps people with low vision and screen-reader users.",
      ],
    ],
    steps: [
      [
        "Review → Check Accessibility na rekebisha makosa.",
        "Review → Check Accessibility and fix issues.",
      ],
      ["File → Compress Pictures → 150 ppi.", "File → Compress Pictures → 150 ppi."],
      ["Save As PDF kwa wanaopokea.", "Save As PDF for recipients."],
      [
        "Export → Create a Video 1080p kwa mitandao.",
        "Export → Create a Video 1080p for social media.",
      ],
      [
        "Shiriki kwa link badala ya kiambatisho kikubwa.",
        "Share via link instead of a large attachment.",
      ],
    ],
    example: [
      "Wasilisho la MB 120 lenye picha za simu haliwezi kutumwa kwa email ya mhadhiri. Baada ya Compress Pictures na kufuta maeneo yaliyokatwa linakuwa MB 9, na PDF yake ni MB 4.",
      "A 120 MB deck full of phone photos can't be emailed to the lecturer. After Compress Pictures and deleting cropped areas it becomes 9 MB, and its PDF is 4 MB.",
    ],
    mistakes: [
      ["Kutuma .pptx kwa mtu asiye na PowerPoint.", "Sending .pptx to someone without PowerPoint."],
      ["Picha bila alt text.", "Pictures without alt text."],
      ["Video ya wasilisho bila kujaribu timings.", "Exporting video without checking timings."],
    ],
    practice: [
      ["Punguza wasilisho lako chini ya MB 10.", "Shrink your deck under 10 MB."],
      ["Ongeza alt text kwa picha zote.", "Add alt text to all pictures."],
      ["Export wasilisho kama video ya dakika 2.", "Export a deck as a 2-minute video."],
    ],
  }),
  "ppt-expert": deep2({
    about: [
      [
        "Mtaalamu wa PowerPoint anaanza na hadhira na ujumbe, si slaidi. Anajiuliza: hadhira ni nani, wanajua nini tayari, nataka wafikirie au wafanye nini baadaye? Kisha anaandika muhtasari, anajenga slaidi kwa template ya kampuni, na anajizoeza.",
        "A PowerPoint expert starts with the audience and message, not slides. They ask: who is the audience, what do they already know, what should they think or do afterwards? Then they outline, build slides from the company template, and rehearse.",
      ],
      [
        "Ubora unaonekana kwenye maelezo madogo: kila kitu kimepangwa (Align), fonti na rangi za theme tu, picha za ubora wa juu, chati rahisi zenye vichwa vya ujumbe, na wasilisho linaloisha kwa ujumbe mmoja wazi na ombi la kitendo.",
        "Quality shows in details: everything aligned, only theme fonts and colours, high-quality pictures, simple charts with message titles, and a talk ending with one clear message and call to action.",
      ],
    ],
    table: [
      [
        ["Kabla ya siku", "Before the day"],
        ["Siku ya wasilisho", "On the day"],
      ],
      [
        ["Muhtasari na ujumbe mkuu", "Outline and key message"],
        ["Fika dakika 20 mapema", "Arrive 20 minutes early"],
      ],
      [
        ["Template ya kampuni", "Company template"],
        ["Jaribu projector, sauti, video", "Test projector, sound, video"],
      ],
      [
        ["Accessibility check", "Accessibility check"],
        ["Presenter View + saa", "Presenter View + timer"],
      ],
      [
        ["Rehearse Timings", "Rehearse Timings"],
        ["PDF ya ziada kwenye flash", "Backup PDF on a flash drive"],
      ],
      [
        ["Appendix ya maswali", "Q&A appendix"],
        ["Ujumbe wa mwisho + ombi", "Closing message + ask"],
      ],
    ],
    steps: [
      ["Andika ujumbe mkuu kwa sentensi moja.", "Write the key message in one sentence."],
      [
        "Pitia kila slaidi: inasaidia ujumbe huo?",
        "Review each slide: does it support that message?",
      ],
      ["Kagua mpangilio, fonti na rangi.", "Check alignment, fonts and colours."],
      ["Jizoeze na upime muda.", "Rehearse and time it."],
      [
        "Andaa mpango B (PDF, laptop nyingine, handout).",
        "Prepare plan B (PDF, another laptop, handout).",
      ],
    ],
    example: [
      "Kabla ya kuwasilisha mradi wa mwaka wa mwisho, mwanafunzi anatumia orodha hii. Anagundua slaidi 3 zisizosaidia ujumbe na kuziondoa, anaongeza alt text, na anajizoeza mara 4. Wasilisho linaisha kwa dakika 14 kati ya 15 zilizopangwa, na maswali yote yana majibu kwenye appendix.",
      "Before presenting a final-year project, a student uses this checklist. She finds 3 slides that don't support the message and removes them, adds alt text, and rehearses 4 times. The talk ends at 14 of the planned 15 minutes, and every question has an appendix answer.",
    ],
    mistakes: [
      [
        "Kuandaa slaidi usiku wa mwisho bila mazoezi.",
        "Building slides the night before with no rehearsal.",
      ],
      ["Kumaliza bila hitimisho wala ombi.", "Ending without a conclusion or ask."],
      ["Kutegemea kompyuta moja na faili moja.", "Depending on one laptop and one file."],
    ],
    practice: [
      ["Kagua wasilisho lako la mwisho kwa jedwali hili.", "Audit your last deck with this table."],
      ["Rekodi wasilisho lako na ulitazame.", "Record yourself presenting and watch it."],
      ["Andaa slaidi 3 za appendix.", "Prepare 3 appendix slides."],
    ],
  }),
};
