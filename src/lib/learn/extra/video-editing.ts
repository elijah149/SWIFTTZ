import { deep } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "cc-intro": deep({
    about: [
      "CapCut is made by ByteDance, the company behind TikTok, so it is tightly connected to short-form video: trending templates, effects and sounds appear in CapCut quickly. But it is a full editor and is also used for YouTube, adverts, church services and school projects.",
      "Video editing is the process of choosing the best moments from your footage, putting them in an order that tells a story, and adding text, sound and effects that help the message. Good editing is mostly invisible: viewers only notice that the video is easy and enjoyable to watch.",
      "The workflow is the same in every editor (CapCut, Premiere Pro, DaVinci Resolve, iMovie): import → rough cut → fine cut → text and graphics → sound → colour → export. Learning it in CapCut prepares you for professional tools later.",
    ],
    steps: [
      "Install CapCut from Play Store / App Store, or the desktop app from capcut.com (Windows/Mac), or use the web editor.",
      "Sign in with a TikTok, Google or email account so projects sync.",
      "In Settings, turn off Add default ending if you don't want the CapCut outro.",
      "Check your phone camera settings: 1080p or 4K, 30 fps.",
      "Create a folder in your gallery for each project's clips.",
    ],
    example:
      "A student records a 3-minute walk-through of a robotics project. In CapCut he cuts it to 45 seconds of the best moments, adds titles explaining each part and light music, and exports 1080p. The video is shared in the class WhatsApp group and on Instagram.",
    mistakes: [
      "Filming in low resolution to save space.",
      "Not organising clips, then searching through hundreds of gallery videos.",
      "Leaving the default CapCut ending on client videos.",
    ],
    practice: [
      "Install CapCut and sign in.",
      "Record five 5-second clips of your room or workplace.",
      "Create a new project, import them and play them back.",
    ],
  }),
  "cc-interface": deep({
    about: [
      "The timeline is where editing happens. Time runs from left to right; tracks stack from top to bottom. Higher tracks appear in front of lower ones, so text and overlays sit above the main video track. Audio tracks sit below.",
      "The playhead marks the current frame. Split, add text, keyframe and many other actions happen at the playhead position. Zoom the timeline (pinch on mobile, Ctrl + scroll on desktop) for precise edits.",
      "Selecting a clip opens its tools: on mobile, a bottom toolbar (Split, Speed, Volume, Animations, Delete, Edit, Filters, Adjust…); on desktop, a properties panel on the right with tabs for Video, Audio, Speed, Animation and Adjustment.",
    ],
    table: [
      ["Track", "Contains"],
      ["Overlay tracks", "Picture-in-picture videos, images, stickers"],
      ["Text track", "Titles, captions, lower thirds"],
      ["Main video track", "Your main clips in order"],
      ["Audio tracks", "Music, sound effects, voice-over"],
    ],
    steps: [
      "Open a project and identify preview, timeline, playhead and toolbar.",
      "Drag the playhead and watch the preview update.",
      "Zoom the timeline in and out.",
      "Tap a clip and look at the tools it offers.",
      "Tap empty space to deselect and see the general tools (Text, Audio, Overlay, Effects).",
    ],
    example:
      'A beginner can\'t find the Split button because no clip is selected; the toolbar shows general tools instead. After tapping the clip, Split appears. Understanding that tools depend on selection solves most "where is it?" problems.',
    mistakes: [
      "Editing the wrong clip because it is still selected.",
      "Working fully zoomed out, making imprecise cuts.",
      "Placing text under the video track where it isn't visible.",
    ],
    practice: [
      "Add one text and one sticker and move them between tracks.",
      "Use only keyboard shortcuts on desktop for 5 minutes.",
      "Zoom into the timeline until you can see individual frames.",
    ],
  }),
  "cc-project": deep({
    about: [
      "Aspect ratio decides the shape of the frame. Choosing it first avoids rework, because text position, framing and safe areas all depend on it. CapCut defaults to the ratio of the first clip, so always check the Ratio/Format setting.",
      "Resolution is the number of pixels: 720p (1280 × 720), 1080p (1920 × 1080) and 4K (3840 × 2160). Frame rate (fps) is how many images per second: 24 fps looks cinematic, 25 is common in Africa and Europe TV, 30 is standard for phones and social, 60 for smooth action and slow motion.",
      "When footage doesn't match the project ratio (horizontal clip in a vertical project), you can scale it to fill (cropping the sides), fit it with a blurred background, or reframe with keyframes to follow the action.",
    ],
    steps: [
      "Tap New project and select clips in the order you want them.",
      "Tap Add (they appear on the timeline in that order).",
      "Open Ratio/Format and choose 9:16, 16:9 or 1:1.",
      "Select each clip and pinch to scale/position it.",
      "Use Canvas → Blur for clips that don't fill the frame.",
      'Rename the project (e.g. "2026-12 Shop Promo").',
    ],
    example:
      "A church records the sermon horizontally on a camera but wants Reels. In a 9:16 project, the editor scales the clip until the pastor fills the frame and keyframes the position when he walks across the stage, keeping him centred.",
    mistakes: [
      "Editing a whole video before noticing the ratio is wrong.",
      "Stretching clips instead of scaling proportionally.",
      "Mixing 30 fps and 60 fps clips without checking motion.",
    ],
    practice: [
      "Create the same 3-clip video in 9:16, 16:9 and 1:1.",
      "Try fill vs fit with blur background on a horizontal clip.",
      "Find your phone's camera settings for resolution and fps.",
    ],
  }),
  "cc-split": deep({
    about: [
      "Splitting divides one clip into two at the playhead. You then delete, move or treat each part separately (different speed, filter or volume). Most editing time is spent splitting and deleting.",
      "Ripple editing: in CapCut's main track, deleting a clip automatically moves the following clips left to close the gap. On overlay tracks, gaps can remain; remove them manually.",
      "Choose cut points carefully: cut just before an action starts, at the end of a sentence, or on a beat in the music. Cutting in the middle of a word or movement feels jarring.",
    ],
    steps: [
      "Play the clip and pause at the first frame of the unwanted part.",
      "Tap Split (desktop: Ctrl + B).",
      "Move the playhead to the end of the unwanted part and split again.",
      "Select the middle piece and Delete.",
      "Play across the cut to check it feels smooth.",
    ],
    example:
      "A tutorial clip has a 6-second pause while the presenter looks for a screwdriver. The editor splits before and after the pause and deletes it. The tutorial now flows; the viewer never sees the search.",
    mistakes: [
      "Deleting a whole clip when only part was bad.",
      "Cutting in the middle of a word.",
      "Leaving black gaps on overlay tracks.",
    ],
    practice: [
      "Record a 30-second talk with deliberate mistakes and cut them out.",
      "Split a clip into 5 parts and rearrange them.",
      "Cut on a music beat 4 times in one video.",
    ],
  }),
  "cc-trim": deep({
    about: [
      "Trimming changes where a clip starts and ends without splitting. Dragging a clip's start handle right removes the beginning; dragging the end handle left removes the ending. The removed frames are hidden, not deleted, so you can extend the clip again later.",
      "Pacing depends on clip length. Short clips (1–2 s) feel energetic; longer clips (4–8 s) feel calm and give time to understand. Match pacing to content: a product promo can be fast, a tutorial step must be long enough to follow.",
      "J-cut and L-cut techniques (later lesson) also rely on trimming audio and video differently.",
    ],
    steps: [
      "Select the clip.",
      "Drag the white start handle to the moment the action begins.",
      "Drag the end handle to right after the action completes.",
      "On desktop, put the playhead at the cut point and press Q (trim start) or W (trim end).",
      "Watch the sequence to check rhythm.",
    ],
    example:
      'In a phone repair video, the "repairing" clip is 8 seconds of unscrewing. Trimming to the 4 seconds where the screen comes off keeps the interesting part and reduces the total video from 21 to 17 seconds.',
    mistakes: [
      "Leaving the camera-shake at the start and end of every clip.",
      "Trimming tutorial steps so short that viewers can't follow.",
      "Every clip the same length, making the rhythm boring.",
    ],
    practice: [
      "Trim 10 clips so each starts on action.",
      "Make a 15-second edit from 2 minutes of footage.",
      "Make the same video in a fast version and a calm version.",
    ],
  }),
  "cc-order": deep({
    about: [
      "Order creates meaning. The same clips can tell different stories depending on sequence. Editors think in sequences of shots: wide shot (where), medium shot (who and what), close-up (detail or emotion), then cut back out.",
      "Common structures for short videos: problem → solution → result; before → process → after; question → answer; list (3 tips); day-in-the-life (chronological). Choose one before you start arranging.",
      "Continuity: if someone picks up a tool with their right hand in one shot, the next shot should not show it in the left. Viewers notice these mistakes subconsciously.",
    ],
    steps: [
      "Write the structure in 4–6 words (e.g. broken → repairing → fixed → contact).",
      "Label or mentally tag clips by part.",
      "Arrange clips in order on the timeline (long-press and drag on mobile).",
      "Watch the whole sequence without stopping.",
      "Swap clips that confuse the story.",
    ],
    example:
      "A repair shop's footage is reordered: cracked screen (problem, 3 s), repairing (process, 4 s), phone lighting up (result, 3 s), logo with phone number (CTA, 2 s). Viewers immediately understand what the shop does.",
    mistakes: [
      "Keeping clips in the order they were filmed.",
      "Ending with a weak shot.",
      "Repeating similar shots back to back.",
    ],
    practice: [
      "Edit the same clips in two orders and ask a friend which is clearer.",
      "Film a wide, medium and close-up of one action and edit them.",
      "Create a before/after video of cleaning or arranging something.",
    ],
  }),
  "cc-text": deep({
    about: [
      'Text roles in video: hook titles (first seconds), labels ("Step 1: Remove the battery"), captions (spoken words), lower thirds (name and title of a speaker), prices and calls to action. Each has its own style, but all should come from one or two fonts.',
      "Readability on phones requires large sizes, high contrast, and enough time on screen. Add a background box or shadow when text sits on busy footage. Keep text inside the safe area.",
      "Text animations (In, Out, Loop) add energy but can distract. Use quick, simple In animations (Fade, Slide up, Typewriter) and avoid long or bouncing animations on important information.",
    ],
    steps: [
      "Move the playhead to where text should appear.",
      "Text → Add text; type the words.",
      "Choose style: font, size, colour, background, shadow.",
      "Drag the text clip's ends to set duration (about 1 s per 3 words).",
      "Add an In animation of 0.3–0.5 s.",
      "Duplicate the text clip for consistent styles elsewhere.",
    ],
    example:
      'A repair video starts with "Cracked screen?" in bold white on a green box for 1.5 s, labels each step, and ends with "Visit us – Kariakoo, 0676 100 171" for 3 s. Even without sound, viewers know the offer and how to respond.',
    mistakes: [
      "Text disappearing too quickly.",
      "Too many fonts and colours.",
      "Text placed where TikTok/Instagram buttons cover it.",
    ],
    practice: [
      "Create a hook, 3 step labels and a CTA with one consistent style.",
      "Make a lower third with a name and role.",
      "Test readability by watching on your phone at arm's length.",
    ],
  }),
  "cc-audio": deep({
    about: [
      "Audio has three layers: dialogue (voices), music, and sound effects (whoosh, clicks, ambient sound). Dialogue is most important and must be clear; music supports mood; effects add polish and emphasis.",
      "Volume levels: aim for speech that is clearly louder than music. In CapCut, keep music around 10–30% under speech and 60–100% when it plays alone. Use fade in/out on music and sound effects to avoid sudden clicks.",
      'Licensing: CapCut\'s library is licensed for CapCut usage and TikTok, but commercial and other-platform use may need checking (look for "commercial use" labels). Never rip songs from YouTube or radio for client videos.',
    ],
    steps: [
      "Tap Audio → Sounds; search by mood (upbeat, calm, corporate).",
      "Tap + to add the track; trim it to the video length.",
      "Set volume and add fade in (0.5 s) and fade out (1 s).",
      "Use Beats/Match cut to mark beats and line up cuts.",
      "Add sound effects for transitions and key moments sparingly.",
      "Listen with headphones and on the phone speaker.",
    ],
    example:
      "A promo uses Afro Pop Upbeat at 100% for the first 3 seconds, then lowers it to 25% when the voice-over starts, and raises it again for the logo ending. Cuts land on the beat markers, which makes the video feel energetic.",
    mistakes: [
      "Music louder than voice.",
      "Abrupt music endings.",
      "Copyrighted songs on client adverts.",
      "Never checking audio on headphones.",
    ],
    practice: [
      "Add music to a 15-second video and cut 4 times on the beat.",
      "Make the same video with calm and with upbeat music and compare.",
      "Add 2 sound effects at key moments.",
    ],
  }),
  "cc-export": deep({
    about: [
      "Export (render) turns your project into a single video file. Settings: resolution, frame rate, bitrate/quality, and codec (CapCut uses H.264 by default; HEVC/H.265 gives smaller files but is less compatible).",
      "Platforms recompress uploads. Exporting at the platform's preferred settings gives them good material and reduces quality loss. Uploading a 4K file to WhatsApp status brings no benefit because WhatsApp compresses it heavily.",
      "Keep a master export at the highest reasonable quality for archiving and client delivery, and smaller versions for specific platforms.",
    ],
    table: [
      ["Destination", "Resolution", "Frame rate", "Notes"],
      ["TikTok / Reels / Shorts", "1080p", "30 (or 60)", "9:16"],
      ["YouTube", "1080p / 4K", "As filmed", "16:9"],
      ["WhatsApp status", "720p–1080p", "30", "Max length ~60 s per status"],
      ["Client master", "Highest available", "As filmed", "Keep for archive"],
    ],
    steps: [
      "Tap the resolution indicator (mobile) or Export (desktop).",
      "Choose resolution and frame rate.",
      "Keep Smart HDR off unless filmed in HDR.",
      "Export and wait; keep the app open.",
      "Play the exported file from the gallery and check sound, text and ending.",
    ],
    example:
      "For a YouTube client the editor exports a 4K/25 fps master for the archive and a 1080p version for quick review on phones. For Instagram, a separate 9:16 1080p/30 fps version is exported from a duplicate project.",
    mistakes: [
      "Exporting at a different frame rate from the footage.",
      "Locking the phone during export, which can fail on some devices.",
      "Not watching the final file before sending.",
    ],
    practice: [
      "Export a video at 720p, 1080p and 4K; compare file sizes.",
      "Upload to WhatsApp status and compare quality.",
      "Create a naming system: Project_Platform_Resolution_vX.",
    ],
  }),
  "cc-transitions": deep({
    about: [
      "A cut is an instant change from one shot to another. It is the most used transition because it is invisible when done well. Other transitions draw attention to the change and should have a reason: passing time, changing location, revealing, or matching music energy.",
      'Popular transition types: cross dissolve/mix (soft blend), fade to/from black (beginnings, endings, big time jumps), slide/swipe/push (energetic, social media), zoom/spin (dramatic, trend content), and "in-camera" transitions where the movement itself hides the cut (covering the lens with a hand).',
      "Transitions take time from both clips, so the total duration can change slightly. Keep them short (0.2–0.5 s) unless the mood is slow.",
    ],
    steps: [
      "Tap the small white square between two clips.",
      "Choose a transition category and style.",
      "Set the duration (try 0.3 s).",
      "Apply to all only if every change needs the same effect.",
      "Watch the sequence and remove any transition without a purpose.",
    ],
    example:
      "A day-in-the-life video uses cuts within each scene and a quick slide transition between morning, afternoon and evening sections. The transitions mark time passing; inside each section, plain cuts keep the pace.",
    mistakes: [
      "A different flashy transition on every cut.",
      "Long transitions that slow the video.",
      "Using Apply to all without checking each change.",
    ],
    practice: [
      "Make two versions: only cuts vs transitions everywhere; compare.",
      "Film an in-camera transition by covering the lens.",
      "Use fade from black at the start and fade to black at the end.",
    ],
  }),
  "cc-speed": deep({
    about: [
      "Speed changes stretch or compress time. Normal speed control applies one speed to the whole clip. Curve (speed ramp) changes speed within the clip using presets (Montage, Hero, Bullet, Jump cut) or custom points.",
      "Slow motion needs extra frames. If you film at 60 fps and play at 30 fps-equivalent (0.5×), every frame is still unique and motion stays smooth. If you slow down 30 fps footage, CapCut must repeat or invent frames (Smooth slow-mo / optical flow), which can look odd.",
      "Fast motion is perfect for processes: assembling, cooking, cleaning, building a circuit. A 2-minute process at 8× becomes 15 seconds while still showing every step.",
    ],
    table: [
      ["Original", "Speed", "New length"],
      ["10 s", "2×", "5 s"],
      ["8 s", "0.5×", "16 s"],
      ["60 s", "4×", "15 s"],
      ["3 s", "0.25×", "12 s"],
    ],
    steps: [
      "Select the clip and tap Speed → Normal.",
      "Drag the slider (e.g. 2× for fast, 0.5× for slow).",
      "Turn on Smooth slow-mo for slowed clips if available.",
      "Mute the clip audio if voices sound strange, or replace with music.",
      "For ramps: Speed → Curve and choose a preset or edit points.",
    ],
    example:
      "In a soldering tutorial, setting up tools runs at 4×, the soldering moment plays at normal speed with a close-up, and a drop of water on the board (filmed at 60 fps) plays at 0.5× for drama.",
    mistakes: [
      "Slowing 30 fps footage too much (choppy).",
      "Speeding up talking parts so voices sound like cartoons.",
      "Overusing speed ramps on every clip.",
    ],
    practice: [
      "Film a 1-minute task and compress it to 10 s.",
      "Film a splash at 60 fps and make it 0.5×.",
      "Try two Curve presets on the same clip.",
    ],
  }),
  "cc-captions": deep({
    about: [
      "Auto captions use speech recognition to turn spoken words into timed text clips. CapCut supports many languages including English and, depending on version, Swahili. Accuracy depends on clear audio, accents, background noise and unusual words.",
      "Caption style should prioritise readability: bold sans-serif, high contrast (white with black outline or box), placed in the lower-middle area above platform buttons, 1–2 lines with 4–8 words each.",
      "Trend styles (highlighting the current word in colour, pop animations) increase engagement but must not reduce readability. Keep one style per video.",
    ],
    steps: [
      "Text → Auto captions; choose the spoken language.",
      "Generate and wait for processing.",
      "Tap Edit/Batch edit to read every caption.",
      "Correct names, numbers, technical words and punctuation.",
      "Split long captions into shorter lines.",
      "Apply one style to all and position above the bottom safe zone.",
    ],
    example:
      'Auto captions write "Ardino you know" instead of "Arduino Uno" and "0676 1 0 0" for the phone number. The editor fixes these in batch edit and adds a yellow highlight on key words like "FREE".',
    mistakes: [
      "Posting uncorrected captions.",
      "Captions covering the speaker's face or important visuals.",
      "Captions too small or too long.",
    ],
    practice: [
      "Record 30 s of speech and generate captions; count the errors.",
      "Create a caption style template and reuse it.",
      "Caption a video in both English and Swahili.",
    ],
  }),
  "cc-voice": deep({
    about: [
      "A voice-over (narration) explains what viewers see. Script it in short sentences, speak a little slower than normal, and smile while speaking; listeners can hear it.",
      "Microphone placement matters more than the microphone itself. Keep the phone or mic 15–20 cm away, slightly off-axis to reduce breath noise. Soft furnishings (curtains, bed, clothes in a wardrobe) reduce echo. Turn off fans and close windows.",
      "CapCut audio tools: Noise reduction removes steady background hiss; Normalize loudness evens volume; Voice effects/filters change character (use rarely); Enhance voice (on some versions) improves clarity. Auto-ducking lowers music under speech.",
    ],
    steps: [
      "Write a script that matches the video timing.",
      "Record in a quiet, soft room (or use Audio → Voiceover).",
      "Place the voice clip, trim pauses and mistakes.",
      "Apply noise reduction and normalize loudness.",
      "Add music and lower it under the voice (ducking).",
      "Listen on headphones and phone speaker.",
    ],
    example:
      "A student records narration in her wardrobe with clothes around her phone. The echo disappears. In CapCut she applies noise reduction, then lowers the music to 20% under her voice. The final video sounds almost studio quality.",
    mistakes: [
      "Recording in a tiled bathroom or empty room (echo).",
      "Speaking too fast.",
      "Strong voice effects that make speech hard to understand.",
    ],
    practice: [
      "Record the same sentence in three rooms and compare.",
      "Write a 20-second script and record a voice-over for a product video.",
      "Apply noise reduction and compare before/after.",
    ],
  }),
  "cc-adjust": deep({
    about: [
      "Adjust gives manual control: Brightness/Exposure, Contrast, Saturation, Vibrance, Sharpen, Highlights, Shadows, Temperature, Tint, Fade, Vignette and HSL (hue, saturation and lightness per colour). Filters are preset combinations; effects add motion or stylised looks.",
      "Correct first: make the image look natural and consistent. Then style: apply a filter or grade to give mood. Styling uncorrected footage amplifies problems.",
      "Apply settings to all clips for consistency (Apply to all), or use an adjustment layer on desktop that affects all clips beneath it.",
    ],
    table: [
      ["Problem", "Fix"],
      ["Too dark", "Exposure/Brightness +, Shadows +"],
      ["Sky blown out", "Highlights −"],
      ["Blue cast (fluorescent/shade)", "Temperature + (warmer)"],
      ["Orange cast (bulbs)", "Temperature − (cooler)"],
      ["Green cast", "Tint toward magenta"],
      ["Flat/grey", "Contrast +, Vibrance +"],
    ],
    steps: [
      "Pick the best-exposed clip as reference.",
      "Fix exposure and white balance on each clip to match it.",
      "Add gentle contrast and vibrance.",
      "Apply one filter at 30–60% to all clips.",
      "Add effects only where they serve the story.",
    ],
    example:
      "A shop video has clips filmed under fluorescent tubes (blue-green) and by the door (warm). The editor warms the indoor clips and adds a little magenta tint until both look similar, then applies a soft warm filter at 40% to the whole video.",
    mistakes: [
      "Filters at 100% on every clip.",
      "Oversharpening, creating halos.",
      "Inconsistent colour between clips.",
    ],
    practice: [
      "Correct three clips filmed in different light so they match.",
      "Apply three filters at 40% and choose one for your brand.",
      "Use HSL to make greens richer without affecting skin.",
    ],
  }),
  "cc-keyframes": deep({
    about: [
      "Keyframes are the basis of all animation in video editing. A keyframe records the value of a property at a point in time. With two or more keyframes, the editor interpolates values between them, creating smooth motion.",
      "Properties you can keyframe in CapCut: position, scale, rotation, opacity, volume, mask position, filter strength and more (depending on version). On desktop, each property has its own keyframe diamond in the properties panel.",
      "Easing (graph) changes motion from mechanical to natural: ease-in starts slowly, ease-out ends slowly. CapCut offers curve presets for keyframes on newer versions.",
    ],
    steps: [
      "Select the clip and move the playhead to where motion starts.",
      "Tap the keyframe (diamond) icon.",
      "Move the playhead to where motion ends.",
      "Change the property (pinch to scale, drag to move); a keyframe is added automatically.",
      "Add more keyframes for complex paths.",
      "Play back and adjust timing by moving keyframes.",
    ],
    example:
      "For a product photo video, each photo zooms slowly from 100% to 110% over 3 seconds (Ken Burns effect). For a voice section, the music volume keyframes from 80% to 20% over half a second, then back up when the speaking ends.",
    mistakes: [
      "Forgetting the first keyframe, so the property changes for the whole clip.",
      "Movements too fast or jerky.",
      "Too many keyframes, creating shaky motion.",
    ],
    practice: [
      "Make a 4-photo slideshow with slow zooms.",
      "Animate a logo sliding in and fading out.",
      "Keyframe music volume to duck under a voice manually.",
    ],
  }),
  "cc-overlay": deep({
    about: [
      "Overlays are clips on tracks above the main video. They let you show two things at once: a reaction in the corner, a screen recording with the presenter, a logo watermark, or a product image floating over a background.",
      "Chroma key removes a colour. It works best with an evenly lit, wrinkle-free green or blue background, and the subject standing a metre or more away to avoid green reflections. Adjust Intensity and Shadow sliders until edges are clean.",
      "Masks show only part of a clip: linear (split screen), mirror (band), circle, rectangle, heart, star. Feather softens mask edges. Remove background (AI) cuts out people automatically, useful when no green screen is available.",
    ],
    steps: [
      "Tap Overlay → Add overlay and choose a clip or image.",
      "Resize and position it in the frame.",
      "For green screen: select overlay → Chroma key → pick colour → adjust intensity/shadow.",
      "For split screen: select overlay → Mask → Linear; rotate and position.",
      "Set blend mode (e.g. Screen for light leaks) if needed.",
      "Adjust overlay duration to match the main clip.",
    ],
    example:
      "A tutorial shows a screen recording of Arduino code as the main video and the presenter in a circle mask in the bottom-left corner. For the intro, the presenter stands in front of a green cloth and appears in front of a picture of the workshop using chroma key.",
    mistakes: [
      "Unevenly lit green screens with shadows.",
      "Overlays covering important parts of the main video.",
      "Hard mask edges where feathering looks better.",
    ],
    practice: [
      "Make a picture-in-picture video with a circle mask.",
      "Create a before/after split screen.",
      "Try Remove background on a video of yourself.",
    ],
  }),
  "cc-reformat": deep({
    about: [
      "Repurposing means turning one piece of content into several formats. A 10-minute YouTube tutorial can become 3 Reels, 5 short tips, a square feed post and a WhatsApp status. This saves filming time and reaches different audiences.",
      "Reframing is the main work: changing the ratio crops the image, so you must reposition clips, keyframe moving subjects, and move text and graphics into the new safe areas. CapCut's auto reframe can help but always check.",
      "CapCut templates (Templates tab) are pre-built edits with timing, effects and music. You replace the media with your own. They are fast for trends but less unique; customise text and colours to fit your brand.",
    ],
    steps: [
      "Finish and export the master version.",
      "Duplicate the project.",
      "Change the ratio in the duplicate.",
      "Reposition each clip; keyframe where needed.",
      "Move text into the new safe area; resize as needed.",
      "Shorten for platform length and export.",
    ],
    example:
      "A 16:9 product review (5 min) is duplicated three times: a 9:16 30-second highlight for TikTok, a 1:1 20-second version for Facebook feed, and a 9:16 15-second WhatsApp status with the price and contact.",
    mistakes: [
      "Changing the ratio of the original project and losing the master.",
      "Text cut off after reframing.",
      "Uploading long horizontal videos to Reels.",
    ],
    practice: [
      "Repurpose one video into three formats.",
      "Use a CapCut template and customise it with your brand.",
      "Compare engagement of two formats of the same content.",
    ],
  }),
  "cc-structure": deep({
    about: [
      "Retention (how long people keep watching) decides how widely platforms show your video. The first 1–3 seconds determine most of it. Hooks work by creating curiosity, showing a result, promising value or creating emotion.",
      'Hook types: result first ("From broken to brand new in 30 seconds"), question ("Why does your phone charge slowly?"), bold statement ("Stop buying cheap chargers"), pattern interrupt (unexpected visual), or direct address ("If you sell phones, watch this").',
      "Value must deliver on the hook quickly. End with a single call to action and, for loops, an ending that connects smoothly to the start so viewers watch again.",
    ],
    steps: [
      "Write the hook in one line.",
      "Put the best visual moment in the first 2 seconds.",
      "Remove introductions and greetings.",
      "Show steps or proof quickly (1–3 s each).",
      "End with one clear CTA.",
      "Check the total length matches the platform's sweet spot (often 15–45 s).",
    ],
    example:
      'A battery replacement video originally starts with 6 seconds of "Hi guys, today…". The edit starts with the phone turning on (result), then shows the two steps, then "Follow for more repair tips". It drops from 17 to 11 seconds and holds viewers better.',
    mistakes: [
      "Slow intros and logos at the start.",
      "Hooks that promise something the video doesn't deliver.",
      "Multiple CTAs (follow, like, share, comment, visit) at once.",
    ],
    practice: [
      "Write 5 different hooks for the same video.",
      "Re-edit one of your videos to show the result first.",
      "Make a looping video where the end leads into the start.",
    ],
  }),
  "cc-reel": deep({
    about: [
      "A product Reel combines everything: shot selection, tight trimming, story order, readable text, music, captions and correct export. Plan before filming: write a shot list so you capture everything needed.",
      "Shot list for a product: hero shot (product looking its best), detail close-ups, product in use, problem it solves, happy customer or result, price/offer card, and logo/contact. Film each 5–10 seconds so you have options.",
      'Information customers need: what it is, why it\'s useful, price, where/how to buy. Comments asking "bei gani?" (how much?) mean the video missed key information.',
    ],
    steps: [
      "Write a shot list and film all shots in good light.",
      "Rough cut: place shots in story order.",
      "Fine cut: trim to 1–3 s each, cut on beats.",
      "Add hook text, price text and CTA.",
      "Add music (low if voice-over), captions if speech.",
      "Export 1080p 30 fps 9:16 and post with a clear caption.",
    ],
    example:
      'A solar lamp Reel: lamp turning on at night (hook), unboxing, panel in sun, family reading by the light, price "Only 45,000 TSh", and logo with WhatsApp number. Total 27 seconds, music at 25%, captions on the voice-over.',
    mistakes: [
      "No price or contact.",
      'Blurry or dark shots kept because "we need them".',
      "Overlong videos for simple products.",
    ],
    practice: [
      "Create a full product Reel from a shot list.",
      "Post it and note views, comments and messages after 48 hours.",
      "Make a second version with a different hook and compare.",
    ],
  }),
  "cc-youtube": deep({
    about: [
      "YouTube viewers expect more depth and clear structure. Long videos still need pacing: remove pauses, cut filler words, and change the visual every few seconds using B-roll, zooms, graphics or screen recordings.",
      "A typical tutorial structure: hook (what you'll learn, 10–20 s), intro (brief, 10 s), sections with titles, recap, and end screen. Chapters (timestamps) help viewers jump and improve search visibility.",
      "Thumbnails and titles bring the clicks; the edit keeps viewers. Design the thumbnail separately (1280 × 720) with a face or result and 3–4 large words.",
    ],
    steps: [
      "Remove pauses and mistakes from the talking footage (jump cuts).",
      "Add B-roll over cuts and to illustrate points.",
      "Add section titles and lower thirds.",
      "Add subtle background music under talking (10–15%).",
      "Add the end screen area (last 5–20 s).",
      "Export 1080p/4K and write chapters in the description.",
    ],
    example:
      "A 15-minute Arduino tutorial is cut to 9 minutes by removing pauses. Each section (Tools, Wiring, Code, Testing) starts with a title card. The description lists chapters: 00:00 Intro, 00:40 Tools, 02:10 Wiring, 05:30 Code, 08:00 Testing.",
    mistakes: [
      "Long intros before any value.",
      "Static talking head for minutes without B-roll.",
      "Music too loud under speech.",
    ],
    practice: [
      "Edit a 5-minute tutorial with jump cuts and B-roll.",
      "Write chapter timestamps for it.",
      "Design a matching thumbnail.",
    ],
  }),
  "cc-pacing": deep({
    about: [
      "Pacing is the speed at which information and shots change. It should match the emotion and the audience. Ads and trends: fast. Tutorials: steady, giving time to understand. Emotional stories: slower with longer shots and music swells.",
      "Split edits (J and L cuts) separate where the audio and video cut. They make conversations and transitions feel natural because in real life we often hear something before we see it, or keep listening while looking elsewhere.",
      "In CapCut, create split edits by detaching audio (select clip → Extract audio) and trimming the audio and video clips to different points.",
    ],
    steps: [
      "Select a clip and Extract audio.",
      "For a J-cut: extend the next clip's audio earlier, under the end of the previous clip.",
      "For an L-cut: extend the current audio past the cut, under the next clip.",
      "For jump cuts: split and remove pauses within one talking shot.",
      "Watch the whole sequence to judge rhythm.",
    ],
    example:
      "An interview with a fundi: his voice continues (L-cut) while the video shows his hands repairing a radio, then the sound of the market starts (J-cut) before the cut to the market scene. The film feels smooth and professional.",
    mistakes: [
      "Same pace throughout the video.",
      "Jump cuts so many that the speaker looks glitchy.",
      "Audio cutting abruptly with every video cut.",
    ],
    practice: [
      "Create one J-cut and one L-cut in an interview.",
      "Edit the same scene with fast and slow pacing.",
      "Try a match cut using two similar movements.",
    ],
  }),
  "cc-colour": deep({
    about: [
      "Colour correction makes footage technically right: correct exposure, neutral whites, natural skin, and consistency across clips. Colour grading adds creative style: warm and nostalgic, cool and modern, high-contrast dramatic, bright and clean.",
      "Matching is essential when clips come from different cameras, times of day or lighting. Choose a reference clip and adjust others to match, comparing skin tones and white objects.",
      "LUTs (Look-Up Tables) transform colours using a preset. Many free LUTs exist; apply them after correction and at reduced intensity. On mobile, filters work similarly to LUTs.",
    ],
    table: [
      ["Look", "How"],
      ["Warm nostalgic", "Warmer temperature, lower contrast, slight fade"],
      ["Teal & orange", "Cool shadows, warm skin tones"],
      ["Clean bright (brand)", "Higher exposure, low saturation, neutral whites"],
      ["Moody", "Lower exposure, more contrast, desaturated"],
    ],
    steps: [
      "Correct exposure on every clip.",
      "Correct white balance using something white in the shot.",
      "Match all clips to a reference.",
      "Apply the grade (filter/LUT) to everything at once.",
      "Check skin tones and adjust HSL for orange if needed.",
      "Compare on two different screens.",
    ],
    example:
      'A brand decides all its videos use a "clean bright" look: slightly raised exposure, soft contrast and neutral whites. Saved as a preset, the look makes every video recognisably theirs.',
    mistakes: [
      "Grading before correcting.",
      "Unnatural skin tones.",
      "Different looks in every video of a brand.",
    ],
    practice: [
      "Match three clips from different lighting.",
      "Create a personal preset and apply it to two projects.",
      "Make the same scene in two different grades.",
    ],
  }),
  "cc-filesize": deep({
    about: [
      "Bitrate is the amount of data per second of video, measured in Mbps (megabits per second). Higher bitrate means more detail and bigger files. Resolution and frame rate increase the bitrate needed for good quality.",
      "File size in megabytes ≈ bitrate (Mbps) × duration (seconds) ÷ 8 (because 8 bits = 1 byte). Audio adds a small amount. This formula helps you predict whether a video will fit a platform's limit or a client's internet connection.",
      "Codecs compress video. H.264 is compatible everywhere. H.265 (HEVC) makes files about 30–50% smaller at the same quality but some older devices and browsers can't play it.",
    ],
    steps: [
      "Check the destination's file size or length limit.",
      "Calculate the maximum bitrate: limit (MB) × 8 ÷ seconds.",
      "Choose resolution/frame rate that looks good within that bitrate.",
      "Export and check the actual file size.",
      "If too big, lower resolution or bitrate, or shorten.",
    ],
    example:
      "A client needs a 90-second video under 64 MB for email. 64 × 8 ÷ 90 ≈ 5.7 Mbps. The editor exports 720p at about 5 Mbps, which looks good on phones, giving a 56 MB file.",
    mistakes: [
      "Sending huge 4K files to clients on mobile data.",
      "Using HEVC for clients with old computers.",
      "Over-compressing so text becomes blocky.",
    ],
    practice: [
      "Calculate sizes for 30, 60 and 120 s at 8 Mbps.",
      "Export the same video at two bitrates and compare quality.",
      "Send a video on WhatsApp as media and as a document; compare quality.",
    ],
  }),
  "cc-rights": deep({
    about: [
      "Copyright applies to music, video clips, images and fonts. Platforms use automated systems (like YouTube Content ID) to detect copyrighted music and may mute, block or demonetise videos, or send strikes that can lead to channel removal.",
      "Licensed music sources: YouTube Audio Library (free for YouTube), CapCut and TikTok commercial sound libraries, royalty-free subscriptions (Epidemic Sound, Artlist), and local artists who give written permission. Read whether a licence covers paid adverts.",
      "People's rights: get consent to film and publish people, especially in adverts and especially children. Avoid filming in places where it is prohibited. For brands, do not imply endorsement by people who haven't agreed.",
    ],
    steps: [
      "Use music from licensed sources only.",
      "Keep a record of the track name, source and licence.",
      "Get written consent from people featured in commercial videos.",
      "Avoid TV, film and sports broadcast clips.",
      "If you receive a claim, check the licence and dispute only if you have the right.",
    ],
    example:
      "A client asks for a trending Bongo Flava hit in their advert. The editor contacts the artist's management for a licence; the fee is too high, so they use a similar-mood royalty-free track from a commercial library instead. The ad runs without being blocked.",
    mistakes: [
      "Believing that short clips (under 10 seconds) are always allowed.",
      'Writing "credit to the owner" instead of getting permission.',
      "Using customers' faces in ads without consent.",
    ],
    practice: [
      "Find 3 tracks in the YouTube Audio Library suitable for a promo.",
      "Create a simple consent form for people in videos.",
      "Start a music licence log.",
    ],
  }),
  "cc-business": deep({
    about: [
      "Clients for video editors include small businesses (product Reels), churches (sermon highlights), event organisers (weddings, graduations), schools (promos), content creators (YouTube editing) and NGOs (impact stories). Each has different budgets and expectations.",
      "Workflow: brief → footage handover → rough cut → feedback → final cut → delivery → archive. Use a shared Google Drive folder with subfolders (Raw, Music, Graphics, Exports). Name versions clearly (v1, v2, FINAL).",
      "Protect your work: watermarked previews or low-resolution previews, deposit before starting, maximum revisions in writing, and final delivery after payment. Back up projects for at least 30 days in case the client needs changes.",
    ],
    table: [
      ["Service", "Typical scope", "Example price (TSh)"],
      ["Product Reel", "15–30 s, music, text", "30,000–80,000"],
      ["Event highlight", "2–4 min from a full day", "150,000–400,000"],
      ["YouTube episode", "10–20 min edit", "50,000–150,000"],
      ["Monthly Reels", "4–8 Reels", "150,000–400,000"],
    ],
    steps: [
      "Define your services and packages.",
      "Create a showreel of 30–60 s with your best work.",
      "Use a brief and agree scope, price, timeline and revisions.",
      "Share a preview link; collect timestamped feedback.",
      "Deliver final files after payment and ask for a testimonial.",
    ],
    example:
      'An editor offers churches a "Sunday highlights" package: four 60-second Reels per month for TSh 162,000 (with a 3-month discount). Footage is uploaded to Drive on Sunday night, drafts are shared Tuesday, finals delivered Wednesday.',
    mistakes: [
      "Delivering full-quality files before payment.",
      "Unclear revision limits.",
      "Losing client footage by not backing up.",
    ],
    practice: [
      "Make a 45-second showreel.",
      "Write three packages with prices.",
      "Set up a Drive folder template for client projects.",
    ],
  }),
};
