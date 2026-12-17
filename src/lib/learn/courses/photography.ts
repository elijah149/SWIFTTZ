import {
  calcLab,
  cameraLab,
  chapter,
  E,
  lesson,
  matchLab,
  OL,
  orderLab,
  P,
  Q,
  TABLE,
  TIP,
  UL,
  WARN,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

export const photographyCourse: LearnCourse = {
  slug: "smartphone-photography",
  app: "photo",
  title: E("Smartphone Photography"),
  tagline: E(
    "Take sharp, well-lit, well-composed photos with the phone you already have, from the grid and focus lock to Pro mode, product shots and editing, practised in a camera simulator.",
  ),
  chapters: [
    chapter("Better photos today", "beginner", [
      lesson(
        "ph-camera",
        "Know your phone camera",
        7,
        "Modern phones have several cameras and lots of automatic processing. Knowing what each camera is for gives you better photos immediately.",
        [
          TABLE(
            ["Camera", "Typical label", "Best for"],
            ["Ultra-wide", "0.5×", "Landscapes, rooms, big groups, architecture"],
            ["Main (wide)", "1×", "Most photos; best quality and low light"],
            ["Telephoto", "2×, 3×, 5×", "Portraits, products, distant subjects"],
            ["Front (selfie)", "—", "Selfies, video calls"],
          ),
          UL(
            "The main camera has the biggest sensor; use it in low light.",
            "Digital zoom beyond the telephoto just crops, losing quality: walk closer instead.",
            "Modes: Photo, Portrait, Night, Pro/Manual, Panorama, Video.",
          ),
          TIP(
            "Wipe the lens with a soft cloth before every shoot. Fingerprints cause hazy, glowing photos.",
          ),
        ],
        [
          Q(
            "Best camera for a big group photo in a small room?",
            ["Ultra-wide 0.5×", "Telephoto 3×", "Front camera", "Digital zoom 10×"],
            0,
            "Fits more in.",
          ),
          Q(
            "Best camera in low light?",
            ["Main 1×", "Ultra-wide", "Digital zoom", "Telephoto 5×"],
            0,
            "Largest sensor.",
          ),
          Q(
            "Instead of heavy digital zoom you should…",
            ["Walk closer", "Zoom more", "Use flash", "Take a screenshot"],
            0,
            "Keeps quality.",
          ),
        ],
        matchLab(
          "Choose the lens for each shot.",
          ["0.5× ultra-wide", "1× main", "2× telephoto"],
          [
            ["Whole classroom from the corner", "0.5× ultra-wide"],
            ["Head-and-shoulders portrait", "2× telephoto"],
            ["Street at night", "1× main"],
            ["Wide view of Kilimanjaro with foreground", "0.5× ultra-wide"],
            ["Product close-up without distortion", "2× telephoto"],
            ["Everyday photo of friends at lunch", "1× main"],
          ],
          "Telephoto flatters faces and products; ultra-wide fits big scenes.",
        ),
      ),
      lesson(
        "ph-steady",
        "Holding the phone and avoiding blur",
        7,
        "Most blurry phone photos are caused by movement, not bad cameras.",
        [
          TIP("Take 3–5 shots of important moments; one will be sharper than the others."),
          UL(
            "Hold with two hands, elbows against your body.",
            "Lean on a wall, table or tree for support.",
            "Tap the shutter gently or use the volume button.",
            "Use the 3-second timer for still subjects.",
            "Tripods and phone clamps are cheap and change everything for products and night photos.",
            "Exhale slowly while you shoot.",
          ),
        ],
        [
          Q(
            "Simple way to reduce shake?",
            ["Elbows against your body", "One hand overhead", "Jump", "Run"],
            0,
            "Creates a stable base.",
          ),
          Q(
            "For a still product photo use…",
            ["The timer or a tripod", "Fast walking", "Max digital zoom", "Flash only"],
            0,
            "No touch shake.",
          ),
          Q(
            "Which button can be used as a shutter?",
            ["Volume button", "Power off", "SIM tray", "Charging port"],
            0,
            "Most phones support it.",
          ),
        ],
        orderLab(
          "Order the steps for a sharp, steady photo.",
          [
            "Clean the lens",
            "Hold with two hands, elbows in",
            "Lean on something stable",
            "Tap to focus on the subject",
            "Breathe out slowly",
            "Press the volume button gently",
          ],
          "Prepare, stabilise, focus, then shoot.",
        ),
      ),
      lesson(
        "ph-focus",
        "Focus and exposure lock",
        8,
        "Tap the screen to tell the camera what matters. It focuses there and sets brightness for that spot.",
        [
          OL(
            "Tap the subject to focus.",
            "Slide the sun/brightness icon up or down to adjust exposure.",
            "Long-press to lock focus and exposure (AE/AF lock).",
            "Recompose without the camera changing its mind.",
          ),
          UL(
            "Focus on the eyes for people and animals.",
            "For products, focus on the logo or label.",
            "If the background is very bright, the subject turns dark: tap the subject and raise brightness.",
          ),
        ],
        [
          Q(
            "Long-press on the screen does…",
            ["AE/AF lock", "Delete the photo", "Switch lens", "Open settings"],
            0,
            "Locks focus and exposure.",
          ),
          Q(
            "For portraits focus on…",
            ["The eyes", "The shoes", "The background", "The sky"],
            0,
            "Eyes must be sharp.",
          ),
          Q(
            "Subject is dark against a bright window. Fix?",
            [
              "Tap the subject and raise brightness",
              "Use 10× zoom",
              "Turn off the phone",
              "Shoot the window",
            ],
            0,
            "Expose for the subject.",
          ),
        ],
        cameraLab(
          "Product on a table: tap to focus on the product and set a correct exposure (flash off).",
          "product",
          [
            { type: "focus", label: "Focused on the product" },
            { type: "exposure", label: "Correct exposure" },
            { type: "flashOff", label: "Flash off" },
          ],
          "Tap the product in the preview. Try f/5.6 at 1/60 s, ISO 100.",
        ),
      ),
      lesson(
        "ph-thirds",
        "The grid and the rule of thirds",
        8,
        "Turn on the camera grid. Placing the subject on a third line usually looks more interesting than dead centre.",
        [
          TIP(
            "Most phones also have a level indicator in the grid settings; turn it on for horizons and buildings.",
          ),
          UL(
            "Settings → Camera → Grid (3×3).",
            "Place eyes, horizons and subjects on lines or intersections.",
            "Horizon on the lower third = more sky; upper third = more land or sea.",
            "Keep horizons straight (the grid helps).",
            "Centre composition is fine for symmetry, reflections and product catalogues.",
          ),
        ],
        [
          Q(
            "Where does the rule of thirds place a subject?",
            [
              "On a third line or intersection",
              "Always centre",
              "In the corner edge",
              "Outside the frame",
            ],
            0,
            "More dynamic.",
          ),
          Q(
            "A dramatic sky deserves the horizon on…",
            ["The lower third", "The upper third", "The very top", "The middle always"],
            0,
            "More sky.",
          ),
          Q(
            "When is centre composition good?",
            ["Symmetry and reflections", "Never", "Only at night", "Only for selfies"],
            0,
            "Symmetry loves the centre.",
          ),
        ],
        cameraLab(
          "Sunny landscape: turn on the grid, drag to put the tree on a thirds intersection, and expose correctly.",
          "landscape",
          [
            { type: "grid", label: "Grid on" },
            { type: "thirds", label: "Subject on a thirds point" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "Bright sun needs a fast shutter or small aperture: f/8 at 1/500, ISO 100.",
        ),
      ),
      lesson(
        "ph-composition",
        "Composition techniques",
        8,
        "Composition is deciding what goes in the frame and where. A few techniques improve almost any photo.",
        [
          TABLE(
            ["Technique", "How"],
            ["Leading lines", "Roads, rails, fences pointing to the subject"],
            ["Framing", "Shoot through a doorway, window or branches"],
            ["Symmetry", "Centre a symmetric building or reflection"],
            ["Fill the frame", "Get close, remove distractions"],
            ["Negative space", "Small subject in big empty space"],
            ["Low / high angle", "Low makes subjects powerful; high makes them small"],
          ),
          TIP(
            "Before pressing the shutter, check the edges of the frame for bins, wires and half-people.",
          ),
        ],
        [
          Q(
            "A road pointing to a house is…",
            ["Leading lines", "Negative space", "Framing", "Noise"],
            0,
            "Lines guide the eye.",
          ),
          Q(
            "Shooting through a window to surround the subject is…",
            ["Framing", "Symmetry", "HDR", "Panning"],
            0,
            "Natural frame.",
          ),
          Q(
            "A low angle makes the subject look…",
            ["Powerful", "Small", "Blurry", "Dark"],
            0,
            "Looking up.",
          ),
        ],
        matchLab(
          "Name the technique.",
          ["Leading lines", "Framing", "Negative space"],
          [
            ["Railway tracks running to the station", "Leading lines"],
            ["A fisherman seen through an arch", "Framing"],
            ["One small boat on a huge calm sea", "Negative space"],
            ["A path curving towards a hut", "Leading lines"],
            ["Child's face framed by tree branches", "Framing"],
            ["A single kite in a clear blue sky", "Negative space"],
          ],
          "Lines guide; frames surround; space isolates.",
        ),
      ),
      lesson(
        "ph-light",
        "Understanding light",
        8,
        "Photography is light. The same subject looks completely different in harsh noon sun, soft shade or golden hour.",
        [
          TABLE(
            ["Light", "When / where", "Look"],
            ["Harsh", "Midday direct sun", "Strong shadows, squinting"],
            ["Soft", "Shade, cloudy day, window light", "Gentle shadows, flattering"],
            ["Golden hour", "First/last hour of sunlight", "Warm, long shadows, glowing"],
            ["Blue hour", "Just after sunset", "Cool, calm, city lights"],
            ["Backlight", "Sun behind subject", "Silhouettes, glowing edges"],
          ),
          UL(
            "Turn people so the light falls on their face, not behind them.",
            "Use a white wall or card as a reflector to fill shadows.",
            "In Dar es Salaam the golden hour is roughly 06:15–07:15 and 17:45–18:45 (it varies by month).",
          ),
        ],
        [
          Q(
            "Most flattering light for portraits?",
            [
              "Soft light (shade or window)",
              "Noon direct sun",
              "Flash in the dark",
              "Car headlights",
            ],
            0,
            "Gentle shadows.",
          ),
          Q(
            "Golden hour is…",
            ["Shortly after sunrise and before sunset", "Midday", "Midnight", "Any time"],
            0,
            "Warm, low sun.",
          ),
          Q(
            "Sun behind the subject creates…",
            ["Silhouettes", "Even light", "No shadows", "Noise"],
            0,
            "Backlight.",
          ),
        ],
        matchLab(
          "What kind of light is this?",
          ["Soft", "Harsh", "Golden hour"],
          [
            ["Portrait under a big tree", "Soft"],
            ["Football at 12:30 in full sun", "Harsh"],
            ["Beach at 18:15 with long shadows", "Golden hour"],
            ["Product next to a window with curtains", "Soft"],
            ["Strong shadows under people's eyes at noon", "Harsh"],
            ["Warm glow on buildings just after sunrise", "Golden hour"],
          ],
          "Time of day and shade decide the light.",
        ),
      ),
      lesson(
        "ph-lenses",
        "Zoom and lens choice for portraits",
        7,
        "Wide lenses close up stretch faces (bigger nose, small ears). Step back and use 2× for natural portraits.",
        [
          TIP(
            "Ask people to turn their body slightly and face the camera: it looks more natural than standing square.",
          ),
          UL(
            "Selfie distortion comes from being too close with a wide lens.",
            "2×–3× telephoto at 1.5–3 m gives natural proportions.",
            "Keep the camera at eye level for neutral portraits.",
            "Leave a little space above the head and in the direction the person looks.",
          ),
        ],
        [
          Q(
            "Why do close selfies distort faces?",
            ["Wide lens very close", "Low battery", "Bad Wi-Fi", "Flash"],
            0,
            "Perspective distortion.",
          ),
          Q(
            "Best lens for a natural portrait?",
            ["2× telephoto", "0.5×", "Front camera at arm's length", "10× digital zoom"],
            0,
            "Flattering perspective.",
          ),
          Q(
            "Leave space in front of a person's…",
            ["Gaze direction", "Back", "Feet only", "Nothing"],
            0,
            "Look room.",
          ),
        ],
        cameraLab(
          "Portrait in shade: switch to the 2× lens, tap to focus on the face, turn the flash off, and expose correctly.",
          "portrait",
          [
            { type: "lens", value: "2x", label: "2× lens" },
            { type: "focus", label: "Focused on the face" },
            { type: "flashOff", label: "Flash off" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "Try f/2.8 at 1/500, ISO 100 (or f/4 at 1/250).",
        ),
      ),
      lesson(
        "ph-flash",
        "Flash or natural light?",
        7,
        "Phone flash is tiny and harsh. It flattens faces, causes red eyes and reflections. Use it rarely.",
        [
          UL(
            "Turn flash to Off by default.",
            "Better: move to a window, open curtains, or use a lamp.",
            "Night mode takes several exposures and merges them; hold still for 1–3 s.",
            "Flash can help for a dark subject in bright backlight (fill flash).",
          ),
          WARN(
            "Never use flash on babies' eyes at close range or where it is forbidden (museums, some events).",
          ),
        ],
        [
          Q(
            "Default flash setting for good photos?",
            ["Off", "Always on", "Auto in daylight", "Strobe"],
            0,
            "Avoid harsh light.",
          ),
          Q(
            "When can flash help?",
            [
              "Dark subject against bright backlight",
              "Landscapes at night",
              "Through glass",
              "Faraway buildings",
            ],
            0,
            "Fill flash.",
          ),
          Q(
            "Night mode works by…",
            [
              "Merging several exposures",
              "Using a bigger lens",
              "Adding flash",
              "Lowering resolution",
            ],
            0,
            "Hold still.",
          ),
        ],
        cameraLab(
          "Food by a window: turn the flash off, focus on the food and expose correctly.",
          "food",
          [
            { type: "flashOff", label: "Flash off" },
            { type: "focus", label: "Focused on the food" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "Window light is dimmer than sun: f/2.8 at 1/60, ISO 100.",
        ),
      ),
      lesson(
        "ph-portrait-mode",
        "Portrait mode and background blur",
        8,
        "Portrait mode blurs the background with software to make the subject stand out.",
        [
          TIP("Zoom into the photo after taking it to check the edges of hair and glasses."),
          UL(
            "Keep 1–2.5 m from the subject (the app tells you).",
            "A distant background blurs more convincingly.",
            "Check edges: hair, glasses and fingers can be cut out badly.",
            "Adjust blur (f-number slider) after the shot on many phones.",
            "Real aperture (f/1.8, f/2.8) also creates natural blur with close subjects.",
          ),
        ],
        [
          Q(
            "Portrait mode blur is mainly made by…",
            ["Software", "A bigger flash", "Grid", "HDR"],
            0,
            "Depth estimation.",
          ),
          Q(
            "Where do portrait-mode errors often appear?",
            ["Hair and glasses edges", "The sky only", "File name", "Battery"],
            0,
            "Edge detection.",
          ),
          Q(
            "Lower f-number means…",
            ["More background blur", "Less blur", "Darker photo always", "Smaller file"],
            0,
            "Wider aperture.",
          ),
        ],
        cameraLab(
          "Make a portrait with blurred background: aperture f/2.8 or wider, subject on a thirds point, focused, correct exposure.",
          "portrait",
          [
            { type: "apertureMax", f: 2.8, label: "Aperture f/2.8 or wider" },
            { type: "thirds", label: "Subject on a thirds point" },
            { type: "focus", label: "Focused on the subject" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "f/2.8 at 1/500, ISO 100 exposes the shade correctly. Drag so the person sits on a third line.",
        ),
      ),
    ]),
    chapter("Pro mode and specialist shots", "intermediate", [
      lesson(
        "ph-triangle",
        "The exposure triangle",
        9,
        "Exposure (brightness) is controlled by three settings. Changing one means balancing another.",
        [
          TABLE(
            ["Setting", "Brighter", "Side effect"],
            ["Shutter speed", "Slower (1/30)", "Motion blur"],
            ["Aperture", "Wider (smaller f-number, f/1.8)", "Less depth of field"],
            ["ISO", "Higher (1600)", "More noise/grain"],
          ),
          P(
            "A stop doubles or halves the light. 1/250 → 1/125 is one stop brighter; ISO 100 → 200 is one stop brighter; f/4 → f/2.8 is one stop brighter.",
          ),
          TIP(
            "Most phones have a fixed aperture on the main camera; in Pro mode you mainly control shutter and ISO.",
          ),
        ],
        [
          Q(
            "Raising ISO from 200 to 800 is how many stops brighter?",
            ["2", "1", "4", "8"],
            0,
            "200→400→800.",
          ),
          Q(
            "Side effect of a slow shutter?",
            ["Motion blur", "Noise", "Less blur", "Colour change"],
            0,
            "Movement shows.",
          ),
          Q("Side effect of high ISO?", ["Noise", "Motion blur", "Sharper", "Wider"], 0, "Grain."),
        ],
        calcLab(
          "Count the stops and keep exposure equal.",
          [
            { label: "Stops from ISO 100 to ISO 1600", answer: 4, tol: 0, unit: "stops" },
            {
              label: "You go from 1/125 to 1/500. New ISO if it was 200 (same brightness)",
              answer: 800,
              tol: 0,
              unit: "ISO",
            },
            {
              label: "Shutter 1/60 at ISO 400; you lower to ISO 100. New shutter denominator (1/x)",
              answer: 15,
              tol: 0,
              unit: "1/x",
            },
          ],
          "Each doubling = 1 stop. Lose 2 stops of shutter → gain 2 stops of ISO.",
          "100→200→400→800→1600 = 4 stops\n1/125→1/500 = 2 stops darker → ISO 200 × 4 = 800\nISO 400→100 = 2 stops darker → 1/60 ÷ 4 = 1/15",
        ),
      ),
      lesson(
        "ph-shutter",
        "Shutter speed: freezing and showing motion",
        8,
        "Shutter speed is how long the camera collects light. Fast freezes action; slow shows movement.",
        [
          TABLE(
            ["Shutter", "Use"],
            ["1/1000 – 1/2000", "Sports, birds, splashes"],
            ["1/250 – 1/500", "Walking people, kids"],
            ["1/60 – 1/125", "Still subjects handheld"],
            ["1/15 – 1 s", "Light trails, waterfalls (needs support)"],
          ),
          UL(
            "Handheld rule: shutter at least 1/(2 × zoom factor × 25), roughly 1/60 on the main camera.",
            "Panning: follow a moving subject with a slower shutter (1/30) for a sharp subject on a streaked background.",
          ),
        ],
        [
          Q(
            "To freeze a football kick use…",
            ["1/1000 or faster", "1/15", "1 s", "1/30"],
            0,
            "Fast shutter.",
          ),
          Q(
            "Silky waterfall effect needs…",
            ["Slow shutter on a support", "1/2000", "Flash", "0.5× lens"],
            0,
            "Long exposure.",
          ),
          Q(
            "Panning creates…",
            ["Sharp subject, streaked background", "Everything sharp", "Noise", "Black photo"],
            0,
            "Motion feel.",
          ),
        ],
        cameraLab(
          "Football in sun: freeze the action with 1/1000 s or faster and still expose correctly.",
          "sports",
          [
            { type: "shutterMin", denom: 1000, label: "Shutter 1/1000 or faster" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "1/1000 at f/4, ISO 100 is about right for bright sun.",
        ),
      ),
      lesson(
        "ph-iso",
        "ISO and night photography",
        8,
        "In the dark, the camera raises ISO or slows the shutter. Too much ISO makes grain; too slow makes blur. Find the balance.",
        [
          TIP("A slightly noisy sharp photo is better than a clean blurry one."),
          UL(
            "Keep ISO as low as the light allows (100–400 in good light).",
            "Night handheld: shutter around 1/30, widest aperture, ISO 400–1600.",
            "On a tripod: low ISO and a slow shutter give clean night photos.",
            "Night mode does this automatically by stacking frames.",
          ),
        ],
        [
          Q(
            "High ISO causes…",
            ["Noise", "Sharper photos", "Less light", "Smaller files"],
            0,
            "Grain.",
          ),
          Q(
            "Best way to get clean night photos?",
            [
              "Tripod, low ISO, slow shutter",
              "ISO 6400 handheld",
              "Flash on buildings",
              "Digital zoom",
            ],
            0,
            "Support enables slow shutter.",
          ),
          Q(
            "Handheld night shutter around…",
            ["1/30", "1/4000", "2 s", "10 s"],
            0,
            "Balance blur and light.",
          ),
        ],
        cameraLab(
          "Night street, handheld: keep the shutter at 1/30 or faster, ISO 800 or lower, flash off, and expose correctly.",
          "night",
          [
            { type: "shutterMin", denom: 30, label: "Shutter 1/30 or faster" },
            { type: "isoMax", max: 800, label: "ISO 800 or lower" },
            { type: "flashOff", label: "Flash off" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "Open the aperture fully: f/1.8 at 1/30 needs about ISO 400.",
        ),
      ),
      lesson(
        "ph-aperture",
        "Aperture and depth of field",
        8,
        "Depth of field is how much of the photo is sharp from front to back. Aperture, distance and lens control it.",
        [
          TABLE(
            ["Want", "Aperture", "Example"],
            ["Blurred background", "Wide: f/1.4 – f/2.8", "Portraits, products"],
            ["Everything sharp", "Narrow: f/8 – f/16", "Landscapes, groups, buildings"],
          ),
          UL(
            "Closer subject = shallower depth of field.",
            "Smaller apertures need more light (slower shutter or higher ISO).",
            "Phone sensors are small, so real blur is limited; use portrait mode for strong blur.",
          ),
        ],
        [
          Q(
            "For a landscape sharp from front to back use…",
            ["f/8 or narrower", "f/1.4", "Portrait mode", "Flash"],
            0,
            "Deep depth of field.",
          ),
          Q(
            "Shallow depth of field means…",
            ["Only a thin part is sharp", "Everything is sharp", "Dark photo", "Noise"],
            0,
            "Blurred front/back.",
          ),
          Q(
            "Getting closer to the subject…",
            ["Reduces depth of field", "Increases it", "No effect", "Changes ISO"],
            0,
            "More blur.",
          ),
        ],
        cameraLab(
          "Landscape: use f/8 or narrower so everything is sharp, keep ISO 200 or lower, and expose correctly.",
          "landscape",
          [
            { type: "apertureMin", f: 8, label: "Aperture f/8 or narrower" },
            { type: "isoMax", max: 200, label: "ISO 200 or lower" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "f/8 at 1/500 or f/11 at 1/250, ISO 100.",
        ),
      ),
      lesson(
        "ph-wb",
        "White balance and colour",
        8,
        'Light has colour. White balance tells the camera what "white" looks like so colours look true.',
        [
          TABLE(
            ["Light", "Colour", "WB setting", "Kelvin"],
            ["Candle / tungsten bulb", "Orange", "Tungsten / Incandescent", "~3000 K"],
            ["Daylight sun", "Neutral", "Daylight", "~5500 K"],
            ["Cloudy / shade", "Bluish", "Cloudy / Shade", "~6500–7500 K"],
            ["Fluorescent tubes", "Green/blue", "Fluorescent", "~4000 K"],
          ),
          UL(
            "Auto WB is good most of the time.",
            "Mixed light (window + bulb) causes patchy colours: turn off one light.",
            "Product photos need accurate colour; set WB manually or fix it when editing.",
          ),
        ],
        [
          Q(
            "Photo under a warm bulb looks orange. Set WB to…",
            ["Tungsten", "Cloudy", "Shade", "None"],
            0,
            "Cancels orange.",
          ),
          Q("Daylight is about…", ["5500 K", "1000 K", "10,000 K", "300 K"], 0, "Neutral."),
          Q(
            "Mixed window and bulb light gives…",
            ["Patchy colours", "Perfect colours", "No light", "Noise only"],
            0,
            "Two colours of light.",
          ),
        ],
        cameraLab(
          "Product lit by a warm desk lamp: set white balance to Tungsten, focus on the product and expose correctly.",
          "product",
          [
            { type: "wb", value: "tungsten", label: "WB Tungsten" },
            { type: "focus", label: "Focused on the product" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "f/5.6 at 1/60, ISO 100.",
        ),
      ),
      lesson(
        "ph-product",
        "Product photography for online selling",
        9,
        "Clear product photos sell. Buyers want to see the real item, its size, details and condition.",
        [
          OL(
            "Clean the product.",
            "Plain background: white card or a clean table (a sweep from wall to table).",
            "Soft light from a window; white card opposite as reflector.",
            "Phone on a stand at product height; 2× lens.",
            "Shots: front, back, sides, details, label, in use, with something for scale.",
            "Edit: straighten, crop, brighten whites, keep colours true.",
          ),
          TIP(
            "For e-commerce use a square 1:1 crop with the product filling about 80% of the frame.",
          ),
        ],
        [
          Q(
            "Best background for marketplace products?",
            ["Plain and clean", "Busy market stall", "Dark bedroom", "Patterned cloth"],
            0,
            "Product stands out.",
          ),
          Q(
            "Why include something for scale?",
            ["Shows real size", "Adds colour", "Required by law", "Hides flaws"],
            0,
            "Buyers understand size.",
          ),
          Q(
            "Which lens for products?",
            ["2× to avoid distortion", "0.5×", "Front camera", "10× digital"],
            0,
            "Natural shape.",
          ),
        ],
        orderLab(
          "Order a product photo session.",
          [
            "Clean the product",
            "Set up a plain background by the window",
            "Place a white card as reflector",
            "Mount the phone and choose 2×",
            "Shoot all angles and details",
            "Edit and crop to square",
          ],
          "Prepare, light, shoot, edit.",
        ),
      ),
      lesson(
        "ph-food",
        "Food photography",
        8,
        "Food photos need soft light, a clear angle and fresh food.",
        [
          TIP(
            "Shoot a few seconds after the food is served; sauces and greens look best when fresh.",
          ),
          UL(
            "Side or back window light makes texture glow.",
            "Angles: top-down (flat lay) for plates and tables; 45° for drinks and burgers; eye-level for stacks.",
            "Wipe plate edges; add props (cutlery, ingredients) but keep it simple.",
            "Shoot quickly while it's fresh; steam disappears fast.",
            "Turn flash off.",
          ),
        ],
        [
          Q(
            "Best angle for a flat plate of pilau?",
            ["Top-down", "From below", "Through a door", "Behind the cook"],
            0,
            "Flat lay shows the whole dish.",
          ),
          Q(
            "Light that shows texture best?",
            ["Side or back window light", "Flash", "Overhead fluorescent", "None"],
            0,
            "Shadows show texture.",
          ),
          Q(
            "Best angle for a tall burger?",
            ["Eye-level or 45°", "Top-down", "From under the table", "Ultra-wide close"],
            0,
            "Shows layers.",
          ),
        ],
        cameraLab(
          "Plate of food by the window: aperture f/2.8 or wider, flash off, focus on the food, put it on a thirds point, and expose correctly.",
          "food",
          [
            { type: "apertureMax", f: 2.8, label: "f/2.8 or wider" },
            { type: "flashOff", label: "Flash off" },
            { type: "focus", label: "Focused" },
            { type: "thirds", label: "On a thirds point" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "f/2.8 at 1/60, ISO 100; drag the plate onto a thirds intersection, then tap it.",
        ),
      ),
      lesson(
        "ph-modes",
        "HDR, night mode, panorama and RAW",
        8,
        "Your phone has special modes that solve specific problems.",
        [
          TIP(
            "Check that RAW is turned off when you only need photos for WhatsApp; files are many times bigger.",
          ),
          TABLE(
            ["Mode", "Solves", "Tip"],
            ["HDR", "Bright sky + dark ground in one photo", "Hold still; avoid moving subjects"],
            ["Night", "Low light without flash", "Hold 1–3 s or use support"],
            ["Panorama", "Very wide scenes", "Move slowly, keep phone level"],
            ["RAW / ProRAW / DNG", "Maximum editing flexibility", "Bigger files; must be edited"],
            ["Burst", "Fast action; choose the best frame", "Hold the shutter or swipe"],
            ["Macro", "Very close details", "Good light; steady hands"],
          ),
        ],
        [
          Q(
            "Bright sky and dark building in one shot?",
            ["HDR", "Panorama", "Burst", "Macro"],
            0,
            "Combines exposures.",
          ),
          Q(
            "Best mode to catch the perfect moment of a jump?",
            ["Burst", "Panorama", "RAW only", "Night"],
            0,
            "Many frames per second.",
          ),
          Q(
            "RAW files are…",
            ["Bigger and need editing", "Smaller", "Ready to post", "Videos"],
            0,
            "Unprocessed data.",
          ),
        ],
        matchLab(
          "Pick the mode for each situation.",
          ["HDR", "Burst", "Panorama"],
          [
            ["Sunset over the city with dark buildings", "HDR"],
            ["Child jumping into a pool", "Burst"],
            ["Wide view of the whole harbour", "Panorama"],
            ["Room with a bright window behind furniture", "HDR"],
            ["Goalkeeper diving for a ball", "Burst"],
            ["Long mountain range", "Panorama"],
          ],
          "Contrast → HDR; action → burst; width → panorama.",
        ),
      ),
    ]),
    chapter("Editing and professional work", "advanced", [
      lesson(
        "ph-edit-flow",
        "An editing workflow",
        8,
        "Editing turns good photos into great ones. Free apps like Snapseed and Lightroom Mobile do almost everything.",
        [
          OL(
            "Select: pick your best 10%.",
            "Crop and straighten.",
            "Exposure and contrast.",
            "Highlights and shadows.",
            "White balance / warmth.",
            "Saturation / vibrance (gently).",
            "Local fixes: brush, healing (remove spots).",
            "Sharpen lightly and export.",
          ),
          TIP(
            "Edit on a phone with brightness around 70%. At full brightness photos look brighter than they are.",
          ),
        ],
        [
          Q(
            "First step of editing?",
            ["Select the best photos", "Add filters to all", "Sharpen", "Export"],
            0,
            "Don't edit everything.",
          ),
          Q(
            "Free editing apps include…",
            ["Snapseed and Lightroom Mobile", "Excel", "Notepad", "WhatsApp only"],
            0,
            "Popular free tools.",
          ),
          Q(
            "Removing a small spot uses…",
            ["Healing", "Saturation", "Crop", "HDR"],
            0,
            "Local fix.",
          ),
        ],
        orderLab(
          "Put these edits in a sensible order.",
          [
            "Choose the best shot",
            "Crop and straighten",
            "Fix exposure and contrast",
            "Adjust white balance",
            "Remove spots with healing",
            "Export at full resolution",
          ],
          "Global fixes before local ones; export last.",
        ),
      ),
      lesson(
        "ph-adjust",
        "Key adjustments explained",
        8,
        "Each slider has a job. Knowing which slider fixes which problem saves time.",
        [
          TIP("Small moves are enough. If an edit is obvious, pull the slider back by half."),
          TABLE(
            ["Slider", "Fixes"],
            ["Exposure", "Whole photo too dark/bright"],
            ["Highlights", "Bright sky or white shirt losing detail"],
            ["Shadows", "Dark faces or shadows hiding detail"],
            ["Whites / Blacks", "Set the brightest and darkest points"],
            ["Vibrance", "Boost dull colours, protect skin"],
            ["Clarity / Structure", "Mid-tone texture; use little on faces"],
            ["Vignette", "Darken edges to focus attention"],
          ),
        ],
        [
          Q(
            "Sky is blown out white. Lower…",
            ["Highlights", "Shadows", "Vibrance", "Vignette"],
            0,
            "Recover bright detail.",
          ),
          Q(
            "Faces are dark in backlight. Raise…",
            ["Shadows", "Highlights", "Clarity", "Blacks"],
            0,
            "Lift dark areas.",
          ),
          Q(
            "Boost colours but protect skin with…",
            ["Vibrance", "Saturation 100", "Clarity", "Sharpen"],
            0,
            "Smarter saturation.",
          ),
        ],
        matchLab(
          "Which slider fixes it?",
          ["Highlights", "Shadows", "Vibrance"],
          [
            ["White wedding dress has no detail", "Highlights"],
            ["Face under a hat is too dark", "Shadows"],
            ["Market fruits look dull", "Vibrance"],
            ["Bright window is pure white", "Highlights"],
            ["Dark corner of the room hides details", "Shadows"],
            ["Green fields look grey on a cloudy day", "Vibrance"],
          ],
          "Bright areas = highlights; dark areas = shadows; colours = vibrance.",
        ),
      ),
      lesson(
        "ph-story",
        "Telling a story with a photo series",
        8,
        "A series of photos can tell a story that one photo can't, for social media, reports and portfolios.",
        [
          TIP("Shoot more close-ups than you think you need; details hold a series together."),
          UL(
            "Establishing shot: where are we? (wide)",
            "People and action: who and what (medium).",
            "Details: hands, tools, textures (close-ups).",
            "Emotion: faces, reactions.",
            "Closing shot: result or ending.",
            "Keep a consistent edit across the series.",
          ),
        ],
        [
          Q(
            "The establishing shot shows…",
            ["Where the story happens", "A detail", "The logo", "Nothing"],
            0,
            "Context.",
          ),
          Q(
            "Close-ups of hands and tools are…",
            ["Detail shots", "Establishing shots", "Selfies", "Panoramas"],
            0,
            "Texture and craft.",
          ),
          Q(
            "Why keep a consistent edit?",
            ["The series feels unified", "Bigger files", "Required", "Fewer photos"],
            0,
            "Cohesion.",
          ),
        ],
        orderLab(
          "Order a photo story about a fundi repairing a radio.",
          [
            "Wide shot of the small repair shop",
            "Fundi greeting a customer",
            "Close-up of hands opening the radio",
            "Soldering detail with smoke",
            "Customer smiling as the radio plays",
          ],
          "Wide → people → details → emotion/result.",
        ),
      ),
      lesson(
        "ph-events",
        "Event photography",
        9,
        "Events move fast and never repeat. Preparation and a shot list help you capture what matters.",
        [
          TIP(
            "Photograph the speakers from the side aisle, not from the middle in front of the guests.",
          ),
          UL(
            "Shot list: venue, key people, speeches, candid moments, groups, details (food, decor, signs).",
            "Charge batteries, carry a power bank, free up storage.",
            "Use 1/250 or faster for moving people indoors; raise ISO as needed.",
            "Be quiet and respectful; no flash during ceremonies unless allowed.",
            "Back up photos the same day.",
          ),
        ],
        [
          Q(
            "A shot list helps you…",
            ["Not miss key moments", "Edit faster only", "Avoid paying", "Use flash"],
            0,
            "Plan ahead.",
          ),
          Q(
            "Shutter for people moving indoors?",
            ["1/250 or faster", "1/4", "1 s", "1/15"],
            0,
            "Freeze movement.",
          ),
          Q(
            "When should you back up event photos?",
            ["The same day", "Next year", "Never", "After deleting"],
            0,
            "Avoid loss.",
          ),
        ],
        cameraLab(
          "Graduation portrait outside in the shade: 1/250 s or faster to freeze movement, subject on a thirds point and focused, correct exposure.",
          "portrait",
          [
            { type: "shutterMin", denom: 250, label: "Shutter 1/250 or faster" },
            { type: "thirds", label: "Subject on a thirds point" },
            { type: "focus", label: "Focused" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "f/4 at 1/250, ISO 100 works in shade.",
        ),
      ),
      lesson(
        "ph-property",
        "Rooms, buildings and real estate",
        8,
        "Property photos must show space and light honestly. Straight lines and wide views matter most.",
        [
          UL(
            "Use 0.5× ultra-wide from a corner at chest height.",
            "Keep vertical lines vertical (phone level, no tilting up).",
            "Turn on all lights, open curtains, tidy the room.",
            "Shoot exteriors in soft morning or late-afternoon light.",
            "HDR helps with bright windows.",
            "Use f/8 or more for everything in focus if your phone allows.",
          ),
          WARN(
            "Don't use ultra-wide to make a tiny room look huge. Misleading photos damage trust.",
          ),
        ],
        [
          Q(
            "Best lens for interiors?",
            ["0.5× from a corner", "5× telephoto", "Front camera", "Digital zoom"],
            0,
            "Shows the space.",
          ),
          Q(
            "Walls look like they are falling backwards because…",
            ["The phone was tilted up", "Low ISO", "HDR", "Good light"],
            0,
            "Keep the phone level.",
          ),
          Q(
            "Interiors with bright windows benefit from…",
            ["HDR", "Burst", "Panorama", "Flash only"],
            0,
            "Balance inside and outside.",
          ),
        ],
        cameraLab(
          "Exterior of a building in sun: use the 0.5× lens, grid on, aperture f/8 or narrower, and correct exposure.",
          "landscape",
          [
            { type: "lens", value: "0.5x", label: "0.5× lens" },
            { type: "grid", label: "Grid on (to keep lines straight)" },
            { type: "apertureMin", f: 8, label: "f/8 or narrower" },
            { type: "exposure", label: "Correct exposure" },
          ],
          "f/8 at 1/500, ISO 100.",
        ),
      ),
      lesson(
        "ph-files",
        "Resolution, file formats and storage",
        8,
        "Know your files: how big they are, what format to send, and how many photos fit on your phone.",
        [
          TABLE(
            ["Format", "Use"],
            ["HEIC", "Default on iPhones; small, high quality; convert for some websites"],
            ["JPG", "Universal; best for sharing"],
            ["PNG", "Graphics and screenshots"],
            ["RAW / DNG", "Editing; large files"],
          ),
          P("Megapixels = width × height ÷ 1,000,000. A 4000 × 3000 photo is 12 MP."),
          UL(
            "Back up to Google Photos, iCloud or a computer weekly.",
            "Print size at 300 dpi = pixels ÷ 300 inches.",
          ),
        ],
        [
          Q(
            "4000 × 3000 pixels is…",
            ["12 MP", "7 MP", "120 MP", "1.2 MP"],
            0,
            "12,000,000 pixels.",
          ),
          Q(
            "Most universal format to send?",
            ["JPG", "DNG", "HEIC", "PSD"],
            0,
            "Opens everywhere.",
          ),
          Q(
            "How often should you back up?",
            ["Regularly (e.g. weekly)", "Never", "Once in life", "Only when lost"],
            0,
            "Phones get lost.",
          ),
        ],
        calcLab(
          "Work with resolution and storage.",
          [
            { label: "Megapixels of 4080 × 3060", answer: 12.48, tol: 0.002, unit: "MP" },
            {
              label: "Max print width at 300 dpi for 4080 px (inches)",
              answer: 13.6,
              tol: 0.002,
              unit: "in",
            },
            {
              label:
                "Photos of 3.5 MB that fit in 20 GB free space (use 1 GB = 1000 MB, round down)",
              answer: 5714,
              tol: 0.0002,
              unit: "photos",
            },
          ],
          "Multiply for MP; divide by 300 for inches; 20,000 ÷ 3.5 for photos.",
        ),
      ),
      lesson(
        "ph-ethics",
        "Consent, privacy and copyright",
        8,
        "Photographing people and places comes with responsibilities.",
        [
          UL(
            "Ask before photographing people, especially children, and always before using their photo in adverts.",
            "Respect places where photography is not allowed (some government buildings, military sites, religious ceremonies).",
            "You own the copyright of photos you take, but the people in them have rights too.",
            "Watermark previews you send to clients; deliver full files after payment.",
            "Never edit photos to mislead (e.g. hiding damage on products for sale).",
          ),
          WARN(
            "Photographing military or restricted sites can get you arrested. Check signs and ask.",
          ),
        ],
        [
          Q(
            "Before using a customer's photo in an advert you need…",
            ["Their permission", "Nothing", "A filter", "A tripod"],
            0,
            "Consent.",
          ),
          Q(
            "Who owns the copyright of a photo you took?",
            ["You (usually)", "The phone company", "Instagram", "Nobody"],
            0,
            "The creator.",
          ),
          Q(
            "Editing away a scratch on a phone you're selling is…",
            ["Misleading", "Good practice", "Required", "HDR"],
            0,
            "Be honest.",
          ),
        ],
        matchLab(
          "OK or not OK?",
          ["OK", "Not OK"],
          [
            ["Asking a market seller before taking their portrait", "OK"],
            ["Posting a stranger's child online without permission", "Not OK"],
            ["Sending clients watermarked previews", "OK"],
            ["Photographing a restricted military area", "Not OK"],
            ["Showing a product's real condition", "OK"],
            ["Using someone else's photo as your portfolio work", "Not OK"],
          ],
          "Consent, honesty and respect.",
        ),
      ),
      lesson(
        "ph-business",
        "Earning with smartphone photography",
        8,
        "Shops, restaurants, real-estate agents and online sellers need good photos. A phone and good skills are enough to start.",
        [
          TIP("Ask happy clients for a short written review you can share with their permission."),
          UL(
            "Services: product photos, menu photos, small events, headshots, property listings.",
            "Build a portfolio with 15–20 of your best photos on Instagram or a simple website.",
            "Price per photo, per hour, or per package.",
            "Deliver edited JPGs via Google Drive or WeTransfer.",
            "Sell stock photos on sites like Shutterstock, Adobe Stock or Unsplash+ (check requirements).",
          ),
        ],
        [
          Q(
            "How many photos for a starting portfolio?",
            ["15–20 of your best", "500", "1", "None"],
            0,
            "Quality first.",
          ),
          Q(
            "Good delivery method for client photos?",
            ["Google Drive link", "Printed on paper only", "Bluetooth to everyone", "SMS"],
            0,
            "Easy to download.",
          ),
          Q(
            "Which clients often need product photos?",
            ["Online sellers", "Nobody", "Only banks", "Only schools"],
            0,
            "E-commerce.",
          ),
        ],
        calcLab(
          "Price a product-photo job for an online shop.",
          [
            { label: "30 products × 3 photos each = photos", answer: 90, tol: 0, unit: "photos" },
            { label: "At TSh 3,000 per edited photo, total", answer: 270000, tol: 0, unit: "TSh" },
            {
              label: "Your costs are TSh 40,000 (transport, props). Profit",
              answer: 230000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "Photos × price, then subtract costs.",
        ),
      ),
    ]),
  ],
};
