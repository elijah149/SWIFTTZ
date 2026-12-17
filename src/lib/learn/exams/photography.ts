import { Q } from "@/lib/learn/en";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q(
    "Portraits at 13:00 show squinting and dark eye shadows.",
    ["Move into open shade", "Use flash", "Raise ISO", "Zoom 10×"],
    0,
    "Shade gives soft, even light.",
  ),
  Q(
    "Football photos are blurry in late-afternoon light.",
    [
      "Raise shutter to 1/1000 and raise ISO to compensate",
      "Lower shutter to 1/30",
      "Use flash",
      "Use portrait mode",
    ],
    0,
    "Fast shutters freeze action.",
  ),
  Q(
    "Product photos under a desk lamp look orange.",
    [
      "Set white balance to tungsten (or correct temperature)",
      "Add saturation",
      "Use flash",
      "Raise contrast",
    ],
    0,
    "WB neutralises warm bulb light.",
  ),
  Q(
    "Close-up portraits make faces look wide and noses big.",
    ["Step back and use 2× telephoto", "Use 0.5×", "Get closer", "Use digital zoom 10×"],
    0,
    "Distance and longer lenses give natural perspective.",
  ),
  Q(
    "Handheld night street: correct exposure needs ISO 1600 at f/4 and 1/30. Better choice?",
    [
      "Open aperture to f/1.8 and use about ISO 400",
      "Use 1/4 s handheld",
      "Use flash",
      "Lower ISO to 100",
    ],
    0,
    "Wider aperture lets in more light, keeping ISO lower.",
  ),
  Q(
    "At f/4, 1/250, ISO 100 is correct. You switch to 1/1000. To keep exposure:",
    ["ISO 400", "ISO 200", "ISO 50", "ISO 1600"],
    0,
    "Two stops darker shutter needs two stops more ISO.",
  ),
  Q(
    "Online customers keep asking about the size of a module.",
    ["Add a scale shot next to a coin or hand", "Use a wider lens", "Add a filter", "Crop tighter"],
    0,
    "Scale shots answer size questions.",
  ),
  Q(
    "Interior photos show walls leaning backwards.",
    [
      "Keep the phone level at chest height",
      "Tilt the phone up more",
      "Use portrait mode",
      "Use flash",
    ],
    0,
    "Tilting causes converging verticals.",
  ),
  Q(
    "A tourism agency wants to use your market portrait in an advert.",
    [
      "Get a signed model release first",
      "Use it; you own copyright",
      "Blur the face",
      "Credit yourself only",
    ],
    0,
    "Commercial use needs the subject's consent.",
  ),
  Q(
    "Your phone with 2,000 client photos is stolen.",
    [
      "Restore from cloud/drive backups (3-2-1 rule)",
      "Ask clients for copies",
      "Nothing can be done",
      "Re-shoot everything",
    ],
    0,
    "Regular backups prevent loss.",
  ),
  Q(
    "A landscape with flowers in front and hills behind must be sharp throughout.",
    [
      "Use f/8–f/11 and focus about a third into the scene",
      "Use f/1.8",
      "Use portrait mode",
      "Focus on the hills at f/2",
    ],
    0,
    "Narrow apertures give deep depth of field.",
  ),
  Q(
    "30 products × 3 photos at TSh 3,000 each, costs TSh 40,000. Profit?",
    ["TSh 230,000", "TSh 270,000", "TSh 90,000", "TSh 310,000"],
    0,
    "90 × 3,000 = 270,000 − 40,000 = 230,000.",
  ),
];
