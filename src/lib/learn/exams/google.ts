import { Q2 } from "@/lib/learn/deep2";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q2(
    [
      'Ripoti ya kikundi ilishirikiwa kama "Anyone with the link – Editor" na sura moja imefutwa. Hatua mbili sahihi?',
      'A group report was shared as "Anyone with the link – Editor" and a chapter was deleted. Two right steps?',
    ],
    [
      [
        "Rejesha kwa Version history, kisha badilisha kuwa Restricted",
        "Restore via Version history, then switch to Restricted",
      ],
      ["Andika upya sura", "Rewrite the chapter"],
      ["Futa faili", "Delete the file"],
      ["Pakua kama PDF", "Download as PDF"],
    ],
    0,
    [
      "Version history inarudisha; Restricted inazuia kujirudia.",
      "Version history restores; Restricted prevents it again.",
    ],
  ),
  Q2(
    [
      "Unatuma tangazo kwa wateja 80 bila wao kuonana anwani.",
      "You're emailing an announcement to 80 customers without exposing their addresses.",
    ],
    [
      ["Bcc", "Bcc"],
      ["Cc", "Cc"],
      ["To", "To"],
      ["Reply all", "Reply all"],
    ],
    0,
    ["Bcc huficha wapokeaji wengine.", "Bcc hides other recipients."],
  ),
  Q2(
    [
      "Unahitaji ankara zote za PDF kutoka benki za mwaka huu. Search bora?",
      "You need all this year's PDF statements from the bank. Best search?",
    ],
    [
      ["from:benki filename:pdf after:2026/01/01", "from:bank filename:pdf after:2026/01/01"],
      ["benki pdf", "bank pdf"],
      ["is:unread", "is:unread"],
      ["larger:10M", "larger:10M"],
    ],
    0,
    [
      "Operators huchuja kwa mtumaji, aina na tarehe.",
      "Operators filter by sender, type and date.",
    ],
  ),
  Q2(
    [
      "Mfanyakazi akiondoka, faili za timu zisipotee. Suluhisho?",
      "When an employee leaves, team files must not vanish. Solution?",
    ],
    [
      ["Shared drive ya timu", "A team Shared drive"],
      ["My Drive ya meneja", "The manager's My Drive"],
      ["Flash disk", "A flash drive"],
      ["Email attachments", "Email attachments"],
    ],
    0,
    ["Faili za Shared drive ni mali ya timu.", "Shared drive files belong to the team."],
  ),
  Q2(
    [
      "Usajili wa warsha: majibu yaende moja kwa moja kwenye jedwali na namba za simu ziwe tarakimu 10.",
      "Workshop registration: answers must go straight to a table and phones must be 10 digits.",
    ],
    [
      [
        "Google Forms + Response validation + Link to Sheets",
        "Google Forms + Response validation + Link to Sheets",
      ],
      ["Email kwa kila mtu", "Email everyone"],
      ["Doc ya pamoja", "A shared Doc"],
      ["WhatsApp group", "A WhatsApp group"],
    ],
    0,
    ["Forms hukagua na Sheets hukusanya.", "Forms validates and Sheets collects."],
  ),
  Q2(
    [
      "Dashboard inahitaji data kutoka Sheets za matawi 3 tofauti.",
      "A dashboard needs data from 3 different branch Sheets.",
    ],
    [
      ["IMPORTRANGE", "IMPORTRANGE"],
      ["VLOOKUP pekee", "VLOOKUP alone"],
      ["Kunakili kila wiki", "Copying weekly"],
      ["GOOGLETRANSLATE", "GOOGLETRANSLATE"],
    ],
    0,
    ["IMPORTRANGE inaleta data kutoka faili jingine.", "IMPORTRANGE pulls data from another file."],
  ),
  Q2(
    [
      "Mhadhiri anataka kusoma na kutoa maoni kwenye ripoti bila kuibadilisha.",
      "A lecturer wants to read and comment on a report without changing it.",
    ],
    [
      ["Commenter", "Commenter"],
      ["Editor", "Editor"],
      ["Owner", "Owner"],
      ["Anyone – Editor", "Anyone – Editor"],
    ],
    0,
    [
      "Commenter anaweza kuweka comments na suggestions tu.",
      "Commenter can only add comments and suggestions.",
    ],
  ),
  Q2(
    [
      "Kila mtu anayejisajili kwenye Form apokee email ya uthibitisho yenyewe.",
      "Everyone who registers via a Form should get an automatic confirmation email.",
    ],
    [
      ["Apps Script yenye trigger ya onFormSubmit", "Apps Script with an onFormSubmit trigger"],
      ["Kuandika kila email kwa mkono", "Write each email by hand"],
      ["Filter ya Gmail", "A Gmail filter"],
      ["Calendar reminder", "A Calendar reminder"],
    ],
    0,
    [
      "Trigger huendesha script kila jibu likiingia.",
      "The trigger runs the script on each response.",
    ],
  ),
  Q2(
    [
      'Umepokea SMS: "Akaunti yako ya Google itafungwa, ingia hapa". Ufanye nini?',
      'You get an SMS: "Your Google account will be closed, sign in here". What do you do?',
    ],
    [
      [
        "Usibofye; ingia mwenyewe myaccount.google.com kukagua",
        "Don't click; go to myaccount.google.com yourself to check",
      ],
      ["Bofya haraka", "Click quickly"],
      ["Jibu SMS na nenosiri", "Reply with your password"],
      ["Itume kwa marafiki", "Forward it to friends"],
    ],
    0,
    [
      "Ni phishing; Google haiombi nenosiri kwa SMS.",
      "It's phishing; Google never asks for passwords by SMS.",
    ],
  ),
  Q2(
    [
      "Mikutano ya timu ya kila Jumatano inahitaji link moja ya kudumu na agenda.",
      "Weekly Wednesday team meetings need one permanent link and an agenda.",
    ],
    [
      [
        "Tukio la Calendar linalojirudia lenye Meet na agenda",
        "A recurring Calendar event with Meet and agenda",
      ],
      ["Link mpya kila wiki kwa WhatsApp", "A new link weekly on WhatsApp"],
      ["Email bila tukio", "Email without an event"],
      ["Doc ya ratiba", "A schedule Doc"],
    ],
    0,
    [
      "Mfululizo mmoja una link na ukumbusho kwa wote.",
      "One series carries the link and reminders for all.",
    ],
  ),
  Q2(
    [
      "Unajibu maswali 40 ya wateja kwa siku kuhusu bei na usafirishaji. Kuokoa muda?",
      "You answer 40 daily customer questions about price and delivery. Saving time?",
    ],
    [
      ["Gmail templates", "Gmail templates"],
      ["Kuacha kujibu", "Stop replying"],
      ["Reply all", "Reply all"],
      ["Kuchapisha email", "Print emails"],
    ],
    0,
    [
      "Templates hujaza majibu ya kawaida papo hapo.",
      "Templates insert standard replies instantly.",
    ],
  ),
  Q2(
    [
      "Ulinzi muhimu zaidi wa akaunti ya Google dhidi ya nenosiri lililoibwa?",
      "The most important protection for a Google account against a stolen password?",
    ],
    [
      ["2-Step Verification", "2-Step Verification"],
      ["Picha ya profile", "A profile picture"],
      ["Dark mode", "Dark mode"],
      ["Labels", "Labels"],
    ],
    0,
    [
      "Kitu cha pili kinazuia mwizi hata akiwa na nenosiri.",
      "A second factor stops a thief even with the password.",
    ],
  ),
];
