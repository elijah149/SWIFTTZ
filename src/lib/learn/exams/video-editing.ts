import { Q } from "@/lib/learn/en";
import type { QuickCheck } from "@/lib/learn/types";

// Scenario questions for the final exam. The correct option is listed first; the exam shuffles options.
export const exam: QuickCheck[] = [
  Q(
    'Your Reel loses most viewers in the first 3 seconds, which show "Hi guys, today…".',
    [
      "Cut the intro and open with the result or a hook",
      "Add more music",
      "Make it longer",
      "Add a logo intro",
    ],
    0,
    "The hook decides retention.",
  ),
  Q(
    "Slow motion of a splash looks choppy at 0.5×.",
    [
      "It was filmed at 30 fps; film at 60 fps or more",
      "Add a filter",
      "Export at 4K",
      "Use a transition",
    ],
    0,
    "Slow motion needs extra frames.",
  ),
  Q(
    "The voice-over is hard to hear under the music.",
    [
      "Lower music to 10–30% or use ducking",
      "Raise everything to 100%",
      "Remove the voice",
      "Add effects",
    ],
    0,
    "Speech must be clearly louder than music.",
  ),
  Q(
    "A client advert uses a trending pop song ripped from YouTube.",
    [
      "Replace with properly licensed music",
      "Keep it and credit the artist",
      "Speed it up",
      "Lower the volume",
    ],
    0,
    "Unlicensed music causes claims and takedowns.",
  ),
  Q(
    "A 90-second video must be under 64 MB. Maximum average bitrate?",
    ["About 5.7 Mbps", "About 64 Mbps", "About 0.7 Mbps", "About 12 Mbps"],
    0,
    "64 × 8 ÷ 90 ≈ 5.7 Mbps.",
  ),
  Q(
    'Auto captions wrote "Ardino you know" and a wrong phone number.',
    [
      "Proofread and correct captions before posting",
      "Post anyway",
      "Delete captions",
      "Make them smaller",
    ],
    0,
    "AI captions must be checked.",
  ),
  Q(
    "You need a 9:16 TikTok version of a finished 16:9 YouTube video.",
    [
      "Duplicate the project, change ratio, reframe clips and move text",
      "Change the original project's ratio",
      "Upload the 16:9 file",
      "Crop in the app",
    ],
    0,
    "Keep the master; reframe a copy.",
  ),
  Q(
    "Clips filmed under tubes look blue while door clips look warm.",
    [
      "Correct white balance to match, then apply one grade",
      "Apply a heavy filter only",
      "Turn to black & white",
      "Ignore it",
    ],
    0,
    "Correct and match before styling.",
  ),
  Q(
    "An interview: you want the speaker's voice to continue over shots of his workshop.",
    ["L-cut", "J-cut", "Jump cut", "Fade to black"],
    0,
    "Audio continues past the video cut.",
  ),
  Q(
    "A tutorial step is cut so short that viewers can't follow.",
    [
      "Lengthen it; pace tutorials for understanding",
      "Speed it up",
      "Add a transition",
      "Remove captions",
    ],
    0,
    "Pacing must match the content's purpose.",
  ),
  Q(
    "Before final payment, what do you send the client?",
    ["A watermarked or low-resolution preview", "The full 4K master", "Raw footage", "Nothing"],
    0,
    "Protect your work until paid.",
  ),
  Q(
    "4 Reels × 2.5 h at TSh 18,000/h with a 10% contract discount. Monthly price?",
    ["TSh 162,000", "TSh 180,000", "TSh 145,800", "TSh 200,000"],
    0,
    "10 h × 18,000 = 180,000; × 0.9 = 162,000.",
  ),
];
