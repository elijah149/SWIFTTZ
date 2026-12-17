import { Q } from "@/lib/learn/en";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q(
    "A client's WhatsApp status design has the phone number at the very bottom edge and it gets covered. Best fix?",
    [
      "Move key text into the safe area, away from top and bottom",
      "Make the number smaller",
      "Add a shadow",
      "Use a script font",
    ],
    0,
    "Stories have interface overlays at the top and bottom.",
  ),
  Q(
    "The print shop says your A5 flyer has thin white edges after cutting. What was missing?",
    ["3 mm bleed with the background extended", "A QR code", "More contrast", "PNG export"],
    0,
    "Bleed covers small cutting shifts.",
  ),
  Q(
    "A post looks fine on your laptop but customers can't read the white text on yellow. What do you check?",
    ["Contrast ratio (aim ≥ 4.5:1)", "Font licence", "File size", "Page count"],
    0,
    "Low contrast fails on phones and in sunlight.",
  ),
  Q(
    "A restaurant manager with no design skills must make a daily special post that stays on-brand.",
    [
      "A brand template with locked logo/background and placeholders",
      "A blank design each day",
      "Give them edit access to your master",
      "Send a PDF",
    ],
    0,
    "Locked templates protect the brand.",
  ),
  Q(
    "You need 60 named certificates from a spreadsheet.",
    ["Bulk Create", "Copy and edit 60 pages by hand", "Magic Eraser", "Resize"],
    0,
    "Bulk Create generates one page per row.",
  ),
  Q(
    "A client wants to give feedback without risking changes to your layout.",
    ["Share with Can comment", "Share with Can edit", "Send the password", "Download PNG"],
    0,
    "Comments attach to elements without editing.",
  ),
  Q(
    "Your logo must work on a shop sign and a 32 px profile picture.",
    [
      "A simple design with an icon-only version, exported as SVG/PDF too",
      "A detailed illustration",
      "A photo logo",
      "Many gradients",
    ],
    0,
    "Simple vector logos scale to any size.",
  ),
  Q(
    "A promo has five fonts and eight colours and looks messy.",
    [
      "Limit to 2 fonts and a 3–4 colour palette from the Brand Kit",
      "Add more elements",
      "Make everything bold",
      "Increase saturation",
    ],
    0,
    "Consistency makes designs look professional.",
  ),
  Q(
    "Which export should go to a professional printer?",
    ["PDF Print with crop marks and bleed", "Small JPG", "GIF", "PNG at 1×"],
    0,
    "Print PDFs keep vectors and bleed.",
  ),
  Q(
    "A client asks you to use a famous cartoon character on their birthday flyer.",
    [
      "Explain the rights issue and design an original character",
      "Use it because it's small",
      "Trace it",
      "Use it in black and white",
    ],
    0,
    "Protected characters need permission.",
  ),
  Q(
    "You must make one design for Instagram feed, story and YouTube thumbnail.",
    [
      "Design once, then resize and re-arrange the layout for each ratio",
      "Stretch the square design",
      "Use only one size everywhere",
      "Crop randomly",
    ],
    0,
    "Each ratio needs its own layout.",
  ),
  Q(
    "A 5-post package takes about 7.5 hours at TSh 15,000/hour plus 20% for revisions. Price?",
    ["TSh 135,000", "TSh 112,500", "TSh 90,000", "TSh 150,000"],
    0,
    "7.5 × 15,000 = 112,500; × 1.2 = 135,000.",
  ),
];
