import { deep } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "ph-camera": deep({
    about: [
      "A camera captures light through a lens onto a sensor. Bigger sensors collect more light and give cleaner images, especially in low light. Phone sensors are small, so phones rely on computational photography: they take several frames and combine them, reduce noise, brighten shadows and sharpen details automatically.",
      "Each lens has a focal length. The main (1×) camera is usually equivalent to about 24–26 mm on a traditional camera; ultra-wide (0.5×) about 13–16 mm; telephoto (2×–5×) about 48–120 mm. Wide lenses show more and exaggerate distance; telephoto lenses show less and compress distance, making backgrounds look closer.",
      "Optical zoom switches to a real telephoto lens. Digital zoom crops the image, throwing away pixels. Many phones show both on one slider; watch for the switch points (e.g. 2×, 3×) where quality is best.",
    ],
    table: [
      ["Setting", "Recommended"],
      ["Resolution", "Highest (e.g. 12 MP or 48/50 MP mode in good light)"],
      ["Aspect ratio", "4:3 (full sensor); crop later"],
      ["Grid", "On"],
      ["Location tags", "Off for privacy unless needed"],
      ["HDR", "Auto"],
    ],
    steps: [
      "Open camera settings and set resolution to the highest normal option.",
      "Turn on the grid.",
      "Find each lens (0.5×, 1×, 2×+) and take the same photo with each.",
      "Find Pro/Manual mode and look at its controls.",
      "Clean the lens.",
    ],
    example:
      "Standing in the same spot in a market, a student takes three photos: 0.5× shows the whole street, 1× shows a vendor's stall, 3× shows the fruits in detail. She realises she can tell a story with one lens change instead of walking around.",
    mistakes: [
      "Using 10× digital zoom and getting blurry photos.",
      "Leaving the phone in 16:9 mode, losing sensor area.",
      "Never cleaning the lens.",
    ],
    practice: [
      "Photograph one scene with every lens and compare.",
      "Find your phone's optical zoom levels.",
      "Set up your camera with the recommended settings.",
    ],
  }),
  "ph-steady": deep({
    about: [
      "Blur comes from two sources: camera shake (the whole photo is soft) and subject motion (the moving subject is soft, the background sharp). Camera shake gets worse with slow shutter speeds, telephoto lenses and low light.",
      'Phones have stabilisation (OIS = optical, EIS = electronic), which helps a lot, but your technique still matters. The goal is a stable "tripod" made by your body: two hands, elbows tucked, feet apart, and leaning against something solid.',
      "Accessories are cheap and effective: a small tripod with a phone clamp (TSh 15,000–40,000), a Bluetooth remote, or a gorilla-pod that wraps around poles. For product and night photos they make the biggest difference.",
    ],
    steps: [
      "Stand with feet shoulder-width apart.",
      "Hold the phone with both hands, elbows against your chest.",
      "Lean on a wall, table or pole if possible.",
      "Tap to focus, then press the volume button gently.",
      "For still scenes, use the 3 s timer or a remote.",
      "Take several shots and choose the sharpest.",
    ],
    example:
      "In a dim restaurant, handheld photos of a dish are blurry. Resting the phone on a glass on the table and using the 3-second timer gives a sharp photo with no flash.",
    mistakes: [
      "One-handed shooting while walking.",
      "Tapping the shutter hard, moving the phone.",
      "Using telephoto in low light without support.",
    ],
    practice: [
      "Take 10 indoor photos handheld vs braced; compare sharpness at 100% zoom.",
      "Build a tripod from books for a product shot.",
      "Practise the volume-button shutter and timer.",
    ],
  }),
  "ph-focus": deep({
    about: [
      "Autofocus guesses what is important, usually faces or the centre. When it guesses wrong (a fence in front of a subject, a product on a busy table), tapping tells it exactly where to focus.",
      "Exposure is linked to focus on most phones: tapping also sets brightness for that point. If you tap a dark object, the photo brightens; tap a bright window and the photo darkens. Use the brightness slider (sun icon) to fine-tune after tapping.",
      "AE/AF lock keeps focus and exposure fixed so you can recompose without the phone changing settings. It's essential for product photos, panoramas and consistent photo series.",
    ],
    steps: [
      "Frame your shot.",
      "Tap the most important point (eyes, product label).",
      "Slide the brightness control up or down.",
      "Long-press to lock (AE/AF LOCK appears).",
      "Recompose if needed and shoot.",
      "Tap elsewhere to unlock.",
    ],
    example:
      "A seller photographs a white phone case on a white table. The auto exposure makes it grey. She taps the case, slides brightness up until the white looks white, locks AE/AF and takes all angles with consistent brightness.",
    mistakes: [
      "Letting the camera focus on the background.",
      "Forgetting to unlock AE/AF for the next scene.",
      "Overexposing so white details disappear.",
    ],
    practice: [
      "Photograph a person in front of a window with and without exposure adjustment.",
      "Use AE/AF lock to take 5 consistent product photos.",
      "Focus on near and far objects to see depth.",
    ],
  }),
  "ph-thirds": deep({
    about: [
      "The rule of thirds divides the frame into a 3 × 3 grid. Placing the subject on a line or intersection creates balance with space around it, which feels more natural and dynamic than centring. It is a guideline, not a law.",
      "Horizons: place them on the lower third to emphasise sky (sunsets, clouds) or the upper third to emphasise land or water. Avoid cutting the frame exactly in half unless you want symmetry (reflections).",
      "Look space and lead room: leave more space in front of a person's gaze or a moving object's direction. Space behind feels like the subject is leaving the frame.",
    ],
    steps: [
      "Turn on the grid.",
      "Identify the main subject.",
      "Place it on an intersection; eyes on the upper third line for portraits.",
      "Place horizons on a third line and keep them straight.",
      "Leave space in the direction of movement or gaze.",
    ],
    example:
      'A photo of a fishing boat at sunset: the horizon sits on the lower third, the boat on the right third intersection facing left, giving it space to "sail" into. The result feels balanced and calm.',
    mistakes: [
      "Tilted horizons.",
      "Subject always dead centre with no reason.",
      "Cutting off feet or tops of heads awkwardly.",
    ],
    practice: [
      "Take 10 photos using all four intersections.",
      "Photograph the same horizon on lower third, middle and upper third.",
      "Find one scene where centring works better (symmetry).",
    ],
  }),
  "ph-composition": deep({
    about: [
      "Composition is the arrangement of everything in the frame. Strong photos usually have one clear subject, a clean background and a structure that guides the eye.",
      "Point of view changes everything: shoot from low (children, products, buildings look impressive), high (food, flat lays, crowds), or eye level (natural, personal). Moving your feet is the best composition tool.",
      "Simplify: remove distractions from the frame (move a bin, change angle, step closer). Check the background behind people for poles or branches appearing to grow from their heads.",
    ],
    table: [
      ["Technique", "Easy local example"],
      ["Leading lines", "Railway, road, fence, market rows"],
      ["Framing", "Doorways, windows, arches, bajaji windows"],
      ["Symmetry", "Mosque or church fronts, reflections in water"],
      ["Patterns", "Kanga fabrics, fruit piles, tiles"],
      ["Negative space", "Kite in sky, boat on calm sea"],
    ],
    steps: [
      "Find the subject.",
      "Walk around it to find the best angle.",
      "Choose a technique (lines, frame, symmetry).",
      "Clean the background and edges.",
      "Take several variations.",
    ],
    example:
      "At the Dar es Salaam ferry, a photographer frames a passenger through the boat's round window (framing), with the city skyline behind. Taken from a low angle, the image feels like a story rather than a snapshot.",
    mistakes: [
      "Taking every photo from standing eye height.",
      "Busy backgrounds behind people.",
      "Including too many subjects.",
    ],
    practice: [
      "Shoot one subject from 10 different angles.",
      "Find and photograph each technique in your area.",
      "Make a photo where you removed something from the background first.",
    ],
  }),
  "ph-light": deep({
    about: [
      "Light has quality (hard or soft), direction (front, side, back, top) and colour (warm or cool). Hard light comes from a small or distant source (sun, bare bulb) and creates sharp shadows. Soft light comes from a large source (cloudy sky, window, shade) and wraps around subjects gently.",
      "Direction shapes the subject. Front light flattens; side light shows texture and shape; back light creates outlines and silhouettes; top light (midday) creates dark eye sockets on faces.",
      "Near the equator, the sun climbs fast and becomes harsh by about 9:00 and stays harsh until about 16:00. Golden hour is short. Shade and window light are your best friends during the day.",
    ],
    table: [
      ["Situation", "What to do"],
      ["Midday portrait", "Move into open shade (under a tree/veranda)"],
      ["Product indoors", "Place by a window, white card opposite"],
      ["Backlit face", "Use exposure slider up or reflector/fill flash"],
      ["Sunset", "Expose for the sky for silhouettes"],
    ],
    steps: [
      "Notice where the light comes from before shooting.",
      "Move the subject or yourself to use side or soft light.",
      "Use shade or a window for people and products.",
      "Use a white surface as a reflector.",
      "Shoot landscapes in early morning or late afternoon.",
    ],
    example:
      "A portrait at 13:00 in full sun shows squinting and dark eye shadows. Moving three steps into the shade of a building makes the light soft; the face is evenly lit and the background stays bright.",
    mistakes: [
      "Shooting people at noon in direct sun.",
      "Placing people in front of bright windows without adjusting.",
      "Ignoring light direction completely.",
    ],
    practice: [
      "Photograph a friend in sun, shade and by a window.",
      "Photograph an object with front, side and back light.",
      "Do a golden hour photo walk.",
    ],
  }),
  "ph-lenses": deep({
    about: [
      "Perspective depends on distance. When you are very close to a face, the nose is much closer than the ears, so it looks larger. Stepping back and zooming in (2× or 3×) makes distances more equal and faces look natural. This is why professional portrait lenses are telephoto.",
      "Telephoto also compresses the background: distant objects look closer and larger, and less of the background appears. This makes busy backgrounds easier to control.",
      "Ultra-wide lenses exaggerate: objects near the edges stretch. Use them for spaces and dramatic angles, but keep people away from the edges of the frame.",
    ],
    steps: [
      "Stand 1.5–3 m from the person.",
      "Switch to 2× or 3× optical.",
      "Hold the phone at their eye level.",
      "Focus on the eyes and adjust exposure.",
      "Leave space above the head and in the direction of the gaze.",
    ],
    example:
      "Graduation photos taken at arm's length with the 1× lens make faces look wide. Retaken at 2.5 m with the 2× lens, faces look natural and the background is simpler, showing only the graduation banner.",
    mistakes: [
      "Selfie-distance portraits with the main lens.",
      "Shooting from below (unflattering for most people).",
      "Ultra-wide group photos with people stretched at the edges.",
    ],
    practice: [
      "Photograph the same face at 0.5 m (1×) and 2 m (2×); compare.",
      "Make a group photo with 0.5× keeping people away from the edges.",
      "Try portraits at eye level, from above and from below.",
    ],
  }),
  "ph-flash": deep({
    about: [
      "Phone flash is a small LED very close to the lens. It lights the subject from the front, producing flat images, harsh shadows behind subjects, shiny skin, red eyes and dark backgrounds. That is why professionals rarely use phone flash.",
      "Night mode combines many exposures taken over 1–5 seconds. It keeps the scene's natural light (street lamps, signs) and reduces noise. Hold still or brace the phone.",
      "Alternatives to flash: move closer to light sources, turn on room lights, use a second phone's torch from the side (diffused through paper or cloth), or a cheap LED video light.",
    ],
    steps: [
      "Set flash to Off.",
      "Look for existing light and move the subject towards it.",
      "Use Night mode for dark scenes and brace the phone.",
      "If needed, light from the side with a torch through tissue paper.",
      "Use fill flash only for backlit subjects in daylight.",
    ],
    example:
      "A food photo at a night market with flash looks flat and greasy. Moving the plate under the vendor's bulb and lighting from the side with a friend's phone torch through a napkin creates soft, appetising light.",
    mistakes: [
      "Flash for distant subjects (it doesn't reach).",
      "Flash through glass (reflections).",
      "Moving during Night mode capture.",
    ],
    practice: [
      "Compare flash vs no flash vs night mode for one scene.",
      "Make a DIY diffuser with tissue paper and a torch.",
      "Use fill flash on a backlit portrait.",
    ],
  }),
  "ph-portrait-mode": deep({
    about: [
      "Portrait mode creates a depth map, estimating how far each part of the image is, using dual cameras, LiDAR or AI. It then blurs distant parts to imitate a large-aperture lens. Results improve when the subject is clearly separated from the background.",
      "Real optical blur (bokeh) depends on aperture, focal length, and distances: wider aperture (smaller f-number), longer lens, closer subject and farther background all increase blur. Phones have small sensors, so real blur is limited except for close-ups.",
      "Many phones let you edit blur strength and focus point after shooting, and add lighting effects (studio, contour, stage). Use subtle settings; heavy blur looks fake.",
    ],
    steps: [
      "Switch to Portrait mode.",
      "Place the subject 1–2.5 m away with the background far behind.",
      'Wait for the "Natural light" or depth indicator.',
      "Focus on the eyes.",
      "Shoot and then adjust blur in the editor (e.g. f/4 instead of f/1.4).",
    ],
    example:
      "A portrait against a wall 30 cm behind the subject shows almost no blur. Moving the subject 4 metres in front of the wall produces a creamy background, and the edges of the hair look natural.",
    mistakes: [
      "Subject standing against the background.",
      "Maximum blur everywhere (fake look).",
      "Glasses and hair edges cut out badly and not checked.",
    ],
    practice: [
      "Take portraits with the background at 0.5 m, 2 m and 5 m.",
      "Adjust blur afterwards to find a natural level.",
      "Use portrait mode for a product with a distant background.",
    ],
  }),
  "ph-triangle": deep({
    about: [
      'Exposure is the total light reaching the sensor. Three settings control it. Shutter speed controls time; aperture controls the size of the opening; ISO controls the sensor\'s amplification. Each doubling or halving is a "stop".',
      "Because they trade off, many combinations give the same brightness: f/2.8 at 1/500 equals f/4 at 1/250 equals f/5.6 at 1/125 (at the same ISO). You choose based on side effects: freeze motion (fast shutter), blur background (wide aperture), clean image (low ISO).",
      "Most phone main cameras have a fixed aperture (e.g. f/1.8). In Pro mode you control ISO and shutter, and exposure compensation (EV). Some phones offer variable aperture. Our simulator lets you practise all three to understand traditional cameras too.",
    ],
    table: [
      ["Shutter", "Aperture", "ISO"],
      [
        "1/1000 ← faster (darker, freezes)",
        "f/16 ← narrower (darker, deep focus)",
        "100 ← lower (darker, clean)",
      ],
      ["1/250", "f/5.6", "400"],
      ["1/60", "f/2.8", "1600"],
      [
        "1/15 → slower (brighter, blur)",
        "f/1.4 → wider (brighter, shallow focus)",
        "6400 → higher (brighter, noisy)",
      ],
    ],
    steps: [
      "Decide the priority (freeze motion, background blur or low noise).",
      "Set that setting first.",
      "Adjust the others to reach correct exposure (meter near 0).",
      "Take a test shot and check the histogram or preview.",
      "Adjust by one stop at a time.",
    ],
    example:
      "In bright shade at f/4, 1/250 s, ISO 100 is correct. To freeze a child jumping, the photographer switches to 1/1000 (2 stops darker) and compensates by raising ISO to 400 (2 stops brighter). The exposure stays the same and the jump is frozen.",
    mistakes: [
      "Changing two settings in the same direction and overexposing.",
      "Raising ISO first instead of using available shutter/aperture range.",
      "Forgetting that stops are doublings, not equal steps.",
    ],
    practice: [
      "Write 5 equivalent exposures for f/4, 1/250, ISO 100.",
      "In Pro mode, shoot one scene at ISO 100, 800 and 3200 with adjusted shutter.",
      "Use the simulator to find correct exposure for every scene.",
    ],
  }),
  "ph-shutter": deep({
    about: [
      "Shutter speed controls how motion appears. Fast shutters freeze action; slow shutters record movement as blur. Both are creative tools: freezing a football kick or showing car lights as streaks at night.",
      "Handheld minimum: as a guide, use at least 1/(focal length) in 35 mm equivalent: about 1/30 for the 1× lens with stabilisation, 1/60–1/125 for telephoto. Subjects moving towards you need faster shutters than subjects moving across.",
      "Long exposure (1/4 s to several seconds) needs a tripod. Some phones have long exposure modes (Live Photo long exposure on iPhone, light painting modes on Android) that simulate this.",
    ],
    table: [
      ["Subject", "Shutter"],
      ["Sprinter, footballer, bird", "1/1000–1/2000"],
      ["Children playing", "1/500"],
      ["Walking people", "1/250"],
      ["Still portrait", "1/60–1/125"],
      ["Panning a bodaboda", "1/30"],
      ["Light trails, waterfall", "1–10 s (tripod)"],
    ],
    steps: [
      "Open Pro/Manual mode and select S (shutter).",
      "Set the speed for the subject.",
      "Adjust ISO to keep exposure correct.",
      "For panning, follow the subject smoothly and press while moving.",
      "Take bursts for action.",
    ],
    example:
      "At a school football match at 16:00, 1/1000 s at ISO 200 freezes the ball at the moment of the kick. For a creative shot, the photographer pans with a running player at 1/30 s: the player is fairly sharp and the crowd becomes streaks.",
    mistakes: [
      "Slow shutter for action in dim light, causing blur.",
      "Stopping the pan when pressing the shutter.",
      "Long exposure handheld.",
    ],
    practice: [
      "Photograph moving traffic at 1/1000, 1/60 and 1/8.",
      "Try 20 panning shots and keep the best.",
      "Make a light-trail photo with a tripod at night.",
    ],
  }),
  "ph-iso": deep({
    about: [
      "ISO amplifies the sensor signal. Higher ISO brightens the photo but also amplifies noise (grain and colour speckles) and reduces detail and dynamic range. Small phone sensors show noise earlier than large cameras.",
      "Phones reduce noise automatically, sometimes making images look smudgy or painted. Night mode avoids high ISO by stacking many lower-ISO frames.",
      "Strategy in low light: first use the widest aperture and the slowest safe shutter speed, then raise ISO only as needed. On a tripod with a still subject, keep ISO low and use a long shutter.",
    ],
    steps: [
      "Set aperture to the widest value.",
      "Set shutter to the slowest safe value (e.g. 1/30 handheld).",
      "Raise ISO until exposure is correct.",
      "If ISO is too high, use support and a slower shutter or Night mode.",
      "Check noise by zooming in.",
    ],
    example:
      "Photographing a lit street at night handheld: f/1.8, 1/30 s needs ISO 400 for correct exposure. The image is fairly clean. Without opening the aperture, ISO 3200 would be needed and the photo would be noisy.",
    mistakes: [
      "Auto ISO jumping to 6400 unnoticed.",
      "Heavy noise reduction in editing that removes all detail.",
      "Not using support for still night scenes.",
    ],
    practice: [
      "Photograph the same dark scene at ISO 200, 800, 3200; zoom in and compare.",
      "Compare Night mode with Pro mode at high ISO.",
      "Make a clean night photo using a tripod at ISO 100.",
    ],
  }),
  "ph-aperture": deep({
    about: [
      "Aperture is the opening in the lens, written as an f-number. Smaller f-numbers mean bigger openings: f/1.8 lets in much more light than f/8. Each full stop (1.4, 2, 2.8, 4, 5.6, 8, 11, 16) halves the light.",
      "Depth of field (DoF) is the zone that looks sharp. Wide apertures give shallow DoF (blurred background), narrow apertures give deep DoF (everything sharp). Distance matters too: close-ups have very shallow DoF even at f/8.",
      "Very narrow apertures (f/16 and beyond) can soften images slightly due to diffraction. Landscapes often use f/8–f/11 for the best balance of sharpness and depth.",
    ],
    steps: [
      "Decide: isolate the subject (wide) or show everything (narrow).",
      "Set aperture (A/Av mode on cameras, or variable-aperture phones).",
      "Adjust shutter and ISO for correct exposure.",
      "Focus at the most important point (for landscapes, about a third into the scene).",
      "Check sharpness at 100% zoom.",
    ],
    example:
      "A landscape from Uluguru mountains at f/8, 1/500, ISO 100 keeps the flowers in front and the hills behind sharp. A portrait at f/2.8 at the same location blurs the hills and makes the person stand out.",
    mistakes: [
      "Using f/1.8 for group photos (some faces blurred).",
      "Using f/22 for no reason (softness, slow shutter).",
      "Focusing at infinity for landscapes with near foreground.",
    ],
    practice: [
      "Photograph a row of objects at f/2.8 and f/11 (simulator or camera).",
      "Take a landscape with foreground interest at f/8.",
      "Find the closest focusing distance of your phone.",
    ],
  }),
  "ph-wb": deep({
    about: [
      "Light sources have different colour temperatures, measured in Kelvin (K). Low K is warm/orange (candles ~1900 K, bulbs ~2700–3200 K), around 5000–5600 K is neutral daylight, high K is cool/blue (shade ~7000 K, overcast ~6500 K).",
      "White balance (WB) shifts colours so a white object looks white under the current light. Auto WB is usually good, but can be fooled by scenes dominated by one colour (a green wall, sunset) or mixed light.",
      'For creative effect you can choose "wrong" WB: a cooler setting for a moody night, warmer for a cosy interior. For products and food, accurate colour matters; customers must see real colours.',
    ],
    table: [
      ["Light", "Kelvin", "WB preset"],
      ["Candle", "≈1900 K", "Custom / tungsten"],
      ["Household bulb", "≈2700–3200 K", "Tungsten / incandescent"],
      ["Fluorescent tube", "≈4000 K", "Fluorescent"],
      ["Midday sun", "≈5500 K", "Daylight"],
      ["Cloudy", "≈6500 K", "Cloudy"],
      ["Shade", "≈7500 K", "Shade"],
    ],
    steps: [
      "Look at something white in the scene.",
      "If it isn't white, choose a WB preset matching the light.",
      "Or set Kelvin manually in Pro mode.",
      "Avoid mixed light: switch off one source.",
      "Fine-tune in editing with Temperature and Tint.",
    ],
    example:
      "Product photos under a warm desk lamp look orange. Switching WB to tungsten makes the white box white again. The seller keeps the same WB for all photos so the product colour is consistent across the listing.",
    mistakes: [
      "Mixed window and bulb light causing patches of blue and orange.",
      "Auto WB changing between shots in a series.",
      "Over-correcting so skin looks grey.",
    ],
    practice: [
      "Photograph a white paper under sun, shade, bulb and tube light with auto WB.",
      "Fix each with presets.",
      "Make one creative photo using an intentionally cool WB.",
    ],
  }),
  "ph-product": deep({
    about: [
      "Online buyers can't touch the product, so photos must answer their questions: What does it look like? How big is it? What's included? What condition is it in? How does it look in use? Good product photos reduce messages and returns.",
      "A simple home studio: a table near a window, a large white card bent from wall to table (a sweep, so there is no visible corner), white paper or foam board as a reflector, and a phone on a tripod. Total cost can be under TSh 20,000.",
      "Consistency builds a professional shop: the same background, angle, light and crop for every product. Marketplaces like Jiji, Instagram shops and WhatsApp catalogues look much more trustworthy with consistent photos.",
    ],
    table: [
      ["Shot", "Purpose"],
      ["Front (hero)", "Main listing image"],
      ["Back / sides", "Full view"],
      ["Details", "Ports, labels, texture, quality"],
      ["Scale", "Next to a hand, phone or coin"],
      ["In use", "Shows benefit and context"],
      ["Package contents", "What's included"],
    ],
    steps: [
      "Clean the product and remove stickers/dust.",
      "Set up the white sweep by a window.",
      "Place a reflector opposite the window.",
      "Use 2× lens on a tripod at product height.",
      "Lock focus and exposure; shoot all angles.",
      "Edit: straighten, crop square, brighten whites, check colour.",
    ],
    example:
      "An electronics shop photographs 30 sensors and modules on the same white sweep with the same settings. Each listing has a hero shot, a scale shot next to a coin and a close-up of the pins. Customer questions about size drop sharply.",
    mistakes: [
      "Dark, yellow photos taken at night under bulbs.",
      "Cluttered backgrounds.",
      "Hiding defects (damages trust and causes returns).",
    ],
    practice: [
      "Build a white sweep and photograph 3 products.",
      "Make a 6-shot set for one product.",
      "Edit and crop them consistently.",
    ],
  }),
  "ph-food": deep({
    about: [
      "Food photography sells restaurants, cafés and home cooks. Food must look fresh, appetising and true to what customers will receive. Natural side or back light from a window makes textures (rice grains, sauces, steam) glow.",
      "Angles depend on the dish: top-down for flat dishes and table spreads, 45° for most plates and bowls (how we see food when seated), and eye-level for tall items like burgers, cakes and drinks.",
      "Styling: clean plates, contrasting colours (green herbs on brown stew), simple props (cutlery, napkins, ingredients), odd numbers of items, and negative space for text on menus and social posts.",
    ],
    steps: [
      "Place the table by a window; turn off overhead lights.",
      "Choose the angle for the dish.",
      "Wipe plate edges and add a garnish.",
      "Use a white card to brighten shadows.",
      "Shoot quickly; take vertical and horizontal versions.",
      "Edit lightly: brightness, warmth, a little vibrance.",
    ],
    example:
      "A mama lishe's pilau photographed top-down under a bulb looks flat and yellow. Moved to a window, garnished with kachumbari and photographed at 45° with a white card reflector, it looks fresh and colourful, perfect for her WhatsApp menu.",
    mistakes: [
      "Flash on food.",
      "Messy plates and dirty tables.",
      "Over-saturated colours that look fake.",
    ],
    practice: [
      "Photograph one dish from top, 45° and eye-level.",
      "Style the same dish with and without garnish/props.",
      "Create a 4-photo menu set with consistent light.",
    ],
  }),
  "ph-modes": deep({
    about: [
      "HDR (High Dynamic Range) combines exposures to keep detail in both bright and dark areas. Most phones apply it automatically (Smart HDR). It works best for still scenes; moving subjects may show ghosting.",
      "RAW formats (DNG, ProRAW, Expert RAW) store more data from the sensor with less processing. They allow bigger adjustments in editing (exposure recovery, white balance) but files are 3–10 times bigger and need editing to look good.",
      "Panorama stitches photos as you sweep the phone. Move slowly and level, keep the arrow on the line, and avoid moving subjects near you. Vertical panoramas work for tall buildings and trees.",
    ],
    table: [
      ["Mode", "Pros", "Cons"],
      ["HDR", "Detail in sky and shadows", "Ghosting with motion"],
      ["Night", "Bright, clean low light", "Needs stillness"],
      ["RAW", "Maximum editing control", "Large files, editing needed"],
      ["Burst", "Catches peak action", "Many files to sort"],
      ["Panorama", "Very wide views", "Stitching errors"],
      ["Macro", "Tiny details", "Very shallow focus"],
    ],
    steps: [
      "Leave HDR on Auto for daily use.",
      "Use Night mode in dark scenes and stay still.",
      "Turn on RAW only for important photos you will edit.",
      "Use Burst for sports and kids; delete extras after.",
      "Practise panoramas slowly and level.",
    ],
    example:
      "A photographer shoots a sunset over Coco Beach in RAW. In Lightroom she recovers the bright sky and lifts the dark foreground beyond what the JPG allowed. For the same evening's party photos, she uses normal mode to save space.",
    mistakes: [
      "Shooting everything in RAW and filling the phone.",
      "Moving fast in panorama.",
      "HDR on fast-moving subjects.",
    ],
    practice: [
      "Shoot one scene in JPG and RAW and edit both.",
      "Make a horizontal and a vertical panorama.",
      "Use burst on a moving subject and choose the best frame.",
    ],
  }),
  "ph-edit-flow": deep({
    about: [
      "Editing has two purposes: correction (fixing problems) and enhancement (bringing out the mood). Good editing is consistent and believable. Most professional photos are edited, but subtly.",
      "Popular free apps: Snapseed (Google, powerful tools including healing and selective adjustments), Lightroom Mobile (excellent colour tools and presets), and the built-in Photos/Gallery editor. Desktop options include Lightroom, darktable and RawTherapee (free, Ubuntu-friendly).",
      "Non-destructive editing keeps the original so you can revert. Save edits as copies when sending to clients and keep originals backed up.",
    ],
    steps: [
      "Cull: delete blurry and duplicate photos; flag the best.",
      "Crop and straighten (rule of thirds, level horizons).",
      "Adjust exposure, contrast, highlights and shadows.",
      "Correct white balance.",
      "Fine-tune colour (vibrance, HSL).",
      "Local fixes: healing, brush, selective adjustments.",
      "Sharpen lightly and export at full resolution.",
    ],
    example:
      "From 120 event photos, a photographer selects 25. Each is straightened, brightened slightly and warmed a little. She copies settings from the first photo to others from the same room, finishing in 30 minutes instead of 2 hours.",
    mistakes: [
      "Editing every photo, including bad ones.",
      "Heavy filters that change skin colours.",
      "Exporting small, compressed files for clients.",
    ],
    practice: [
      "Edit one photo in Snapseed using the 7 steps.",
      "Copy edits from one photo to 5 others.",
      "Create your own preset in Lightroom Mobile.",
    ],
  }),
  "ph-adjust": deep({
    about: [
      "The histogram shows brightness distribution from black (left) to white (right). A graph pushed against the right edge means lost highlights; against the left, lost shadows. Use it to check exposure objectively.",
      "Tonal sliders work on ranges: Exposure affects everything; Highlights only bright areas; Shadows only dark areas; Whites and Blacks set the extreme ends; Contrast stretches the difference between light and dark.",
      "Colour sliders: Temperature (blue–yellow), Tint (green–magenta), Vibrance (boosts muted colours more than saturated ones, protects skin), Saturation (boosts everything equally), and HSL (adjust each colour separately).",
    ],
    table: [
      ["Order", "Slider", "Typical move"],
      ["1", "Exposure", "±0.3 to ±1"],
      ["2", "Highlights / Shadows", "−40 / +30"],
      ["3", "Whites / Blacks", "Set ends without clipping"],
      ["4", "Contrast", "+5 to +20"],
      ["5", "Temperature / Tint", "Make whites neutral"],
      ["6", "Vibrance", "+10 to +25"],
    ],
    steps: [
      "Open the photo and check the histogram.",
      "Correct exposure.",
      "Recover highlights and lift shadows.",
      "Set contrast.",
      "Correct colour temperature and tint.",
      "Add vibrance; use HSL for specific colours.",
    ],
    example:
      "A backlit portrait has a white sky and dark face. Highlights −60 brings back clouds; Shadows +45 reveals the face; Temperature +8 removes a cool cast; Vibrance +15 adds life without making skin orange.",
    mistakes: [
      "Saturation +100.",
      "Pushing shadows so far the image looks flat and grey.",
      "Ignoring the histogram.",
    ],
    practice: [
      "Edit one photo using only Exposure, Highlights and Shadows.",
      "Make skin natural using HSL orange.",
      "Compare Vibrance +30 with Saturation +30.",
    ],
  }),
  "ph-story": deep({
    about: [
      "Photo stories (photo essays) show a person, place or event through a sequence of images. They are used in journalism, NGO reports, social media carousels, brand stories and portfolios.",
      "Variety creates rhythm: wide establishing shots, medium shots of action, close-up details, portraits showing emotion, and a closing image. Alternate scales so the sequence doesn't feel repetitive.",
      "Captions add context: who, what, where, when and why. Keep them short and factual, and ask permission from people photographed, especially for stories that may be published.",
    ],
    steps: [
      "Choose the subject and the story's message.",
      "Make a shot list (wide, medium, details, portraits, closing).",
      "Spend time with the subject; candid moments come later.",
      "Shoot more than needed.",
      "Select 5–10 images and arrange the sequence.",
      "Edit consistently and write captions.",
    ],
    example:
      "A story about a radio repair fundi: the shop from outside (wide), greeting a customer (medium), hands opening the radio (detail), soldering smoke (detail), his concentrated face (portrait), the customer smiling as music plays (closing). Seven images tell the whole story without words.",
    mistakes: [
      "All photos from the same distance.",
      "No clear beginning and end.",
      "Inconsistent editing styles.",
    ],
    practice: [
      "Create a 6-photo story about someone's work.",
      "Turn it into an Instagram carousel with captions.",
      "Ask a friend to describe the story without reading captions.",
    ],
  }),
  "ph-events": deep({
    about: [
      "Events (graduations, weddings, conferences, church ceremonies) happen once. Preparation prevents missed moments: know the programme, key people, venue light and restrictions in advance.",
      "Indoor events are often dim. Use the main camera (best low-light), shutter around 1/125–1/250 for moving people, raise ISO as needed, and position yourself near windows or stage lights. Respect no-flash rules during ceremonies.",
      "Etiquette: dress appropriately, move quietly, don't block guests' views, ask before photographing people closely, and stay professional when tired. Deliver photos on time.",
    ],
    table: [
      ["Moment", "Must-get shots"],
      ["Arrival", "Venue wide, decorations, guests arriving"],
      ["Ceremony", "Speakers, key moments (certificates, vows), reactions"],
      ["People", "Families, groups, VIPs"],
      ["Details", "Programme, food, cake, signage"],
      ["Celebration", "Dancing, candid laughter"],
    ],
    steps: [
      "Get the programme and key-person list.",
      "Visit the venue or check the light beforehand.",
      "Charge batteries, bring a power bank, free storage.",
      "Follow the shot list and shoot candid moments in between.",
      "Back up photos the same day.",
      "Select, edit and deliver within the agreed time.",
    ],
    example:
      "At a graduation, the photographer positions near the stage steps to capture each graduate receiving a certificate at 1/250 s, then moves outside for family portraits in open shade. She backs up to her laptop and Google Drive that evening.",
    mistakes: [
      "Running out of battery or storage.",
      "Missing key moments by being in the wrong place.",
      "Flash during solemn moments.",
    ],
    practice: [
      "Write a shot list for a graduation.",
      "Photograph a small family event as practice.",
      "Deliver 20 edited photos within 48 hours.",
    ],
  }),
  "ph-property": deep({
    about: [
      "Real estate and room photography help people decide whether to visit or rent. Photos must show space, light and condition honestly. Agents and Airbnb hosts pay for good photos because they directly affect bookings.",
      "Vertical lines must stay vertical: hold the phone level (use the grid or level indicator) at chest height, not tilted up. Tilting causes converging verticals where walls look like they are falling.",
      "Interiors have high contrast between bright windows and dark rooms. Use HDR, turn on all lights, and shoot in the morning or late afternoon. For exteriors, shoot when the sun lights the front of the building.",
    ],
    steps: [
      "Tidy and declutter each room.",
      "Open curtains and turn on all lights.",
      "Shoot from a corner at chest height with 0.5×.",
      "Keep the phone level; check vertical lines.",
      "Take a detail shot of features (kitchen, bathroom fittings, view).",
      "Edit for brightness and straight lines; don't misrepresent size.",
    ],
    example:
      "An apartment in Mikocheni is photographed from each room's corner with the ultra-wide lens, phone level, HDR on. The living room's bright window keeps its view of the garden, and the walls stay straight. Bookings increase after the new photos are posted.",
    mistakes: [
      "Tilted phones causing falling walls.",
      "Dark rooms with only window light.",
      "Extreme wide angles that mislead about size.",
    ],
    practice: [
      "Photograph your room from four corners and choose the best.",
      "Compare level vs tilted shots of a building.",
      "Use HDR for a room with a bright window.",
    ],
  }),
  "ph-files": deep({
    about: [
      "Megapixels (MP) describe image size: width × height ÷ 1,000,000. More pixels allow larger prints and more cropping but don't guarantee better quality; lens and sensor matter more. Many phones combine pixels (binning) to output 12 MP photos from 48/50 MP sensors for better low-light quality.",
      "Formats: HEIC (iPhone default) is efficient but not supported everywhere; JPG is universal; PNG is for graphics; DNG/RAW is for editing. Convert HEIC to JPG when uploading to websites or sending to clients with older systems.",
      "Backups: follow 3-2-1 if possible: 3 copies, on 2 types of storage, 1 off-site (cloud). At minimum, use Google Photos or another cloud plus an external drive or laptop.",
    ],
    table: [
      ["Pixels", "Megapixels", "Max print at 300 dpi"],
      ["4000 × 3000", "12 MP", "13.3 × 10 in (34 × 25 cm)"],
      ["4080 × 3060", "12.5 MP", "13.6 × 10.2 in"],
      ["8000 × 6000", "48 MP", "26.7 × 20 in"],
    ],
    steps: [
      "Check your photo dimensions in the gallery info.",
      "Set up automatic cloud backup.",
      "Copy photos to a computer or drive monthly.",
      "Organise folders by date and project (2026-12 Graduation).",
      "Convert HEIC to JPG when sharing widely.",
    ],
    example:
      "A photographer's phone is stolen, but her 2,000 client photos are safe because Google Photos backed them up and she copied them to an external drive every Sunday.",
    mistakes: [
      "Keeping photos only on the phone.",
      "Sending HEIC files that clients can't open.",
      "Deleting originals after editing.",
    ],
    practice: [
      "Calculate MP and print size for your phone's photos.",
      "Set up automatic backup.",
      "Create a folder structure for a month of shoots.",
    ],
  }),
  "ph-ethics": deep({
    about: [
      "Photography involves people's privacy and dignity. Street photography of public scenes is generally accepted in many places, but publishing close-up photos of identifiable people, especially in vulnerable situations, requires care and usually consent. Commercial use (adverts) requires consent.",
      "Children: get permission from a parent or guardian, avoid sharing identifying details (school name, location), and never publish images that could embarrass or endanger them.",
      "Copyright belongs to the photographer by default, but contracts can transfer rights. Clients usually receive a licence to use photos for agreed purposes. Others may not use your photos without permission, and you may not use theirs.",
      "Honesty: product photos must represent the real product; news and documentary photos must not be manipulated to change meaning. Minor corrections (exposure, crop) are fine; removing or adding elements is not, in documentary contexts.",
    ],
    steps: [
      "Ask permission before close-up photos of people.",
      "Use a simple model release for commercial use.",
      "Respect signs and rules about photography.",
      "Watermark previews; agree usage rights in writing.",
      "Keep edits honest for products and news.",
    ],
    example:
      "A photographer covering a market asks a fish seller for permission before a portrait, shows her the photo, and gets her phone number to send a copy. Later, a tourism agency wants to use the photo in an advert; the photographer returns to get a signed release first.",
    mistakes: [
      "Posting photos of children without permission.",
      "Photographing restricted sites.",
      "Using others' photos in your portfolio.",
    ],
    practice: [
      "Write a one-paragraph model release in English and Swahili.",
      "Practise asking strangers for portraits (politely accept no).",
      "Add a simple watermark to client previews.",
    ],
  }),
  "ph-business": deep({
    about: [
      "Smartphone photographers can earn by serving local needs: online sellers, restaurants, real estate agents, Airbnb hosts, schools and small events. These clients value speed, reliability and good basic quality more than expensive equipment.",
      "Pricing models: per photo (products), per hour (events), per package (e.g. 30 products, 3 photos each), or monthly retainers (regular content for a shop). Include editing time, travel and props in your price.",
      "Professionalism wins repeat clients: clear quotation, punctual arrival, consistent quality, fast delivery, organised files, and a friendly follow-up asking for a review and referrals.",
    ],
    table: [
      ["Service", "Example price (TSh)"],
      ["Product photos", "2,000–5,000 per edited photo"],
      ["Restaurant menu shoot", "100,000–250,000 (10–20 dishes)"],
      ["Property listing", "50,000–150,000 per property"],
      ["Small event (2–3 h)", "100,000–300,000"],
      ["Headshots", "15,000–40,000 per person"],
    ],
    steps: [
      "Choose 1–2 niches to start.",
      "Build a portfolio of 15–20 photos for those niches.",
      "Create a price list and quotation template.",
      "Reach out to 10 local businesses with examples.",
      "Deliver via Drive, invoice and ask for testimonials.",
    ],
    example:
      "A student offers product photos to Instagram shops in Kariakoo: 30 products × 3 photos at TSh 3,000 each = TSh 270,000. With TSh 40,000 costs, profit is TSh 230,000 for two days' work. Two shops book monthly shoots after seeing the results.",
    mistakes: [
      "Underpricing so you can't cover time and transport.",
      "Delivering unedited photos.",
      "No written agreement on number of photos and delivery time.",
    ],
    practice: [
      "Make a price list for your area.",
      "Photograph products for a friend's business for free as portfolio work.",
      "Create a delivery folder and invoice template.",
    ],
  }),
};
