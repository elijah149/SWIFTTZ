import {
  box,
  calcLab,
  chapter,
  CODE,
  designLab,
  E,
  H,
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
  txt,
  UL,
  WARN,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

const IG = { w: 1080, h: 1080 };

export const canvaCourse: LearnCourse = {
  slug: "canva-for-beginners",
  app: "canva",
  title: E("Canva for Beginners"),
  tagline: E(
    "Design social posts, flyers, presentations, videos and brand kits in Canva, from your first template to client-ready work. Every section has a hands-on design tool.",
  ),
  chapters: [
    chapter("Getting started with Canva", "beginner", [
      lesson(
        "canva-intro",
        "What Canva is and how to start",
        7,
        "Canva is an online design tool that runs in the browser and on phones. You start from a template or a blank page, drag in text, photos and shapes, then download or share.",
        [
          TABLE(
            ["Plan", "Good for", "Key extras"],
            ["Free", "Students, personal posts", "Thousands of templates, 5 GB storage"],
            [
              "Pro",
              "Freelancers, small businesses",
              "Brand Kit, Background Remover, Magic Resize, premium photos",
            ],
            ["Teams", "Companies and agencies", "Shared brand kits, approvals, team folders"],
            ["Education", "Verified teachers and students", "Pro features free for classes"],
          ),
          UL(
            "Sign up at canva.com with Google, email or phone. Use the same account on the phone app.",
            'Everything saves automatically to Projects. Name your designs clearly, e.g. "2026-12 SwiftTech Promo Post".',
            "Canva works offline only partly: you need internet to load templates, photos and fonts.",
          ),
          TIP(
            "Start from a template even when you plan to change everything. Templates give you a tested layout, spacing and font pairing.",
          ),
        ],
        [
          Q(
            "Which Canva plan adds Brand Kit and Background Remover?",
            ["Free", "Pro", "Print", "Offline"],
            1,
            "Both are Pro features (also in Teams and Education).",
          ),
          Q(
            "Where are your saved designs?",
            ["Downloads", "Projects", "Templates", "Apps"],
            1,
            "Canva autosaves every design to Projects.",
          ),
          Q(
            "Why start from a template?",
            [
              "It's required",
              "It gives a tested layout and font pairing",
              "It removes the watermark",
              "It prints faster",
            ],
            1,
            "You inherit good structure, then customise.",
          ),
        ],
        matchLab(
          "Match each need to the Canva plan that fits it best.",
          ["Free", "Pro", "Teams"],
          [
            ["A student making a birthday poster", "Free"],
            ["A freelancer who needs Background Remover", "Pro"],
            ["An agency with 10 designers sharing one brand kit", "Teams"],
            ["Posting a quick WhatsApp status image", "Free"],
            ["One person resizing a post to 6 formats with Magic Resize", "Pro"],
            ["A company needing design approvals from a manager", "Teams"],
          ],
          "Pro is for one person who needs premium tools; Teams adds sharing and approvals.",
        ),
      ),
      lesson(
        "canva-interface",
        "A tour of the Canva editor",
        8,
        "The editor has a left side panel (Design, Elements, Text, Uploads, Apps), a top toolbar that changes with what you select, and the page in the middle.",
        [
          TABLE(
            ["Part", "What you do there"],
            ["Design tab", "Templates, layouts and styles (colour + font combos)"],
            ["Elements", "Shapes, lines, graphics, photos, videos, frames, grids, charts"],
            ["Text", "Headings, subheadings, body text and font combinations"],
            ["Uploads", "Your own photos, logos, videos and audio"],
            ["Top toolbar", "Font, size, colour, effects, animate, position, transparency"],
            ["Bottom bar", "Notes, timer, page view, zoom"],
          ),
          KEYS(
            ["T", "Add a text box"],
            ["R / C / L", "Add rectangle / circle / line"],
            ["Ctrl + D", "Duplicate"],
            ["Ctrl + G", "Group"],
            ["Alt + Shift + T", "Tidy up / align"],
            ["Ctrl + Z", "Undo"],
          ),
          TIP(
            "Right-click any element to see layer options (bring forward, send backward), lock, link, and comment.",
          ),
        ],
        [
          Q(
            "Where do you find frames and grids?",
            ["Text", "Elements", "Uploads", "Projects"],
            1,
            "Frames and grids are in Elements.",
          ),
          Q(
            "The shortcut to add a text box is?",
            ["T", "X", "Ctrl + T", "Shift + T"],
            0,
            "Press T on the page.",
          ),
          Q(
            "The top toolbar changes depending on…",
            ["The time", "What you selected", "Your plan", "The page size"],
            1,
            "Select text and you see font tools; select a photo and you see image tools.",
          ),
        ],
        matchLab(
          "Sort each item into the part of Canva where you find it.",
          ["Elements", "Text", "Uploads"],
          [
            ["Frames and grids", "Elements"],
            ["Your company logo file", "Uploads"],
            ["Font combinations", "Text"],
            ["Charts", "Elements"],
            ["A video you recorded on your phone", "Uploads"],
            ['"Add a heading" button', "Text"],
          ],
          "Anything you created yourself lives in Uploads.",
        ),
      ),
      lesson(
        "canva-sizes",
        "Choosing the right size and template",
        8,
        "Size first, design second. A post designed for Instagram looks wrong as a YouTube thumbnail. Pick the right page size before you place anything.",
        [
          TABLE(
            ["Use", "Size (px)", "Ratio"],
            ["Instagram / Facebook post", "1080 × 1080", "1:1"],
            ["Instagram/WhatsApp story, Reel, TikTok", "1080 × 1920", "9:16"],
            ["YouTube thumbnail", "1280 × 720", "16:9"],
            ["Facebook cover", "1640 × 624", "≈ 2.6:1"],
            ["Presentation", "1920 × 1080", "16:9"],
            ["A4 flyer (print)", "210 × 297 mm", "≈ 1:1.41"],
          ),
          UL(
            'Search templates with the size word: "Instagram post bakery", "A4 flyer workshop".',
            "Custom size: Create a design → Custom size → width, height, unit (px, mm, in).",
            "Magic Resize / Resize & Magic Switch (Pro) copies a design into other sizes.",
          ),
          WARN(
            "Keep important text away from the top and bottom 250 px of a story. Phone apps put buttons and names there.",
          ),
        ],
        [
          Q(
            "What size is a standard Instagram post?",
            ["1280 × 720", "1080 × 1080", "1920 × 1080", "1080 × 1920"],
            1,
            "Square 1:1.",
          ),
          Q(
            "A WhatsApp status uses which ratio?",
            ["1:1", "9:16", "16:9", "4:3"],
            1,
            "Vertical, full phone screen.",
          ),
          Q(
            "Which feature copies a design into other sizes?",
            ["Magic Resize", "Duplicate page", "Crop", "Group"],
            0,
            "Resize & Magic Switch (Pro).",
          ),
        ],
        designLab(
          'Set the page to Instagram post 1080×1080 and make sure the heading "Grand Opening" is at least 80 px.',
          { w: 1280, h: 720, bg: "#fff7ed" },
          [
            txt("h", "Grand Opening", 90, 260, 900, 64, { weight: 700, color: "#7c2d12" }),
            txt("s", "Saturday 9 am · Kariakoo", 90, 380, 900, 36, { color: "#9a3412" }),
          ],
          [
            { type: "size", w: 1080, h: 1080, label: "Page is 1080 × 1080" },
            {
              type: "text",
              includes: "Grand Opening",
              minSize: 80,
              label: "Heading is 80 px or bigger",
            },
          ],
          "Use the size menu at the top left. Click the heading and raise the size in the panel.",
        ),
      ),
      lesson(
        "canva-text",
        "Text and typography in Canva",
        9,
        "Good text has a clear hierarchy: one big headline, a smaller subheading, and small body text. Two fonts are enough for almost any design.",
        [
          OL(
            "Headline: 2–6 words, the biggest and boldest.",
            "Subheading: explains the headline, about half its size.",
            "Body / details: date, place, price, contact.",
            'Call to action: "Book now", "Call 0676 100 171".',
          ),
          UL(
            "Use Canva's font combinations (Text → Font combinations) to get pairs that already match.",
            "Spacing: the Spacing tool sets letter spacing and line height (1.2–1.5 for body).",
            "Effects: Shadow, Lift, Splice, Outline make text readable on photos; use one effect, not five.",
            "Text on photos: add a dark transparent rectangle behind the text, or use a photo with empty space.",
          ),
          TIP(
            "Squint test: blur your eyes and look at the design. You should see the headline first, then the details.",
          ),
        ],
        [
          Q(
            "How many fonts are usually enough in one design?",
            ["1–2", "4–5", "As many as you like", "Exactly 3"],
            0,
            "One for headings, one for body.",
          ),
          Q(
            "A good line height for body text is about?",
            ["0.8", "1.2–1.5", "3", "5"],
            1,
            "Enough air between lines without gaps.",
          ),
          Q(
            "Best way to make white text readable on a busy photo?",
            [
              "Make it smaller",
              "Add a dark transparent shape behind it",
              "Use 5 effects",
              "Use red text",
            ],
            1,
            "A scrim improves contrast.",
          ),
        ],
        designLab(
          'Fix the hierarchy: make the headline "Learn Arduino" at least 2.5× the size of the smallest text, and use no more than 2 fonts.',
          { ...IG, bg: "#0f3d2e" },
          [
            txt("h", "Learn Arduino", 90, 260, 900, 56, {
              color: "#fdf6e3",
              font: "Playfair Display",
              weight: 700,
            }),
            txt("s", "4-week weekend class", 90, 380, 900, 52, {
              color: "#fdf6e3",
              font: "Montserrat",
            }),
            txt("d", "Starts 10 January · DIT Hall 3", 90, 480, 900, 40, {
              color: "#c9d8cf",
              font: "Courier New",
            }),
          ],
          [
            { type: "hierarchy", ratio: 2.5, label: "Biggest text ≥ 2.5× the smallest" },
            { type: "maxFonts", max: 2, label: "2 fonts or fewer" },
            { type: "contrast", min: 4.5, label: "All text readable (contrast ≥ 4.5)" },
          ],
          "Raise the headline to about 110 px, lower the details to about 40 px, and switch the details font to Montserrat.",
        ),
      ),
      lesson(
        "canva-colour",
        "Colour, backgrounds and contrast",
        8,
        "Colour sets the mood, but contrast decides whether people can read it. Dark text on light backgrounds, or light text on dark ones.",
        [
          UL(
            "Pick 2–3 colours: a main colour, a neutral (white/dark), and one accent for buttons and prices.",
            "Get colours from a photo: click the colour square → Photo colours.",
            "Accessibility: text needs a contrast ratio of at least 4.5:1 (3:1 for very large text).",
            "Gradients and textures look good behind short text only.",
          ),
          TABLE(
            ["Pair", "Contrast", "Readable?"],
            ["Black on white", "21:1", "Excellent"],
            ["Dark green on cream", "~10:1", "Very good"],
            ["Yellow on white", "~1.1:1", "No"],
            ["Red on green", "~1.3:1", "No, and hard for colour-blind viewers"],
          ),
          WARN(
            "About 1 in 12 men has some colour blindness. Never rely on red vs green alone to show meaning.",
          ),
        ],
        [
          Q(
            "Minimum contrast ratio for normal text (WCAG AA)?",
            ["1.5:1", "3:1", "4.5:1", "10:1"],
            2,
            "4.5:1 for normal text.",
          ),
          Q(
            "Where can Canva pull colours from automatically?",
            ["Photo colours", "Fonts", "Uploads", "Grids"],
            0,
            "Photo colours under the colour picker.",
          ),
          Q(
            "Which pair is hardest to read?",
            ["Black on white", "Yellow on white", "White on navy", "Dark green on cream"],
            1,
            "Almost no contrast.",
          ),
        ],
        designLab(
          "This poster is unreadable. Change the background so that every text passes contrast 4.5:1.",
          { ...IG, bg: "#fde047" },
          [
            txt("h", "Tech Club Meetup", 90, 300, 900, 100, { weight: 700, color: "#ffffff" }),
            txt("s", "Every Saturday · 2 pm", 90, 460, 900, 48, { color: "#f8fafc" }),
          ],
          [
            { type: "contrast", min: 4.5, label: "All text has contrast ≥ 4.5" },
            { type: "bg", not: "#fde047", label: "Background changed" },
          ],
          "White text needs a dark background: try #0f3d2e or #111827 from the background swatches.",
        ),
      ),
      lesson(
        "canva-elements",
        "Elements: shapes, icons, photos, frames and grids",
        8,
        "Elements turn a plain page into a design. Use them to guide the eye, not to fill every corner.",
        [
          TABLE(
            ["Element", "Use it for"],
            ["Shapes", "Buttons, banners, background blocks behind text"],
            ["Lines", "Dividers, arrows, connecting steps"],
            ["Graphics / icons", "Explaining ideas quickly (phone, location, clock)"],
            ["Frames", "Putting a photo inside a circle, phone or laptop shape"],
            ["Grids", "Photo collages that stay neatly aligned"],
            ["Charts & tables", "Numbers in reports and presentations"],
          ),
          UL(
            "Keep icons from the same style (all line, or all filled).",
            'Search with style words: "phone icon line", "leaf flat green".',
            "Lock elements you don't want to move by accident (padlock in the toolbar).",
          ),
          TIP(
            "White space is an element too. Empty space around the headline makes it look more important.",
          ),
        ],
        [
          Q(
            "To put a photo inside a circle you use a…",
            ["Grid", "Frame", "Line", "Chart"],
            1,
            "Drop the photo onto a circle frame.",
          ),
          Q(
            "Icons in one design should be…",
            ["Different styles", "The same style", "All colourful", "As many as possible"],
            1,
            "Consistency looks professional.",
          ),
          Q(
            "How do you stop an element from moving accidentally?",
            ["Group it", "Lock it", "Duplicate it", "Hide it"],
            1,
            "The padlock in the toolbar.",
          ),
        ],
        matchLab(
          "Choose the best element for each job.",
          ["Frame", "Grid", "Shape"],
          [
            ["Profile photo in a circle", "Frame"],
            ["Four product photos in a neat collage", "Grid"],
            ['A coloured "Buy now" button', "Shape"],
            ["Screenshot shown inside a phone mock-up", "Frame"],
            ["A dark band behind white text", "Shape"],
            ["Event photo album with equal gaps", "Grid"],
          ],
          "Frames hold one photo in a shape; grids hold several photos in a layout.",
        ),
      ),
      lesson(
        "canva-photos",
        "Uploading, cropping and editing photos",
        9,
        "Your own photos make designs authentic. Upload them, crop for the format, and use Edit to fix light and colour.",
        [
          OL(
            "Uploads → Upload files (or drag files onto the page).",
            "Drag the photo onto the page or into a frame.",
            "Double-click to crop; drag to reposition inside the frame.",
            "Edit → Adjust (brightness, contrast, warmth) or Filters.",
            "Pro: BG Remover to cut out the background.",
          ),
          UL(
            "Use photos at least as wide as your design (1080 px for posts).",
            "Prefer real photos of your products and team over stock photos for trust.",
            "Flip and transparency are in the toolbar.",
          ),
          WARN(
            "Only upload photos you own or have permission to use. Photos of people need their consent, especially for adverts.",
          ),
        ],
        [
          Q(
            "How do you crop a photo in Canva?",
            ["Right-click → Delete", "Double-click the photo", "Press T", "Use Grids"],
            1,
            "Double-click enters crop mode.",
          ),
          Q(
            "Minimum width for a photo used in an Instagram post?",
            ["300 px", "1080 px", "100 px", "Any"],
            1,
            "Smaller photos look blurry.",
          ),
          Q(
            "Before using a customer's photo in an advert you need…",
            ["Nothing", "Their permission", "A Pro account", "A frame"],
            1,
            "Consent matters.",
          ),
        ],
        orderLab(
          "Put the steps for a product photo post in the right order.",
          [
            "Upload the product photo",
            "Drag it into a frame on the page",
            "Double-click to crop and position",
            "Adjust brightness and warmth",
            "Remove the background (Pro) if needed",
            "Add the price and call to action",
          ],
          "Upload first, place it, crop, fix the light, then add text.",
        ),
      ),
      lesson(
        "canva-align",
        "Alignment, spacing and positioning",
        8,
        "Aligned designs look professional even when they are simple. Canva shows pink guide lines when elements line up.",
        [
          UL(
            "Pick one alignment for text blocks: all left or all centred. Mixing them looks messy.",
            "Keep a safe margin of about 5–8% of the width around the edges.",
            "Position (toolbar) → Align left / centre / right relative to the page.",
            "Tidy up / Space evenly gives equal gaps between several elements.",
            "Show rulers and guides: File → View settings → Show rulers and guides.",
          ),
          KEYS(
            ["Shift + drag", "Move in a straight line"],
            ["Alt + drag", "Duplicate while moving"],
            ["Arrow keys", "Nudge 1 px (Shift: 10 px)"],
          ),
          TIP(
            "Left-aligned text is easier to read than centred text when you have more than two lines.",
          ),
        ],
        [
          Q(
            "A safe margin around a design is about…",
            ["0%", "5–8% of the width", "50%", "1 px"],
            1,
            "It keeps text away from the edge.",
          ),
          Q(
            "Which tool gives equal gaps between elements?",
            ["Tidy up / Space evenly", "Crop", "Lock", "Flip"],
            0,
            "Position → Space evenly.",
          ),
          Q(
            "Mixing left and centred text blocks usually looks…",
            ["Professional", "Messy", "Bigger", "Brighter"],
            1,
            "Choose one alignment.",
          ),
        ],
        designLab(
          "Left-align all three text blocks on the same x position and keep everything at least 60 px from the edges.",
          { ...IG, bg: "#f8fafc" },
          [
            txt("h", "Phone Repair", 20, 200, 800, 96, { weight: 700, color: "#0f3d2e" }),
            txt("s", "Screens · Batteries · Charging ports", 140, 360, 800, 44, {
              color: "#1f2937",
            }),
            txt("c", "Call 0676 100 171", 70, 900, 800, 52, { weight: 700, color: "#2f9e66" }),
          ],
          [
            {
              type: "align",
              mode: "left",
              minCount: 3,
              label: "3 text blocks share one left edge",
            },
            { type: "margin", min: 60, label: "Everything ≥ 60 px from the edges" },
          ],
          'Select each text and set x to 86 with the "Left 8%" button (8% of 1080 = 86).',
        ),
      ),
      lesson(
        "canva-download",
        "Downloading, sharing and file types",
        7,
        "The right file type keeps your design sharp and small. Share → Download lets you choose.",
        [
          TABLE(
            ["Type", "Best for"],
            ["PNG", "Social posts with text and logos (sharp edges)"],
            ["JPG", "Photo-heavy posts where smaller size matters"],
            ["PDF Standard", "Sharing documents and slides by email"],
            ["PDF Print", "Sending to a print shop (high quality, crop marks optional)"],
            ["MP4", "Animated posts and videos"],
            ["GIF", "Short looping animations"],
            ["SVG (Pro)", "Logos that must scale to any size"],
          ),
          UL(
            "Share a view-only or edit link instead of downloading for feedback.",
            "Schedule posts directly to social media with Content Planner (Pro).",
            "Name downloads clearly before sending.",
          ),
        ],
        [
          Q(
            "Best format for a logo that must scale to any size?",
            ["JPG", "PNG", "SVG", "GIF"],
            2,
            "Vector format.",
          ),
          Q(
            "You send a flyer to a print shop. Choose…",
            ["PNG", "PDF Print", "GIF", "MP4"],
            1,
            "High quality for printing.",
          ),
          Q(
            "An animated post should be downloaded as…",
            ["MP4", "JPG", "PDF Standard", "TXT"],
            0,
            "Video format.",
          ),
        ],
        matchLab(
          "Match each design to the best download format.",
          ["PNG", "PDF Print", "MP4"],
          [
            ["Instagram post with a logo and sharp text", "PNG"],
            ["A5 flyer for the printer", "PDF Print"],
            ["Animated TikTok promo", "MP4"],
            ["Business cards for printing", "PDF Print"],
            ["WhatsApp status with an animated headline", "MP4"],
            ["Facebook event cover with text", "PNG"],
          ],
          "Print = PDF Print; moving = MP4; sharp still graphics = PNG.",
        ),
      ),
    ]),
    chapter("Designing real projects", "intermediate", [
      lesson(
        "canva-brand",
        "Brand Kit: colours, fonts and logos",
        9,
        "A brand looks the same everywhere. Canva's Brand Kit stores your logos, colours and fonts so every design starts on-brand.",
        [
          OL(
            "Brand → Add new → upload logos (full colour, white, icon).",
            "Add colour palette: 1 primary, 1 secondary, 1 accent, 2 neutrals.",
            "Set fonts for Heading, Subheading and Body.",
            "Add brand photos and graphics.",
            "Create Brand Templates from your best designs.",
          ),
          UL(
            "Write a simple brand guide: logo spacing, minimum size, colour codes (HEX), do's and don'ts.",
            "Use the same HEX codes in Canva, on your website and on printed material.",
          ),
          CODE(
            "Primary  #2F9E66\nDark     #0F3D2E\nAccent   #F5B041\nLight    #F8FAFC\nText     #111827",
            "Example brand palette (HEX)",
          ),
        ],
        [
          Q(
            "What does a Brand Kit store?",
            ["Passwords", "Logos, colours and fonts", "Invoices", "Videos only"],
            1,
            "Your visual identity.",
          ),
          Q(
            "How many accent colours does a simple palette need?",
            ["One", "Ten", "None ever", "Five"],
            0,
            "One strong accent is enough.",
          ),
          Q(
            "Why use HEX codes everywhere?",
            [
              "They're shorter",
              "The colour stays identical across tools",
              "Canva requires it",
              "They print faster",
            ],
            1,
            "Consistency.",
          ),
        ],
        designLab(
          "Make this post on-brand: use at most 3 colours (not counting the background) and at most 2 fonts.",
          { ...IG, bg: "#f8fafc" },
          [
            box("b", 0, 760, 1080, 320, "#0f3d2e"),
            txt("h", "New Arrivals", 86, 220, 900, 110, {
              weight: 700,
              color: "#111827",
              font: "Poppins",
            }),
            txt("s", "ESP32 · Sensors · Servo motors", 86, 400, 900, 48, {
              color: "#7c3aed",
              font: "Playfair Display",
            }),
            txt("c", "Shop now", 86, 880, 600, 64, {
              weight: 700,
              color: "#facc15",
              font: "Courier New",
            }),
          ],
          [
            { type: "maxColors", max: 3, label: "3 colours or fewer" },
            { type: "maxFonts", max: 2, label: "2 fonts or fewer" },
            { type: "contrast", min: 4.5, label: "Text is readable" },
          ],
          "Change the purple subtitle to #111827 (a colour you already use), then set every font to Poppins.",
        ),
      ),
      lesson(
        "canva-social",
        "Designing social media posts that stop the scroll",
        9,
        "People scroll fast. A post has about one second to say what it is about. Big message, strong visual, clear action.",
        [
          OL(
            "Hook: one short headline (or a striking photo).",
            "Proof: price, benefit, or result in a few words.",
            "Brand: logo small in a corner.",
            "Call to action: what to do next.",
          ),
          UL(
            "Use 9:16 for stories/Reels, 1:1 or 4:5 for feed posts.",
            "Carousels (several slides) are great for tips and tutorials.",
            "Keep text to about 20% of the image for adverts.",
            "Make a series: same layout, new content each week.",
          ),
          TIP("Check your post on a phone at arm's length before posting."),
        ],
        [
          Q(
            "How long does a post have to grab attention?",
            ["About 1 second", "1 minute", "10 minutes", "It doesn't matter"],
            0,
            "Scrolling is fast.",
          ),
          Q(
            "Best format for a tips series of 5 slides?",
            ["Carousel", "Cover photo", "PDF", "GIF"],
            0,
            "Swipeable slides.",
          ),
          Q(
            "Where should the logo go?",
            ["Huge in the centre", "Small in a corner", "Nowhere", "Repeated 5 times"],
            1,
            "Brand without stealing focus.",
          ),
        ],
        designLab(
          'Build a sale post: add a headline containing "50% OFF" at 120 px or bigger, keep all text readable and 60 px from the edges.',
          { ...IG, bg: "#111827" },
          [
            txt("s", "Multimeters this week only", 86, 520, 900, 48, { color: "#f8fafc" }),
            txt("c", "WhatsApp 0676 100 171", 86, 900, 900, 44, { color: "#f5b041", weight: 700 }),
          ],
          [
            {
              type: "text",
              includes: "50% OFF",
              minSize: 120,
              label: 'Headline "50% OFF" ≥ 120 px',
            },
            { type: "contrast", min: 4.5, label: "All text readable" },
            { type: "margin", min: 60, label: "Margins ≥ 60 px" },
          ],
          "Add text (T button), type 50% OFF, set size 160 and colour white or #f5b041.",
        ),
      ),
      lesson(
        "canva-flyers",
        "Flyers and posters",
        9,
        "A flyer must work from 3 metres away (headline) and from 30 cm (details). Plan the reading order from top to bottom.",
        [
          OL(
            "Headline (event or offer).",
            "Key image.",
            "Who / what / when / where.",
            "Price or benefit.",
            "Contact, QR code and logo.",
          ),
          UL(
            "Use A4 or A5 portrait for notice boards, A6 for handouts.",
            "QR codes: Apps → QR Code; test with your phone before printing.",
            "Leave 3 mm bleed if the background colour touches the edge (File → Show print bleed).",
          ),
          WARN("Always print one test copy. Colours on paper are darker than on screen."),
        ],
        [
          Q(
            "From how far should a flyer headline be readable?",
            ["About 3 m", "10 cm", "50 m", "It doesn't matter"],
            0,
            "People glance from a distance.",
          ),
          Q(
            "How do you add a QR code in Canva?",
            ["Apps → QR Code", "Uploads", "Grids", "Fonts"],
            0,
            "Then test it.",
          ),
          Q(
            "Bleed is needed when…",
            [
              "Background colour touches the edge",
              "You use PNG",
              "There is no text",
              "Always for social posts",
            ],
            0,
            "Printers trim slightly.",
          ),
        ],
        designLab(
          'Design an A4 flyer: page 794×1123, a headline with "Workshop" at 70 px or bigger, at least one image, text centred, and readable.',
          { w: 1080, h: 1080, bg: "#ffffff" },
          [
            txt("d", "Saturday 14 Dec · DIT Hall 3 · Free", 100, 760, 594, 32, {
              color: "#1f2937",
              align: "center",
            }),
          ],
          [
            { type: "size", w: 794, h: 1123, label: "A4 size (794 × 1123)" },
            {
              type: "text",
              includes: "Workshop",
              minSize: 70,
              label: 'Headline "Workshop" ≥ 70 px',
            },
            { type: "count", el: "image", min: 1, label: "At least one image" },
            {
              type: "align",
              mode: "center",
              minCount: 2,
              label: "2+ text blocks centred on the page",
            },
            { type: "contrast", min: 4.5, label: "All text readable" },
          ],
          'Choose "A4 flyer" size, add an image, add the headline, then use the Centre button on each text.',
        ),
      ),
      lesson(
        "canva-presentations",
        "Presentations in Canva",
        8,
        "Canva presentations combine design templates with presenter tools: notes, timers, Magic Shortcuts and remote control from a phone.",
        [
          UL(
            "Choose a presentation template and stick to its layouts.",
            "Present → Presenter view shows notes and the next slide.",
            "Magic shortcuts while presenting: B blur, C confetti, D drumroll, Q quiet, 1–9 timer.",
            "Present and record: record yourself with the slides for online classes.",
            "Download as PPTX if someone must present in PowerPoint.",
          ),
          TIP("One message per slide. Put long explanations in the notes."),
        ],
        [
          Q(
            "Which key adds a drumroll while presenting?",
            ["D", "B", "Q", "T"],
            0,
            "Magic shortcuts.",
          ),
          Q(
            "Where do you see notes and the next slide?",
            ["Presenter view", "Projects", "Brand Kit", "Uploads"],
            0,
            "Present → Presenter view.",
          ),
          Q(
            "Someone must present your deck in PowerPoint. Download as…",
            ["PNG", "PPTX", "MP3", "SVG"],
            1,
            "Microsoft PowerPoint format.",
          ),
        ],
        orderLab(
          "Order the steps to prepare and deliver a Canva presentation.",
          [
            "Pick a presentation template",
            "Write one message per slide",
            "Add speaker notes",
            "Rehearse in Presenter view",
            "Present (or Present and record)",
            "Share the link or download PDF for the audience",
          ],
          "Plan the content before rehearsing.",
        ),
      ),
      lesson(
        "canva-video",
        "Animation and short videos in Canva",
        9,
        "Canva can animate text and make short videos for Reels, TikTok and WhatsApp status with music and captions.",
        [
          UL(
            "Animate (toolbar): page animations or element animations (Rise, Pan, Typewriter).",
            "Video: add clips to the timeline, trim with the scissors, split with S.",
            "Audio: Elements → Audio, or upload your own; lower music when someone speaks.",
            "Captions: Pro auto-captions for voice-overs.",
            "Download MP4 1080p for social media.",
          ),
          TIP(
            "First 3 seconds decide if people keep watching: start with motion and a bold line of text.",
          ),
        ],
        [
          Q(
            "Which ratio for a Reel or TikTok?",
            ["9:16", "16:9", "1:1", "4:3"],
            0,
            "Vertical full screen.",
          ),
          Q(
            "What should happen to music when someone speaks?",
            ["Louder", "Lower volume", "Remove voice", "Nothing"],
            1,
            "Duck the music.",
          ),
          Q(
            "The most important part of a short video is…",
            ["The last frame", "The first 3 seconds", "The file name", "The credits"],
            1,
            "The hook.",
          ),
        ],
        timelineLab(
          'Make a 9:16 promo under 15 seconds: remove the blurry clip, add the text "Shop Now", add music at 30% or lower, then export 1080p.',
          [
            { id: "a", name: "Shop front", dur: 5, color: "#2f9e66" },
            { id: "b", name: "Blurry clip", dur: 4, color: "#64748b" },
            { id: "c", name: "Products close-up", dur: 6, color: "#0e7490" },
            { id: "d", name: "Logo end card", dur: 3, color: "#0f3d2e" },
          ],
          [
            { type: "aspect", value: "9:16", label: "Vertical 9:16" },
            { type: "removed", id: "b", label: "Blurry clip removed" },
            { type: "maxDuration", seconds: 15, label: "Total 15 s or less" },
            { type: "text", includes: "Shop Now", label: 'Text "Shop Now" added' },
            { type: "musicVolume", max: 30, label: "Music at 30% or lower" },
            { type: "exported", resolution: "1080p", label: "Exported at 1080p" },
          ],
          "Select the grey clip and delete it; the rest is exactly 14 s.",
        ),
      ),
      lesson(
        "canva-ai",
        "Magic Studio: Canva's AI tools",
        8,
        "Canva's AI features can write text, generate images, remove objects and resize designs. They speed you up, but you still make the decisions.",
        [
          TABLE(
            ["Tool", "What it does"],
            ["Magic Write", "Drafts captions, slogans and text"],
            ["Magic Media", "Generates images or short videos from a prompt"],
            ["Magic Eraser", "Removes unwanted objects from photos"],
            ["Magic Edit / Grab", "Replaces or moves parts of a photo"],
            ["Magic Expand", "Extends a photo beyond its edges"],
            ["Magic Switch", "Resizes and translates a design"],
          ),
          WARN(
            "AI images can look fake or include errors (extra fingers, wrong text). Never use AI to imitate a real person or another brand's logo.",
          ),
          TIP(
            'Good prompts include subject, style, colours and mood: "flat illustration of a student building a robot, green and gold, friendly".',
          ),
        ],
        [
          Q(
            "Which tool removes a person walking behind your product photo?",
            ["Magic Eraser", "Magic Write", "Brand Kit", "Grids"],
            0,
            "Erase unwanted objects.",
          ),
          Q(
            "Which tool drafts a caption?",
            ["Magic Write", "Magic Expand", "Crop", "Frames"],
            0,
            "Text generation.",
          ),
          Q(
            "What must you always do with AI output?",
            [
              "Publish immediately",
              "Check it for mistakes and suitability",
              "Add more AI",
              "Nothing",
            ],
            1,
            "You are responsible for the result.",
          ),
        ],
        matchLab(
          "Match each task to the Magic Studio tool.",
          ["Magic Write", "Magic Eraser", "Magic Switch"],
          [
            ["Write 3 caption ideas for a sale", "Magic Write"],
            ["Remove a rubbish bin from the shop photo", "Magic Eraser"],
            ["Turn the post into a story size", "Magic Switch"],
            ["Translate the flyer to English", "Magic Switch"],
            ["Draft a product description", "Magic Write"],
            ["Remove a stranger from a team photo", "Magic Eraser"],
          ],
          "Write = text; Eraser = remove objects; Switch = resize/translate.",
        ),
      ),
      lesson(
        "canva-collab",
        "Collaboration, comments and approvals",
        7,
        "Designs are rarely made alone. Canva lets clients and teammates comment, edit, and approve in the same file.",
        [
          UL(
            'Share → add people as "Can edit", "Can comment" or "Can view".',
            "Comments: select an element → comment icon; @mention people.",
            "Version history (File) restores earlier versions.",
            "Teams: request approval before a design is published.",
            "Template links let others start from your design without changing the original.",
          ),
          TIP(
            'Give clients "Can comment" access. They point at what to change; you keep control of the design.',
          ),
        ],
        [
          Q(
            "Best access for a client giving feedback?",
            ["Can edit", "Can comment", "Owner", "No access"],
            1,
            "They can comment without breaking the design.",
          ),
          Q(
            "How do you bring back yesterday's version?",
            ["Version history", "Undo 500 times", "Re-download", "Ask Canva"],
            0,
            "File → Version history.",
          ),
          Q(
            "A template link lets people…",
            ["Edit your original", "Make their own copy", "Delete the design", "See your password"],
            1,
            "They get a copy.",
          ),
        ],
        orderLab(
          "Order a clean client-feedback workflow.",
          [
            'Share the design with "Can comment"',
            "Client leaves comments on elements",
            "You make the changes",
            "Resolve each comment",
            "Request approval",
            "Download final files",
          ],
          "Feedback first, approval last.",
        ),
      ),
      lesson(
        "canva-print",
        "Designing for print",
        9,
        "Print needs higher resolution than screens. Plan size in millimetres, leave bleed, and export as PDF Print.",
        [
          TABLE(
            ["Paper", "Size (mm)", "Pixels at 300 dpi"],
            ["A4", "210 × 297", "2480 × 3508"],
            ["A5", "148 × 210", "1748 × 2480"],
            ["A6", "105 × 148", "1240 × 1748"],
            ["Business card", "85 × 55", "1004 × 650"],
          ),
          P(
            "Pixels = millimetres ÷ 25.4 × dpi. Printers need about 300 dpi so text and photos look sharp.",
          ),
          UL(
            "Show print bleed and keep text inside the margins.",
            "Download → PDF Print → Crop marks and bleed for professional printers.",
            "Ask the print shop if they need CMYK colour (Pro → PDF Print → CMYK).",
          ),
        ],
        [
          Q(
            "Standard print resolution?",
            ["72 dpi", "150 dpi", "300 dpi", "1000 dpi"],
            2,
            "300 dpi is the common target.",
          ),
          Q(
            "Which export is best for a professional printer?",
            ["PNG", "PDF Print with crop marks and bleed", "JPG small", "GIF"],
            1,
            "Includes bleed and marks.",
          ),
          Q("Bleed is usually…", ["3 mm", "3 cm", "0 mm", "30 mm"], 0, "About 3 mm on each side."),
        ],
        calcLab(
          "Work out the pixel sizes for printing at 300 dpi (round to the nearest pixel).",
          [
            { label: "A5 width 148 mm → px", answer: 1748, tol: 0.003, unit: "px" },
            { label: "A5 height 210 mm → px", answer: 2480, tol: 0.003, unit: "px" },
            { label: "Banner 600 mm wide → px", answer: 7087, tol: 0.003, unit: "px" },
          ],
          "px = mm ÷ 25.4 × 300.",
          "148 ÷ 25.4 × 300 = 1748\n210 ÷ 25.4 × 300 = 2480\n600 ÷ 25.4 × 300 = 7087",
        ),
      ),
    ]),
    chapter("Professional Canva work", "advanced", [
      lesson(
        "canva-layout",
        "Layout grids and visual hierarchy",
        9,
        "Professional designs follow an invisible grid. Elements line up on columns and margins, so the eye moves smoothly.",
        [
          UL(
            "Use a 12-column or 3-column grid with equal gutters.",
            "Centre layouts suit invitations and quotes; left-aligned layouts suit information.",
            "Group related items (proximity) and separate unrelated ones with space.",
            "Repeat the same styles for the same kind of content.",
          ),
          TIP("Add a guide in View settings at 8% from each edge; keep all text inside."),
        ],
        [
          Q(
            "Which layout suits a wedding invitation?",
            ["Centred", "Random", "Bottom-right only", "Rotated"],
            0,
            "Symmetric and formal.",
          ),
          Q(
            "Items that belong together should be…",
            ["Far apart", "Close together", "Different colours", "Hidden"],
            1,
            "Proximity.",
          ),
          Q(
            "A grid helps you…",
            ["Line elements up consistently", "Choose fonts", "Pick photos", "Print faster"],
            0,
            "Alignment and rhythm.",
          ),
        ],
        designLab(
          "Make a centred quote card: centre the quote and the author on the page, keep margins of 80 px, and keep text readable.",
          { ...IG, bg: "#0f3d2e" },
          [
            txt("q", '"Ubunifu bila mipaka."', 60, 380, 760, 84, {
              color: "#fdf6e3",
              weight: 700,
              font: "Playfair Display",
            }),
            txt("a", "— SwiftTech Tz", 120, 600, 500, 40, { color: "#f5b041" }),
          ],
          [
            { type: "align", mode: "center", minCount: 2, label: "Quote and author centred" },
            { type: "margin", min: 80, label: "Margins ≥ 80 px" },
            { type: "contrast", min: 4.5, label: "Text readable" },
          ],
          'Select each text, click "Centre". Make the quote box narrower than 920 px.',
        ),
      ),
      lesson(
        "canva-fonts",
        "Font pairing like a designer",
        8,
        "Fonts have personalities. Pair a characterful heading font with a calm body font, and keep sizes consistent.",
        [
          TABLE(
            ["Category", "Feels", "Examples"],
            ["Serif", "Classic, trustworthy", "Playfair Display, Georgia"],
            ["Sans-serif", "Modern, clean", "Inter, Montserrat, Poppins"],
            ["Display", "Loud, decorative", "Bebas Neue, Anton"],
            ["Script", "Personal, elegant", "Great Vibes, Pacifico"],
            ["Monospace", "Technical, code", "Courier, Roboto Mono"],
          ),
          UL(
            "Safe pair: serif heading + sans body, or bold sans heading + regular sans body.",
            "Avoid two scripts or two display fonts together.",
            "Never use script fonts in ALL CAPS.",
          ),
        ],
        [
          Q(
            "Which category feels classic and trustworthy?",
            ["Serif", "Script", "Display", "Monospace"],
            0,
            "Used by newspapers and banks.",
          ),
          Q(
            "A safe pairing is…",
            [
              "Two scripts",
              "Serif heading + sans body",
              "Three display fonts",
              "Monospace everything",
            ],
            1,
            "Contrast with harmony.",
          ),
          Q(
            "Script fonts in ALL CAPS are…",
            ["Recommended", "Hard to read", "Required", "Faster"],
            1,
            "The letters collide.",
          ),
        ],
        matchLab(
          "Sort each font into its category.",
          ["Serif", "Sans-serif", "Script"],
          [
            ["Playfair Display", "Serif"],
            ["Inter", "Sans-serif"],
            ["Great Vibes", "Script"],
            ["Georgia", "Serif"],
            ["Montserrat", "Sans-serif"],
            ["Pacifico", "Script"],
          ],
          "Serifs have small feet on letters; scripts look handwritten.",
        ),
      ),
      lesson(
        "canva-templates",
        "Creating brand templates",
        8,
        "Templates let your team, or your client, make new designs in minutes without breaking the brand.",
        [
          OL(
            "Design the master version with brand colours and fonts.",
            "Lock elements that must not change (logo, background).",
            'Use clear placeholder text: "Event title here".',
            "Publish as Brand Template (Teams) or share a template link.",
            "Write short instructions on a hidden page or in the description.",
          ),
          TIP(
            "Make templates for repeat jobs: weekly offers, quotes, event posters, certificates.",
          ),
        ],
        [
          Q(
            "Why lock the logo in a template?",
            ["So users can't move or change it", "To hide it", "To print it", "To animate it"],
            0,
            "Protects the brand.",
          ),
          Q(
            "Good placeholder text is…",
            [
              "Lorem ipsum everywhere",
              'Clear instructions like "Event title here"',
              "Empty",
              "Random words",
            ],
            1,
            "Users know what to type.",
          ),
          Q(
            "Which jobs deserve a template?",
            ["Repeat jobs like weekly offers", "One-time art", "Nothing", "Only logos"],
            0,
            "Save time on repeats.",
          ),
        ],
        orderLab(
          "Order the steps to build a weekly-offer template for a client.",
          [
            "Design the master post on-brand",
            "Lock the logo and background",
            "Replace real text with clear placeholders",
            "Share as a template link",
            "Show the client how to edit it",
          ],
          "Design, protect, generalise, share, train.",
        ),
      ),
      lesson(
        "canva-cards",
        "Business cards, certificates and IDs",
        9,
        "Small print items need careful spacing. Text must stay readable at small sizes and away from the trim edge.",
        [
          UL(
            "Business card 85 × 55 mm: name, role, phone, email, logo. QR code optional.",
            "Minimum printed text size: about 7–8 pt (≈ 30 px at 300 dpi).",
            "Certificates: A4 landscape, name large, course, date, signature, ID number.",
            "Use Bulk Create (Apps) to generate 100 certificates from a spreadsheet.",
          ),
          TIP("Print certificates on 200–250 gsm paper; business cards on 300–350 gsm."),
        ],
        [
          Q(
            "Standard business card size?",
            ["85 × 55 mm", "210 × 297 mm", "50 × 50 mm", "100 × 200 mm"],
            0,
            "Credit-card size.",
          ),
          Q(
            "How do you make 100 named certificates fast?",
            ["Bulk Create from a spreadsheet", "Type each by hand", "Magic Eraser", "Grids"],
            0,
            "Like Mail Merge.",
          ),
          Q(
            "Good paper weight for business cards?",
            ["80 gsm", "300–350 gsm", "10 gsm", "1000 gsm"],
            1,
            "Stiff card stock.",
          ),
        ],
        designLab(
          'Finish this business card (1050×600): add the name "Asha Mwakyusa" at 56 px or bigger, keep all text readable and 50 px from the edges.',
          { w: 1050, h: 600, bg: "#ffffff" },
          [
            box("bar", 80, 225, 140, 8, "#2f9e66"),
            txt("r", "Electronics Technician", 80, 250, 700, 32, { color: "#1f2937" }),
            txt("p", "0676 100 171 · swifttechtz@gmail.com", 80, 470, 800, 28, {
              color: "#1f2937",
            }),
          ],
          [
            { type: "text", includes: "Asha Mwakyusa", minSize: 56, label: "Name ≥ 56 px" },
            { type: "contrast", min: 4.5, label: "All text readable" },
            { type: "margin", min: 50, label: "Text ≥ 50 px from edges" },
          ],
          "Add a text box (T), type the name, set the size to 60 and move it to about x 80, y 130, above the green line.",
        ),
      ),
      lesson(
        "canva-logos",
        "Logo basics and staying legal",
        8,
        "Canva can help sketch a simple logo, but a real brand mark must be original and work in one colour and at small sizes.",
        [
          UL(
            "Simple shapes, 1–2 colours, readable at 32 px.",
            "Make versions: full colour, white, black, icon only.",
            "Canva's licence does not allow trademarking a logo that uses Canva stock graphics; build trademark logos from your own shapes and text.",
            "Never copy another company's logo, character or mascot.",
          ),
          WARN(
            "Using a famous brand's logo or character in your adverts can lead to legal action.",
          ),
        ],
        [
          Q(
            "A good logo should work at…",
            ["32 px and in one colour", "Only giant sizes", "Only in rainbow", "Only on screens"],
            0,
            "Small and simple.",
          ),
          Q(
            "Can you trademark a logo built from Canva stock elements?",
            ["Yes, always", "No, use your own shapes and text", "Only on Pro", "Only in Tanzania"],
            1,
            "Licence limits exclusivity.",
          ),
          Q(
            "Which versions should you prepare?",
            ["Full colour, white, black, icon", "Only one", "Only a GIF", "Twenty colours"],
            0,
            "For every background.",
          ),
        ],
        matchLab(
          "Do or don't? Sort these logo decisions.",
          ["Do", "Don't"],
          [
            ["Keep it readable at small sizes", "Do"],
            ["Copy a famous sports brand's tick", "Don't"],
            ["Prepare a white version for dark backgrounds", "Do"],
            ["Use 7 gradients and a photo", "Don't"],
            ["Build it from your own shapes and text", "Do"],
            ["Put a cartoon character from a film in it", "Don't"],
          ],
          "Simple, original, versatile.",
        ),
      ),
      lesson(
        "canva-planner",
        "Content planning and bulk creation",
        8,
        "Consistent posting beats occasional perfect posts. Plan a month, batch-create, and schedule.",
        [
          UL(
            "Content pillars: e.g. Tips, Products, Behind the scenes, Customer stories.",
            "Batch: design all posts for the week in one session.",
            "Bulk Create: one template + spreadsheet = many posts.",
            "Content Planner (Pro): schedule to Facebook, Instagram, LinkedIn, Pinterest.",
          ),
          TABLE(
            ["Day", "Pillar", "Format"],
            ["Mon", "Tip", "Carousel"],
            ["Wed", "Product", "Post"],
            ["Fri", "Behind the scenes", "Reel"],
            ["Sat", "Customer story", "Story"],
          ),
        ],
        [
          Q(
            "What is a content pillar?",
            ["A theme you post about regularly", "A font", "A frame", "A printer"],
            0,
            "Keeps content varied but focused.",
          ),
          Q(
            "Batch creation means…",
            [
              "Making many posts in one session",
              "One post per hour",
              "Only videos",
              "Never planning",
            ],
            0,
            "Saves switching time.",
          ),
          Q(
            "Which Pro feature schedules posts?",
            ["Content Planner", "Magic Eraser", "Grids", "Frames"],
            0,
            "Schedule from Canva.",
          ),
        ],
        calcLab(
          "Plan a month of content.",
          [
            {
              label: "Posting 4 times a week for 4 weeks = how many posts?",
              answer: 16,
              tol: 0,
              unit: "posts",
            },
            {
              label: "Each post takes 25 minutes to design. Total minutes?",
              answer: 400,
              tol: 0,
              unit: "min",
            },
            {
              label: "Batching saves 30% of the time. Minutes needed with batching?",
              answer: 280,
              tol: 0,
              unit: "min",
            },
          ],
          "4 × 4; 16 × 25; 400 × 0.7.",
        ),
      ),
      lesson(
        "canva-business",
        "Selling design services with Canva",
        8,
        "Many young designers start earning with Canva. Clear packages, fair prices and good communication matter as much as design skill.",
        [
          UL(
            "Offer packages: 5 social posts, flyer + story, brand kit starter.",
            "Write a brief: goal, audience, sizes, text, deadline, number of revisions.",
            "Ask for a deposit (e.g. 50%) before starting.",
            "Deliver: PNG/PDF files + editable Canva link if agreed.",
            "Collect testimonials and build a portfolio on Behance or Instagram.",
          ),
          TIP(
            "Price by value and time: (hours × your hourly rate) + a small margin for revisions.",
          ),
        ],
        [
          Q(
            "What should you agree before starting a design job?",
            ["Brief, price, deadline and revisions", "Only the colour", "Nothing", "The font name"],
            0,
            "Avoids disputes.",
          ),
          Q(
            "A common deposit is…",
            ["0%", "About 50%", "200%", "Only after a year"],
            1,
            "Shares the risk.",
          ),
          Q(
            "Where can you show your portfolio?",
            ["Behance or Instagram", "Your fridge", "Nowhere", "Only on paper"],
            0,
            "Online portfolios get clients.",
          ),
        ],
        calcLab(
          "Price a 5-post package.",
          [
            { label: "5 posts × 1.5 hours each = hours", answer: 7.5, tol: 0, unit: "h" },
            {
              label: "At TSh 15,000 per hour, the base price is",
              answer: 112500,
              tol: 0,
              unit: "TSh",
            },
            { label: "Add 20% for revisions. Final price", answer: 135000, tol: 0, unit: "TSh" },
          ],
          "5 × 1.5; 7.5 × 15,000; × 1.2.",
        ),
      ),
      lesson(
        "canva-accessibility",
        "Accessibility and the final checklist",
        8,
        "A design is finished when everyone can read it and it does its job. Run this checklist before you publish or print.",
        [
          OL(
            "Message clear in one second?",
            "Contrast ≥ 4.5:1 for all text?",
            "Text at least 24 px on social posts (body), 7 pt in print?",
            "Two fonts, three colours, consistent alignment?",
            "Spelling, phone number and dates checked?",
            "Right size and format exported?",
            "Alt text added when posting (Instagram, Facebook, LinkedIn)?",
          ),
          TIP("Read the design aloud. If it sounds confusing, it is."),
          KEYS(
            ["Ctrl + Shift + K", "Turn text to uppercase / lowercase"],
            ["Ctrl + Shift + L", "Align left"],
            ["Ctrl + Shift + C", "Align centre"],
            ["Ctrl + Alt + Shift + ,", "Smaller font"],
          ),
        ],
        [
          Q(
            "Alt text helps…",
            ["People using screen readers", "Printing", "File size", "Fonts"],
            0,
            "Describes images aloud.",
          ),
          Q(
            "The last check before posting is…",
            ["Spelling, numbers and dates", "Adding more effects", "Changing all fonts", "Nothing"],
            0,
            "Mistakes cost trust.",
          ),
          Q("Minimum contrast for body text?", ["4.5:1", "1:1", "2:1", "100:1"], 0, "WCAG AA."),
        ],
        designLab(
          "Final check: this post has several problems. Make all text readable, keep it 60 px from the edges, use at most 2 fonts, and the headline at least 2× the smallest text.",
          { ...IG, bg: "#ffffff" },
          [
            txt("h", "Solar Kits", 10, 200, 900, 70, {
              color: "#facc15",
              font: "Pacifico",
              weight: 700,
            }),
            txt("s", "Power your home from 250,000 TSh", 86, 380, 900, 60, {
              color: "#9ca3af",
              font: "Georgia",
            }),
            txt("c", "Call 0676 100 171", 86, 1010, 900, 48, {
              color: "#2f9e66",
              font: "Courier New",
            }),
          ],
          [
            { type: "contrast", min: 4.5, label: "All text readable" },
            { type: "margin", min: 60, label: "Margins ≥ 60 px" },
            { type: "maxFonts", max: 2, label: "2 fonts or fewer" },
            { type: "hierarchy", ratio: 2, label: "Headline ≥ 2× smallest text" },
          ],
          "Make text dark (#0f3d2e / #111827), move the headline to x 86 and the phone line up to y 900, set the headline 120 px, and use Inter or Poppins.",
        ),
      ),
    ]),
  ],
};
