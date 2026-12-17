import { Q2 } from "@/lib/learn/deep2";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q2(
    [
      "Kampuni imebadilisha nembo na una wasilisho la slaidi 60. Njia ya haraka?",
      "The company changed its logo and you have a 60-slide deck. Fastest way?",
    ],
    [
      ["Badilisha nembo kwenye Slide Master", "Replace the logo on the Slide Master"],
      ["Badilisha kila slaidi", "Change every slide"],
      ["Hifadhi kama PDF", "Save as PDF"],
      ["Tumia Designer", "Use Designer"],
    ],
    0,
    ["Master inadhibiti kila slaidi.", "The master controls every slide."],
  ),
  Q2(
    [
      "Slaidi ya matokeo ina vitone 10 na hadhira haielewi. Uboreshaji bora?",
      "A results slide has 10 bullets and the audience is lost. Best improvement?",
    ],
    [
      [
        "Kichwa cha ujumbe + chati moja + maelezo kwenye notes",
        "Message title + one chart + details in notes",
      ],
      ["Fonti ndogo", "Smaller font"],
      ["Animation kwa kila kitone", "Animate every bullet"],
      ["Rangi nyingi", "More colours"],
    ],
    0,
    ["Ujumbe mmoja wazi kwa kila slaidi.", "One clear message per slide."],
  ),
  Q2(
    [
      "Unawasilisha na unataka kuona notes zako bila hadhira kuziona.",
      "You're presenting and want to see your notes without the audience seeing them.",
    ],
    [
      ["Presenter View na skrini kwenye Extend", "Presenter View with displays on Extend"],
      ["Duplicate screens", "Duplicate screens"],
      ["Kuchapisha notes", "Print the notes"],
      ["Reading View", "Reading View"],
    ],
    0,
    [
      "Extend inaonyesha Presenter View kwako na slaidi kwa hadhira.",
      "Extend shows Presenter View to you and slides to the audience.",
    ],
  ),
  Q2(
    [
      "Video ya YouTube kwenye wasilisho haichezi ukumbini bila internet. Ungefanya nini?",
      "A YouTube video in your deck won't play at the venue without internet. What should you have done?",
    ],
    [
      ["Kupakua na ku-embed video (This Device)", "Download and embed the video (This Device)"],
      ["Kuongeza transition", "Add a transition"],
      ["Kutumia Morph", "Use Morph"],
      ["Kubadilisha theme", "Change the theme"],
    ],
    0,
    ["Video iliyoembeddiwa inasafiri na faili.", "An embedded video travels with the file."],
  ),
  Q2(
    [
      "Faili la wasilisho ni MB 140 na email inakubali MB 25. Hatua ya kwanza?",
      "The deck is 140 MB and email allows 25 MB. First step?",
    ],
    [
      ["Compress Pictures/Media", "Compress Pictures/Media"],
      ["Futa notes", "Delete notes"],
      ["Badilisha theme", "Change the theme"],
      ["Ongeza sections", "Add sections"],
    ],
    0,
    [
      "Picha na video ndizo sababu kuu ya ukubwa.",
      "Pictures and video are the main cause of size.",
    ],
  ),
  Q2(
    [
      'Unataka mchoro mzima kisha "kukuza" sehemu moja kwa ulaini kwenye slaidi inayofuata.',
      'You want a full diagram, then smoothly "zoom" into one part on the next slide.',
    ],
    [
      ["Nakili slaidi na tumia Morph", "Duplicate the slide and use Morph"],
      ["Vortex", "Vortex"],
      ["Motion path ndefu", "A long motion path"],
      ["Hyperlink", "Hyperlink"],
    ],
    0,
    [
      "Morph huhuisha vitu vilivyo kwenye slaidi zote mbili.",
      "Morph animates objects present on both slides.",
    ],
  ),
  Q2(
    [
      "Pitch ya dakika 5 kwa wawekezaji. Unaanza na nini?",
      "A 5-minute investor pitch. What do you open with?",
    ],
    [
      ["Tatizo halisi linalowagusa watu halisi", "A real problem affecting real people"],
      ["Historia ya kampuni", "Company history"],
      ["Jedwali la fedha", "A financial table"],
      ["Orodha ya timu", "The team list"],
    ],
    0,
    [
      "Tatizo la wazi linavuta umakini na kuweka msingi wa suluhisho.",
      "A clear problem grabs attention and sets up the solution.",
    ],
  ),
  Q2(
    [
      "Icons 4 zimewekwa kwa mkono kwa nafasi tofauti. Kuzipanga sawa?",
      "4 icons were placed by hand with uneven gaps. How to tidy them?",
    ],
    [
      ["Align Top + Distribute Horizontally", "Align Top + Distribute Horizontally"],
      ["Group tu", "Group only"],
      ["Crop", "Crop"],
      ["Bring Forward", "Bring Forward"],
    ],
    0,
    ["Distribute inaweka nafasi sawa kati ya vitu.", "Distribute gives equal spacing."],
  ),
  Q2(
    [
      "Wasilisho la timu lina fonti na rangi tofauti kwenye kila sehemu.",
      "A team deck has different fonts and colours in each part.",
    ],
    [
      ["Tumia theme moja ya kampuni na Reset slaidi", "Apply one company theme and Reset slides"],
      ["Ongeza transitions", "Add transitions"],
      ["Hifadhi kama video", "Save as video"],
      ["Ficha slaidi", "Hide slides"],
    ],
    0,
    ["Theme inaunganisha fonti na rangi.", "A theme unifies fonts and colours."],
  ),
  Q2(
    [
      "Chati ya Excel kwenye slaidi inapaswa kusasishwa data ikibadilika.",
      "An Excel chart on a slide must update when the data changes.",
    ],
    [
      [
        "Paste kwa Keep Source/Use Destination & Link Data",
        "Paste with Keep Source/Use Destination & Link Data",
      ],
      ["Paste as Picture", "Paste as Picture"],
      ["Screenshot", "Screenshot"],
      ["Kuandika namba upya", "Retype the numbers"],
    ],
    0,
    ["Linked chart inasoma data ya Excel.", "A linked chart reads the Excel data."],
  ),
  Q2(
    [
      "Mtu anayetumia screen reader atapokea wasilisho lako. Ukaguzi muhimu?",
      "A screen-reader user will receive your deck. Key check?",
    ],
    [
      [
        "Alt text, vichwa vya kipekee na reading order",
        "Alt text, unique titles and reading order",
      ],
      ["Animations zaidi", "More animations"],
      ["Fonti za mapambo", "Decorative fonts"],
      ["Picha za mandharinyuma", "Background pictures"],
    ],
    0,
    ["Check Accessibility inaonyesha mapungufu haya.", "Check Accessibility flags these gaps."],
  ),
  Q2(
    [
      "Una dakika 10 lakini wasilisho linachukua 16 kwenye mazoezi. Hatua bora?",
      "You have 10 minutes but the deck takes 16 in rehearsal. Best step?",
    ],
    [
      [
        "Tumia Rehearse Timings, punguza slaidi zisizosaidia ujumbe",
        "Use Rehearse Timings and cut slides that don't support the message",
      ],
      ["Ongea haraka", "Talk faster"],
      ["Ondoa hitimisho", "Drop the conclusion"],
      ["Fonti ndogo", "Smaller fonts"],
    ],
    0,
    ["Muda kwa kila slaidi unaonyesha wapi pa kupunguza.", "Per-slide timing shows where to cut."],
  ),
];
