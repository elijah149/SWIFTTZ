import { deep } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "gd-what": deep({
    about: [
      "Graphic design is communication. A poster, a label, an app screen or a road sign exists to make someone understand something and often to do something: buy, register, call, find the exit. Designers make that happen by arranging type, images, colour and space with purpose.",
      "Design is different from art. Art often expresses the artist's personal view and can be open to interpretation. Design starts from someone else's problem, has a defined audience and a measurable goal, and is judged by whether it works.",
      "The design process is similar in every field: understand (brief and research), explore (sketches and ideas), create (build the design), test (get feedback), refine and deliver. Skipping the first step is the most common reason designs fail.",
    ],
    steps: [
      "Write the message in one sentence.",
      "Describe the audience: age, location, language, what they care about.",
      "Decide the action you want them to take.",
      "List where they will see it and what size or format that needs.",
      "Only then start sketching ideas.",
    ],
    example:
      'A clinic wants more mothers to bring babies for vaccination. The message is "Free vaccinations every Tuesday"; the audience is young mothers, many reading Swahili on phones; the action is to come on Tuesday; the channel is WhatsApp status and a poster at the market. The design uses a smiling mother and baby photo, Swahili text, a large "JUMANNE" and the clinic\'s location.',
    mistakes: [
      "Starting with colours and fonts before knowing the message.",
      "Designing for yourself instead of the audience.",
      "Trying to say everything at once.",
    ],
    practice: [
      "Pick three designs you saw today (a sign, an advert, an app) and write the message, audience and action for each.",
      "Rewrite a busy poster's message in one sentence.",
      "Find one example of each design field around you.",
    ],
  }),
  "gd-elements": deep({
    about: [
      "Line can be visible (a divider, an underline) or implied (the direction someone looks, a row of items). Lines guide the eye and separate content. Thick lines feel strong, thin lines elegant, dashed lines informal or temporary.",
      "Shape defines areas. Geometric shapes (circles, squares, triangles) feel orderly and modern; organic shapes (leaves, blobs, hand-drawn forms) feel natural and friendly. Circles suggest unity and softness, squares stability, triangles direction and energy.",
      'Space includes positive space (filled by elements) and negative space (empty). Negative space is not wasted: it gives the eye rest, groups items and makes important items stand out. Luxury brands use a lot of space; discount flyers use very little, which signals "cheap and busy".',
      "Texture adds a tactile feel (paper, wood, fabric, grain). Use it subtly in backgrounds. Form gives a 3D look with light and shadow; flat design avoids form, while product mock-ups depend on it.",
    ],
    table: [
      ["Element", "Feeling it can create"],
      ["Thin lines, lots of space", "Calm, premium"],
      ["Thick shapes, little space", "Loud, energetic, cheap"],
      ["Rounded shapes", "Friendly, soft"],
      ["Sharp angles", "Dynamic, technical"],
      ["Paper texture", "Handmade, warm"],
    ],
    steps: [
      "Take any poster and list every element: lines, shapes, colours, textures, type, images.",
      "Remove one element at a time (cover it) and ask if the poster got worse or better.",
      "Keep only elements that help the message.",
    ],
    example:
      "Two bakery logos: one uses a thin serif font, a small wheat line drawing and lots of white space; the other uses a heavy round font inside a bright circle. The first feels like a premium patisserie, the second like a friendly neighbourhood bakery. Same product, different elements, different feelings.",
    mistakes: [
      "Adding shapes and lines only for decoration.",
      "Filling every empty area.",
      "Mixing rounded and sharp styles randomly.",
    ],
    practice: [
      "Design two business cards for the same person: one minimal and one bold. Describe how each feels.",
      "Create a poster using only type and space (no images).",
      "Find three logos that use negative space cleverly.",
    ],
  }),
  "gd-principles": deep({
    about: [
      "Contrast creates difference: big vs small, dark vs light, bold vs thin. Without contrast everything has the same importance and the design feels flat. Contrast should be strong; weak differences look like mistakes.",
      "Repetition creates consistency: the same heading style, the same colour for links, the same icon style. It ties multi-page documents, carousels and brands together.",
      "Alignment means every element is visually connected to something else on the page. Proximity means related items are close and unrelated items are apart. Together they organise information without needing boxes and lines.",
      "Balance is about visual weight. Symmetrical balance mirrors both sides and feels formal; asymmetrical balance uses different elements of equal weight and feels dynamic. Emphasis creates a focal point. Movement directs the eye in a path.",
    ],
    steps: [
      "Contrast: make the most important item clearly bigger, bolder or brighter.",
      "Repetition: reuse the same style for every element of the same type.",
      "Alignment: line every element up to a margin or column.",
      "Proximity: group related items and add more space between groups.",
      "Check balance by flipping the design or squinting.",
    ],
    example:
      "A messy event poster has the title, date, venue, price and contact all in different places and sizes. Applying C.R.A.P.: title large at the top (contrast), all details left-aligned (alignment), date and time together, venue and map together, price and registration together (proximity), and the same icon style for each group (repetition). Nothing new is added, but the poster becomes clear.",
    mistakes: [
      "Small, timid differences in size or colour.",
      "Every item floating with equal space around it.",
      "Inconsistent styles for the same kind of content.",
    ],
    practice: [
      "Redesign a cluttered menu using only the four C.R.A.P. principles.",
      "Find one advert that uses asymmetrical balance well.",
      "Make a 3-slide carousel where repetition keeps all slides consistent.",
    ],
  }),
  "gd-hierarchy": deep({
    about: [
      "Visual hierarchy tells the reader where to look first, second and third. It is the most important skill in layout because people scan rather than read. If the hierarchy is wrong, people miss the message even if all information is there.",
      "Tools for hierarchy: size, weight, colour, contrast, position, space, and style changes (capitals, italics). Use as few as needed; combining many signals for the same item is fine, but giving many items strong signals defeats the purpose.",
      "Reading patterns help: in a Z-pattern (simple posters and ads), the eye goes top-left → top-right → diagonally → bottom-left → bottom-right, so the logo can sit top-left and the call to action bottom-right. In an F-pattern (text-heavy pages), people scan the top lines and the left edge, so start headings and list items with key words.",
    ],
    steps: [
      "Rank all content items from 1 (most important) to the least.",
      "Give item 1 the strongest signals (size + weight + position).",
      "Give item 2 a clearly smaller version.",
      "Group the rest as details with consistent small style.",
      "Do the squint test and the 5-second test (show someone for 5 seconds; ask what they remember).",
    ],
    example:
      'A solar lamp advert: (1) "Solar Lamps" at 130 px bold, (2) the benefit "Light for 12 hours on one charge" at 56 px, (3) price and shop at 36 px. In a 5-second test, a friend remembers "solar lamps, 12 hours" — exactly the goal.',
    mistakes: [
      "Logo as the biggest element when it isn't the message.",
      "Several items in bold, bright colours fighting for attention.",
      "Important information hidden at the bottom in small type.",
    ],
    practice: [
      "Run a 5-second test on one of your designs with two people.",
      "Rank and redesign a poster from a notice board.",
      "Design one Z-pattern advert with the CTA bottom-right.",
    ],
  }),
  "gd-colour-theory": deep({
    about: [
      "The colour wheel arranges hues in a circle: primary colours (red, yellow, blue in traditional art), secondary colours mixed from them, and tertiary colours between. Designers use it to find combinations that work together.",
      "Every colour has three properties. Hue is the family (red, green). Saturation is intensity (vivid vs greyish). Value is lightness (light vs dark). Most bad combinations are a value problem: two colours with similar value have low contrast even if the hues are different.",
      "Warm colours (red, orange, yellow) feel energetic and seem to come forward; cool colours (blue, green, purple) feel calm and seem to recede. Neutrals (white, black, greys, beiges) let other colours shine and are the base of most professional designs.",
    ],
    table: [
      ["60%", "30%", "10%"],
      [
        "Neutral/light background",
        "Main brand colour (sections, headings)",
        "Accent (buttons, prices)",
      ],
      ["#F8FAFC", "#0F3D2E", "#F5B041"],
    ],
    steps: [
      "Start with one main colour that fits the brand.",
      "Pick a scheme from the wheel (analogous for calm, complementary for energy).",
      "Add neutrals for background and text.",
      "Adjust value so text colours contrast strongly with backgrounds.",
      "Apply 60-30-10 and test on screen and print.",
    ],
    example:
      "A tech startup picks teal as its main colour. For an energetic launch campaign it uses the complement, coral, as an accent for buttons and the date. Backgrounds are off-white and text is near-black. The result feels fresh and readable.",
    mistakes: [
      "Using fully saturated colours everywhere.",
      "Choosing colours with the same value for text and background.",
      "Too many accents, so nothing stands out.",
    ],
    practice: [
      "Use a free colour tool (e.g. Adobe Color or Coolors) to build each scheme from one colour.",
      "Convert a colourful design to greyscale and check value contrast.",
      "Make one design in 60-30-10 and one without; compare.",
    ],
  }),
  "gd-colour-psych": deep({
    about: [
      'Colour associations come from nature, culture and experience. Green links to plants and growth, blue to sky and water, red to blood and fire. Brands use these associations, but meaning also depends on context: red means danger on a sign, love on Valentine\'s day, and "sale" in a shop window.',
      "Local context matters. In Tanzania, colours of political parties, football clubs (Simba red, Yanga yellow and green) and national symbols carry strong associations. A brand may accidentally signal support for a club or party through colour choice.",
      "Industry conventions help customers recognise categories: health often uses blue/green/white, finance blue/green, food red/orange/yellow, luxury black/gold. You can follow conventions to build trust or break them to stand out, but do it on purpose.",
    ],
    steps: [
      "Write the 3 feelings the brand should create.",
      "List colours that match those feelings and the industry.",
      "Check local associations (sports, politics, religion).",
      "Test the palette with a few people from the audience.",
    ],
    example:
      'A new mobile-money agent network chooses deep blue for trust and a bright green accent for "money received". It avoids pure red as the main colour because customers associate red with errors and debt notifications.',
    mistakes: [
      "Assuming colour meanings are universal.",
      "Choosing colours tied to a political party or rival club without intending to.",
      "Ignoring the industry so customers don't understand what you sell.",
    ],
    practice: [
      "Collect 10 local brand logos and note their colours and industries.",
      "Choose palettes for a hospital, a nightclub and a children's school; explain each.",
      "Ask three people what feelings your brand colours give them.",
    ],
  }),
  "gd-contrast": deep({
    about: [
      "Contrast works on many levels. Value contrast (light vs dark) determines readability. Size contrast creates hierarchy. Weight contrast separates headings from body. Colour contrast creates emphasis. Texture or busy-vs-calm contrast lets text sit on images.",
      "Text on photos is a frequent problem. Solutions: choose a photo with an empty area (sky, wall), darken or blur the whole photo, add a gradient from transparent to dark behind the text, place a solid shape (band or box) behind the text, or add a subtle text shadow.",
      "WCAG contrast thresholds: 4.5:1 for normal text, 3:1 for large text (about 24 px regular or 19 px bold on screens) and for icons and UI components. Higher is better, especially for mobile users outdoors.",
    ],
    table: [
      ["Technique", "When to use"],
      ["Dark overlay on photo (40–60%)", "Full-photo backgrounds with white text"],
      ["Gradient at bottom", "Captions or titles at the bottom of a photo"],
      ["Solid band/box", "Strong, bold social posts"],
      ["Empty area of photo", "When you can choose or crop the photo"],
    ],
    steps: [
      "Place the text and check its contrast with what's behind it.",
      "If too low, first try moving text to a calmer area.",
      "If needed, add a shape or overlay behind the text.",
      "Re-check contrast and adjust overlay transparency.",
      "Test in greyscale and on a phone in daylight.",
    ],
    example:
      "A Zanzibar tourism post has white text on a bright beach photo. Adding a dark navy band behind the title gives a contrast of over 15:1 and also creates a strong graphic shape. Alternatively, a 50% black overlay on the whole photo keeps the scene visible while making the text readable.",
    mistakes: [
      "Adding a text outline (stroke) to rescue unreadable text — it usually looks cheap.",
      "Overlays so dark the photo disappears.",
      "Forgetting contrast for small text like phone numbers.",
    ],
    practice: [
      "Put the same headline on three photos using three different contrast techniques.",
      "Measure contrast of your brand colours with a WCAG checker.",
      "Fix one of your old posts that has low contrast.",
    ],
  }),
  "gd-typography": deep({
    about: [
      "Type anatomy helps you talk about fonts: baseline (the line letters sit on), x-height (height of lowercase x), cap height, ascenders (the top of b, d, h), descenders (the tail of g, p, y), serifs (small strokes at the ends) and stroke contrast (thick vs thin parts).",
      "Readability is about how easy text is to read in paragraphs; legibility is how easily individual letters are distinguished. Body fonts need both. Display fonts can sacrifice some readability for personality because they are used in a few large words.",
      "Alignment of text: left-aligned (ragged right) is easiest to read; centred suits short invitations; justified looks neat in books but can create rivers of white space in narrow columns; right-aligned is for special cases only.",
    ],
    table: [
      ["Setting", "Recommended"],
      ["Body size (screen)", "16–18 px (web), 30+ px on a 1080 px post"],
      ["Body size (print)", "10–12 pt"],
      ["Line height", "1.4–1.6 × size"],
      ["Line length", "45–75 characters"],
      ["Paragraph spacing", "About 0.5–1 × line height"],
    ],
    steps: [
      "Choose a readable body font with a good x-height.",
      "Set size, line height and line length from the table.",
      "Choose a heading font or weight with clear contrast.",
      'Check kerning in large headings (e.g. "AV", "To", "LT").',
      "Use real bold/italic styles from the font family.",
    ],
    example:
      "A student's report uses 10 pt Times New Roman with single spacing in a full-width page: lines of 110 characters and very tight. Changing to 11 pt Calibri with 1.4 line height and wider margins (about 70 characters per line) makes the same content much easier to read, even though it adds a page.",
    mistakes: [
      "Very long lines across a wide page.",
      "Tight line spacing in paragraphs.",
      "Faux bold (stretched) or skewed fake italics.",
      "Underlining for emphasis (looks like a link).",
    ],
    practice: [
      "Set one paragraph in three line heights (1.0, 1.4, 2.0) and compare.",
      "Label the anatomy parts on a large word of your choice.",
      "Kern a large logo word by hand.",
    ],
  }),
  "gd-type-size": deep({
    about: [
      "A modular type scale gives sizes that relate to each other mathematically, so headings and body look like a family. Start with a base size (body) and multiply by a ratio for each heading level. Websites, apps and design systems all use scales.",
      "Smaller ratios (1.125–1.2) suit dense interfaces with many heading levels. Larger ratios (1.333–1.618) suit posters and landing pages where headings should be dramatic.",
      "Leading (line height) decreases as text gets bigger: body text needs about 1.5, headings 1.1–1.25, huge display text 0.9–1.05. Tracking also changes: large headings often look better with slightly tighter tracking; small capitals need slightly looser tracking.",
    ],
    table: [
      ["Ratio name", "Value", "Example from 16 px"],
      ["Minor third", "1.2", "16, 19.2, 23.0, 27.6, 33.2"],
      ["Major third", "1.25", "16, 20, 25, 31.3, 39.1"],
      ["Perfect fourth", "1.333", "16, 21.3, 28.4, 37.9, 50.5"],
      ["Golden ratio", "1.618", "16, 25.9, 41.9, 67.8, 109.7"],
    ],
    steps: [
      "Choose the base body size for the medium.",
      "Choose a ratio based on how dramatic headings should be.",
      "Multiply to get 4–5 levels and round to whole numbers.",
      "Assign levels: body, H3, H2, H1, display.",
      "Set line heights for each level.",
    ],
    example:
      "A one-page flyer uses a 12 pt base and the perfect fourth: 12, 16, 21, 28, 38 pt. The title is 38 pt, section headings 21 pt, body 12 pt. Everything looks related, and the designer never has to guess sizes.",
    mistakes: [
      "Random sizes like 13, 17, 22, 29 chosen by feel.",
      "Same line height for huge titles and small body text.",
      "Too many heading levels in a short document.",
    ],
    practice: [
      "Calculate a 5-level scale with ratio 1.333 from 18 px.",
      "Apply your scale to a one-page document.",
      "Compare a design using a scale with one using random sizes.",
    ],
  }),
  "gd-grids": deep({
    about: [
      "Grid types: manuscript (single column, books and reports), column grid (2–12 columns, magazines and websites), modular grid (columns plus rows, catalogues and dashboards), baseline grid (all text lines on a shared rhythm) and hierarchical grid (custom areas for specific content).",
      "Most websites use a 12-column grid because 12 divides by 2, 3, 4 and 6, allowing many layouts. Bootstrap and Tailwind CSS are built on this idea. Social posts can use simpler 2–4 column grids.",
      "The grid is a tool for consistency. Once you set it, every element snaps to it: images span whole columns, text starts at column edges, and spacing comes from the gutter size.",
    ],
    steps: [
      "Set the page size and margins.",
      "Choose the number of columns based on content complexity.",
      "Choose a gutter (e.g. 20–30 px on a 1080 post; 4–5 mm in print).",
      "Calculate or set column widths with guides.",
      "Place content spanning whole columns.",
      "Use the same grid for every page of the project.",
    ],
    example:
      "An A4 product catalogue (210 mm wide) has 15 mm margins and a 3-column grid with 5 mm gutters: each column is (210 − 30 − 10) ÷ 3 ≈ 56.7 mm. Each product gets one column with a photo, name, specs and price. Featured products span two columns.",
    mistakes: [
      "Elements placed slightly off the columns.",
      "Gutters so narrow that columns read as one.",
      "Changing the grid on every page.",
    ],
    practice: [
      "Calculate column widths for A4 with 3 and 4 columns.",
      "Design a catalogue page on a modular grid.",
      "Find the grid in a news website by drawing over a screenshot.",
    ],
  }),
  "gd-gestalt": deep({
    about: [
      'Gestalt is a German word meaning "shape" or "whole". The Gestalt psychologists discovered that the brain sees organised wholes rather than separate parts. Designers use these rules to organise information without extra boxes, lines and labels.',
      "Proximity is the strongest grouping rule: items close together are seen as a group, even if they look different. Similarity groups items that share colour, shape or size. Common region (a shared background or border) groups even items that are far apart.",
      'Closure and figure/ground enable clever logos. Our brain completes missing parts of a shape and separates foreground from background. Logos with hidden shapes in negative space are memorable because the viewer "discovers" something.',
    ],
    steps: [
      "List the groups of information in your design.",
      "Put items in the same group close together.",
      "Increase spacing between different groups.",
      "Use similarity (same colour or style) for items of the same type.",
      "Use common region (cards) only where proximity is not enough.",
    ],
    example:
      "A registration form places labels far from their fields and equal space everywhere, so users type in the wrong fields. Moving each label right above its field (proximity) and grouping personal details and payment details in two cards (common region) fixes errors without any new instructions.",
    mistakes: [
      "Labels closer to the wrong item than the right one.",
      "Using boxes and dividers everywhere instead of space.",
      "Similar styles for things that behave differently (e.g. buttons and plain text).",
    ],
    practice: [
      "Redesign a contact section using only proximity.",
      "Design a simple logo that uses closure.",
      "Find a website menu that uses similarity and common region.",
    ],
  }),
  "gd-images": deep({
    about: [
      "Raster images are grids of pixels. Each pixel has one colour. Photos are raster because they contain smooth, complex detail. Enlarging a raster image spreads its pixels, making it blurry or blocky.",
      "Vector images are made of paths described by maths: points, lines and curves with fills and strokes. They can scale to any size without losing quality, and their files are small. Logos, icons, illustrations and type are usually vector.",
      "Resolution connects pixels to physical size. PPI (pixels per inch) applies to screens and images; DPI (dots per inch) applies to printers, though people often use the terms interchangeably. Screens need the pixel count to match the display; print needs about 300 pixels per inch of paper for close viewing.",
    ],
    table: [
      ["Format", "Type", "Transparency", "Typical use"],
      ["JPG", "Raster (lossy)", "No", "Photos"],
      ["PNG", "Raster (lossless)", "Yes", "Graphics, screenshots, logos for web"],
      ["WebP", "Raster", "Yes", "Websites (small files)"],
      ["SVG", "Vector", "Yes", "Logos, icons on web"],
      ["PDF", "Vector + raster", "—", "Print, documents"],
      ["AI / EPS", "Vector", "Yes", "Professional logo files"],
    ],
    steps: [
      "Decide whether the image is a photo (raster) or graphic (vector).",
      "For logos, keep a vector master (SVG/PDF/AI).",
      "Calculate required pixels for print: inches × 300.",
      "Export web images at the needed size, not larger.",
      "Use PNG for transparency and sharp graphics, JPG/WebP for photos.",
    ],
    example:
      "A client sends a 300 × 300 px logo from WhatsApp for a 2-metre banner. It would print as a blurry mess. The designer redraws the logo as a vector in Inkscape, then the banner prints perfectly at any size.",
    mistakes: [
      "Enlarging small images for print.",
      "Saving logos as JPG with white boxes around them.",
      "Huge 8 MB photos on websites that load slowly.",
    ],
    practice: [
      "Zoom into a JPG photo and an SVG icon at 800%; compare.",
      "Calculate print sizes for three of your phone photos.",
      "Trace a simple logo into vector in Inkscape (Path → Trace Bitmap).",
    ],
  }),
  "gd-composition": deep({
    about: [
      "Composition decides how elements sit in the frame. Strong compositions have a clear focal point, a path for the eye, and balance. Weak compositions scatter elements so the eye doesn't know where to start.",
      "Visual weight: larger, darker, more saturated, more detailed and isolated items feel heavier. Faces and text attract attention strongly. A small face can balance a large empty area; a small block of bright colour can balance a large pale photo.",
      "Direction: people's eyes follow lines and gazes. If a model in an advert looks at the headline, viewers look there too. If the model looks out of the frame, the viewer's attention leaves the design.",
    ],
    steps: [
      "Decide the focal point.",
      "Place it on a thirds intersection or the centre (for symmetry).",
      "Use lines, gazes or arrows to point towards it.",
      "Balance its weight with smaller elements on the other side.",
      "Flip horizontally to check balance and adjust.",
    ],
    example:
      'A recruitment poster shows a technician on the left third looking right towards the headline "Join our team". The CTA sits at the bottom right. Viewers follow the technician\'s gaze to the headline and then down to the CTA.',
    mistakes: [
      "Subject looking out of the design.",
      "All heavy elements on one side.",
      "Focal point competing with an equally strong element.",
    ],
    practice: [
      "Make two versions of a poster: subject looking at the text vs away from it.",
      "Design a symmetrical invitation and an asymmetrical event poster.",
      "Analyse the composition of three movie-style posters (without copying them).",
    ],
  }),
  "gd-branding": deep({
    about: [
      "Brand strategy comes before visual identity. Strategy answers: Who are we? Who do we serve? What makes us different? What promise do we make? How do we sound? The visual identity then expresses those answers consistently.",
      "Identity components: logo system (primary, secondary, icon), colour palette with codes for screen and print, typography, imagery style (photo or illustration, mood, framing), graphic elements (patterns, shapes), iconography, and tone of voice (how the brand writes and speaks).",
      "A mood board collects images, colours, textures and type samples that capture the intended feeling. Agreeing on a mood board with the client before designing a logo avoids wasted work.",
    ],
    steps: [
      "Interview the client with a brand questionnaire.",
      "Research 5 competitors and note their colours, styles and messages.",
      "Write 3–5 personality adjectives and a positioning sentence.",
      "Build a mood board and get it approved.",
      "Design logo concepts, then the palette and type system.",
      "Apply the identity to mock-ups (sign, card, post, uniform).",
      "Document everything in brand guidelines.",
    ],
    example:
      'For a new electronics repair brand, competitors all use red and black "tech" styles. The new brand positions itself as friendly and transparent, so it chooses green and warm gold, rounded type, and photos of technicians smiling with customers. It stands out on the street while still feeling technical.',
    mistakes: [
      "Designing a logo before agreeing on strategy.",
      "Copying competitors' look.",
      "No guidelines, so the brand drifts within months.",
    ],
    practice: [
      "Write a brand questionnaire with 10 questions.",
      "Create a mood board for a fictional brand.",
      "Make a 2-page brand guide with logo, colours, fonts and examples.",
    ],
  }),
  "gd-social": deep({
    about: [
      "Social media design has unique constraints: tiny screens, fast scrolling, auto-cropping, interface overlays (names, buttons, captions) and algorithms that favour engagement. Designs must be bold and simple and still recognisable as your brand.",
      "Safe zones: on 9:16 stories and Reels, keep important content away from the top ~250 px (profile name, progress bar) and bottom ~300–400 px (reply box, captions, buttons) and a margin on the right where like/share buttons sit for Reels.",
      "Carousels are valuable for education: they get saved and shared. Structure: slide 1 hook with a promise; slides 2–n one point each with consistent layout; last slide summary and CTA. Number slides or use progress dots so people know how many are left.",
    ],
    table: [
      ["Format", "Size", "Notes"],
      ["Feed post", "1080 × 1080 or 1080 × 1350", "4:5 takes more feed space"],
      ["Story / Reel cover", "1080 × 1920", "Keep text in the centre area"],
      ["Facebook link image", "1200 × 630", "Shows under shared links"],
      ["LinkedIn post", "1200 × 1200 or 1200 × 1500", "Professional tone"],
      ["YouTube thumbnail", "1280 × 720", "Big face + 3–4 words"],
    ],
    steps: [
      "Pick platform and size.",
      "Mark safe zones with guides.",
      "Design the hook: large text, strong image.",
      "Keep branding consistent (colour, font, logo position).",
      "Export and preview inside the app before posting.",
    ],
    example:
      'A Wi-Fi setup service posts a 9:16 story with "Free Wi-Fi Setup" at 110 px in the upper-middle, an illustration of a router in the centre, and the booking number above the bottom safe zone. Nothing is hidden by the Instagram interface.',
    mistakes: [
      "Text hidden behind the story reply bar.",
      "Long sentences on thumbnails.",
      "Inconsistent styles making the profile grid look messy.",
    ],
    practice: [
      "Design one offer in post, story and YouTube thumbnail sizes.",
      "Make a 6-slide educational carousel with a consistent grid.",
      "Screenshot your design inside the app to check safe zones.",
    ],
  }),
  "gd-print": deep({
    about: [
      "CMYK printing mixes four inks: cyan, magenta, yellow and black (K). Printers can reproduce fewer colours than screens, so very bright RGB colours shift. Ask the printer for their colour profile, or at least preview in CMYK.",
      "Pantone (spot) colours are pre-mixed inks used for exact brand colours in professional printing, like corporate stationery and packaging. Small digital print shops usually print CMYK only.",
      "Paper choices change the result: coated (gloss or matt) paper keeps colours bright and sharp; uncoated paper absorbs ink, making colours darker and softer. Weight (gsm) decides stiffness. Finishes like lamination, spot UV and foil add cost and premium feel.",
    ],
    table: [
      ["Term", "Value"],
      ["Bleed", "3 mm each side"],
      ["Safe zone", "3–5 mm inside the trim"],
      ["Resolution", "300 dpi (150 dpi for large banners)"],
      ["Black text", "100% K only"],
      ["Rich black (big areas)", "C60 M40 Y40 K100"],
      ["Max ink coverage", "Usually 300% (ask printer)"],
    ],
    steps: [
      "Ask the printer for specs: size, bleed, file format, colour mode, paper.",
      "Set up the document at final size plus bleed.",
      "Use CMYK colours or preview them.",
      "Embed or outline fonts; use high-res images.",
      "Export PDF/X (or PDF Print) with crop marks and bleed.",
      "Approve a printed proof before the full run.",
    ],
    example:
      "An A5 flyer at 148 × 210 mm becomes 154 × 216 mm with bleed. The designer extends the green background to the bleed line, keeps text 5 mm inside the trim, and exports a PDF with crop marks. After cutting, the green reaches the paper edge with no white lines.",
    mistakes: [
      "Rich black used for small text (blurry due to misregistration).",
      "Ignoring paper type when judging colours.",
      "Sending editable Canva/Figma links instead of print-ready PDFs.",
    ],
    practice: [
      "Calculate bleed sizes for A4, A3 and a business card.",
      "Prepare a print-ready PDF and inspect crop marks.",
      "Visit a print shop and ask about their paper types and prices.",
    ],
  }),
  "gd-tools": deep({
    about: [
      "Professional designers use different tools for different jobs. Vector editors (Illustrator, Inkscape, Affinity Designer) for logos and illustrations. Raster editors (Photoshop, GIMP, Photopea, Affinity Photo) for photo editing. Layout tools (InDesign, Affinity Publisher, Scribus) for books and magazines. UI tools (Figma, Penpot) for apps and websites. Template tools (Canva) for fast marketing content.",
      "Free and open-source options run well on Ubuntu: Inkscape, GIMP, Krita (painting) and Scribus. Figma and Photopea run in the browser. Affinity apps are sold for a one-time price and run on Windows and Mac.",
      "Skills transfer between tools. Pen tool, layers, masks, alignment and export work similarly everywhere. Learn the principles deeply and one tool per category well.",
    ],
    steps: [
      "Install Inkscape and GIMP (sudo apt install inkscape gimp on Ubuntu).",
      "Create a free Figma account.",
      "Learn the shortcuts for move (V), pen (P), text (T) and zoom in each.",
      "Practise one small project in each tool.",
    ],
    example:
      "For a client project, a designer draws the logo in Inkscape (vector), edits product photos in Photopea, builds the website mock-up in Figma and makes social posts quickly in Canva using the brand kit. Each tool is used for its strength.",
    mistakes: [
      "Designing logos in Photoshop or Canva only (no vector master).",
      "Learning many tools shallowly instead of the principles.",
      "Using pirated software, which is illegal and often contains malware.",
    ],
    practice: [
      "Draw a simple icon in Inkscape and export as SVG and PNG.",
      "Remove a blemish from a photo in Photopea.",
      "Build a simple 2-screen app mock-up in Figma.",
    ],
  }),
  "gd-brief": deep({
    about: [
      'A design brief turns a vague request ("make me a nice poster") into clear requirements. It protects both sides: the client knows what they will get, and the designer knows when the job is finished.',
      "Good briefs include constraints, not just wishes: budget, deadline, mandatory content (logos of sponsors, legal text), sizes and formats, languages, and brand rules. Constraints guide creativity.",
      'References are powerful: ask the client to share 3 designs they like and 3 they don\'t, and why. This reveals taste faster than descriptions like "modern" or "professional".',
    ],
    table: [
      ["Section", "Question to ask"],
      ["Background", "What does your business do? Why this project now?"],
      ["Objective", "What should change after this design is used?"],
      ["Audience", "Who exactly should respond?"],
      ["Message", "What is the one thing they must understand?"],
      ["Deliverables", "Which sizes, formats and quantities?"],
      ["Content", "Who provides text, photos, logos? By when?"],
      ["Constraints", "Budget, deadline, brand rules, languages"],
      ["Approval", "Who signs off?"],
    ],
    steps: [
      "Send the client a brief form or interview them.",
      "Write the brief in your own words.",
      "Send it back for confirmation.",
      "Agree on price, timeline and revisions in writing.",
      "Start only after confirmation and deposit.",
    ],
    example:
      'A client says "I need flyers for my shop". The brief reveals the real goal: get students to buy laptop accessories in January. Deliverables become an A5 flyer for DIT notice boards, a WhatsApp status and an Instagram post, in English and Swahili, delivered by 5 January.',
    mistakes: [
      "Starting from a WhatsApp voice note without writing anything down.",
      "No named approver, so feedback comes from many people.",
      "Not asking who provides the photos.",
    ],
    practice: [
      "Write a brief for a real local business.",
      "Turn a vague request into a one-page brief.",
      "Create a reusable brief form in Google Forms.",
    ],
  }),
  "gd-icons": deep({
    about: [
      "Icons are tiny pictograms. They work best for common, recognisable actions and objects: home, search, phone, location, settings. For abstract concepts, an icon alone is ambiguous and needs a label.",
      "Consistency rules: same grid size (e.g. 24 × 24 with 2 px padding), same stroke width (e.g. 1.5 or 2 px), same corner radius, same perspective (front view), and same level of detail. One odd icon breaks the set.",
      "Open-source icon libraries (Lucide, Material Symbols, Phosphor, Heroicons, Tabler) provide hundreds of consistent icons with permissive licences. Use them in websites and apps and recolour them to match your brand.",
    ],
    steps: [
      "List the icons needed and check if a library already has them.",
      "If designing your own: set a 24 × 24 grid with keylines.",
      "Pick stroke width and corner radius.",
      "Draw simple shapes, aligning to the pixel grid.",
      "Test at 16, 24 and 48 px and with users.",
    ],
    example:
      'SwiftTech\'s website uses Lucide icons with 2 px strokes in the brand green. When a custom "multimeter" icon was needed, the designer drew it on the same 24 px grid with the same stroke, so it fits naturally among the library icons.',
    mistakes: [
      "Mixing filled and outline icons.",
      "Icons with fine details that vanish at small sizes.",
      "Unlabelled icons for uncommon actions.",
    ],
    practice: [
      "Choose 8 Lucide icons for a shop website and recolour them.",
      "Design 3 custom icons on a 24 px grid.",
      "Ask 3 people what each icon means without labels.",
    ],
  }),
  "gd-infographics": deep({
    about: [
      "An infographic combines data, short text and visuals to explain one idea fast. Types include statistical (charts), process (steps), timeline, comparison, geographic (maps), and list infographics.",
      "Honesty is essential. Bars must start at zero; area and circle sizes must be proportional to values (area, not diameter); percentages of a whole must add up to 100; sources must be cited. Misleading visuals damage trust.",
      "Data-ink ratio: remove gridlines, 3D effects, shadows and heavy borders that don't carry information. Highlight the key number in your accent colour and grey out the rest.",
    ],
    steps: [
      "Write the question and the single key message.",
      "Collect accurate data and note sources.",
      "Choose the chart or format that answers the question.",
      "Sketch the layout: title, key number, chart, explanation, source.",
      "Build with consistent colours and direct labels.",
      "Check every number against the source.",
    ],
    example:
      'An infographic on household solar in a village: title "Solar lights 7 in 10 homes", a big "70%" in gold, a bar chart comparing 2020 and 2025 starting at zero, three icons for benefits, and the source at the bottom.',
    mistakes: [
      "Pie charts with many slices.",
      "3D charts that distort values.",
      "No source.",
      "Too many colours with no meaning.",
    ],
    practice: [
      "Turn a table from a news article into a clear bar chart.",
      "Design a 5-step process infographic.",
      "Redesign a misleading chart you find online.",
    ],
  }),
  "gd-ui": deep({
    about: [
      "User interface (UI) design is about how a product looks and behaves on screen; user experience (UX) is about how well it helps people achieve goals. A beautiful screen that confuses users fails at UX.",
      "UI components have states. A button can be default, hover (desktop), pressed, focused (keyboard), loading and disabled. Inputs can be empty, focused, filled, error and success. Designing all states prevents confusion and developer guesswork.",
      "Design systems collect reusable components (buttons, inputs, cards, navigation) with fixed spacing, colours, typography and states. Consistency makes apps easier to learn and faster to build. Figma components and variants are the standard way to build them.",
    ],
    table: [
      ["Rule", "Value"],
      ["Touch target", "≥ 44 × 44 px (iOS), 48 × 48 dp (Android)"],
      ["Spacing system", "4/8-point: 4, 8, 16, 24, 32, 48"],
      ["Body text", "16 px minimum on mobile"],
      ["Primary actions", "One per screen, high contrast"],
      ["Feedback", "Show loading, success and errors clearly"],
    ],
    steps: [
      "Define the user's goal on this screen.",
      "Sketch the layout on paper.",
      "Build in Figma with an 8-point spacing system.",
      "Add states for buttons and inputs.",
      "Make a clickable prototype and test it with 3 people.",
      "Fix confusing points and hand over specs to developers.",
    ],
    example:
      'An order screen for an electronics shop app shows the product image, name, price, quantity selector and one green "Order on WhatsApp" button at the bottom within thumb reach. Secondary actions (share, save) are smaller icons. Testing shows users find the order button instantly.',
    mistakes: [
      "Tiny tap targets placed close together.",
      "Several equally strong buttons.",
      "No error states for forms.",
      "Designing only for a large phone.",
    ],
    practice: [
      "Design a login screen with all input states.",
      "Make a 3-screen clickable prototype in Figma.",
      "Test it with 3 people and record what confused them.",
    ],
  }),
  "gd-critique": deep({
    about: [
      "Critique is a structured conversation about whether a design meets its goals. It is not about personal taste. Professionals ask for critique early and often, because fixing a problem in a sketch is cheaper than fixing it after delivery.",
      "When giving critique: describe what you see, connect it to the goal, and suggest options. When receiving critique: listen, ask clarifying questions, don't defend every choice immediately, and decide later which feedback to act on.",
      'Clients often give feedback as solutions ("make the logo bigger"). Ask about the problem behind it ("people might not notice it\'s our shop"). There may be a better solution than the one suggested.',
    ],
    steps: [
      "Present the goal, audience and constraints first.",
      "Ask reviewers for what works and what doesn't against the goal.",
      "Write all feedback down.",
      "Group it into must-fix, should-fix and nice-to-have.",
      "Make changes and explain them in the next review.",
    ],
    example:
      'A reviewer says "I don\'t like the green." The designer asks why. The reviewer says it looks like a rival mobile network. That is a real brand problem, not taste, so the designer adjusts the green to a deeper tone and adds the gold accent to differentiate.',
    mistakes: [
      "Taking critique personally.",
      "Accepting every suggestion without considering the goal.",
      'Vague feedback like "make it pop".',
    ],
    practice: [
      "Run a 15-minute critique session with classmates using the 5-step structure.",
      "Rewrite three vague comments into specific, helpful ones.",
      "Keep a log of feedback and what you changed.",
    ],
  }),
  "gd-portfolio": deep({
    about: [
      "A portfolio is a sales tool. It should show the work you want to be hired for, not everything you have made. If you want branding clients, show branding projects; if you want social media clients, show campaigns.",
      'Case studies prove that you think, not just decorate. Show the problem, your research, rejected options, the final design and the result (numbers if possible: "registrations rose from 20 to 65").',
      "Presentation counts. Use clean mock-ups, consistent layouts and short text. Make sure it loads fast on a phone because clients often check portfolios on WhatsApp links.",
    ],
    steps: [
      "Pick your 6–10 best and most relevant projects.",
      "Write a short case study for 3 of them.",
      "Create mock-ups (Canva, Figma or free mock-up sites).",
      "Publish on Behance or a simple website; share the link on WhatsApp and Instagram bio.",
      "Update every few months, removing weaker work.",
    ],
    example:
      "A DIT student shows four projects: a real brand identity for a campus café, a social media campaign for a church event, a concept app UI (labelled concept) and a poster series. Each has 1–2 lines of context and results. She gets her first paid client from the café project.",
    mistakes: [
      "Showing 40 random designs.",
      "No context or explanation.",
      "Including copied or template work as fully original.",
      "Broken links or slow-loading images.",
    ],
    practice: [
      "Write one case study using problem → process → solution → result.",
      "Create a Behance profile with 3 projects.",
      "Ask two people to review your portfolio on their phones.",
    ],
  }),
  "gd-pricing": deep({
    about: [
      "Pricing methods: hourly (rate × hours) is simple but punishes speed; project pricing (fixed fee for defined deliverables) is most common; value-based pricing considers the benefit to the client (a logo for a national company is worth more than one for a small stall); retainers provide steady monthly income.",
      "Your rate should cover living costs, software, internet, equipment, taxes and time not spent designing (meetings, admin, learning). A common rule is that only 50–60% of working hours are billable.",
      "Contracts don't need to be complex. A one-page agreement with scope, deliverables, timeline, payment terms, revisions, usage rights and cancellation terms prevents most disputes.",
    ],
    table: [
      ["Contract item", "Example"],
      ["Scope", "Logo + palette + 2 fonts + 4 social templates"],
      ["Timeline", "First concepts in 5 working days"],
      ["Revisions", "2 rounds included; extra rounds TSh 20,000 each"],
      ["Payment", "40% deposit, 60% before final files"],
      ["Rights", "Client owns final logo after full payment"],
    ],
    steps: [
      "Estimate hours for each task.",
      "Multiply by your rate and add a buffer (10–20%).",
      "Write a quotation with scope and terms.",
      "Collect the deposit before starting.",
      "Invoice the balance and deliver final files after payment.",
    ],
    example:
      "A brand starter package: logo 10 h, palette and type 4 h, 4 templates × 2 h = 22 h. At TSh 20,000/h the price is TSh 440,000. The deposit is 40% = TSh 176,000. Final files are sent after the remaining TSh 264,000 is paid.",
    mistakes: [
      "Quoting a price without defining scope.",
      "Unlimited revisions.",
      "Delivering source files before payment.",
      "Forgetting to price meetings and admin time.",
    ],
    practice: [
      "Calculate your minimum hourly rate from your monthly costs.",
      "Write a one-page quotation template.",
      "Draft a simple contract for a logo project.",
    ],
  }),
  "gd-copyright": deep({
    about: [
      "Copyright protects original creative works (photos, illustrations, fonts as software, music, text) automatically when created. Using them without a licence or permission can lead to takedowns, fines or lawsuits, and it damages your professional reputation.",
      'Licences define what you may do: personal vs commercial use, attribution requirements, whether you can modify the work, and limits (e.g. not for logos, not for resale on merchandise). Always read the licence of free resources; "free" sites sometimes host stolen content.',
      "Trademarks protect brand names and logos used in trade. Even if you draw a famous logo yourself, using it to promote unrelated products is trademark infringement. Personality rights protect people's images: you need permission to use someone's photo in an advert.",
      "Ethics goes beyond law: credit collaborators, be honest about templates and AI use, don't design misleading adverts, and respect cultural symbols.",
    ],
    table: [
      ["Resource", "Typical licence"],
      ["Google Fonts", "Open Font License — free commercial use"],
      ["Unsplash / Pexels", "Free use, no attribution required (some limits)"],
      ["Creative Commons BY", "Use with credit"],
      ["Stock sites (paid)", "Standard or extended licence"],
      ["Canva elements", "Canva content licence (no trademark use)"],
    ],
    steps: [
      "Keep a record of the source and licence for every asset you use.",
      "Prefer your own photos or properly licensed stock.",
      "Get written permission for people in adverts.",
      "Avoid famous characters, logos and celebrity photos.",
      "Credit creators when the licence requires it.",
    ],
    example:
      "A designer wants a famous footballer's photo on a betting-shop flyer. She explains the legal risk to the client and instead photographs a local football team (with their permission) in the shop's jersey. The flyer is safer and more authentic.",
    mistakes: [
      '"I found it on Google" as justification.',
      "Using Canva elements in a logo you plan to trademark.",
      "Using customer photos without consent.",
    ],
    practice: [
      "Read the licence pages of Unsplash, Pexels and Google Fonts and summarise them.",
      "Create an asset log template (asset, source, licence, date).",
      "Write a short permission form for people in photos.",
    ],
  }),
};
