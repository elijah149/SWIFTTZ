import {
  calcLab,
  chapter,
  E,
  KEYS,
  lesson,
  matchLab,
  OL,
  orderLab,
  P,
  Q,
  TABLE,
  timelineLab,
  TIP,
  UL,
  WARN,
} from "@/lib/learn/en";
import type { LearnCourse, TimelineClip } from "@/lib/learn/types";

const shop: TimelineClip[] = [
  { id: "intro", name: "Shop sign", dur: 4, color: "#2f9e66" },
  { id: "shaky", name: "Shaky walk-in", dur: 5, color: "#64748b" },
  { id: "parts", name: "Parts on shelf", dur: 6, color: "#0e7490" },
  { id: "repair", name: "Repairing a phone", dur: 8, color: "#7c3aed" },
  { id: "logo", name: "Logo + contact", dur: 3, color: "#0f3d2e" },
];

export const videoEditingCourse: LearnCourse = {
  slug: "video-editing-with-capcut",
  app: "video",
  title: E("Video Editing with CapCut"),
  tagline: E(
    "Edit Reels, TikToks, YouTube videos and adverts in CapCut: cutting, trimming, text, music, captions, speed, transitions, colour and export, practised in a hands-on editing timeline.",
  ),
  chapters: [
    chapter("Editing basics", "beginner", [
      lesson(
        "cc-intro",
        "Meet CapCut",
        7,
        "CapCut is a free video editor for phones, computers and the web. It is popular for short videos because it has templates, auto captions and effects built in.",
        [
          TABLE(
            ["Version", "Good for"],
            ["Mobile app (Android/iOS)", "Fast edits on the go, Reels, TikTok"],
            ["Desktop (Windows/Mac)", "Longer videos, precise editing, bigger screen"],
            ["Web (capcut.com)", "Editing on any computer without installing"],
          ),
          UL(
            "Free version covers most needs; Pro adds premium effects, extra cloud storage and some AI tools.",
            "Projects sync between devices with a CapCut account (cloud space).",
            "Watch out for the watermark/ending clip: you can delete the default ending in settings.",
          ),
          TIP(
            "Record in the highest quality your phone allows (1080p or 4K, 30 fps). You can always export smaller, never bigger.",
          ),
        ],
        [
          Q(
            "Which CapCut version is best for long, precise edits?",
            ["Desktop", "Mobile only", "None", "Templates"],
            0,
            "Bigger screen and more control.",
          ),
          Q(
            "You should record in…",
            [
              "The highest quality your phone allows",
              "The lowest quality",
              "Only 480p",
              "Screenshots",
            ],
            0,
            "You can downscale later.",
          ),
          Q(
            "CapCut web runs…",
            ["In a browser", "Only on TVs", "Only on iPhone", "On paper"],
            0,
            "capcut.com.",
          ),
        ],
        matchLab(
          "Which CapCut version fits each situation best?",
          ["Mobile", "Desktop", "Web"],
          [
            ["Quick TikTok edit on the bus", "Mobile"],
            ["A 15-minute YouTube tutorial", "Desktop"],
            ["Editing on a school computer where you can't install apps", "Web"],
            ["Posting a Reel right after filming", "Mobile"],
            ["Colour-correcting a client advert precisely", "Desktop"],
            ["Using a friend's laptop for one edit", "Web"],
          ],
          "Mobile = speed, desktop = precision, web = no install.",
        ),
      ),
      lesson(
        "cc-interface",
        "The editing workspace",
        8,
        "Every editor has the same core areas: media, preview, timeline and properties. Learn them once and you can use any editor.",
        [
          TABLE(
            ["Area", "What it does"],
            ["Media / import", "Your clips, photos and audio"],
            ["Preview / player", "Shows the video at the playhead"],
            ["Timeline", "Clips in order from left to right; tracks stacked top to bottom"],
            ["Playhead", "The white line showing the current time"],
            [
              "Toolbar / properties",
              "Edit the selected clip: split, speed, volume, animation, adjust",
            ],
          ),
          KEYS(
            ["Space", "Play / pause"],
            ["Ctrl + B", "Split at playhead (desktop)"],
            ["Q / W", "Trim left / right to playhead"],
            ["Delete", "Remove selected clip"],
            ["Ctrl + Z", "Undo"],
            ["Ctrl + + / -", "Zoom timeline"],
          ),
          P(
            "Tracks: the main video track, overlay tracks above it (picture-in-picture, text, stickers) and audio tracks below.",
          ),
        ],
        [
          Q(
            "The line that shows the current time is the…",
            ["Playhead", "Gutter", "Margin", "Track"],
            0,
            "Move it to choose where to split.",
          ),
          Q(
            "Text usually sits on…",
            [
              "A track above the video",
              "The audio track",
              "Outside the timeline",
              "The preview only",
            ],
            0,
            "Overlay tracks.",
          ),
          Q(
            "Desktop shortcut to split?",
            ["Ctrl + B", "Ctrl + P", "Alt + F4", "Shift + Q"],
            0,
            "Blade at playhead.",
          ),
        ],
        matchLab(
          "Where in the editor do you do each action?",
          ["Timeline", "Preview", "Media"],
          [
            ["Import clips from your gallery", "Media"],
            ["Watch the result before export", "Preview"],
            ["Change the order of clips", "Timeline"],
            ["Find the audio file you downloaded", "Media"],
            ["Check if the text is readable on screen", "Preview"],
            ["Split a clip at the playhead", "Timeline"],
          ],
          "Timeline = arranging; preview = watching; media = your files.",
        ),
      ),
      lesson(
        "cc-project",
        "New project, aspect ratio and import",
        8,
        "Choose the aspect ratio for where the video will be posted before you start editing, so text and framing are right.",
        [
          TABLE(
            ["Platform", "Ratio", "Resolution"],
            ["TikTok, Reels, Shorts, WhatsApp status", "9:16", "1080 × 1920"],
            ["YouTube, TV, presentations", "16:9", "1920 × 1080"],
            ["Instagram/Facebook feed", "1:1 or 4:5", "1080 × 1080 / 1080 × 1350"],
          ),
          OL(
            "New project → select clips → Add.",
            "Ratio (or Format) → pick 9:16.",
            "Canvas → Blur background if a clip doesn't fill the frame.",
            "Rename the project clearly.",
          ),
          TIP(
            "If you filmed horizontally but need 9:16, use the clip's Crop or zoom-in so the subject stays centred.",
          ),
        ],
        [
          Q("TikTok and Reels use…", ["9:16", "16:9", "1:1", "4:3"], 0, "Vertical."),
          Q(
            "A clip doesn't fill the 9:16 frame. Quick fix?",
            ["Canvas → Blur background", "Delete it", "Export 480p", "Add music"],
            0,
            "Fills empty bars.",
          ),
          Q("YouTube main videos use…", ["16:9", "9:16", "1:1", "2:1"], 0, "Widescreen."),
        ],
        timelineLab(
          "Set this project up for WhatsApp status: change the ratio to 9:16 and export at 1080p, 30 fps.",
          shop.slice(0, 3),
          [
            { type: "aspect", value: "9:16", label: "Ratio 9:16" },
            { type: "exported", resolution: "1080p", fps: 30, label: "Exported 1080p / 30 fps" },
          ],
          "Tap 9:16 above the preview, then Export.",
        ),
      ),
      lesson(
        "cc-split",
        "Split and delete",
        8,
        "Most editing is removing what isn't needed. Split clips at the playhead, then delete the bad parts.",
        [
          OL(
            "Move the playhead to where the bad part starts.",
            "Split.",
            "Move to where it ends and split again.",
            "Select the middle piece and Delete.",
          ),
          UL(
            "Remove shaky starts, mistakes, long pauses and anything off-topic.",
            "Ripple delete closes the gap automatically (the default in CapCut's main track).",
          ),
          TIP("Cut early. If a moment doesn't add information or emotion, it goes."),
        ],
        [
          Q(
            "Splitting cuts a clip at…",
            ["The playhead", "The first frame always", "Random points", "The end only"],
            0,
            "Position the playhead first.",
          ),
          Q(
            "After deleting a middle piece, ripple delete…",
            ["Closes the gap", "Adds black", "Duplicates the clip", "Exports"],
            0,
            "No empty space.",
          ),
          Q(
            "Which part should usually be removed?",
            ["Shaky walk-in footage", "The main action", "The logo", "The product close-up"],
            0,
            "It adds nothing.",
          ),
        ],
        timelineLab(
          "Delete the shaky walk-in clip and the duplicate shelf clip.",
          [
            ...shop.slice(0, 3),
            { id: "dup", name: "Parts on shelf (again)", dur: 6, color: "#0e7490" },
            shop[3]!,
            shop[4]!,
          ],
          [
            { type: "removed", id: "shaky", label: "Shaky clip removed" },
            { type: "removed", id: "dup", label: "Duplicate removed" },
            {
              type: "order",
              ids: ["intro", "parts", "repair", "logo"],
              label: "Remaining clips keep their order",
            },
          ],
          'Click a clip to select it, then press "Delete clip".',
        ),
      ),
      lesson(
        "cc-trim",
        "Trimming clips",
        8,
        "Trimming shortens a clip from its start or end. Short videos feel fast because every clip is trimmed tight.",
        [
          UL(
            "Drag the white handles at the clip's start or end.",
            "Desktop: Q trims the left part to the playhead, W the right part.",
            "Typical clip length in a short video: 1–3 seconds.",
            "Cut on action: trim so the next clip starts as movement begins.",
          ),
          TIP("Trim the end of a clip right after the important moment. Waiting kills energy."),
        ],
        [
          Q(
            "Typical clip length in a fast Reel?",
            ["1–3 seconds", "30 seconds", "2 minutes", "10 minutes"],
            0,
            "Fast pacing.",
          ),
          Q(
            '"Cut on action" means…',
            [
              "Start the next clip as movement begins",
              "Cut when nothing happens",
              "Only use one clip",
              "Delete all motion",
            ],
            0,
            "Smooth flow.",
          ),
          Q(
            "W on desktop…",
            ["Trims the right part to the playhead", "Writes text", "Plays", "Exports"],
            0,
            "Q left, W right.",
          ),
        ],
        timelineLab(
          "Trim the repair clip to 4 seconds or less and keep the whole video under 18 seconds.",
          shop.filter((c) => c.id !== "shaky"),
          [
            { type: "trimmed", id: "repair", maxDur: 4, label: "Repair clip ≤ 4 s" },
            { type: "maxDuration", seconds: 18, label: "Total ≤ 18 s" },
          ],
          "Select the repair clip and move the start or end slider until it shows 4 s.",
        ),
      ),
      lesson(
        "cc-order",
        "Arranging clips to tell a story",
        8,
        "The order of clips is the story. A clear order makes even simple footage feel professional.",
        [
          OL(
            "Hook: the most interesting shot or a question.",
            "Context: where are we, what's the problem.",
            "Process / value: what happens, how it works.",
            "Result: the transformation or payoff.",
            "Call to action: what to do next.",
          ),
          UL(
            "Wide → medium → close-up shows a scene clearly.",
            "Before → after is powerful for repairs, cleaning, makeovers.",
            "Drag clips (long-press on mobile) to reorder.",
          ),
        ],
        [
          Q(
            "Which comes first in a short video?",
            ["The hook", "The logo for 10 s", "Credits", "Silence"],
            0,
            "Grab attention.",
          ),
          Q(
            "A classic scene order is…",
            ["Wide → medium → close-up", "Close-up only", "Random", "Black screen first"],
            0,
            "Establish, then detail.",
          ),
          Q(
            "The final part should be…",
            ["Call to action", "A new topic", "A blurry shot", "Nothing"],
            0,
            "Tell viewers what to do.",
          ),
        ],
        timelineLab(
          "Reorder into a before/after story: Broken screen → Repairing → Fixed phone → Logo.",
          [
            { id: "fixed", name: "Fixed phone", dur: 3, color: "#16a34a" },
            { id: "logo", name: "Logo", dur: 2, color: "#0f3d2e" },
            { id: "broken", name: "Broken screen", dur: 3, color: "#dc2626" },
            { id: "repair", name: "Repairing", dur: 4, color: "#7c3aed" },
          ],
          [
            {
              type: "order",
              ids: ["broken", "repair", "fixed", "logo"],
              label: "Before → process → after → logo",
            },
          ],
          "Select a clip and use the left/right arrows to move it.",
        ),
      ),
      lesson(
        "cc-text",
        "Text, titles and stickers",
        8,
        "Most people watch short videos without sound, so on-screen text carries the message.",
        [
          UL(
            "Text → Add text; choose a style, font and colour.",
            "Keep 3–7 words per text line on screen.",
            "Place text in the safe area (not the top 15% or bottom 20% of a 9:16 frame).",
            "Text animations: In, Out, Loop. Keep them subtle.",
            "Text-to-speech turns text into a voice; review pronunciation.",
          ),
          WARN(
            "Leave text on screen long enough to read twice: about 1 second per 3 words, minimum 1.5 s.",
          ),
        ],
        [
          Q(
            "Why add text to short videos?",
            [
              "Many people watch without sound",
              "It's required",
              "To hide clips",
              "To add file size",
            ],
            0,
            "Sound off by default in feeds.",
          ),
          Q(
            "How long should 6 words stay on screen?",
            ["About 2 seconds", "0.2 seconds", "20 seconds", "No time"],
            0,
            "1 second per 3 words.",
          ),
          Q(
            "Where should text NOT go in a 9:16 video?",
            ["Bottom 20% where captions/buttons are", "Centre", "Upper middle", "Safe area"],
            0,
            "Platform UI covers it.",
          ),
        ],
        timelineLab(
          'Add a hook title containing "Cracked screen?" and a closing text containing "Visit us".',
          shop.filter((c) => c.id !== "shaky"),
          [
            { type: "text", includes: "Cracked screen?", label: "Hook text added" },
            { type: "text", includes: "Visit us", label: "Closing text added" },
          ],
          "Type in the text box under the preview and press Add, once for each text.",
        ),
      ),
      lesson(
        "cc-audio",
        "Music and sound",
        9,
        "Sound is half of video. Music sets the mood, but must not cover speech.",
        [
          UL(
            "Audio → Sounds (CapCut library), Extracted (from a video), or your own file.",
            "Music under speech: 10–30% volume. Music alone: 60–100%.",
            "Fade in/out (0.5–1 s) avoids sudden starts.",
            "Beat: auto-marks beats so cuts can land on the music.",
            "Use only music licensed for your use (CapCut library is cleared for CapCut/TikTok, but check commercial ads).",
          ),
          TIP("Cut on the beat for energy; cut on words for tutorials."),
        ],
        [
          Q(
            "Music volume under speech should be about…",
            ["10–30%", "100%", "200%", "0% always"],
            0,
            "Speech must be clear.",
          ),
          Q(
            "What does Beat do?",
            ["Marks the music beats for cutting", "Deletes music", "Adds captions", "Exports"],
            0,
            "Sync cuts to rhythm.",
          ),
          Q(
            "Why fade music in and out?",
            ["Avoid sudden starts and stops", "Increase file size", "Change ratio", "Remove clips"],
            0,
            "Smoother sound.",
          ),
        ],
        timelineLab(
          "Add background music and set its volume to 25% or less, because a voice-over will be added.",
          shop.filter((c) => c.id !== "shaky"),
          [
            { type: "music", label: "Music added" },
            { type: "musicVolume", max: 25, label: "Music at 25% or lower" },
          ],
          "Choose a track in the Music menu and drag the volume slider down.",
        ),
      ),
      lesson(
        "cc-export",
        "Exporting for each platform",
        8,
        "Export settings decide quality and file size. Match them to the platform.",
        [
          TABLE(
            ["Platform", "Resolution", "Frame rate"],
            ["TikTok / Reels / Shorts", "1080p", "30 fps (60 for action)"],
            ["YouTube", "1080p or 4K", "Same as filmed: 24/25/30/60"],
            ["WhatsApp status", "720p–1080p", "30 fps"],
            ["Big screen / client master", "4K", "As filmed"],
          ),
          UL(
            "Higher resolution and frame rate = bigger file.",
            "Export at the frame rate you filmed; changing it can cause stutter.",
            "Smart HDR / bitrate: keep Recommended unless you know why.",
          ),
        ],
        [
          Q(
            "Typical Reel export?",
            ["1080p, 30 fps", "480p, 10 fps", "4K, 120 fps always", "240p"],
            0,
            "Good quality, sensible size.",
          ),
          Q(
            "What happens to file size at 4K vs 1080p?",
            ["It gets bigger", "Smaller", "Same", "Zero"],
            0,
            "More pixels.",
          ),
          Q(
            "Best frame rate to export?",
            ["The one you filmed at", "Always 10", "Always 120", "Random"],
            0,
            "Avoid stutter.",
          ),
        ],
        timelineLab(
          "A client wants a YouTube master: set 16:9 and export at 4K, 25 fps (they filmed at 25 fps).",
          shop.filter((c) => c.id !== "shaky"),
          [
            { type: "aspect", value: "16:9", label: "Ratio 16:9" },
            { type: "exported", resolution: "4K", fps: 25, label: "Exported 4K / 25 fps" },
          ],
          "Pick 4K and 25 fps in the export menu.",
        ),
      ),
    ]),
    chapter("Making videos look professional", "intermediate", [
      lesson(
        "cc-transitions",
        "Transitions",
        7,
        "Transitions connect clips. Most professional edits use plain cuts and only a few transitions for changes of place or time.",
        [
          UL(
            "Tap the small square between clips to add a transition.",
            "Common: Mix/Dissolve (time passing), Slide/Swipe (energy), Zoom (dramatic).",
            "Keep transitions short (0.2–0.5 s).",
            "Use one transition style in a video for consistency.",
          ),
          TIP("If you can't explain why a transition is there, use a cut."),
        ],
        [
          Q(
            "Most professional edits mainly use…",
            ["Plain cuts", "A different transition every clip", "Only spins", "No clips"],
            0,
            "Cuts keep pace.",
          ),
          Q(
            "A dissolve often shows…",
            ["Time passing", "Anger", "An error", "Speed"],
            0,
            "Soft blend.",
          ),
          Q(
            "Good transition length for short videos?",
            ["0.2–0.5 s", "5 s", "10 s", "1 minute"],
            0,
            "Quick.",
          ),
        ],
        timelineLab(
          "Add at least 2 transitions between clips and keep the video under 20 seconds.",
          shop.filter((c) => c.id !== "shaky"),
          [
            { type: "transitions", min: 2, label: "2+ transitions" },
            { type: "maxDuration", seconds: 21, label: "Total ≤ 21 s" },
          ],
          "Click the small transition buttons between clips. Total is already 21 s.",
        ),
      ),
      lesson(
        "cc-speed",
        "Speed: slow motion, fast motion and speed ramps",
        8,
        "Changing speed adds drama (slow motion) or compresses boring parts (fast motion).",
        [
          TIP(
            "Speed changes on clips with people talking sound strange; use them on action and B-roll.",
          ),
          UL(
            "Speed → Normal: 0.1× to 100×.",
            "Slow motion looks smooth only if filmed at 60 fps or more.",
            "Fast motion (2×–8×) for setup, walking, assembling.",
            "Curve / speed ramps: fast → slow → fast on the key moment.",
            "Mute or replace audio on sped-up clips.",
          ),
        ],
        [
          Q(
            "Smooth slow motion needs footage filmed at…",
            ["60 fps or more", "10 fps", "Any rate", "1 fps"],
            0,
            "More frames to stretch.",
          ),
          Q(
            "A 10-second clip at 2× lasts…",
            ["5 seconds", "20 seconds", "10 seconds", "2 seconds"],
            0,
            "Twice as fast.",
          ),
          Q(
            "A speed ramp is…",
            ["Changing speed within a clip", "A transition", "A filter", "A font"],
            0,
            "Curve speed.",
          ),
        ],
        timelineLab(
          "Speed up the boring assembly clip to 2× and make the splash shot slow motion (0.5×).",
          [
            { id: "assemble", name: "Assembling the kit", dur: 8, color: "#64748b" },
            { id: "test", name: "Testing", dur: 4, color: "#0e7490" },
            { id: "splash", name: "Water splash (60 fps)", dur: 2, color: "#2563eb" },
            { id: "end", name: "End card", dur: 2, color: "#0f3d2e" },
          ],
          [
            { type: "speed", id: "assemble", value: 2, label: "Assembly at 2×" },
            { type: "speed", id: "splash", value: 0.5, label: "Splash at 0.5×" },
            { type: "maxDuration", seconds: 14, label: "Total ≤ 14 s" },
          ],
          "Select each clip and press the speed button.",
        ),
      ),
      lesson(
        "cc-captions",
        "Auto captions",
        8,
        "Captions make videos accessible and keep viewers watching with the sound off.",
        [
          OL(
            "Text → Auto captions (or Captions).",
            "Choose the spoken language.",
            "Generate, then read every line and fix mistakes (names, numbers, Swahili words).",
            "Pick a readable style: bold, high contrast, 1–2 lines.",
            "Batch edit to change all captions' style at once.",
          ),
          WARN("Auto captions often misspell names, prices and phone numbers. Always proofread."),
        ],
        [
          Q(
            "After generating captions you must…",
            ["Proofread them", "Export immediately", "Delete audio", "Change ratio"],
            0,
            "AI makes mistakes.",
          ),
          Q(
            "Captions help…",
            ["Deaf viewers and sound-off viewers", "Only file size", "Nobody", "Only YouTube"],
            0,
            "Accessibility and retention.",
          ),
          Q(
            "How many caption lines on screen?",
            ["1–2", "6–8", "10", "As many as possible"],
            0,
            "Easy to read.",
          ),
        ],
        timelineLab(
          "This video has a voice-over. Turn on auto captions, choose 9:16 and export.",
          [
            { id: "talk", name: "Talking to camera", dur: 12, color: "#7c3aed" },
            { id: "demo", name: "Demo close-up", dur: 6, color: "#0e7490" },
          ],
          [
            { type: "captions", label: "Captions on" },
            { type: "aspect", value: "9:16", label: "Ratio 9:16" },
            { type: "exported", label: "Exported" },
          ],
          "Press Auto captions, then 9:16, then Export.",
        ),
      ),
      lesson(
        "cc-voice",
        "Voice-over and clean audio",
        8,
        "A clear voice makes a video trustworthy. Record in a quiet place and process the audio in CapCut.",
        [
          TIP(
            "Record a 5-second test and listen with headphones before recording the whole script.",
          ),
          UL(
            "Record voice-over: Audio → Voiceover (hold to record) or record separately on your phone.",
            "Hold the mic 15–20 cm from your mouth, away from fans and traffic.",
            "Reduce noise (toggle on the audio clip).",
            "Normalise loudness so all clips are equally loud.",
            "Ducking: lower the music automatically when the voice plays.",
          ),
        ],
        [
          Q(
            "Best place to record a voice-over?",
            [
              "A quiet room with soft furniture",
              "Next to a generator",
              "On a busy road",
              "In a tiled bathroom",
            ],
            0,
            "Less echo and noise.",
          ),
          Q(
            "Ducking means…",
            ["Music lowers under the voice", "Deleting voice", "Speeding up", "A transition"],
            0,
            "Automatic volume dip.",
          ),
          Q(
            "Normalise loudness…",
            ["Makes clips equally loud", "Adds echo", "Removes video", "Changes ratio"],
            0,
            "Consistent volume.",
          ),
        ],
        orderLab(
          "Order the steps for a clean voice-over.",
          [
            "Write a short script",
            "Record in a quiet room",
            "Place the voice clip on the timeline",
            "Reduce noise and normalise loudness",
            "Add music and duck it under the voice",
            "Listen through with headphones",
          ],
          "Script first, check last.",
        ),
      ),
      lesson(
        "cc-adjust",
        "Filters, adjust and effects",
        8,
        "Adjust fixes problems (too dark, too blue). Filters and effects add style. Fix first, style second.",
        [
          TABLE(
            ["Setting", "Use it to"],
            ["Brightness / Exposure", "Fix dark or bright footage"],
            ["Contrast", "Add depth"],
            ["Saturation", "Make colours stronger or calmer"],
            ["Temperature", "Warm (yellow) or cool (blue)"],
            ["HSL", "Change one colour only (e.g. greener grass)"],
            ["Sharpen", "Small amounts only"],
          ),
          UL(
            "Apply adjustments to all clips (Apply to all) for a consistent look.",
            "Filters at 30–70% strength look more natural.",
            "Effects (glitch, shake, blur) are spices: one or two per video.",
          ),
        ],
        [
          Q(
            "Footage looks too blue. Adjust…",
            ["Temperature (warmer)", "Speed", "Ratio", "Volume"],
            0,
            "Warm it up.",
          ),
          Q(
            "To change only the green of grass use…",
            ["HSL", "Brightness", "Speed", "Crop"],
            0,
            "Per-colour control.",
          ),
          Q(
            "Order of work?",
            ["Fix first, style second", "Style first", "Only effects", "Nothing"],
            0,
            "Correct, then grade.",
          ),
        ],
        matchLab(
          "Which tool fixes each problem?",
          ["Exposure", "Temperature", "Saturation"],
          [
            ["Indoor clip is too dark", "Exposure"],
            ["Video under fluorescent lights looks blue", "Temperature"],
            ["Colours look dull and grey", "Saturation"],
            ["Sunset clip is overexposed", "Exposure"],
            ["Want a warmer, cosy feel", "Temperature"],
            ["Football shirts look too neon", "Saturation"],
          ],
          "Light = exposure; colour cast = temperature; intensity = saturation.",
        ),
      ),
      lesson(
        "cc-keyframes",
        "Keyframes and animation",
        9,
        "Keyframes save a property (position, scale, rotation, opacity, volume) at a moment. CapCut animates between them.",
        [
          OL(
            "Move the playhead to the start.",
            "Tap the keyframe (diamond) icon.",
            "Move the playhead later.",
            "Change the property (e.g. zoom in); a second keyframe is added.",
            "Play to see the animation; adjust easing if available.",
          ),
          UL(
            "Slow zoom (100% → 110%) makes still photos feel alive (Ken Burns effect).",
            "Keyframe volume to fade a song under a voice.",
            "Keyframe position to follow a moving object.",
          ),
        ],
        [
          Q(
            "A keyframe stores…",
            ["A property's value at a moment", "The whole video", "A font", "A transition"],
            0,
            "Animation points.",
          ),
          Q("Minimum keyframes for a movement?", ["2", "1", "10", "0"], 0, "Start and end."),
          Q(
            "The Ken Burns effect is…",
            ["Slow zoom/pan on photos", "A filter", "A sound", "A glitch"],
            0,
            "Adds life to stills.",
          ),
        ],
        orderLab(
          "Order the steps to animate a slow zoom on a product photo.",
          [
            "Select the photo clip",
            "Put the playhead at the clip start",
            "Add a keyframe at 100% scale",
            "Move the playhead to the end",
            "Scale to 110% (adds a keyframe)",
            "Play to check the motion",
          ],
          "Keyframe, move, change, check.",
        ),
      ),
      lesson(
        "cc-overlay",
        "Overlays, green screen and background removal",
        8,
        "Overlays place one video on top of another: picture-in-picture, logos, reactions and green screen effects.",
        [
          UL(
            "Overlay → Add overlay: puts a clip on a track above the main video.",
            "Chroma key: remove a green or blue background (adjust intensity and shadow).",
            "Remove background (AI): cuts out a person without green screen.",
            "Blend modes: Screen, Multiply for light leaks and textures.",
            "Mask: show only part of a clip (circle, split screen).",
          ),
          TIP("Light the green screen evenly. Shadows and wrinkles make keying hard."),
        ],
        [
          Q(
            "Which tool removes a green background?",
            ["Chroma key", "Speed", "Beat", "Captions"],
            0,
            "Keys out a colour.",
          ),
          Q(
            "Picture-in-picture is made with…",
            ["Overlay", "Split", "Export", "Filters"],
            0,
            "Clip on top.",
          ),
          Q(
            "To show a clip only inside a circle use…",
            ["Mask", "Volume", "Ratio", "Transition"],
            0,
            "Masks crop shapes.",
          ),
        ],
        matchLab(
          "Choose the right tool for each effect.",
          ["Chroma key", "Mask", "Overlay"],
          [
            ["Replace a green wall with a city skyline", "Chroma key"],
            ["Split screen: before on the left, after on the right", "Mask"],
            ["Small video of you reacting in the corner", "Overlay"],
            ["Remove a blue backdrop", "Chroma key"],
            ["Show the product only through a circle", "Mask"],
            ["Logo watermark on top of the whole video", "Overlay"],
          ],
          "Colour removal = chroma; shape = mask; stacking = overlay.",
        ),
      ),
      lesson(
        "cc-reformat",
        "Templates and reformatting for other platforms",
        7,
        "One video can serve many platforms if you reformat it carefully.",
        [
          TIP('Name each version clearly, e.g. "Promo_9x16_v2" and "Promo_16x9_v2".'),
          UL(
            "Templates: replace the clips in a trending template to edit in minutes.",
            "Duplicate the project before changing the ratio.",
            "16:9 → 9:16: reposition each clip so the subject stays in frame; move text into the safe area.",
            "1:1 feed versions work on Instagram, Facebook and LinkedIn.",
            "Shorter cut for each platform: TikTok 15–60 s, YouTube full length.",
          ),
        ],
        [
          Q(
            "Before reformatting a finished project you should…",
            ["Duplicate it", "Delete it", "Export 240p", "Remove audio"],
            0,
            "Keep the original.",
          ),
          Q(
            "What must you check after 16:9 → 9:16?",
            ["Subject and text still in frame", "Nothing", "Only music", "File name"],
            0,
            "Cropping hides parts.",
          ),
          Q(
            "Which ratio suits feed posts on several platforms?",
            ["1:1", "21:9", "3:1", "2.35:1"],
            0,
            "Square works widely.",
          ),
        ],
        timelineLab(
          "Make a square feed version: set 1:1, keep it at 20 seconds or less, then export 1080p.",
          shop.filter((c) => c.id !== "shaky"),
          [
            { type: "aspect", value: "1:1", label: "Ratio 1:1" },
            { type: "maxDuration", seconds: 20, label: "Total ≤ 20 s" },
            { type: "exported", resolution: "1080p", label: "Exported 1080p" },
          ],
          "Trim a clip by about 1 second (total is 21 s).",
        ),
      ),
    ]),
    chapter("Professional editing projects", "advanced", [
      lesson(
        "cc-structure",
        "Hook, value, call to action",
        8,
        "Short-form videos that perform follow a simple structure. You decide in the edit what viewers see in the first second.",
        [
          OL(
            "0–3 s: Hook (result first, a bold claim, or a question).",
            "3–20 s: Value (steps, demo, proof).",
            "Last 2–3 s: Call to action (follow, visit, order).",
          ),
          UL(
            'Remove intros like "Hi guys, today…" from the start.',
            "Put the best shot first even if it happened last.",
            "Loop: end in a way that flows back into the start.",
          ),
        ],
        [
          Q(
            "What should the first 3 seconds do?",
            ["Hook the viewer", "Show credits", "Show a blank screen", "Explain your life"],
            0,
            "Retention.",
          ),
          Q(
            '"Hi guys, today I\'ll show you…" at the start should be…',
            ["Removed or shortened", "Doubled", "Made slower", "Moved to the middle"],
            0,
            "Get to the point.",
          ),
          Q(
            "Where does the CTA go?",
            ["The end", "Nowhere", "Every second", "Hidden"],
            0,
            "After the value.",
          ),
        ],
        timelineLab(
          "Restructure: start with the result, then the steps, end with the CTA. Remove the slow intro and stay under 15 s.",
          [
            { id: "hi", name: '"Hi guys, today…"', dur: 6, color: "#64748b" },
            { id: "step1", name: "Step 1: open case", dur: 3, color: "#0e7490" },
            { id: "step2", name: "Step 2: replace battery", dur: 4, color: "#0e7490" },
            { id: "result", name: "Phone turns on!", dur: 2, color: "#16a34a" },
            { id: "cta", name: "Follow for more", dur: 2, color: "#0f3d2e" },
          ],
          [
            { type: "removed", id: "hi", label: "Slow intro removed" },
            {
              type: "order",
              ids: ["result", "step1", "step2", "cta"],
              label: "Result → steps → CTA",
            },
            { type: "maxDuration", seconds: 15, label: "Total ≤ 15 s" },
          ],
          'Delete the grey intro, then move "Phone turns on!" to the front.',
        ),
      ),
      lesson(
        "cc-reel",
        "Project: a 30-second product Reel",
        10,
        "Put everything together: cut, trim, order, text, music, captions and export.",
        [
          OL(
            "Collect clips: wide, medium, close-ups, the product in use, a happy customer.",
            "Rough cut: put clips in story order.",
            "Fine cut: trim each to 1–3 s.",
            "Text hook and price.",
            "Music at low volume, cuts on the beat.",
            "Captions if anyone speaks.",
            "Export 1080p 30 fps, 9:16.",
          ),
          TIP(
            'Show the price and how to buy in the video. Comments asking "bei gani?" mean the video forgot it.',
          ),
        ],
        [
          Q(
            "Rough cut means…",
            [
              "Clips placed in order, not yet polished",
              "Final export",
              "Only music",
              "Colour grading",
            ],
            0,
            "First assembly.",
          ),
          Q(
            "What info should a product Reel include?",
            ["Price and how to buy", "Nothing", "Only the logo", "A long story"],
            0,
            "Answer questions early.",
          ),
          Q(
            "Fine cut focuses on…",
            ["Trimming and timing", "Picking a camera", "Buying a mic", "Uploading"],
            0,
            "Polish.",
          ),
        ],
        timelineLab(
          'Finish this Reel: 9:16, remove the blurry clip, total ≤ 30 s, text containing "TSh", music ≤ 30%, captions on, export 1080p 30 fps.',
          [
            { id: "hook", name: "Lamp turning on at night", dur: 3, color: "#f59e0b" },
            { id: "blur", name: "Blurry pan", dur: 5, color: "#64748b" },
            { id: "box", name: "Unboxing", dur: 8, color: "#0e7490" },
            { id: "panel", name: "Solar panel in sun", dur: 6, color: "#2563eb" },
            { id: "family", name: "Family reading", dur: 7, color: "#16a34a" },
            { id: "end", name: "Logo + WhatsApp", dur: 3, color: "#0f3d2e" },
          ],
          [
            { type: "aspect", value: "9:16", label: "9:16" },
            { type: "removed", id: "blur", label: "Blurry clip removed" },
            { type: "maxDuration", seconds: 30, label: "Total ≤ 30 s" },
            { type: "text", includes: "TSh", label: "Price text added" },
            { type: "musicVolume", max: 30, label: "Music ≤ 30%" },
            { type: "captions", label: "Captions on" },
            { type: "exported", resolution: "1080p", fps: 30, label: "Exported 1080p / 30 fps" },
          ],
          'Without the blurry clip the total is 27 s. Add text like "Only 45,000 TSh".',
        ),
      ),
      lesson(
        "cc-youtube",
        "Editing a YouTube tutorial",
        9,
        "Long videos need structure and pacing: clear chapters, B-roll over talking, and no dead air.",
        [
          TIP(
            "Watch the first 30 seconds of your edit with fresh eyes: that is where most viewers leave.",
          ),
          UL(
            'Jump cuts: remove pauses and "umm" between sentences.',
            "B-roll: cover cuts with close-ups of what you're talking about.",
            "Chapters: add timestamps in the description (00:00 Intro, 01:20 Tools…).",
            "Lower thirds: name and title text at the bottom left.",
            "End screen: last 5–20 s for subscribe and next video.",
          ),
        ],
        [
          Q(
            "B-roll is…",
            ["Extra footage shown over the main talk", "A filter", "A font", "Music"],
            0,
            "Covers jump cuts.",
          ),
          Q(
            "YouTube chapters come from…",
            ["Timestamps in the description", "The thumbnail", "Captions only", "The title"],
            0,
            "Starting at 00:00.",
          ),
          Q(
            "An end screen lasts…",
            ["5–20 seconds", "2 minutes", "1 frame", "Whole video"],
            0,
            "YouTube limit.",
          ),
        ],
        timelineLab(
          'Edit the tutorial: 16:9, remove the long pause, add 2 transitions between sections, add a title containing "Lesson 1", export 1080p.',
          [
            { id: "intro", name: "Intro to camera", dur: 10, color: "#7c3aed" },
            { id: "pause", name: "Long pause / umm", dur: 6, color: "#64748b" },
            { id: "tools", name: "Tools section", dur: 40, color: "#0e7490" },
            { id: "build", name: "Building the circuit", dur: 60, color: "#2f9e66" },
            { id: "test", name: "Testing", dur: 30, color: "#f59e0b" },
          ],
          [
            { type: "aspect", value: "16:9", label: "16:9" },
            { type: "removed", id: "pause", label: "Pause removed" },
            { type: "transitions", min: 2, label: "2+ section transitions" },
            { type: "text", includes: "Lesson 1", label: 'Title "Lesson 1"' },
            { type: "exported", resolution: "1080p", label: "Exported 1080p" },
          ],
          "The project starts at 16:9 already. Remove the grey clip first.",
        ),
      ),
      lesson(
        "cc-pacing",
        "Pacing, J-cuts and L-cuts",
        8,
        "Pacing is the rhythm of cuts. Split edits (J and L cuts) make dialogue flow naturally.",
        [
          TABLE(
            ["Edit", "What happens", "Use"],
            ["Hard cut", "Picture and sound change together", "Default"],
            ["J-cut", "Next clip's sound starts before its picture", "Lead into a new scene"],
            [
              "L-cut",
              "Current clip's sound continues over the next picture",
              "Show reactions or B-roll while someone talks",
            ],
            ["Match cut", "Similar shape or movement links two shots", "Creative transitions"],
            ["Jump cut", "Cut within the same shot", "Remove pauses in vlogs"],
          ),
          TIP("Fast pace for energy and ads, slower pace for emotion and explanations."),
        ],
        [
          Q(
            "Sound of the next scene starts early in a…",
            ["J-cut", "L-cut", "Jump cut", "Fade"],
            0,
            "Shape of a J.",
          ),
          Q(
            "Showing B-roll while the speaker's voice continues is an…",
            ["L-cut", "J-cut", "Hard cut", "Freeze"],
            0,
            "Audio extends.",
          ),
          Q(
            "Removing pauses from one talking shot creates…",
            ["Jump cuts", "Match cuts", "Dissolves", "Keyframes"],
            0,
            "Typical for vlogs.",
          ),
        ],
        matchLab(
          "Name the edit.",
          ["J-cut", "L-cut", "Match cut"],
          [
            ["You hear waves before the beach appears", "J-cut"],
            ["Interview audio continues over shots of the workshop", "L-cut"],
            ["A spinning coin cuts to a spinning fan", "Match cut"],
            ["Alarm sound starts before the bedroom shot", "J-cut"],
            ["Teacher keeps talking while we see students' faces", "L-cut"],
            ["Closing a laptop cuts to closing a door", "Match cut"],
          ],
          "J: sound early. L: sound continues. Match: similar visuals.",
        ),
      ),
      lesson(
        "cc-colour",
        "Colour grading and a consistent look",
        8,
        "Colour correction makes clips accurate and matched. Colour grading gives the video a mood.",
        [
          OL(
            "Correct: exposure, white balance, contrast for each clip.",
            "Match: make clips from different times look the same.",
            "Grade: apply a look (warm, teal-orange, clean bright) to everything.",
            "Check skin tones look natural.",
          ),
          UL(
            "LUTs are preset grades; apply at partial strength.",
            "Use an adjustment layer (or Apply to all) for the global look.",
            "Brand videos: keep the same grade every time.",
          ),
        ],
        [
          Q(
            "Correction vs grading: grading is…",
            ["Creating a mood/look", "Fixing exposure", "Cutting clips", "Adding text"],
            0,
            "Style after correction.",
          ),
          Q(
            "What must always look natural?",
            ["Skin tones", "Text", "Transitions", "Stickers"],
            0,
            "Viewers notice wrong skin.",
          ),
          Q(
            "A LUT is…",
            ["A preset colour grade", "A transition", "An audio file", "A ratio"],
            0,
            "Look-up table.",
          ),
        ],
        orderLab(
          "Order a colour workflow.",
          [
            "Fix exposure on each clip",
            "Fix white balance",
            "Match clips to each other",
            "Apply the overall look (grade/LUT)",
            "Check skin tones",
            "Export a test and view on a phone",
          ],
          "Correct → match → grade → check.",
        ),
      ),
      lesson(
        "cc-filesize",
        "Bitrate and file size",
        8,
        "File size depends on bitrate (data per second) and length. Knowing this helps when platforms or WhatsApp limit size.",
        [
          P("File size (MB) ≈ bitrate (Mbps) × seconds ÷ 8."),
          TABLE(
            ["Quality", "Typical bitrate"],
            ["720p 30 fps", "5 Mbps"],
            ["1080p 30 fps", "8–12 Mbps"],
            ["1080p 60 fps", "12–16 Mbps"],
            ["4K 30 fps", "35–45 Mbps"],
          ),
          UL(
            "WhatsApp compresses large videos; send as a document to keep quality.",
            "Lower bitrate or resolution to fit size limits.",
            "Audio adds about 0.128–0.32 Mbps.",
          ),
        ],
        [
          Q(
            "Bitrate measures…",
            ["Data per second", "Frames per minute", "Colours", "Pixels per inch"],
            0,
            "Mbps.",
          ),
          Q(
            "Doubling the length at the same bitrate…",
            ["Doubles file size", "Halves it", "No change", "Makes it zero"],
            0,
            "Linear.",
          ),
          Q(
            "To keep full quality on WhatsApp send the video as…",
            ["A document", "A sticker", "A status", "Voice note"],
            0,
            "No recompression.",
          ),
        ],
        calcLab(
          "Estimate file sizes (MB ≈ Mbps × seconds ÷ 8).",
          [
            { label: "60 s at 10 Mbps", answer: 75, tol: 0.001, unit: "MB" },
            { label: "30 s at 40 Mbps (4K)", answer: 150, tol: 0.001, unit: "MB" },
            {
              label: "Max bitrate for a 90 s video under 64 MB",
              answer: 5.69,
              tol: 0.01,
              unit: "Mbps",
            },
          ],
          "Multiply, then divide by 8. For the last one: 64 × 8 ÷ 90.",
        ),
      ),
      lesson(
        "cc-rights",
        "Music rights and platform rules",
        8,
        "Using music or clips you don't have rights to can get videos muted, removed or demonetised, and clients can be sued.",
        [
          UL(
            "CapCut's in-app library is cleared for CapCut and TikTok use, but commercial ads may need a commercial licence.",
            "YouTube Audio Library and royalty-free sites (check licence terms) are safer for YouTube.",
            'Popular songs are copyrighted even if "everyone uses them".',
            "Film and TV clips are protected; short commentary use may be fair use in some countries but is risky.",
            "Get written permission from people featured in adverts.",
          ),
          WARN('"No copyright intended" in the description does not protect you.'),
        ],
        [
          Q(
            "A client advert uses a famous song without a licence. Risk?",
            ["Removal and legal claims", "None", "More views guaranteed", "Better quality"],
            0,
            "Copyright claims.",
          ),
          Q(
            "Safe source of music for YouTube?",
            [
              "YouTube Audio Library",
              "Any radio recording",
              "Downloaded hit songs",
              "A movie soundtrack",
            ],
            0,
            "Licensed for YouTube.",
          ),
          Q(
            'Writing "no copyright intended"…',
            ["Doesn't protect you", "Fully protects you", "Is a licence", "Is required"],
            0,
            "Not a legal defence.",
          ),
        ],
        matchLab(
          "Safe or risky for a paid client advert?",
          ["Safe", "Risky"],
          [
            ["Music bought with a commercial licence", "Safe"],
            ["A trending pop song ripped from YouTube", "Risky"],
            ["Your own recorded footage", "Safe"],
            ["A clip from a football broadcast", "Risky"],
            ["Customer filmed with signed permission", "Safe"],
            ["A scene from a famous film", "Risky"],
          ],
          "Own it, license it, or get permission.",
        ),
      ),
      lesson(
        "cc-business",
        "Working as a video editor",
        8,
        "Video editing is in demand: businesses, churches, events, YouTubers and schools need editors.",
        [
          TIP("Send a short written summary after every client call so changes are on record."),
          UL(
            "Packages: e.g. 4 Reels per month, event highlight video, YouTube edit per episode.",
            "Agree on: length, style references, number of revisions, delivery format, deadline.",
            "Use a shared folder (Google Drive) for raw footage.",
            "Send a watermarked preview; deliver the final after payment.",
            "Keep project files and footage backed up for at least 30 days.",
          ),
        ],
        [
          Q(
            "Before payment, send…",
            ["A watermarked preview", "The final master", "Nothing ever", "Your password"],
            0,
            "Protects your work.",
          ),
          Q(
            "What should be agreed in advance?",
            ["Length, style, revisions, deadline", "Only the colour", "Nothing", "Phone model"],
            0,
            "Avoid disputes.",
          ),
          Q(
            "Raw footage is best shared via…",
            ["A shared cloud folder", "SMS", "Printing", "Voice notes"],
            0,
            "Large files.",
          ),
        ],
        calcLab(
          "Price a monthly Reels package.",
          [
            { label: "4 Reels × 2.5 hours each = hours", answer: 10, tol: 0, unit: "h" },
            { label: "At TSh 18,000/hour, monthly price", answer: 180000, tol: 0, unit: "TSh" },
            {
              label: "Discount 10% for a 3-month contract, monthly price",
              answer: 162000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "Hours × rate, then × 0.9.",
        ),
      ),
    ]),
  ],
};
