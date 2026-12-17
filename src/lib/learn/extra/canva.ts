import { deep } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const extra: LessonExtra = {
  "canva-intro": deep({
    about: [
      "Canva is a cloud design platform. Your designs live online, not on your laptop, so you can start a flyer on a computer at the library and finish it on your phone at home. Because it runs in the browser, it works on Windows, macOS, Linux (Ubuntu) and Chromebooks without installing anything.",
      "Canva is built around templates: ready-made designs created by professional designers that you edit. This is why beginners can produce good work quickly. Professionals use Canva too, mainly for social media, presentations and quick marketing material, while tools like Illustrator, Photoshop and Figma are used for logos, complex illustrations and app design.",
      "The Free plan is enough to learn everything in this course. Where a feature needs Pro, the lesson says so. Students and teachers can apply for Canva for Education, which unlocks Pro features at no cost after verification.",
    ],
    steps: [
      "Go to canva.com and choose Sign up. Use your Google account so you don't need another password.",
      "Answer the short question about what you will use Canva for (e.g. Student or Small business). It only changes the suggested templates.",
      'On the home page, look at the search bar: you can type what you want to make, like "poster" or "Instagram post".',
      "Click any template to open the editor. Change a word, then close the tab: reopen Canva and notice the design was saved automatically in Projects.",
      "Install the Canva app on your phone and sign in with the same account. Open Projects and find the same design.",
    ],
    example:
      'Neema runs a small juice stall in Mwenge. She signs up for Canva Free, searches "juice menu", picks a bright template, changes the prices to TSh and adds her WhatsApp number. In 15 minutes she has a menu to print and a version for her WhatsApp status, both saved in her account.',
    mistakes: [
      "Creating several accounts with different emails and then losing designs. Use one account everywhere.",
      "Paying for Pro before learning the free tools. Most beginner work is possible on Free.",
      'Thinking a template is "cheating". Templates are a starting point; your text, photos and colours make it yours.',
    ],
    practice: [
      "Create a Canva account and open three different templates: a poster, an Instagram post and a presentation.",
      'Rename one design to "Practice 01 – Poster" and find it again from Projects.',
      "Open the same design on your phone and change one word, then check the change on your computer.",
    ],
  }),
  "canva-interface": deep({
    about: [
      "The editor has three zones. On the left is the object panel: Design (templates and styles), Elements, Text, Brand, Uploads, Draw, Projects and Apps. In the middle is the page you design on. Across the top is the contextual toolbar, which changes depending on what you select. The bottom bar holds notes, page thumbnails and zoom.",
      "\"Contextual\" is the key idea: you don't hunt through menus. Select a text box and the toolbar shows font, size, colour, bold, alignment, list, spacing and effects. Select a photo and it shows Edit, Crop, Flip and Transparency. Click the empty page and you get the background colour. If you can't find a tool, first check what is selected.",
      "Pages appear one under another in scroll view, or as a grid in page view. Each page of a design must be the same size, which is why you choose the size first.",
    ],
    table: [
      ["You select…", "Toolbar shows"],
      ["Text", "Font, size, colour, bold/italic, alignment, list, spacing, effects, animate"],
      ["Photo", "Edit photo, crop, flip, transparency, position"],
      ["Shape", "Fill colour, border, transparency, add text inside"],
      ["Nothing (the page)", "Background colour, animate page, resize"],
    ],
    steps: [
      "Open a blank Instagram post.",
      "Press T to add text and look at the toolbar. Change the font and colour.",
      "Press R to add a rectangle; notice the toolbar now shows fill colour instead of font.",
      "Click on the empty page and change the background colour.",
      "Right-click the rectangle and choose Send to back so the text sits on top of it.",
      "Use the zoom in the bottom bar (or Ctrl + scroll) to work on details.",
    ],
    example:
      "A student cannot change the colour of a heading. She has clicked the rectangle behind the text, so the toolbar shows the shape's fill colour. When she clicks exactly on the letters, the toolbar switches to the text tools and the text colour button appears.",
    mistakes: [
      "Editing the wrong element because a shape covers the text. Use Position → Layers to pick exactly the element you want.",
      "Not using keyboard shortcuts. T, R, C, L and Ctrl + D save a lot of clicks.",
      "Forgetting that Ctrl + Z works many times; you can always go back.",
    ],
    practice: [
      "Add a text, a rectangle, a circle and a line with the keyboard shortcuts only.",
      "Group the text and rectangle (select both, Ctrl + G) and move them together.",
      "Open Position → Layers and change the order of the elements.",
    ],
  }),
  "canva-sizes": deep({
    about: [
      "Every platform crops and displays images at specific shapes, called aspect ratios. Square 1:1 is width equal to height. Vertical 9:16 fills a phone screen. Horizontal 16:9 fills a laptop, TV or YouTube player. If you design at the wrong ratio, the platform will cut off edges or add bars.",
      "Pixels (px) are the dots on a screen. 1080 px wide is enough for nearly all social media because phone screens show about that width. For print, size is measured in millimetres and quality in dots per inch (dpi), which you will learn in the printing lesson.",
      'Canva templates are already the right size. When you search "Instagram post", every template is 1080 × 1080. If you need an unusual size, use Custom size, and choose the unit carefully: px for screens, mm or in for print.',
    ],
    steps: [
      "Decide where the design will be seen first (WhatsApp status, Instagram feed, notice board, YouTube).",
      "On the Canva home page click Create a design and choose that format, or search for it.",
      "For anything unusual click Custom size, type width and height, and pick the unit.",
      "If you already made a design in the wrong size, use Resize (Pro) to copy it to a new size, or create a new design and copy-paste elements.",
      "After resizing, check every page: move text away from edges and rescale photos.",
    ],
    example:
      "A church wants the same event announcement for Facebook (1:1), WhatsApp status (9:16) and the projector screen (16:9). The designer starts with the square post, then makes copies at 1080 × 1920 and 1920 × 1080. In the vertical version the text is stacked; in the wide version the photo sits on the left and text on the right. Same content, three layouts.",
    mistakes: [
      "Using a 16:9 YouTube thumbnail size for a WhatsApp status: the platform shrinks it and leaves black bars.",
      "Putting the main text at the very top of a story where the profile name and progress bar cover it.",
      "Stretching a design to a new size instead of re-arranging the layout.",
    ],
    practice: [
      "Create three blank designs: Instagram post, Instagram story and YouTube thumbnail. Compare their shapes.",
      "Design one short announcement in the square size and recreate it in the story size, re-arranging the layout.",
      "Make a custom A5 design in millimetres (148 × 210 mm).",
    ],
  }),
  "canva-text": deep({
    about: [
      "Typography means choosing and arranging text. In most designs, text carries the actual message, so it deserves the most attention. Hierarchy is the visual order of importance: the most important words are biggest and strongest, the details are smaller.",
      "A simple scale works well: if the body text is 30 px, use about 60 px for the subheading and 100–130 px for the headline on a 1080 px post. Jumps that are too small (40, 44, 48) look like a mistake; clear jumps look intentional.",
      "Font personality matters. A rounded sans-serif like Poppins feels friendly and modern; a serif like Playfair Display feels elegant; a heavy display font like Anton feels loud. Pick fonts that match the message: a funeral notice and a party flyer should not use the same font.",
    ],
    table: [
      ["Level", "Size on 1080 px post", "Weight"],
      ["Headline", "100–140 px", "Bold / Extra bold"],
      ["Subheading", "50–70 px", "Medium / Semi-bold"],
      ["Body / details", "30–40 px", "Regular"],
      ["Small print", "24–28 px (minimum)", "Regular"],
    ],
    steps: [
      "Write all the text first in a notes app: headline, subheading, details, call to action.",
      "Add a heading (Text → Add a heading) and type the headline. Set it to about 110 px.",
      "Add a subheading at about half that size and body text at about a third.",
      "Use Text → Font combinations, or set two fonts manually: one for headings, one for everything else.",
      "Open Spacing and set line height around 1.2 for headings and 1.4 for body text.",
      "Step back from the screen (or zoom to 25%) and check that you see the headline first.",
    ],
    example:
      'A first draft of a class poster has "Learn Arduino" at 56 px and "4-week weekend class" at 52 px, so they look equally important. Making the title 120 px and bold, the subtitle 52 px and the date 36 px immediately shows the reader what the poster is about.',
    mistakes: [
      "Using four or five fonts in one design.",
      "Writing everything in CAPITALS, which is hard to read in long lines.",
      "Text sizes that are almost the same, so nothing stands out.",
      "Centring long paragraphs; left-align anything longer than two lines.",
    ],
    practice: [
      "Recreate a poster from your area (a church notice, a shop sign) with a clear three-level hierarchy.",
      "Try three different font combinations on the same design and decide which fits the message best.",
      "Make a version of your poster with only one font, using size and weight for hierarchy.",
    ],
  }),
  "canva-colour": deep({
    about: [
      "Colours can be described by HEX codes such as #2F9E66. The first two characters are red, the next two green, the last two blue, in values from 00 to FF. You don't need to calculate them, but copying exact HEX codes keeps a brand consistent.",
      "Contrast ratio compares the brightness of text and background. 1:1 means identical (invisible), 21:1 is black on white. International accessibility guidelines (WCAG) ask for at least 4.5:1 for normal text. Phones outdoors in Dar es Salaam sunshine make low-contrast designs even harder to read, so aim higher.",
      "The practice tool in this lesson measures contrast for you. In Canva itself you can use the Accessibility checker in the File menu, or a free website such as a WCAG contrast checker: paste both HEX codes to get the ratio.",
    ],
    steps: [
      "Choose one dark and one light neutral colour (e.g. #111827 and #F8FAFC).",
      "Choose a main brand colour and one accent colour.",
      "Put dark text on light backgrounds or light text on dark backgrounds.",
      "Use the accent only for the most important item: price, button or key word.",
      "Check contrast for every text colour against what is behind it.",
      "Look at the design in greyscale (or squint); if the text disappears, increase contrast.",
    ],
    example:
      "A yellow (#FDE047) poster with white text looks bright on a laptop but cannot be read on a phone: the contrast is about 1.2:1. Changing the background to dark green (#0F3D2E) and keeping the text white raises the contrast to over 12:1, and the yellow can be kept as an accent for the date.",
    mistakes: [
      "Choosing colours you like personally instead of colours that are readable.",
      'Using red and green to show "good" and "bad" without any other sign.',
      'Light grey text on white for "elegance" that nobody can read.',
      "Too many bright colours competing for attention.",
    ],
    practice: [
      "Pick a palette of 2 neutrals + 1 main + 1 accent and write down the HEX codes.",
      "Make one design with dark-on-light and one with light-on-dark using the same palette.",
      "Use Photo colours to build a palette from a photo of your product.",
    ],
  }),
  "canva-elements": deep({
    about: [
      "Elements are the building blocks you add to a design. Canva's Elements tab contains shapes, lines, graphics (illustrations and icons), stickers, photos, videos, audio, charts, tables, frames and grids. Use the search bar and filters (colour, static/animated, free/Pro) to find what you need.",
      "Choose elements with a job: an icon that explains (a phone icon next to a phone number), a shape that holds text, a frame that shapes a photo, a line that separates. If an element has no job, remove it.",
      'Style consistency matters. Mixing a 3D cartoon icon, a hand-drawn icon and a flat icon in one design looks messy. When you find an icon you like, click the "…" on it and choose See more from this collection to get matching icons from the same designer.',
    ],
    steps: [
      'Open Elements and search for what you need, e.g. "location icon line".',
      "Click See more from this collection to keep a consistent style.",
      "Recolour graphics from the toolbar so they match your palette.",
      "For photos in shapes: search Frames, add a circle frame, then drag a photo into it.",
      "For collages: search Grids, choose a layout and drop photos into each cell.",
      "Lock background elements (padlock icon) so they don't move while you edit.",
    ],
    example:
      "A phone repair shop's poster lists Screens, Batteries and Charging ports. The designer adds three small line icons from the same collection, recolours them to the brand green, places them left of each item and aligns them. The list becomes quicker to scan and looks professional.",
    mistakes: [
      "Adding stickers and decorations everywhere because they are free.",
      "Mixing icon styles from different collections.",
      "Stretching photos instead of using a frame or cropping.",
      "Using elements marked Pro on a free account and getting a watermark on download.",
    ],
    practice: [
      "Make a contact card with three matching icons: phone, location and email.",
      "Create a 4-photo collage with a Grid and adjust the spacing between cells.",
      "Put your own photo in a circle frame for a profile picture.",
    ],
  }),
  "canva-photos": deep({
    about: [
      "Photos make designs believable, especially your own: real products, real shop, real team. Canva accepts JPG, PNG, HEIC, WebP and more, plus videos and audio. Uploads stay in your account so you can reuse them.",
      "Image quality matters. If a photo is smaller than the space it fills, it looks blurry or pixelated. Take product photos in daylight and at full resolution, and avoid sending them through WhatsApp before uploading because WhatsApp compresses images.",
      "The Edit photo panel offers auto-enhance, filters and adjustments (brightness, contrast, saturation, temperature, tint, highlights, shadows, sharpness, vignette). Pro adds BG Remover, Magic Eraser and Magic Grab. Make small changes so photos still look natural.",
    ],
    steps: [
      "Upload: Uploads → Upload files, or drag photos from your folder onto Canva.",
      "Drag the photo onto the page or into a frame.",
      "Double-click to crop; drag the photo inside the frame to choose what shows; click Done.",
      "Edit photo → Adjust: raise brightness slightly, adjust warmth to remove blue or yellow casts.",
      "If needed (Pro), BG Remover to cut out the product.",
      "Add the price and call to action on a calm area of the photo or on a shape.",
    ],
    example:
      "Juma photographs a solar lamp on his shop counter at night. The photo is dark and orange. In Canva he raises brightness by 15, lowers warmth by 20, crops the cluttered edges and uses BG Remover to place the lamp on a clean white background. The product post now looks like an online shop listing.",
    mistakes: [
      "Using tiny photos downloaded from WhatsApp or social media.",
      "Over-editing with strong filters so the product colour is no longer true.",
      "Using photos from Google without permission.",
      "Placing text on the busiest part of the photo.",
    ],
    practice: [
      "Photograph an object at home in window light and in lamp light; compare them in Canva.",
      "Upload one photo and make three versions: natural, warm and cool.",
      "Create a product post with your photo, a price and your phone number.",
    ],
  }),
  "canva-align": deep({
    about: [
      "Alignment means elements share invisible lines: the same left edge, the same centre or the same top. Our eyes notice these lines even when we don't see them, and aligned designs feel calm and trustworthy. Misalignment by just a few pixels looks careless.",
      "Canva helps with smart guides: pink lines appear when an element lines up with another element or with the page centre. Rulers and guides (View settings) let you add your own lines for margins. Position → Align and Tidy up give exact results when guides are not enough.",
      "Margins are the empty frame around the design. On a 1080 px post, 60–90 px (about 6–8%) is a good margin. Nothing important should go outside it, because platforms and phones crop edges and the design needs breathing room.",
    ],
    steps: [
      "File → View settings → Show rulers and guides, then Add guides → custom margins of 86 px (8%).",
      "Decide on one alignment for the text: left for information, centred for invitations and quotes.",
      "Drag each text block to the margin guide; watch for the pink guide line.",
      "Select several items and use Position → Align left (or centre) for exact alignment.",
      "Use Tidy up / Space evenly to make the gaps between items equal.",
      "Check the right and bottom margins as well, not just the left.",
    ],
    example:
      "A flyer has the title at x = 20, the subtitle at x = 140 and the phone number at x = 70. Nothing lines up and the title touches the edge. Moving all three to x = 86 creates one strong left line, and the extra space at the edge makes the flyer look cleaner without changing a single word.",
    mistakes: [
      "Mixing centred and left-aligned blocks in one design.",
      "Placing text closer than 5% to the edge.",
      "Different gaps between similar items.",
      "Eyeballing alignment instead of using guides and the Align tools.",
    ],
    practice: [
      "Add 8% margin guides to a blank post and design a price list that stays inside them.",
      "Take a cluttered template and fix the alignment only, without changing content.",
      "Create a 3-item list with equal spacing using Tidy up.",
    ],
  }),
  "canva-download": deep({
    about: [
      "Different file types store images differently. PNG is lossless: sharp edges and text stay crisp, and it supports transparency (Pro). JPG compresses photos into smaller files but can make text edges fuzzy. PDF keeps vector text sharp at any zoom and is the standard for documents and printers. MP4 is the standard video format.",
      "Canva also offers sharing without downloading: a view-only link, a link to edit, a template link, or posting directly to social media and scheduling with Content Planner (Pro). Links always show the latest version, which is useful while a client reviews.",
      "Before you download, check the page selection: Canva downloads all pages by default. For a multi-page presentation that's fine; for a set of social posts you may want individual PNG files, which Canva puts in a ZIP.",
    ],
    table: [
      ["Format", "Quality", "Size", "Transparent background"],
      ["PNG", "Sharp", "Medium", "Yes (Pro)"],
      ["JPG", "Good for photos", "Small", "No"],
      ["PDF Standard", "Good", "Small", "—"],
      ["PDF Print", "Highest", "Large", "—"],
      ["SVG", "Scalable vector", "Small", "Yes (Pro)"],
      ["MP4", "Video", "Large", "No"],
    ],
    steps: [
      "Click Share → Download.",
      "Choose the file type for the destination (see table).",
      "For PNG/JPG, keep the size at 1× for social media; increase only if needed (Pro).",
      "Select which pages to download.",
      "Click Download and check the file on your phone before posting or sending.",
    ],
    example:
      "A student downloads a printed certificate as a small JPG, and the print shop says it is blurry. She goes back, chooses PDF Print with crop marks and bleed, and the print comes out sharp.",
    mistakes: [
      "Sending a JPG to a printer.",
      "Downloading a video post as PNG and wondering why it doesn't move.",
      'Sharing an "edit" link with a client who accidentally deletes elements.',
      "Not checking which pages were included.",
    ],
    practice: [
      "Download the same post as PNG and JPG; compare file sizes and text sharpness.",
      "Share a design with a friend as view-only and as can-comment; see the difference.",
      "Download a 3-page design as separate PNGs in a ZIP.",
    ],
  }),
  "canva-brand": deep({
    about: [
      "A Brand Kit is a central store for logos, colours, fonts, photos, graphics and icons. Once set, your brand colours appear first in every colour picker and your fonts appear first in the font list, so on-brand work becomes the default. Canva Free lets you create one simple brand kit with up to 3 colours; Pro allows multiple kits and brand fonts.",
      "A minimal brand system is small: a logo in a few versions, 3–5 colours with names and HEX codes, 2 fonts and a few rules about how to use them. Large companies have 100-page brand guidelines, but a small business only needs one page.",
      "Consistency builds recognition. When customers see your green-and-gold posts with the same headline font week after week, they recognise you before they read the name.",
    ],
    steps: [
      "Collect your logo files (PNG with transparent background and/or SVG).",
      "Open Brand (left panel) → Brand Kit.",
      "Upload logos: full colour, white (for dark backgrounds) and icon.",
      "Add colours by HEX code and name them: Primary, Dark, Accent, Light.",
      "Set Heading, Subheading and Body fonts.",
      "Write a one-page brand guide in Canva Docs and keep it in the brand folder.",
    ],
    example:
      "SwiftTech Tz uses green #2F9E66 for buttons and highlights, dark green #0F3D2E for headings and backgrounds, gold #F5B041 for prices and offers, Poppins for headings and Inter for body. With these saved, any team member can make a post that looks like it came from the same company.",
    mistakes: [
      "Choosing too many brand colours (7 or 8).",
      "Changing fonts in every post.",
      "Uploading only a low-quality logo screenshot.",
      "Not writing the rules down, so everyone interprets the brand differently.",
    ],
    practice: [
      "Create a Brand Kit for a real or imaginary business with 1 logo, 4 colours and 2 fonts.",
      "Make three posts using only brand colours and fonts.",
      "Write a 5-line brand guide: colours, fonts, logo use, tone, examples.",
    ],
  }),
  "canva-social": deep({
    about: [
      "Social platforms show your post in a feed full of other content. Most people decide in about one second whether to stop. That second depends on a strong visual (face, product, bold colour) and a short readable message. Details can come in the caption or the next slide.",
      "Different post types have different jobs. A single image announces or sells. A carousel teaches or tells a story across slides. A story or status is short-lived and casual. A Reel or TikTok uses motion and sound to reach new people. Plan the format before designing.",
      "Text inside images should be short: 3–8 words in the headline. Use the caption for explanation, hashtags and links. On WhatsApp status, include the phone number in the image because people screenshot it.",
    ],
    steps: [
      'Write the goal: e.g. "get 20 WhatsApp messages about the multimeter sale".',
      "Choose the format (post, carousel, story) and size.",
      "Pick a strong visual: product photo, person, or bold colour background.",
      "Write a headline of 3–8 words and one line of supporting detail.",
      "Add brand logo small, and a clear call to action with contact.",
      "Preview on your phone at normal viewing distance before posting.",
    ],
    example:
      'A post for a multimeter sale uses a dark background, a large "50% OFF" in gold, a cut-out photo of the multimeter, "This week only" in white, and "WhatsApp 0676 100 171" at the bottom. In the caption the shop lists the model, features and location.',
    mistakes: [
      "Putting a whole paragraph of text inside the image.",
      "Forgetting the price or how to contact you.",
      "Using a different style every post, so the page looks random.",
      "Small text that can't be read on a phone.",
    ],
    practice: [
      "Design a sale post for a product you know with headline, price and contact.",
      "Turn a long tip into a 5-slide carousel: hook, 3 tips, call to action.",
      "Make a matching WhatsApp status version of the same offer.",
    ],
  }),
  "canva-flyers": deep({
    about: [
      "Flyers and posters are read in two stages. From a distance, people see the headline and image and decide whether to come closer. Up close, they read the details. Design for both: a huge, short headline and a clear block of practical details.",
      "Use the five Ws as your content checklist: What (event or offer), When (date and time), Where (venue with landmark), Who (for whom / organiser), and Why (benefit). Add How: how to register, cost, contact or QR code.",
      "Print has physical constraints: paper size, margins that printers can't reach, and colours that look darker on paper. Keep important content at least 5 mm from the edge and turn on print bleed if the background goes to the edge.",
    ],
    steps: [
      "Choose A4 or A5 portrait and turn on File → View settings → Show print bleed.",
      "Place the headline in the top third, as large as possible.",
      "Add one strong image or illustration.",
      "Group the details (date, time, venue, fee) together with icons or a table-like layout.",
      "Add a QR code (Apps → QR Code) linking to a registration form or WhatsApp chat.",
      "Download PDF Print and print one test copy before printing many.",
    ],
    example:
      'A coding workshop flyer: "Free Coding Workshop" across the top, a photo of students with laptops, then "Saturday 14 Dec · 9:00–13:00 · DIT Hall 3 · Bring a laptop", and a QR code to a Google Form. People can read the title from across a corridor and register by scanning.',
    mistakes: [
      "Missing the date, time or venue.",
      "QR codes that are too small (under 2 cm) or not tested.",
      "Text in the bleed area that gets cut off.",
      "Dark backgrounds printed on cheap printers become muddy; test first.",
    ],
    practice: [
      "Design an A4 flyer for a school or church event with all five Ws.",
      "Create a QR code linking to your WhatsApp (https://wa.me/255…) and test it.",
      "Make an A5 version and compare what you had to remove.",
    ],
  }),
  "canva-presentations": deep({
    about: [
      "Canva presentations are designed slides with presenter features built in. You can present in the browser, from the desktop app, or download as PPTX for PowerPoint or PDF for handouts. Present and record lets you record your voice and camera over the slides, which is great for online classes and assignments.",
      "Good slides support the speaker; they do not replace the speaker. Use big visuals and few words on slides, and keep the detailed points in Notes. A useful rule: one idea per slide, no more than about 20–30 words.",
      "Consistency across slides comes from using the template's layouts (title slide, section slide, content slide, image slide). Apply a Style from the Design tab to change colours and fonts for all slides at once.",
    ],
    steps: [
      'Search "Presentation" and choose a template with layouts you like.',
      "Plan slides: title, agenda, one slide per key idea, summary, questions.",
      "Add your content; move long text to Notes (bottom bar).",
      "Use Design → Styles to apply brand colours to all slides.",
      "Present → Presenter view to see notes and timer; rehearse once.",
      "Download PDF for the lecturer, or PPTX if the venue computer only has PowerPoint.",
    ],
    example:
      "For a class presentation on solar power prediction, a student uses 10 slides: title, problem, data, method, model, results chart, limitations, conclusion, references, questions. Each slide has a chart or image and one sentence. The details are in Notes, which she sees in Presenter view while the class sees clean slides.",
    mistakes: [
      "Reading long paragraphs from the slides.",
      "Different fonts and colours on every slide.",
      "Not checking how the PPTX looks in PowerPoint (fonts may change).",
      "Forgetting to bring a PDF backup on a flash disk.",
    ],
    practice: [
      "Turn a one-page essay into a 6-slide presentation with notes.",
      "Record a 2-minute Present and record video of your slides.",
      "Download as PPTX and open it in PowerPoint or LibreOffice to check.",
    ],
  }),
  "canva-video": deep({
    about: [
      "Canva's video editor is simpler than CapCut but useful for branded promos, animated posts and slideshows. Each page becomes a scene on the timeline. You can add video clips, photos, text, music and transitions between pages.",
      "Animation types: page animations (whole page enters), element animations (each item enters separately), and Create an Animation (drag an element along a path you draw). Use gentle animations such as Rise or Fade for professional work; save Bounce and Pop for playful content.",
      "Sound needs care. Canva's audio library is cleared for use in Canva designs, but always check licence notes for commercial ads. Keep music low under voices and fade it out at the end.",
    ],
    steps: [
      "Create a design → Mobile video (1080 × 1920).",
      "Add clips or photos, one main idea per page/scene.",
      "Set each scene's duration (e.g. 2–4 s) with the timer on the page thumbnail.",
      "Animate the headline text (Rise or Typewriter).",
      "Add audio from Elements → Audio; adjust volume and use fade in/out.",
      "Download MP4 1080p and watch it on your phone before posting.",
    ],
    example:
      'A 12-second shop promo: scene 1 (3 s) shop front with "New stock!", scene 2 (4 s) close-ups of components, scene 3 (3 s) price list, scene 4 (2 s) logo and WhatsApp number. Light music at 30% volume fades out in the last second.',
    mistakes: [
      "Making scenes too long so viewers swipe away.",
      "Animating every element with a different effect.",
      "Loud music that covers a voice-over.",
      "Exporting as GIF when sound is needed.",
    ],
    practice: [
      "Make a 4-scene, 12-second promo for any product.",
      "Animate a photo with a slow zoom using Create an Animation.",
      "Make a slideshow of 6 event photos with music.",
    ],
  }),
  "canva-ai": deep({
    about: [
      "Magic Studio is Canva's collection of AI features. Some create (Magic Write for text, Magic Media for images and video, Magic Design for whole layouts from a prompt), and some edit (Magic Eraser, Magic Edit, Magic Grab, Magic Expand, BG Remover, Magic Switch for resizing and translation). Free accounts get a limited number of uses; Pro gets more.",
      "AI is fastest for first drafts and fixes: caption ideas, removing a distraction, extending a background so a photo fits a story size. It is weaker at exact text inside images, real people, and anything requiring accuracy. You remain responsible for checking spelling, facts, cultural fit and rights.",
      'Writing good prompts is a skill: describe the subject, setting, style, colours, mood and composition. Compare "phone repair" with "photo-style image of a young Tanzanian technician repairing a smartphone at a clean workbench, warm light, shallow depth of field".',
    ],
    steps: [
      "Select a photo and open Edit photo to find Magic Eraser, Magic Edit and Magic Expand.",
      "For Magic Eraser: brush over the unwanted object and wait.",
      "For captions: Magic Write → describe the product, audience and tone; ask for 3 options.",
      "For translation/resizing: Resize → Magic Switch → choose language or format.",
      "Review every AI result carefully and edit it before using.",
    ],
    example:
      "A product photo has a coffee cup in the background. Magic Eraser removes it in seconds. Magic Expand then extends the table so the square photo fits a 9:16 story. Magic Write drafts three captions; the owner picks one and corrects the price and location.",
    mistakes: [
      "Publishing AI text without checking facts, prices and spelling.",
      "Generating images that imitate real people, brands or copyrighted characters.",
      "Using AI images where customers expect real product photos.",
      "Vague prompts that produce generic results.",
    ],
    practice: [
      "Remove one unwanted object from your own photo with Magic Eraser.",
      "Ask Magic Write for 3 captions for the same post in different tones (funny, formal, urgent).",
      "Use Magic Switch to translate a post between English and Swahili and fix any errors.",
    ],
  }),
  "canva-collab": deep({
    about: [
      "Canva designs can be edited by several people at the same time, like Google Docs. You see their avatars and cursors. Comments can be attached to any element, and you can @mention someone to notify them by email.",
      "Choose access deliberately. Can view: they see and download. Can comment: they can leave notes but not change the design. Can edit: full control. For clients, comment access keeps your design safe while collecting clear feedback on exact elements.",
      "Version history (Pro) lets you see and restore earlier versions. On Free, protect important designs by using Make a copy before big changes.",
    ],
    steps: [
      "Click Share, type the person's email or copy a link.",
      "Set the access level (view, comment, edit).",
      "Ask the reviewer to click an element and add a comment for each change.",
      "Work through comments, replying and resolving each one.",
      'When finished, ask for written approval ("Approved for print") in a comment or message.',
      "Download the final files and keep the approved version unchanged.",
    ],
    example:
      'A school asks for a prize-day banner. The designer shares a comment link with the head teacher, who comments on the logo size and a spelling of a name. The designer fixes both, resolves the comments and receives "Approved" in the thread before sending to print. If there is a dispute later, the approved comment shows what was agreed.',
    mistakes: [
      "Giving edit access to a client who moves elements by accident.",
      "Collecting feedback over many voice notes instead of on the design.",
      "Printing before written approval.",
      "Making big changes without a copy of the approved version.",
    ],
    practice: [
      "Share a design with a classmate as comment-only and ask for 3 comments.",
      "Resolve each comment and reply with what you changed.",
      'Make a copy named "v2" before your next big change.',
    ],
  }),
  "canva-print": deep({
    about: [
      "Screens show colour with light (RGB), while printers use ink (CMYK). Bright screen colours, especially greens, blues and oranges, often print duller. Canva Pro can export PDF Print in CMYK so you see the result more realistically.",
      "Resolution for print is measured in dpi (dots per inch). At 300 dpi, an A4 page needs 2480 × 3508 pixels. Photos smaller than that will print soft. Canva's PDF Print exports text and shapes as vectors, so they are sharp regardless; only photos depend on their pixel size.",
      "Bleed is extra background beyond the cut line (usually 3 mm). Paper shifts slightly when cut; bleed prevents thin white edges. The safe zone is the inner area (3–5 mm from the cut) where all text should stay.",
    ],
    table: [
      ["Item", "Size", "Paper"],
      ["Flyer", "A5 or A4", "115–150 gsm gloss or matt"],
      ["Poster", "A3 / A2", "150–200 gsm"],
      ["Business card", "85 × 55 mm", "300–350 gsm"],
      ["Certificate", "A4 landscape", "200–250 gsm"],
      ["Roll-up banner", "850 × 2000 mm", "Vinyl / PVC (ask printer)"],
    ],
    steps: [
      "Create the design in millimetres at the final paper size.",
      "Turn on Show print bleed and extend backgrounds to the outer line.",
      "Keep text inside the safe margins.",
      "Use high-resolution photos.",
      "Download → PDF Print, tick Crop marks and bleed (and CMYK on Pro if asked).",
      "Ask for or print a proof and check colours, spelling and cut edges.",
    ],
    example:
      "A 600 mm wide banner needs about 7087 px at 300 dpi for full quality. Large banners are viewed from far away, so printers often accept 150 dpi (about 3543 px). The designer asks the print shop for their requirements before starting.",
    mistakes: [
      "Designing a print item in pixels at screen size.",
      "No bleed, causing white edges after cutting.",
      "Text too close to the edge.",
      "Low-resolution logo copied from WhatsApp.",
    ],
    practice: [
      "Calculate the pixel size of A4 and A3 at 300 dpi.",
      "Set up an A5 flyer with bleed and safe margins in Canva.",
      "Download it with crop marks and look at the marks in the PDF.",
    ],
  }),
  "canva-layout": deep({
    about: [
      "A layout grid divides the page into columns with consistent gaps (gutters) and margins. It gives every element a home and makes multi-page designs consistent. Magazines use 12 columns; a social post can use 2, 3 or 4.",
      "Hierarchy and grids work together: the most important element can span more columns or sit alone in white space; less important items sit in narrower columns. Asymmetric layouts (e.g. image on 2/3, text on 1/3) look modern; symmetric layouts look formal.",
      "Canva does not have a full grid tool, but you can create one with custom guides (File → View settings → Add guides → choose columns, gutter and margin).",
    ],
    steps: [
      "Add guides: 3 columns, 30 px gutter, 86 px margin on a 1080 px post.",
      "Place the image across 2 columns and the text in the third.",
      "Align every text block to a column edge.",
      "Use the same top margin on every page of a multi-page design.",
      "Check that spacing between groups is larger than spacing inside groups.",
    ],
    example:
      "A carousel about electronics tips uses the same grid on all slides: title at the top-left column edge, illustration spanning two columns on the right, slide number at the bottom-left. Swiping through feels smooth because nothing jumps around.",
    mistakes: [
      "Each slide of a carousel using a different layout.",
      "Equal spacing everywhere, so groups are not visible.",
      'Elements placed "by feel" a few pixels off the guides.',
    ],
    practice: [
      "Create a 3-column guide setup and design a post with an image spanning 2 columns.",
      "Make a 5-slide carousel with one consistent grid.",
      "Design one centred and one asymmetric version of the same quote card.",
    ],
  }),
  "canva-fonts": deep({
    about: [
      "Font pairing works through contrast plus harmony: the fonts must be different enough to show which is the heading, but similar in mood. A classic pair is a serif heading with a sans-serif body. Another is one sans-serif family in different weights (Inter Black for headings, Inter Regular for body).",
      "Readability depends on x-height (height of lowercase letters), letter spacing and size. Fonts with a large x-height like Inter, Roboto and Open Sans stay readable on small screens. Decorative and script fonts are for a few words only.",
      "Licensing: fonts in Canva can be used in Canva designs, including commercial work. If you download a font from the internet to use in Canva or elsewhere, check its licence; Google Fonts are free for commercial use.",
    ],
    table: [
      ["Heading font", "Body font", "Mood"],
      ["Playfair Display", "Inter", "Elegant, editorial"],
      ["Poppins Bold", "Poppins Regular", "Modern, friendly"],
      ["Montserrat ExtraBold", "Open Sans", "Strong, clean"],
      ["Bebas Neue", "Roboto", "Bold, sporty"],
      ["Lora", "Source Sans", "Warm, trustworthy"],
    ],
    steps: [
      "Choose the mood: formal, friendly, bold, technical or elegant.",
      "Pick a heading font that expresses the mood.",
      "Pick a highly readable body font.",
      'Test with real text, not "Lorem ipsum".',
      "Save the pair in your Brand Kit and reuse it.",
    ],
    example:
      "A wedding invitation uses Great Vibes for the couple's names only, Playfair Display for headings, and a light sans-serif for the details. The script adds romance but is limited to a few words so guests can read the date and venue easily.",
    mistakes: [
      "Pairing two scripts or two decorative fonts.",
      "Pairing two fonts that are almost the same.",
      "Using a script font for body text or phone numbers.",
      "Different font pairs in every design of a brand.",
    ],
    practice: [
      "Try the five pairs in the table on one poster and rank them.",
      "Create a poster using one font family and only weight/size for hierarchy.",
      "Find a font pair for a children's school, a law firm and a gym.",
    ],
  }),
  "canva-templates": deep({
    about: [
      "A brand template is a design built so other people can reuse it safely. It contains locked brand elements, placeholder content, and clear instructions. Teams use them so everyone produces consistent posts without needing design skill.",
      'Locking protects elements: a locked element can\'t be moved or deleted (on Teams, you can also lock only position or allow text edits). Placeholders show the user what to change: "EVENT TITLE (max 4 words)", "Drop product photo here".',
      "Template links (Share → More → Template link) let anyone create their own copy without touching your original. This is how designers sell or deliver templates to clients.",
    ],
    steps: [
      "Finish one strong design using brand colours and fonts.",
      "Replace real text with descriptive placeholders including limits.",
      'Replace photos with frames that say "Drop photo here".',
      "Lock the logo, background and decorative elements.",
      "Add a hidden first page with instructions, or write them in the description.",
      "Share a template link and test it from another account.",
    ],
    example:
      "A restaurant receives a \"Daily Special\" template. The logo, colours and layout are locked. The manager only drags in today's food photo, types the dish name and price into placeholders, and downloads. Every special looks consistent even though the manager isn't a designer.",
    mistakes: [
      "Not locking the logo so it gets resized or recoloured.",
      "Placeholders without limits, so users paste whole paragraphs.",
      "Sharing an edit link instead of a template link.",
    ],
    practice: [
      "Create a weekly-offer template with 3 placeholders and locked brand elements.",
      "Share it as a template link with a friend and watch them use it without help.",
      "Improve the instructions based on what confused them.",
    ],
  }),
  "canva-cards": deep({
    about: [
      "Small print items concentrate a lot of information in a tiny space, so hierarchy and spacing matter even more. On a business card, the name and role are the focus; contact details are small but must stay readable (at least 7–8 pt).",
      "Bulk Create (Apps → Bulk create) connects a design to a table of data. You mark text fields (name, course, date, certificate number) and Canva generates one page per row. It is perfect for certificates, ID badges and name tags.",
      "Professional details: include a certificate ID and issuer signature for authenticity; for ID cards include a photo area, name, role and validity date. Do not create documents that imitate official government IDs or other organisations' certificates.",
    ],
    steps: [
      "Create a design at 85 × 55 mm (business card) or A4 landscape (certificate).",
      "Design one example with real data.",
      "Open Apps → Bulk create → Enter data manually or upload a CSV.",
      "Connect each text field to a column (right-click → Connect data).",
      "Generate the pages and check every one for overflowing names.",
      "Download as PDF Print with crop marks.",
    ],
    example:
      "After a 4-week Arduino class, 38 students need certificates. The instructor exports the student list from Google Sheets as CSV (Name, Course, Date, ID), connects the fields in Bulk Create and generates 38 pages in a minute. Long names are checked and the font size reduced where needed.",
    mistakes: [
      "Contact text too small to read when printed.",
      "Putting the most important details near the cut edge.",
      "Not checking long names after Bulk Create.",
      "Printing on thin paper that bends.",
    ],
    practice: [
      "Design your own business card with name, role, phone and email.",
      "Create a certificate template and generate 5 certificates with Bulk Create.",
      "Make name tags for an event from a list of 10 names.",
    ],
  }),
  "canva-logos": deep({
    about: [
      "A logo is the face of a brand. It must be recognisable at small sizes (a WhatsApp profile picture, a favicon) and large sizes (a shop sign). That is why good logos are simple: one shape idea, one or two colours, and a clear name.",
      "Types of logo: wordmark (the name in a distinctive font), lettermark (initials), symbol/icon, combination mark (icon + name) and emblem (text inside a badge). Small businesses usually do best with a combination mark that can be split into an icon for profiles.",
      "Canva's licence allows you to use templates and graphics in your designs, but you cannot trademark a logo that uses Canva stock elements, because others can use the same elements. For a logo you may register, build it from basic shapes and fonts that permit it, or work in a vector tool.",
    ],
    steps: [
      "Write the brand name and 3 personality words.",
      "Sketch 10 quick ideas on paper.",
      "Build the best 2–3 in Canva using basic shapes and text.",
      "Test each at 32 px and in one colour (black and white).",
      "Create versions: full colour, white, black, icon only.",
      "Download PNG (transparent, Pro) and SVG/PDF.",
    ],
    example:
      'A repair shop called "FixIt Mwenge" uses a simple wrench shape inside a rounded square, in brand green, with the name in bold Poppins. At WhatsApp profile size, only the wrench icon is used. On the sign, the full logo is used. Both are clearly the same brand.',
    mistakes: [
      "Overly detailed logos that blur when small.",
      "Using a famous logo shape or character.",
      "Logos that only work on one background colour.",
      "Low-resolution logo files.",
    ],
    practice: [
      "Design a combination mark for a fictional business and test it at 32 px.",
      "Make white, black and icon-only versions.",
      "Place the logo on a light, dark and photo background to check it works.",
    ],
  }),
  "canva-planner": deep({
    about: [
      "Content planning turns random posting into a system. Decide your pillars (themes), how often you post, which formats you use, and what goal each post serves. A month planned in advance means you never panic about what to post.",
      "Batch production saves time because you stay in the same mode: write all captions, then design all posts, then schedule. Bulk Create helps when posts share a layout, like quotes, tips or price updates.",
      "Measure: check reach, saves, shares and messages per post. Do more of what works and adjust pillars monthly.",
    ],
    steps: [
      "Choose 3–4 content pillars and assign a weekday to each.",
      "Write a month of post ideas in a spreadsheet (date, pillar, format, headline, caption).",
      "Create one template per pillar.",
      "Use Bulk Create to generate posts from the spreadsheet where possible.",
      "Schedule with Canva Content Planner (Pro) or Meta Business Suite (free).",
      "Review results at month end.",
    ],
    example:
      "An electronics shop posts 4 times a week: Monday tip (carousel), Wednesday product (post), Friday behind the scenes (Reel), Saturday customer story (story). On one Sunday afternoon the owner prepares all 16 posts for the month.",
    mistakes: [
      "Posting only adverts with no useful content.",
      "Planning too much and not following through.",
      "Never checking which posts brought customers.",
    ],
    practice: [
      "Make a 4-week content calendar with 3 pillars.",
      "Create one template per pillar.",
      "Use Bulk Create to generate 5 tip posts from a list.",
    ],
  }),
  "canva-business": deep({
    about: [
      'Clients pay for results: more customers, a professional image, saved time. Describe your services in those terms ("5 posts that make your shop look professional") rather than "I know Canva".',
      "Packages make selling easier than hourly pricing because clients know exactly what they get. Include: deliverables, number of revisions, delivery time, and file formats. Charge extra for rush jobs, extra revisions and printing management.",
      "Protect yourself: get a deposit, keep feedback in writing, share watermarked previews, and deliver final files after payment. Keep a simple record of every job and payment for tax and planning.",
    ],
    table: [
      ["Package", "Includes", "Example price (TSh)"],
      ["Starter", "5 social posts, 2 revisions", "60,000–120,000"],
      ["Event", "A4 flyer + story + 1 banner", "50,000–100,000"],
      ["Brand starter", "Logo, palette, fonts, 4 templates", "250,000–500,000"],
      ["Monthly", "12–16 posts + scheduling", "200,000–450,000"],
    ],
    steps: [
      "Define 3 packages with clear deliverables and prices.",
      "Create a portfolio of 6–10 pieces (including concept work, labelled).",
      "Use a brief form to collect client needs.",
      "Take a deposit, then share drafts with comment access.",
      "Deliver final files after payment and ask for a testimonial.",
    ],
    example:
      'A student designer offers "5 posts for TSh 135,000" (7.5 hours at TSh 15,000 plus 20% for revisions). She asks 50% upfront, delivers in 5 days, and gets a testimonial that brings two more clients.',
    mistakes: [
      "Unlimited revisions included in the price.",
      "Starting work without a deposit.",
      "Underpricing so much that the work isn't sustainable.",
      "No written brief.",
    ],
    practice: [
      "Write three packages with prices for your area.",
      "Create a one-page Canva price sheet.",
      "Draft a short brief form in Google Forms.",
    ],
  }),
  "canva-accessibility": deep({
    about: [
      "Accessible design works for more people: those with low vision, colour blindness, older screens, bright sunlight, or slow internet. It also simply makes everyone understand faster. Accessibility is part of quality, not an extra.",
      "Main checks: contrast of every text, minimum text sizes, not using colour alone to carry meaning, clear simple language, alt text for images when posting, captions for videos, and logical reading order.",
      "Canva has a Check design / Accessibility feature (in the File or Share menu, depending on version) that flags low contrast and small text. Use it as a helper, not a replacement for your own review.",
    ],
    steps: [
      "Run the accessibility/design check in Canva.",
      "Fix every contrast issue (aim for 4.5:1 or higher).",
      "Make sure body text is at least 24–30 px on a 1080 post.",
      "Proofread names, numbers, dates and spelling; ask someone else to read it.",
      "When posting, write alt text describing the image.",
      "For videos, add captions.",
    ],
    example:
      'A solar-kit post fails the check: grey text on white, a script font for the price, and the phone number off the edge. The designer switches to dark text, uses Poppins for the price, moves the number inside the margin and adds alt text: "Solar kit with panel, battery and three bulbs, priced from 250,000 TSh".',
    mistakes: [
      "Relying only on colour (red/green) to show status.",
      "Tiny text on detailed backgrounds.",
      'Skipping proofreading because the design "looks good".',
      "No alt text or captions.",
    ],
    practice: [
      "Run the accessibility check on three of your past designs and fix the issues.",
      "Write alt text for each of your last 5 posts.",
      "Create a personal final-check list and pin it next to your workspace.",
    ],
  }),
};
