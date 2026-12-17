import { Q } from "@/lib/learn/en";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q(
    "A client sends a 300 px logo from WhatsApp for a 2 m banner.",
    ["Ask for or recreate a vector version", "Enlarge it", "Sharpen it", "Use JPG at max quality"],
    0,
    "Raster logos blur when enlarged; vectors scale.",
  ),
  Q(
    "In a 5-second test, viewers remember the logo but not the event date.",
    [
      "Fix hierarchy so the message and date dominate",
      "Make the logo bigger",
      "Add more colours",
      "Use a script font",
    ],
    0,
    "Hierarchy controls what people notice first.",
  ),
  Q(
    "Form users keep typing into the wrong fields because labels sit between two inputs.",
    [
      "Use proximity: put each label right above its field",
      "Add more borders",
      "Use red text",
      "Increase font size",
    ],
    0,
    "Close items are seen as a group.",
  ),
  Q(
    "A green brand looks like a rival mobile network.",
    [
      "Adjust the hue/value and add a distinctive accent",
      "Keep it, colours don't matter",
      "Use rainbow colours",
      "Remove all colour",
    ],
    0,
    "Colour carries strong local associations.",
  ),
  Q(
    "An A5 flyer (148 × 210 mm) needs 3 mm bleed. Document size?",
    ["154 × 216 mm", "151 × 213 mm", "148 × 210 mm", "160 × 220 mm"],
    0,
    "Add 3 mm on each side: +6 mm in each dimension.",
  ),
  Q(
    "Body text in a 30-page report feels tiring to read.",
    [
      "Shorter lines (45–75 characters) and 1.4–1.6 line height",
      "Smaller font",
      "Justify with tight spacing",
      "All caps",
    ],
    0,
    "Line length and leading drive readability.",
  ),
  Q(
    'A client says "make it pop".',
    [
      "Ask what should stand out and why, then adjust hierarchy/contrast",
      "Add glow effects everywhere",
      "Change all fonts",
      "Ignore it",
    ],
    0,
    "Turn vague feedback into a specific goal.",
  ),
  Q(
    "A bar chart in your infographic starts its axis at 90.",
    ["Start the axis at zero to avoid misleading", "Keep it for drama", "Use 3D", "Remove labels"],
    0,
    "Truncated bars exaggerate differences.",
  ),
  Q(
    "A mobile app screen has three equally strong buttons.",
    [
      "Choose one primary action and make others secondary",
      "Make all buttons bigger",
      "Add icons only",
      "Use different colours for each",
    ],
    0,
    "One clear primary action per screen.",
  ),
  Q(
    "A client wants a famous footballer's photo in a betting-shop advert.",
    [
      "Explain rights issues and propose licensed or original photography",
      "Use it from Google",
      "Blur the face",
      "Credit the photographer",
    ],
    0,
    "Personality rights and copyright apply.",
  ),
  Q(
    "Which tool is best for a logo you will trademark?",
    [
      "A vector editor using original shapes and properly licensed fonts",
      "Canva stock graphics",
      "A phone photo",
      "Photoshop only",
    ],
    0,
    "Original vector artwork can be protected.",
  ),
  Q(
    "Brand starter: logo 10 h, palette/type 4 h, 4 templates × 2 h at TSh 20,000/h. Price?",
    ["TSh 440,000", "TSh 320,000", "TSh 280,000", "TSh 400,000"],
    0,
    "22 hours × 20,000 = 440,000.",
  ),
];
