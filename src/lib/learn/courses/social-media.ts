import {
  calcLab,
  chapter,
  deep,
  E,
  lesson,
  matchLab,
  orderLab,
  Q,
  TABLE,
  UL,
  writeLab,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

export const course: LearnCourse = {
  slug: "social-media-management",
  app: "social",
  title: E("Social Media Management"),
  tagline: E(
    "Run social media accounts like a professional: profiles, content planning, captions, hashtags, scheduling, community management, insights, ads, crisis handling and managing clients, with a practice tool in every lesson.",
  ),
  chapters: [
    chapter("Setting up for success", "beginner", [
      lesson(
        "sm-role",
        "What a social media manager does",
        8,
        "A social media manager plans, creates, publishes and measures content, manages the community, and connects social activity to business goals.",
        [
          TABLE(
            ["Task", "Example"],
            ["Strategy", "Choose platforms, goals, pillars"],
            ["Content", "Write captions, design posts, edit reels"],
            ["Publishing", "Schedule posts at the right times"],
            ["Community", "Reply to comments and DMs"],
            ["Analytics", "Weekly/monthly reports"],
            ["Ads", "Boosts and campaigns"],
            ["Crisis", "Handle complaints and negative events"],
          ),
          ...deep({
            about: [
              "Social media management is a real job: brands, schools, NGOs, churches, politicians and small businesses hire managers or freelancers. Many start by managing one local business, then grow a portfolio of clients.",
              "The job combines creativity (content), communication (community), organisation (calendars and approvals) and analysis (numbers). You don't need to be perfect at all, but you must be reliable: posting consistently and responding on time.",
              "Professional managers separate personal and client accounts, use business tools (Meta Business Suite, scheduling apps), and document everything: logins, brand guidelines, calendars and reports.",
            ],
            steps: [
              "List the platforms and tools you already know.",
              "Pick one practice brand (yours or a friend's).",
              "Set up a simple workflow: plan → create → approve → publish → report.",
              "Create folders for assets, captions and reports.",
              "Commit to 4 weeks of consistent posting.",
            ],
            example:
              "A DIT student manages Instagram and TikTok for a campus café for TSh 150,000/month. She plans content on Sunday, shoots on Monday, schedules for the week and sends a short report every month. After 3 months, the café's followers triple and weekend sales rise.",
            mistakes: [
              "Posting from personal accounts by mistake.",
              "No written plan or approvals.",
              "Disappearing for weeks.",
            ],
            practice: [
              "Write your weekly workflow.",
              "Choose a practice brand and its two platforms.",
              "Create a folder structure for one client.",
            ],
          }),
        ],
        [
          Q(
            "Which is part of community management?",
            ["Replying to comments and DMs", "Printing flyers", "Fixing laptops", "Filing taxes"],
            0,
            "Engaging with the audience.",
          ),
          Q(
            "What should a manager document for each client?",
            [
              "Logins, brand guide, calendar and reports",
              "Nothing",
              "Only passwords on paper",
              "Personal opinions",
            ],
            0,
            "Documentation keeps work organised.",
          ),
          Q(
            "Most important quality early on?",
            [
              "Reliability and consistency",
              "Expensive camera",
              "Millions of followers",
              "Celebrity friends",
            ],
            0,
            "Clients value reliability.",
          ),
        ],
        orderLab(
          "Order a professional weekly workflow.",
          [
            "Plan the week's content",
            "Create posts and captions",
            "Get client approval",
            "Schedule and publish",
            "Respond to comments and DMs",
            "Record results for the report",
          ],
          "Plan → create → approve → publish → engage → measure.",
        ),
      ),
      lesson(
        "sm-platforms",
        "Platforms and their formats",
        9,
        "Each platform has formats, sizes and audiences. Managers adapt content to each instead of posting the same file everywhere.",
        [
          TABLE(
            ["Platform", "Main formats", "Key size"],
            ["Instagram", "Reels, carousels, stories, posts", "1080 × 1350 / 1080 × 1920"],
            ["TikTok", "Short video, photo mode, LIVE", "1080 × 1920"],
            ["Facebook", "Posts, reels, stories, groups, events", "1080 × 1080 / 1080 × 1920"],
            ["LinkedIn", "Posts, documents (PDF carousels), articles", "1200 × 1500"],
            ["X", "Short posts, threads, images", "1600 × 900"],
            ["YouTube", "Long videos, Shorts", "1920 × 1080 / 1080 × 1920"],
          ),
          ...deep({
            about: [
              "Format determines how content is consumed. Carousels invite swiping and saving; reels reach non-followers; stories build daily connection with followers; LinkedIn documents share expertise; YouTube serves search and long attention.",
              "Platform culture matters: TikTok rewards authenticity and trends; LinkedIn rewards professional insight; Facebook groups reward community discussion. The same message must be told differently on each.",
              "Keep up to date: platforms change features often. Follow official creator blogs (Instagram @creators, TikTok Creator Portal) and test new features early because platforms often push them.",
            ],
            steps: [
              "Choose one message.",
              "Make a vertical video version for Reels/TikTok.",
              "Make a carousel version for Instagram/LinkedIn.",
              "Make a story version with a poll or link.",
              "Write a caption suited to each platform's tone.",
            ],
            example:
              'A training centre announces a Python class: a 20-second TikTok of students coding, an Instagram carousel "5 things you\'ll build", a LinkedIn post about careers in data, and a Facebook event for parents. Each platform gets the right format and tone.',
            mistakes: [
              "Posting horizontal videos to Reels.",
              "Same caption with hashtags on LinkedIn and TikTok.",
              "Ignoring stories.",
            ],
            practice: [
              "Turn one idea into 3 platform formats.",
              "Check the current recommended sizes on each platform.",
              "Try one new feature this week.",
            ],
          }),
        ],
        [
          Q(
            "Best format for content people save and swipe?",
            ["Carousel", "Profile photo", "Bio", "Cover photo"],
            0,
            "Carousels encourage saves.",
          ),
          Q(
            "Where do professional case studies fit best?",
            ["LinkedIn", "TikTok trends", "WhatsApp status", "Snapchat"],
            0,
            "Professional audience.",
          ),
          Q(
            "Main vertical size for Reels/TikTok?",
            ["1080 × 1920", "1920 × 1080", "500 × 500", "1200 × 630"],
            0,
            "9:16 vertical.",
          ),
        ],
        matchLab(
          "Match the content to its best platform.",
          ["TikTok", "LinkedIn", "Instagram"],
          [
            ["Trending sound with a funny product moment", "TikTok"],
            ["Hiring announcement with company values", "LinkedIn"],
            ["5-slide tips carousel with brand colours", "Instagram"],
            ["15-second day-in-the-life of an intern", "TikTok"],
            ["PDF carousel: lessons from our first year", "LinkedIn"],
            ["Story poll asking which colour to stock", "Instagram"],
          ],
          "Fun/trend → TikTok; professional → LinkedIn; visual + stories → Instagram.",
        ),
      ),
      lesson(
        "sm-profile",
        "Optimising profiles and bios",
        8,
        "Your profile is your shop window. In seconds, visitors should understand who you are, what you offer and how to contact or buy.",
        [
          UL(
            "Recognisable profile photo (logo or face).",
            'Name field with keyword ("SwiftTech Tz | Electronics").',
            "Bio: who you help + benefit + proof + CTA.",
            "Link: WhatsApp, website or link-in-bio page.",
            "Contact buttons, location, hours.",
            "Highlights: Prices, Reviews, How to order, Location.",
          ),
          ...deep({
            about: [
              'Bios have limited space (150 characters on Instagram), so every word counts. Use line breaks and a few emojis as bullets for scanning. Avoid vague phrases like "Quality is our priority".',
              "Link-in-bio tools (Linktree, Beacons, or your own page) let you share several links: WhatsApp, catalogue, website, booking form. Put the most important link first.",
              "Consistency across platforms builds trust: same name, handle, profile photo and description. Verify business accounts where possible and switch to Business/Creator accounts to access insights.",
            ],
            steps: [
              "Switch to a Business/Creator account.",
              "Choose a clear profile photo.",
              "Add a keyword to the name field.",
              "Write the bio: who + benefit + proof + CTA.",
              "Add the most important link.",
              "Create 4 story highlights.",
            ],
            example:
              'Before: "Welcome to our page. Quality is our priority." After: "📱 Phone & laptop repairs in Mwenge\\n⚡ Same-day fixes · 30-day warranty\\n⭐ 500+ happy students\\n👇 WhatsApp for a quote". Profile visits that turn into messages double.',
            mistakes: [
              "Vague bios with no CTA.",
              "Broken or missing links.",
              "Different names on each platform.",
            ],
            practice: [
              "Rewrite your bio with the formula.",
              "Create a link-in-bio page.",
              "Design 4 highlight covers.",
            ],
          }),
        ],
        [
          Q(
            "A strong bio includes…",
            [
              "Who you help, benefit, proof and CTA",
              "Only a quote",
              "Your full history",
              "Random emojis",
            ],
            0,
            "Clear and actionable.",
          ),
          Q(
            "Why switch to a Business/Creator account?",
            [
              "Access to insights and contact buttons",
              "It's prettier",
              "More followers automatically",
              "No reason",
            ],
            0,
            "Professional tools.",
          ),
          Q(
            "What goes first in a link-in-bio page?",
            ["The most important action link", "Least used link", "Personal blog", "Nothing"],
            0,
            "Prioritise the main goal.",
          ),
        ],
        writeLab(
          "Write an Instagram bio (max 150 characters) for a laptop repair business. Include who you serve, one benefit with a number, and a CTA.",
          [
            { type: "maxChars", n: 150, label: "150 characters or fewer" },
            {
              type: "count",
              pattern: "\\d+",
              min: 1,
              label: "Includes a number (time, warranty, customers)",
            },
            {
              type: "any",
              words: ["whatsapp", "dm", "call", "book", "order", "👇", "link"],
              label: "Has a CTA",
            },
            { type: "any", words: ["laptop", "computer", "pc"], label: "Says what you do" },
          ],
          "Who + benefit + proof + CTA, using line breaks.",
          {
            rows: 4,
            example:
              "💻 Laptop repairs for students in Dar\n⚡ Most fixes in 3 hours · 30-day warranty\n👇 WhatsApp for a free quote",
          },
        ),
      ),
      lesson(
        "sm-pillars",
        "Content pillars and the content mix",
        8,
        "Content pillars are 3–5 recurring themes that support the brand's goals. They keep feeds varied but focused.",
        [
          TABLE(
            ["Pillar", "Purpose", "Share of posts"],
            ["Educate (tips, how-to)", "Build trust and saves", "35%"],
            ["Showcase (products, results)", "Desire and proof", "25%"],
            ["Community (customers, team)", "Connection", "20%"],
            ["Entertain (trends, humour)", "Reach", "10%"],
            ["Promote (offers)", "Sales", "10%"],
          ),
          ...deep({
            about: [
              "Without pillars, managers post whatever comes to mind, and feeds look random. Pillars make brainstorming easy (\"what's this week's tip?\") and ensure every post supports a goal.",
              "The mix should match goals and stage. A new brand needs more reach content (entertaining reels); an established one may emphasise community and promotions. Review the mix monthly using insights.",
              'Each pillar can have recurring formats: "Tip Tuesday" carousel, "Repair of the week" reel, "Customer Friday" story. Recurring formats save planning time and build audience habits.',
            ],
            steps: [
              "List the brand's goals.",
              "Choose 4–5 pillars that serve those goals.",
              "Assign a percentage to each.",
              "Create one recurring format per pillar.",
              "Tag each planned post with its pillar.",
            ],
            example:
              "A gym's pillars: workouts (educate), transformations (showcase), member shout-outs (community), gym humour (entertain), membership offers (promote). Tagging posts reveals they posted 60% offers; rebalancing raises engagement and, surprisingly, sign-ups.",
            mistakes: [
              "Too many pillars (8+).",
              "Mostly promotional content.",
              "Pillars unrelated to the business.",
            ],
            practice: [
              "Define 5 pillars with percentages.",
              "Create a recurring format for each.",
              "Tag your last 15 posts by pillar.",
            ],
          }),
        ],
        [
          Q(
            "Content pillars are…",
            ["Recurring themes supporting goals", "Hashtags only", "Paid ads", "Profile photos"],
            0,
            "They guide content.",
          ),
          Q(
            "A feed with 60% offers usually…",
            ["Gets lower engagement", "Gets more saves", "Is ideal", "Has no effect"],
            0,
            "Too much selling tires audiences.",
          ),
          Q(
            '"Tip Tuesday" is an example of…',
            ["A recurring format", "An ad objective", "A bio", "A crisis plan"],
            0,
            "Recurring formats build habit.",
          ),
        ],
        calcLab(
          "A client wants 20 posts this month with this mix: Educate 35%, Showcase 25%, Community 20%, Entertain 10%, Promote 10%.",
          [
            { label: "Educate posts", answer: 7, tol: 0, unit: "posts" },
            { label: "Showcase posts", answer: 5, tol: 0, unit: "posts" },
            { label: "Promote posts", answer: 2, tol: 0, unit: "posts" },
          ],
          "Multiply 20 by each percentage.",
        ),
      ),
      lesson(
        "sm-captions",
        "Writing captions that get engagement",
        9,
        "A caption gives context, personality and a reason to act. The first line is the hook; the rest adds value; the end asks for something.",
        [
          UL(
            "Hook in the first line (question, bold statement, number).",
            "Short paragraphs and line breaks.",
            "Value: tip, story, details.",
            "One CTA: comment, save, share, DM, click.",
            "Brand voice and language your audience uses.",
            "Accessibility: emojis sparingly, alt text on images.",
          ),
          ...deep({
            about: [
              'On Instagram only the first ~125 characters show before "more". If the first line isn\'t interesting, nobody taps. Put the key benefit or question first; leave hashtags and details for the end.',
              'Engagement CTAs depend on the goal: "Save this for later" (saves), "Tag a friend who needs this" (reach), "Comment \'PRICE\' and we\'ll DM you" (leads), "Which one would you choose, 1 or 2?" (comments).',
              "Language choice matters in Tanzania: Swahili, English or a natural mix. Use the language your audience comments in, and keep spelling correct; errors reduce trust.",
            ],
            steps: [
              "Write 3 hook options; choose the best.",
              "Add 2–4 short lines of value.",
              "Add a CTA matched to the goal.",
              "Add 3–5 relevant hashtags at the end.",
              "Read aloud; cut unnecessary words.",
            ],
            example:
              'Hook: "Simu yako inachaji polepole? 🔌" Value: "Sababu 3: cable mbovu, adapter dhaifu, port yenye vumbi." CTA: "Save post hii, na tuma \'CHAJI\' kwa DM upate ushauri bure." Comments and DMs triple compared to the shop\'s usual "Karibu dukani" captions.',
            mistakes: [
              'Starting with "Hello everyone, today we…".',
              "Walls of text without line breaks.",
              "No CTA.",
            ],
            practice: [
              "Rewrite 3 old captions with strong hooks.",
              "Write CTAs for 4 different goals.",
              "Test two hooks on similar posts and compare.",
            ],
          }),
        ],
        [
          Q(
            "Which caption part is most important?",
            ["The first line (hook)", "The last hashtag", "The emoji count", "The location tag"],
            0,
            'Only the first line shows before "more".',
          ),
          Q(
            "Which CTA encourages saves?",
            ['"Save this for later"', '"Follow us"', '"Call now"', '"Buy now"'],
            0,
            "Ask directly for the action.",
          ),
          Q(
            "Which language should you use?",
            [
              "The language your audience uses",
              "Always formal English",
              "Random mix",
              "Only emojis",
            ],
            0,
            "Speak like your audience.",
          ),
        ],
        writeLab(
          "Write an Instagram caption (40–120 words) for a tips carousel about saving phone battery. Start with a hook question, give at least 3 tips, end with a save or comment CTA, and add 3–5 hashtags.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 120, label: "No more than 120 words" },
            { type: "count", pattern: "\\?", min: 1, label: "Hook question" },
            {
              type: "count",
              pattern: "(^|\\n)\\s*(\\d|•|-|✅|👉)",
              min: 3,
              label: "At least 3 tips on separate lines",
            },
            {
              type: "any",
              words: ["save", "comment", "tag", "share", "hifadhi"],
              label: "Engagement CTA",
            },
            { type: "count", pattern: "#\\w+", min: 3, max: 5, label: "3–5 hashtags" },
          ],
          "Hook → 3 tips on separate lines → CTA → hashtags.",
          {
            rows: 8,
            example:
              "Simu yako inaisha chaji kabla ya mchana? 🔋\n1. Punguza mwanga wa skrini (brightness).\n2. Zima Bluetooth na GPS usipozitumia.\n3. Funga apps zinazotumia data nyuma.\n4. Tumia charger original.\nHifadhi (save) post hii na mtag rafiki anayehitaji!\n#SimuTips #BatteryLife #DarEsSalaam #SwiftTechTz",
          },
        ),
      ),
      lesson(
        "sm-hashtags",
        "Hashtags, keywords and discoverability",
        8,
        "Hashtags and keywords help platforms understand your content and show it to interested people, especially in search.",
        [
          UL(
            "Use 3–5 relevant hashtags on Instagram, 3–6 on TikTok, 1–3 on LinkedIn.",
            "Mix broad (#Tanzania), niche (#ArduinoTanzania) and branded (#SwiftTechTz).",
            "Put keywords in captions and on-screen text (search uses them).",
            "Avoid banned or irrelevant trending tags.",
            "Create a branded hashtag for campaigns and user content.",
          ),
          ...deep({
            about: [
              'Social platforms increasingly work like search engines: people search TikTok and Instagram for "best phone under 300k" or "Dar es Salaam restaurants". Keywords in captions, on-screen text, alt text and even spoken words help discovery more than long hashtag lists.',
              "Very large hashtags (#love, #instagood) bury your post in millions of others. Niche and local tags have smaller but more relevant audiences, where your post can actually be seen.",
              "Branded hashtags collect customer posts (user-generated content) and campaign entries. Promote them on packaging, in-store signs and captions.",
            ],
            steps: [
              "List 10 keywords your audience searches.",
              "Research hashtags: check post counts and recent top posts.",
              "Build sets of 3–5 tags per pillar.",
              "Add keywords to captions and on-screen text.",
              "Track which sets bring reach from hashtags/search in insights.",
            ],
            example:
              'A food vendor replaces #food #yummy #instagood with #ChakulaDar #MamaLishe #LunchDarEsSalaam and writes "lunch ya bei nafuu Kariakoo" in captions. Search and hashtag reach rise, and nearby office workers start ordering.',
            mistakes: [
              "30 random hashtags.",
              "Only giant generic tags.",
              "Copying the same set on every post regardless of topic.",
            ],
            practice: [
              "Create 3 hashtag sets for 3 pillars.",
              "Write captions with natural keywords.",
              "Create a branded hashtag for a campaign.",
            ],
          }),
        ],
        [
          Q(
            "Which hashtag is most targeted for a Dar food vendor?",
            ["#ChakulaDar", "#love", "#instagood", "#photooftheday"],
            0,
            "Niche and local.",
          ),
          Q(
            "Where else do keywords help discovery?",
            [
              "Captions, on-screen text and alt text",
              "Only the profile photo",
              "Nowhere",
              "Only in DMs",
            ],
            0,
            "Platforms index text.",
          ),
          Q(
            "A branded hashtag is useful for…",
            [
              "Collecting campaign and customer posts",
              "Hiding posts",
              "Paying for ads",
              "Reducing reach",
            ],
            0,
            "It groups user content.",
          ),
        ],
        matchLab(
          "Classify each hashtag for an Arduino training brand.",
          ["Broad", "Niche", "Branded"],
          [
            ["#Technology", "Broad"],
            ["#ArduinoTanzania", "Niche"],
            ["#SwiftTechTz", "Branded"],
            ["#Education", "Broad"],
            ["#RoboticsDar", "Niche"],
            ["#BuildWithSwiftTech", "Branded"],
          ],
          "Branded = your name; niche = specific topic + place.",
        ),
      ),
      lesson(
        "sm-visuals",
        "Visual consistency and templates",
        8,
        "A consistent visual style makes your feed recognisable and saves time. Templates are the manager's best friend.",
        [
          UL(
            "Brand colours, fonts and logo placement.",
            "Consistent photo style (light, warm, clean background).",
            "Templates for each recurring format (tips, quotes, offers).",
            "Cover templates for reels and highlights.",
            "A grid plan if the client cares about the profile look.",
          ),
          ...deep({
            about: [
              "Visual consistency means a follower recognises the brand's post in the feed before reading the name. It comes from repeated colours, type, layout and photo style, not from every post looking identical.",
              "Templates in Canva (or Figma) speed up production: duplicate the template, change text and photo, export. Lock brand elements so assistants or clients can't break them.",
              "Reel covers matter on Instagram profiles: consistent covers make the grid look organised and help visitors find content. Choose a frame with a clear face or product and add a short title.",
            ],
            steps: [
              "Create a mini brand guide (colours, fonts, logo).",
              "Design 5 templates for recurring formats.",
              "Choose a photo style and editing preset.",
              "Design reel cover and highlight templates.",
              "Review the profile grid monthly.",
            ],
            example:
              "A beauty salon creates templates: pink tip carousel, white testimonial card, gold offer post. Staff produce posts in 10 minutes instead of an hour, and the feed looks professional for the first time.",
            mistakes: [
              "New style every post.",
              "Low-quality, dark photos.",
              "Templates that are hard to edit.",
            ],
            practice: [
              "Build 3 templates in Canva.",
              "Create a reel cover template.",
              "Plan a 9-post grid preview.",
            ],
          }),
        ],
        [
          Q(
            "Visual consistency mainly comes from…",
            [
              "Repeated colours, fonts, layout and photo style",
              "Identical posts",
              "Random filters",
              "Many fonts",
            ],
            0,
            "Recognisable, not identical.",
          ),
          Q(
            "Why lock elements in templates?",
            [
              "So others can't break brand elements",
              "To slow work",
              "To hide text",
              "To increase file size",
            ],
            0,
            "Protects the brand.",
          ),
          Q(
            "Reel covers help…",
            [
              "Keep the profile grid organised and clear",
              "Increase ad cost",
              "Hide videos",
              "Change music",
            ],
            0,
            "Better profile browsing.",
          ),
        ],
        orderLab(
          "Order the steps to create a reusable post template.",
          [
            "Define brand colours, fonts and logo",
            "Choose the format size",
            "Design the layout with placeholders",
            "Lock brand elements",
            "Duplicate and fill with real content",
            "Export and schedule",
          ],
          "Brand rules → layout → protect → reuse.",
        ),
      ),
      lesson(
        "sm-photo-video",
        "Creating photos and videos with a phone",
        9,
        "Most social content is shot on phones. Good light, steady framing and clean audio matter more than expensive equipment.",
        [
          UL(
            "Shoot in daylight near a window or in shade.",
            "Clean the lens; use the grid.",
            "Vertical (9:16) for reels/stories.",
            "Hold steady or use a tripod.",
            "Record clear audio (quiet room, mic close).",
            "Edit with CapCut/VN/Lightroom: trim, captions, colour.",
          ),
          ...deep({
            about: [
              "A content day (batching) saves time: plan shots, prepare the location and products, and film several videos and photos in one session. You can then post all week.",
              "B-roll (extra footage: hands working, close-ups, environment) makes edits interesting and covers cuts. Always film more B-roll than you think you need.",
              "People connect with people. Showing faces (staff, owner, customers with permission) usually increases engagement compared with product-only content.",
            ],
            steps: [
              "Write a shot list for the week.",
              "Prepare location, light and products.",
              "Film A-roll (talking) and B-roll (details).",
              "Take photos for carousels and stories.",
              "Edit in batches and save to the client's folder.",
            ],
            example:
              "A manager films a bakery once a week for 2 hours: kneading dough, close-ups of pastries, the owner explaining a recipe, customers smiling. This one session provides 3 reels, 2 carousels and 7 stories.",
            mistakes: [
              "Dark, shaky footage.",
              "Horizontal videos for reels.",
              "No B-roll, so edits are boring.",
            ],
            practice: [
              "Write a 10-shot list for a business.",
              "Film 10 B-roll clips in good light.",
              "Edit a 15-second reel with captions.",
            ],
          }),
        ],
        [
          Q(
            "B-roll is…",
            [
              "Extra footage like close-ups and details",
              "A type of hashtag",
              "The profile photo",
              "A payment method",
            ],
            0,
            "It enriches edits.",
          ),
          Q(
            "Batch filming means…",
            [
              "Filming many pieces in one session",
              "Posting all at once",
              "Deleting old videos",
              "Buying content",
            ],
            0,
            "Saves time.",
          ),
          Q(
            "Best light for phone content?",
            [
              "Daylight near a window or in shade",
              "Direct noon sun behind the subject",
              "One bulb in the dark",
              "Flash always",
            ],
            0,
            "Soft light looks best.",
          ),
        ],
        calcLab(
          "Plan a monthly content shoot.",
          [
            {
              label: "Client needs 12 reels + 8 carousels + 20 stories. Total pieces",
              answer: 40,
              tol: 0,
              unit: "pieces",
            },
            {
              label: "One 2-hour shoot yields 10 pieces. Shoots needed",
              answer: 4,
              tol: 0,
              unit: "shoots",
            },
            { label: "Total shooting hours", answer: 8, tol: 0, unit: "h" },
          ],
          "Add pieces, divide by 10 per shoot, multiply by 2 hours.",
        ),
      ),
      lesson(
        "sm-stories",
        "Stories, lives and real-time content",
        8,
        "Stories and live videos create daily, informal connection with existing followers. They are perfect for behind-the-scenes, polls and quick updates.",
        [
          UL(
            "Stories last 24 hours; save the best in Highlights.",
            "Interactive stickers: polls, quizzes, questions, countdowns, links.",
            "Lives: Q&A, product demos, launches, interviews.",
            "Plan a story sequence (beginning, middle, CTA).",
          ),
          ...deep({
            about: [
              "Stories are seen mostly by followers, so they deepen relationships rather than reach strangers. Regular stories keep your profile at the front of followers' story bar.",
              'Interactive stickers give data and engagement: "Which colour should we stock?" polls guide decisions; question boxes collect FAQs for future content.',
              "Live videos reward preparation: announce in advance, have a plan and a co-host, greet viewers by name, answer questions, and end with a CTA. Save or repurpose the replay.",
            ],
            steps: [
              "Plan a 5-frame story sequence.",
              "Add a poll or question sticker.",
              "End with a link or DM CTA.",
              "Save to a relevant Highlight.",
              "Schedule a monthly live with a clear topic.",
            ],
            example:
              'A phone shop runs a monthly Instagram Live: "Ask the technician". People ask about batteries and screens; the shop answers and offers a live-only discount code. Each live brings 15–25 bookings.',
            mistakes: [
              "Random stories with no purpose.",
              "Lives with no preparation or promotion.",
              "Ignoring sticker responses.",
            ],
            practice: [
              "Create a 5-frame story with a poll.",
              "Write a plan for a 20-minute live.",
              "Turn 3 story questions into future posts.",
            ],
          }),
        ],
        [
          Q(
            "Who mostly sees stories?",
            ["Existing followers", "Only strangers", "Nobody", "Only advertisers"],
            0,
            "Stories deepen relationships.",
          ),
          Q(
            "Poll stickers help…",
            [
              "Engage followers and gather opinions",
              "Increase file size",
              "Delete comments",
              "Buy ads",
            ],
            0,
            "Interactive data.",
          ),
          Q(
            "Before a live you should…",
            ["Announce it and prepare a plan", "Go live randomly", "Turn off comments", "Hide it"],
            0,
            "Preparation drives attendance.",
          ),
        ],
        orderLab(
          "Order a 5-frame story sequence that sells a new product.",
          [
            'Frame 1: Teaser — "Something new arrived…"',
            "Frame 2: Product reveal photo",
            'Frame 3: Poll — "Would you use this for school or work?"',
            "Frame 4: Price and key benefit",
            'Frame 5: Link/DM sticker — "Order now"',
          ],
          "Tease → reveal → engage → inform → act.",
        ),
      ),
    ]),
    chapter("Running accounts day to day", "intermediate", [
      lesson(
        "sm-calendar",
        "Content calendars and scheduling",
        9,
        "A content calendar shows what goes out, where and when. Scheduling tools publish automatically so you're not tied to your phone.",
        [
          TABLE(
            ["Tool", "Platforms", "Cost"],
            ["Meta Business Suite", "Facebook, Instagram", "Free"],
            ["TikTok scheduler (web)", "TikTok", "Free"],
            ["Buffer / Later / Metricool", "Many", "Free tiers + paid"],
            ["Google Sheets / Notion", "Planning", "Free"],
          ),
          ...deep({
            about: [
              "A good calendar includes: date, time, platform, pillar, format, caption, asset link, status (draft, approved, scheduled, posted) and results. It becomes the single source of truth for you and the client.",
              "Best times depend on the audience; check insights for when followers are online. Common patterns in Tanzania: lunchtime and evenings (19:00–22:00). Test and adjust rather than copying generic advice.",
              "Scheduling doesn't replace engagement. After publishing, be available to reply to early comments, which also signals activity to the algorithm.",
            ],
            steps: [
              "Create a calendar sheet with the columns above.",
              "Fill one month based on pillars and key dates.",
              "Get client approval before the month starts.",
              "Schedule posts in Meta Business Suite/TikTok.",
              "Check daily and reply to comments.",
            ],
            example:
              "A manager plans December for a boutique: gift guides, payday offers, Christmas looks, New Year thank-you. Everything is approved by 25 November and scheduled. In December she focuses on DMs and stories, and sales are the best of the year.",
            mistakes: [
              "Planning day by day.",
              "No approval process.",
              "Scheduling and disappearing.",
            ],
            practice: [
              "Build a calendar sheet with status column.",
              "Schedule 3 posts in Meta Business Suite.",
              "Check insights for your audience's active hours.",
            ],
          }),
        ],
        [
          Q(
            "Free tool to schedule Facebook and Instagram posts?",
            ["Meta Business Suite", "Photoshop", "Excel only", "Zoom"],
            0,
            "Official free scheduler.",
          ),
          Q(
            "How to find the best posting time?",
            [
              "Check audience activity in insights and test",
              "Copy a random blog",
              "Always 3 am",
              "Never post",
            ],
            0,
            "Data beats generic advice.",
          ),
          Q(
            "After scheduled posts go live you should…",
            ["Reply to early comments", "Ignore them", "Delete them", "Turn off comments"],
            0,
            "Engagement matters.",
          ),
        ],
        calcLab(
          "A client pays for 3 platforms × 4 posts/week. Plan one month (4 weeks).",
          [
            { label: "Total posts per month", answer: 48, tol: 0, unit: "posts" },
            {
              label: "If 25% are reused across platforms, unique pieces to create",
              answer: 36,
              tol: 0,
              unit: "pieces",
            },
            { label: "At 40 min per unique piece, hours", answer: 24, tol: 0, unit: "h" },
          ],
          "3 × 4 × 4; × 0.75; × 40 ÷ 60.",
        ),
      ),
      lesson(
        "sm-community",
        "Community management and replies",
        9,
        "Community management is responding to comments, messages and mentions in the brand voice, turning followers into fans and customers.",
        [
          UL(
            "Reply quickly (aim for under 1 hour during business hours).",
            "Use names and the brand voice.",
            "Answer questions publicly when helpful, move personal issues to DM.",
            "Like and reply to user mentions and tags.",
            "Hide spam; don't delete fair criticism.",
            "Use saved replies for FAQs, personalised.",
          ),
          ...deep({
            about: [
              "Every reply is public marketing: others read how you treat customers. Friendly, helpful replies build trust; rude or absent replies drive people away.",
              "Create a response guide: tone examples, FAQ answers, what to escalate (refunds, legal threats, safety), and who approves sensitive replies. This keeps replies consistent when several people manage the account.",
              "Engage proactively: comment on followers' and partners' posts, reshare customer content (with permission), and thank people who tag the brand.",
            ],
            steps: [
              "List the 10 most common questions.",
              "Write friendly saved replies for each.",
              "Define escalation cases and contacts.",
              "Check comments and DMs at set times daily.",
              "Thank and reshare user content.",
            ],
            example:
              'A customer comments "Bei gani?" on 20 posts. Instead of ignoring, the manager replies "Karibu! Tumekutumia bei DM 😊" and sends the price list. Comments become sales, and the algorithm sees active discussion.',
            mistakes: [
              'Ignoring "bei gani" comments.',
              "Copy-paste replies that sound robotic.",
              "Arguing with critics publicly.",
            ],
            practice: [
              "Write saved replies for 5 FAQs.",
              "Create a one-page response guide.",
              "Reply to all comments on your last 5 posts.",
            ],
          }),
        ],
        [
          Q(
            "A good reply time target during business hours?",
            ["Under 1 hour", "1 week", "Never", "Only on weekends"],
            0,
            "Speed converts and builds trust.",
          ),
          Q(
            "What should you do with fair criticism?",
            ["Respond helpfully; don't delete", "Delete immediately", "Block the person", "Ignore"],
            0,
            "Transparency builds credibility.",
          ),
          Q(
            "A response guide includes…",
            [
              "Tone, FAQ answers and escalation rules",
              "Only passwords",
              "Ad budgets",
              "Logo files only",
            ],
            0,
            "Consistency across team members.",
          ),
        ],
        writeLab(
          'A follower comments: "Nimeagiza siku 4 sijapata mzigo!!" (I ordered 4 days ago and haven\'t received it). Write a public reply (20–60 words).',
          [
            { type: "minWords", n: 20, label: "At least 20 words" },
            { type: "maxWords", n: 60, label: "No more than 60 words" },
            {
              type: "any",
              words: ["samahani", "sorry", "pole", "apolog"],
              label: "Apologises / empathises",
            },
            {
              type: "any",
              words: ["dm", "inbox", "whatsapp", "message", "ujumbe"],
              label: "Moves details to private message",
            },
            {
              type: "any",
              words: ["leo", "today", "now", "sasa", "haraka", "shortly", "immediately"],
              label: "Promises a quick action",
            },
          ],
          "Empathise → take responsibility → move to DM → promise a quick update.",
          {
            rows: 4,
            example:
              "Pole sana kwa usumbufu huu, na asante kwa kutujulisha. 🙏 Tumekutumia DM sasa hivi ili tupate namba ya oda yako; tutafuatilia na msafirishaji na kukupa jibu leo kabla ya saa 10 jioni.",
          },
        ),
      ),
      lesson(
        "sm-ugc",
        "User-generated content and reviews",
        8,
        "User-generated content (UGC) is content created by customers: photos, reviews, unboxings. It's powerful social proof.",
        [
          UL(
            "Encourage customers to tag you (signs, packaging, thank-you cards).",
            "Run photo contests with a branded hashtag.",
            "Always ask permission before reposting.",
            "Credit the creator.",
            "Collect reviews on Google and Facebook.",
            "Turn reviews into designed testimonial posts.",
          ),
          ...deep({
            about: [
              "People trust other customers more than brands. A real customer's photo with your product often performs better than a polished advert, and it costs nothing.",
              "Permission and credit are essential: ask in DM \"Can we repost your photo with credit?\" and keep the reply. Don't edit someone's photo in a way that changes meaning.",
              "Make it easy and rewarding to share: a photo corner in the shop, a hashtag on packaging, a monthly giveaway for tagged posts, or a small discount for reviews (where platform rules allow).",
            ],
            steps: [
              'Add a "Tag us" message to packaging/receipts.',
              "Search tags and mentions daily.",
              "Ask permission to repost and save the reply.",
              "Repost with credit.",
              "Turn top reviews into testimonial graphics.",
            ],
            example:
              'A bookshop prints "Show us your shelf #ReadWithUs" on bags. Customers post their books; the shop reposts the best weekly with credit. Followers grow 40% in three months with almost no ad spend.',
            mistakes: [
              "Reposting without permission.",
              "No credit to the creator.",
              "Faking UGC with staff pretending to be customers.",
            ],
            practice: [
              "Write a polite repost permission message.",
              "Design a testimonial template.",
              "Plan a simple UGC contest.",
            ],
          }),
        ],
        [
          Q(
            "Before reposting a customer's photo you should…",
            [
              "Ask permission and credit them",
              "Just repost",
              "Remove their name",
              "Edit it heavily",
            ],
            0,
            "Respect ownership.",
          ),
          Q(
            "Why is UGC powerful?",
            [
              "People trust other customers",
              "It's always professional quality",
              "It replaces products",
              "It's paid",
            ],
            0,
            "Social proof.",
          ),
          Q(
            "Which is unethical?",
            [
              "Staff pretending to be customers",
              "Crediting creators",
              "Asking permission",
              "Sharing real reviews",
            ],
            0,
            "Fake UGC deceives.",
          ),
        ],
        writeLab(
          "Write a DM asking a customer for permission to repost their photo (max 300 characters). Be friendly and mention credit.",
          [
            { type: "maxChars", n: 300, label: "300 characters or fewer" },
            {
              type: "any",
              words: ["repost", "share", "post", "kushare", "kupost"],
              label: "Asks to repost/share",
            },
            {
              type: "any",
              words: ["credit", "tag", "mention", "jina lako", "@"],
              label: "Promises credit",
            },
            {
              type: "any",
              words: ["thank", "asante", "love", "tunapenda", "🙏", "😊"],
              label: "Friendly and thankful",
            },
            { type: "count", pattern: "\\?", min: 1, label: "Asks a clear question" },
          ],
          "Thank → ask → promise credit.",
          {
            rows: 3,
            example:
              "Asante sana kwa kututag! 😊 Tumependa picha yako na laptop bag. Je, tunaweza kuirepost kwenye ukurasa wetu tukikutag @jina lako?",
          },
        ),
      ),
      lesson(
        "sm-insights",
        "Insights and monthly reports",
        10,
        "Insights show what content works. A clear monthly report proves your value to clients and guides next month's plan.",
        [
          TABLE(
            ["Metric", "What it tells you"],
            ["Reach", "How many people saw content"],
            ["Engagement rate", "How interesting content was"],
            ["Saves & shares", "Value and word-of-mouth"],
            ["Profile visits & link clicks", "Interest in the brand"],
            ["Follower growth", "Audience building"],
            ["DMs / leads / sales", "Business results"],
          ),
          ...deep({
            about: [
              "Engagement rate = (likes + comments + saves + shares) ÷ reach × 100. Use reach rather than followers when possible, because not all followers see every post.",
              "A useful report has: summary (3 sentences), key metrics vs last month, top 3 posts and why they worked, what didn't work, and next month's actions. Keep it to 1–2 pages; clients want insight, not raw screenshots.",
              "Connect social metrics to business results whenever possible: messages received, bookings, coupon code uses, website visits from social (UTM). This is how managers justify fees and budgets.",
            ],
            steps: [
              "Export or note metrics at month end.",
              "Calculate engagement rate for each post.",
              "Pick top and bottom 3 posts.",
              "Write insights and next actions.",
              "Send the report and discuss in a short call.",
            ],
            example:
              'Report summary: "Reach grew 35% thanks to 4 repair reels. Carousels had the highest saves. DMs rose from 60 to 110, leading to 38 bookings. Next month: 2 more reels per week and a live Q&A." The client renews for 6 months.',
            mistakes: [
              "Reporting only follower counts.",
              "20 pages of screenshots without explanation.",
              "No recommendations.",
            ],
            practice: [
              "Calculate engagement rates for 5 posts.",
              "Write a 3-sentence monthly summary.",
              "Build a report template in Google Docs/Slides.",
            ],
          }),
        ],
        [
          Q(
            "Engagement rate is best calculated with…",
            ["Reach", "Total followers only", "Hashtag count", "Post length"],
            0,
            "Reach reflects who actually saw it.",
          ),
          Q(
            "A good report includes…",
            [
              "Key metrics, top posts, insights and next actions",
              "Only screenshots",
              "Passwords",
              "Personal opinions only",
            ],
            0,
            "Insight and direction.",
          ),
          Q(
            "Which metric best shows business impact?",
            ["DMs, leads and sales", "Likes only", "Follower count only", "Emoji usage"],
            0,
            "Connects to revenue.",
          ),
        ],
        calcLab(
          "A reel reached 8,000 people and got 420 likes, 35 comments, 90 saves and 55 shares.",
          [
            { label: "Total engagements", answer: 600, tol: 0, unit: "" },
            { label: "Engagement rate (by reach) %", answer: 7.5, tol: 0.001, unit: "%" },
            { label: "Saves as % of reach", answer: 1.125, tol: 0.002, unit: "%" },
          ],
          "Add interactions; divide by reach × 100.",
        ),
      ),
      lesson(
        "sm-ads",
        "Running social ads (boosts and Ads Manager)",
        10,
        "Ads amplify your best content to targeted people. Managers must choose the right objective, audience, budget and creative.",
        [
          TABLE(
            ["Objective", "Use when you want"],
            ["Awareness/Reach", "Many people to see it"],
            ["Engagement", "Likes, comments, video views"],
            ["Traffic", "Clicks to a website"],
            ["Messages", "WhatsApp/Instagram/Messenger chats"],
            ["Leads", "Form sign-ups"],
            ["Sales", "Website purchases (needs Pixel)"],
          ),
          ...deep({
            about: [
              "Boosting a post is a quick way to advertise from the app, but Ads Manager offers better objectives, placements, A/B testing and reporting. Use boosts for simple tests and Ads Manager for real campaigns.",
              "Audiences: location (radius around the shop), age, interests, custom audiences (people who engaged with your page or visited your site) and lookalikes. Retargeting people who already engaged often gives the cheapest results.",
              "Creative is the biggest driver of results: use content that already performed well organically, keep the message clear in 3 seconds, and test 2–3 versions. Always follow ad policies (no misleading claims or restricted products).",
            ],
            steps: [
              "Pick the objective that matches the goal.",
              "Define location, age and interests (or custom audience).",
              "Set daily budget and duration.",
              "Choose 2–3 creatives from top organic posts.",
              "Monitor cost per result after 2–3 days.",
              "Pause losers, scale winners.",
            ],
            example:
              "A salon runs a Messages campaign: 5 km radius, women 20–40, interest in beauty; two reels from organic top posts; TSh 8,000/day for 7 days. Cost per chat is TSh 600; 18 bookings follow from 93 chats.",
            mistakes: [
              "Choosing Engagement when you need messages or sales.",
              "Audiences too broad for a local business.",
              "Judging results after a few hours.",
            ],
            practice: [
              "Write an ad plan for one goal.",
              "Create a saved audience in Ads Manager.",
              "Calculate cost per result for two ads.",
            ],
          }),
        ],
        [
          Q(
            "A WhatsApp-based shop should usually choose which objective?",
            ["Messages", "Reach", "App installs", "Video views"],
            0,
            "It optimises for chats.",
          ),
          Q(
            "Cheapest results often come from…",
            [
              "Retargeting people who engaged",
              "Random national audiences",
              "No targeting",
              "Boosting old irrelevant posts",
            ],
            0,
            "Warm audiences convert.",
          ),
          Q(
            "When to judge an ad?",
            ["After 2–3 days of data", "After 10 minutes", "Never", "After a year"],
            0,
            "Allow learning time.",
          ),
        ],
        calcLab(
          "Ad A: TSh 35,000 → 70 chats. Ad B: TSh 35,000 → 40 chats.",
          [
            { label: "Cost per chat for A", answer: 500, tol: 0, unit: "TSh" },
            { label: "Cost per chat for B", answer: 875, tol: 0, unit: "TSh" },
            {
              label: "If you move B's budget to A, extra chats (approx.)",
              answer: 30,
              tol: 0,
              unit: "chats",
            },
          ],
          "Budget ÷ chats; 35,000 ÷ 500 = 70 total from B's budget instead of 40.",
        ),
      ),
      lesson(
        "sm-collab",
        "Collaborations and influencer campaigns",
        8,
        "Collaborations with creators and other brands put your client in front of new, trusting audiences.",
        [
          UL(
            "Instagram Collab posts appear on both profiles.",
            "Creator partnerships: reviews, tutorials, takeovers.",
            "Brand partnerships: joint giveaways, events, bundles.",
            "Clear brief: goals, messages, dos and don'ts, deadlines.",
            "Disclosure: paid partnership labels.",
            "Tracking: codes, links, specific hashtags.",
          ),
          ...deep({
            about: [
              "A creator brief protects both sides. Include background, goal, key messages, mandatory mentions, what not to say, format, deadlines, approval steps, payment and usage rights. Let creators keep their style; audiences notice scripted ads.",
              "Giveaways can grow followers quickly but often attract prize hunters. Require actions linked to real interest (comment what you'd use the product for) and partner with relevant brands.",
              "Measure collaborations beyond views: new followers, profile visits, code redemptions, DMs and sales. Compare cost per result with ads.",
            ],
            steps: [
              "Shortlist creators/brands with matching audiences.",
              "Send a personalised pitch.",
              "Agree a written brief and payment.",
              "Review drafts and publish with disclosure.",
              "Track results and decide on long-term partnership.",
            ],
            example:
              'A sneaker shop and a barbershop run a joint giveaway: "Fresh cut + fresh kicks". Both share a Collab post. The shop gains 1,800 relevant local followers and 40 sales from the follow-up discount.',
            mistakes: [
              "No written brief.",
              "Scripting creators so tightly it feels fake.",
              "Giveaways unrelated to the product.",
            ],
            practice: [
              "Write a one-page creator brief.",
              "Plan a joint giveaway with a non-competing brand.",
              "Define 3 metrics to judge a collaboration.",
            ],
          }),
        ],
        [
          Q(
            "An Instagram Collab post…",
            [
              "Appears on both partners' profiles",
              "Is hidden",
              "Costs nothing always",
              "Removes comments",
            ],
            0,
            "Shared audience reach.",
          ),
          Q(
            "A creator brief should include…",
            [
              "Goals, messages, dos/don'ts, deadlines, payment",
              "Only payment",
              "Only hashtags",
              "Nothing",
            ],
            0,
            "Clarity prevents problems.",
          ),
          Q(
            "Risk of generic giveaways?",
            ["Prize hunters who never buy", "Too many sales", "Too few comments", "Lower costs"],
            0,
            "Attract relevant entrants.",
          ),
        ],
        orderLab(
          "Order the steps of an influencer collaboration.",
          [
            "Shortlist creators with matching audiences",
            "Send a personalised pitch",
            "Agree brief, fee and usage rights",
            "Review the draft content",
            "Publish with paid-partnership disclosure",
            "Track codes and results",
          ],
          "Find → pitch → agree → review → publish → measure.",
        ),
      ),
      lesson(
        "sm-tools",
        "Tools of the trade",
        7,
        "The right tools make managing several accounts efficient: design, editing, scheduling, analytics, link-in-bio and collaboration.",
        [
          TABLE(
            ["Need", "Tools"],
            ["Design", "Canva, Adobe Express, Figma"],
            ["Video", "CapCut, VN, InShot"],
            ["Scheduling", "Meta Business Suite, Buffer, Later, Metricool"],
            ["Analytics", "Native insights, Metricool, Google Analytics"],
            ["Planning", "Google Sheets, Notion, Trello"],
            ["Link-in-bio", "Linktree, Beacons, own landing page"],
            ["Approvals & files", "Google Drive, Canva comments"],
          ),
          ...deep({
            about: [
              "Start with free tools and upgrade only when time savings justify cost. Many managers run 5–10 clients with Canva, CapCut, Meta Business Suite, Google Drive and Sheets.",
              "Security: use a password manager, enable two-factor authentication, and give access through Meta Business Manager roles rather than sharing passwords. Remove access when contracts end.",
              "Templates and checklists are tools too: onboarding checklist, monthly report template, caption formulas, hashtag sets. They make quality consistent.",
            ],
            steps: [
              "List tasks you repeat weekly.",
              "Choose one tool per task.",
              "Set up Business Manager access for clients.",
              "Turn on 2FA everywhere.",
              "Create templates for reports and onboarding.",
            ],
            example:
              "A freelancer managing 6 clients uses one Google Drive folder per client, Canva brand kits, Meta Business Suite scheduling and a Notion calendar. She saves about 10 hours a week compared with posting manually from her phone.",
            mistakes: [
              "Sharing client passwords over WhatsApp.",
              "Paying for many tools you don't use.",
              "No 2FA.",
            ],
            practice: [
              "Set up 2FA on your social accounts.",
              "Create a client onboarding checklist.",
              "Compare two scheduling tools' free plans.",
            ],
          }),
        ],
        [
          Q(
            "Safest way to access a client's Facebook/Instagram?",
            [
              "Business Manager roles + 2FA",
              "Their password via WhatsApp",
              "Their personal phone",
              "A shared notebook",
            ],
            0,
            "Role-based access is secure.",
          ),
          Q(
            "When should you pay for a tool?",
            [
              "When it saves enough time to justify cost",
              "Always",
              "Never",
              "Only if it's popular",
            ],
            0,
            "Value over hype.",
          ),
          Q(
            "Which is a free scheduling option?",
            ["Meta Business Suite", "Photoshop", "Premiere Pro", "AutoCAD"],
            0,
            "Official and free.",
          ),
        ],
        matchLab(
          "Match each task to a tool.",
          ["Canva", "CapCut", "Meta Business Suite"],
          [
            ["Design a carousel with brand kit", "Canva"],
            ["Edit a reel with auto captions", "CapCut"],
            ["Schedule an Instagram post for Friday 7 pm", "Meta Business Suite"],
            ["Create story templates", "Canva"],
            ["Trim clips and add transitions", "CapCut"],
            ["Reply to Facebook and Instagram DMs in one inbox", "Meta Business Suite"],
          ],
          "Design → Canva; video → CapCut; scheduling/inbox → Meta Business Suite.",
        ),
      ),
      lesson(
        "sm-trends",
        "Trends, timing and the algorithm",
        8,
        "Trends (sounds, formats, challenges) can boost reach when used quickly and in a way that fits the brand.",
        [
          UL(
            "Spot trends in the Explore/For You page and Reels audio.",
            "Use trends early (within days).",
            "Adapt the trend to your niche and message.",
            "Skip trends that conflict with brand values.",
            "Mix trends with evergreen content.",
          ),
          ...deep({
            about: [
              "Algorithms test new content with a small audience; if people watch, interact and share, it's shown to more. Trends help because people already enjoy the format, but the content must still deliver value or entertainment.",
              "Not every trend fits. Avoid sensitive, political, or offensive trends, and those mocking groups of people. A brand's reputation is worth more than one viral video.",
              "Evergreen content (tips, tutorials, FAQs) keeps working for months. A healthy mix is trend content for reach and evergreen content for trust and search.",
            ],
            steps: [
              "Spend 15 minutes daily scrolling with a work account.",
              "Save trending audios and formats.",
              "Brainstorm a niche version of each.",
              "Film quickly and post within 48 hours.",
              "Check results and keep the formats that fit.",
            ],
            example:
              'A trending "POV" format becomes "POV: you brought your phone to us at 9 am and picked it up at 11". The video reaches 120,000 people; many comment asking for the location.',
            mistakes: [
              "Using a trend weeks late.",
              "Forcing trends unrelated to the brand.",
              "Joining offensive trends.",
            ],
            practice: [
              "Save 5 trending audios this week.",
              "Write a niche idea for 3 trends.",
              "Make one trend video within 48 hours.",
            ],
          }),
        ],
        [
          Q(
            "When should you use a trend?",
            ["Early, within days", "After months", "Never", "Only on holidays"],
            0,
            "Trends fade quickly.",
          ),
          Q(
            "Which trend should a brand avoid?",
            [
              "One that mocks a group of people",
              "A funny product POV",
              "A dance with staff",
              "A tips format",
            ],
            0,
            "Protect reputation and values.",
          ),
          Q(
            "Evergreen content is…",
            [
              "Useful for months (tips, tutorials)",
              "Only for Christmas",
              "Always trending",
              "Paid ads",
            ],
            0,
            "Long-lasting value.",
          ),
        ],
        matchLab(
          "Use the trend or skip it?",
          ["Use (adapted)", "Skip"],
          [
            ["Trending sound for a before/after repair", "Use (adapted)"],
            ["Challenge mocking people's accents", "Skip"],
            ["POV format about fast service", "Use (adapted)"],
            ["Political meme trend during elections", "Skip"],
            ['"Things I wish I knew" about choosing laptops', "Use (adapted)"],
            ["Dangerous stunt challenge", "Skip"],
          ],
          "Fit, safety and values first.",
        ),
      ),
    ]),
    chapter("Professional practice", "advanced", [
      lesson(
        "sm-strategy",
        "Building a social media strategy",
        10,
        "A strategy links social activity to business goals: who you target, what you say, where, how often and how you'll measure success.",
        [
          TABLE(
            ["Section", "Example"],
            ["Business goal", "40 new students/month"],
            ["Social goal", "200 qualified DMs/month"],
            ["Audience", "18–25 tech students, Dar"],
            ["Platforms", "TikTok, Instagram, WhatsApp"],
            ["Pillars & mix", "Tips 35%, projects 25%, community 20%, fun 10%, offers 10%"],
            ["Cadence", "TikTok 4/week, IG 3/week, daily stories"],
            ["KPIs", "DMs, cost per lead, enrolments"],
          ),
          ...deep({
            about: [
              "Start with an audit: current followers, best posts, competitors, strengths and gaps. Then set goals that connect to business outcomes, not only followers.",
              "Competitor analysis helps: what content gets engagement for similar brands, what gaps exist, how they talk. Learn, don't copy.",
              "A strategy is a living document reviewed quarterly. Platforms and audiences change; your strategy should adapt based on data.",
            ],
            steps: [
              "Audit accounts and competitors.",
              "Set business and social goals.",
              "Define audience and platforms.",
              "Choose pillars, formats and cadence.",
              "Set KPIs and reporting rhythm.",
              "Present to the client for approval.",
            ],
            example:
              "A coding school's audit shows TikTok posts with student projects outperform everything. The new strategy focuses on TikTok project videos and Instagram tips, with a WhatsApp funnel. Enrolments from social rise from 10 to 35 per month.",
            mistakes: [
              'Goals like "go viral".',
              "Copying competitors' content.",
              "Never revisiting the strategy.",
            ],
            practice: [
              "Audit one account's last 30 posts.",
              "Analyse 3 competitors.",
              "Write a one-page strategy.",
            ],
          }),
        ],
        [
          Q(
            "A strategy should start with…",
            [
              "An audit of current performance and competitors",
              "Buying ads",
              "Choosing fonts",
              "Posting daily",
            ],
            0,
            "Know where you are first.",
          ),
          Q(
            "Which goal connects to business?",
            ["200 qualified DMs per month", "Go viral", "Look nice", "Post a lot"],
            0,
            "Measurable and tied to sales.",
          ),
          Q(
            "How often should strategy be reviewed?",
            ["Quarterly (or when results shift)", "Never", "Daily", "Every 5 years"],
            0,
            "Adapt based on data.",
          ),
        ],
        orderLab(
          "Order the steps to build a client strategy.",
          [
            "Audit current accounts",
            "Analyse competitors",
            "Set business and social goals",
            "Define audience and platforms",
            "Choose pillars, formats and cadence",
            "Set KPIs and reporting",
            "Present for approval",
          ],
          "Audit → goals → audience → content → measure → approve.",
        ),
      ),
      lesson(
        "sm-crisis",
        "Crisis management and negative feedback",
        9,
        "A crisis is any event that can seriously harm reputation: a viral complaint, a mistake post, a scandal or a hacked account. Speed and honesty matter.",
        [
          UL(
            "Have a crisis plan before you need it.",
            "Pause scheduled posts during a crisis.",
            "Acknowledge quickly, even before you have all facts.",
            "Take responsibility where appropriate; explain actions.",
            "Move individual cases to private channels.",
            "Escalate legal/safety issues to management.",
            "Learn and update processes afterwards.",
          ),
          ...deep({
            about: [
              "Severity levels help: Level 1 (single complaint, normal reply), Level 2 (several complaints, pattern, needs manager input), Level 3 (viral, media, legal, safety: executive response). The plan defines who responds at each level.",
              "A good holding statement: acknowledges the issue, shows empathy, says you're investigating and when you'll update. Avoid defensiveness, jokes, and deleting critical comments (it often makes things worse).",
              "Prevention: double-check posts for sensitive dates and content, secure accounts with 2FA, restrict who can post, and keep client approval records.",
            ],
            steps: [
              "Detect: monitor comments, tags and DMs.",
              "Assess severity level.",
              "Pause scheduled posts.",
              "Publish a holding statement and reply consistently.",
              "Resolve the root cause.",
              "Post an update and review the process.",
            ],
            example:
              "A restaurant's account accidentally posts a joke during a national mourning day. The manager deletes it within 10 minutes, posts an apology explaining it was scheduled earlier, pauses content for the period, and adds a sensitive-dates check to the calendar.",
            mistakes: [
              "Silence for days.",
              "Arguing with angry customers.",
              "Continuing promotional posts during a crisis.",
            ],
            practice: [
              "Write a 3-level crisis plan.",
              "Draft a holding statement template.",
              "Add sensitive-date checks to your calendar.",
            ],
          }),
        ],
        [
          Q(
            "First action in a growing crisis?",
            [
              "Pause scheduled posts and acknowledge quickly",
              "Post an offer",
              "Delete the account",
              "Ignore it",
            ],
            0,
            "Stop making it worse; show you're listening.",
          ),
          Q(
            "A holding statement…",
            [
              "Acknowledges, shows empathy, promises an update",
              "Blames customers",
              "Jokes",
              "Gives no information",
            ],
            0,
            "Buys time responsibly.",
          ),
          Q(
            "Which helps prevent account hacking?",
            [
              "2FA and limited posting access",
              "Sharing passwords",
              "Same password everywhere",
              "Public login details",
            ],
            0,
            "Security basics.",
          ),
        ],
        writeLab(
          "Write a public holding statement (40–90 words) after many customers complain that orders were delivered late during a holiday weekend.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 90, label: "No more than 90 words" },
            { type: "any", words: ["sorry", "apolog", "samahani", "regret"], label: "Apologises" },
            {
              type: "any",
              words: ["investigat", "looking into", "tunafuatilia", "working on", "reviewing"],
              label: "Says you're investigating/working on it",
            },
            {
              type: "any",
              words: ["update", "by", "within", "hours", "tomorrow", "kesho"],
              label: "Gives a time for an update",
            },
            {
              type: "any",
              words: ["dm", "whatsapp", "message", "contact", "call"],
              label: "Gives a contact channel",
            },
          ],
          "Acknowledge → apologise → what you're doing → when you'll update → how to contact.",
          {
            rows: 5,
            example:
              "We're sorry that many orders arrived late this holiday weekend. We know you were counting on us. Our team is reviewing every delayed order with our delivery partner and contacting affected customers today. If your order is still missing, please WhatsApp 0676 100 171 with your order number. We'll share a full update here by 6 pm tomorrow.",
          },
        ),
      ),
      lesson(
        "sm-clients",
        "Working with clients: onboarding and approvals",
        9,
        "Professional client management keeps projects smooth: clear onboarding, approvals, communication and boundaries.",
        [
          UL(
            "Discovery call: goals, audience, competitors, brand, budget.",
            "Onboarding form and access (Business Manager, Canva, Drive).",
            "Brand guide and content pillars agreed.",
            "Monthly calendar approval deadline.",
            "Communication channel and response times.",
            "Monthly report and review meeting.",
          ),
          ...deep({
            about: [
              'Scope creep happens when clients keep adding tasks ("also design our menu", "reply on Sundays too"). A written scope (platforms, posts per week, reply hours, revisions) lets you politely offer extra work at extra cost.',
              "Approval workflows prevent mistakes and disputes: send the calendar a week ahead, set a deadline, and agree what happens if the client doesn't respond (e.g. content goes live as planned).",
              "Boundaries keep you sane: define working hours, emergency contact rules and holiday coverage. Professional boundaries increase respect.",
            ],
            steps: [
              "Run a discovery call with a question list.",
              "Send an onboarding form and access checklist.",
              "Agree scope and approval rules in writing.",
              "Share a shared folder and calendar.",
              "Report monthly and review the plan.",
            ],
            example:
              "A manager's contract says: Instagram + TikTok, 4 posts/week, replies 8am–8pm weekdays, 2 revision rounds, calendar approval by the 25th. When the client asks for weekend replies, she offers it as an add-on for TSh 50,000/month, and they agree.",
            mistakes: [
              "Starting without written scope.",
              "Unlimited revisions.",
              "Being available 24/7 by default.",
            ],
            practice: [
              "Write 10 discovery call questions.",
              "Create an onboarding checklist.",
              "Write a polite scope-creep reply.",
            ],
          }),
        ],
        [
          Q(
            "Scope creep is…",
            [
              "Clients adding tasks beyond the agreement",
              "Losing followers",
              "A hashtag",
              "An ad objective",
            ],
            0,
            "Control it with written scope.",
          ),
          Q(
            "Why set an approval deadline?",
            [
              "To avoid delays and disputes",
              "To annoy clients",
              "Platforms require it",
              "No reason",
            ],
            0,
            "Keeps the calendar on track.",
          ),
          Q(
            "Professional boundaries include…",
            [
              "Defined working hours and emergency rules",
              "Replying at 3 am always",
              "No contract",
              "Sharing passwords",
            ],
            0,
            "Sustainable service.",
          ),
        ],
        writeLab(
          "A client asks you to also design their restaurant menu for free. Write a polite reply (30–80 words) offering it as paid extra work.",
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 80, label: "No more than 80 words" },
            {
              type: "any",
              words: ["thank", "asante", "happy", "glad", "furaha"],
              label: "Positive, polite tone",
            },
            {
              type: "any",
              words: ["scope", "package", "agreement", "contract", "makubaliano"],
              label: "References the agreed scope",
            },
            { type: "count", pattern: "\\d", min: 1, label: "Gives a price or timeline" },
          ],
          "Thank → explain scope → offer as extra with price/time → next step.",
          {
            rows: 5,
            example:
              "Thank you for trusting us with the menu! Menu design isn't part of our monthly social media package, but we'd be happy to do it as a separate project: TSh 120,000 including 2 revision rounds, ready in 5 working days. Shall I send a short brief form to get started?",
          },
        ),
      ),
      lesson(
        "sm-pricing",
        "Pricing social media services",
        9,
        "Pricing should cover your time, skills, tools and profit. Packages make it easy for clients to choose.",
        [
          TABLE(
            ["Package", "Includes", "Example price (TSh/month)"],
            ["Starter", "1 platform, 3 posts/week, basic replies", "150,000–250,000"],
            ["Growth", "2 platforms, 4 posts + 2 reels/week, stories, report", "300,000–600,000"],
            [
              "Pro",
              "3 platforms, daily stories, ads management, monthly shoot",
              "700,000+ (ads budget separate)",
            ],
          ),
          ...deep({
            about: [
              "Calculate your hourly cost: monthly needs (living, internet, phone, tools, transport) ÷ billable hours. Then estimate hours per client package and add profit. Prices vary widely by city, experience and results.",
              "Ad spend is separate from management fees; clients pay platforms directly or reimburse you with receipts. Never mix client ad money with your fee without records.",
              "Use contracts with monthly payment in advance, minimum terms (e.g. 3 months), notice period, and what happens to content and access when the contract ends.",
            ],
            steps: [
              "Calculate your minimum hourly rate.",
              "Estimate hours for each package.",
              "Set package prices with profit margin.",
              "Write a contract template.",
              "Review prices every 6 months as skills and results grow.",
            ],
            example:
              "A manager needs TSh 900,000/month and can bill 90 hours: minimum TSh 10,000/hour. A Growth package takes about 30 hours/month → TSh 300,000 + 20% margin = TSh 360,000. Three Growth clients cover her costs with profit.",
            mistakes: [
              "Pricing by guesswork.",
              "Including ad budgets in your fee without clarity.",
              "No advance payment.",
            ],
            practice: [
              "Calculate your hourly rate.",
              "Design three packages.",
              "Draft a one-page contract.",
            ],
          }),
        ],
        [
          Q(
            "Ad spend should be…",
            ["Separate from the management fee", "Hidden in your fee", "Paid by you", "Ignored"],
            0,
            "Transparency and records.",
          ),
          Q(
            "A healthy payment practice is…",
            [
              "Monthly payment in advance",
              "Payment after a year",
              "No contract",
              "Cash only, no receipt",
            ],
            0,
            "Protects your time.",
          ),
          Q(
            "To set prices, start with…",
            [
              "Your costs and billable hours",
              "Competitor's lowest price only",
              "Random numbers",
              "Follower count",
            ],
            0,
            "Ensure sustainability.",
          ),
        ],
        calcLab(
          "You need TSh 1,200,000/month and can bill 100 hours. A Growth package needs 32 hours/month.",
          [
            { label: "Minimum hourly rate", answer: 12000, tol: 0, unit: "TSh" },
            { label: "Package cost at that rate", answer: 384000, tol: 0, unit: "TSh" },
            { label: "Price with 25% profit margin", answer: 480000, tol: 0, unit: "TSh" },
          ],
          "1,200,000 ÷ 100; × 32; × 1.25.",
        ),
      ),
      lesson(
        "sm-legal",
        "Platform rules, copyright and privacy",
        8,
        "Managers must follow platform community guidelines, advertising policies, copyright law and privacy rules to protect clients.",
        [
          UL(
            "Use licensed music (platform libraries for organic posts; check ads).",
            "Don't repost others' content without permission.",
            "Get consent for photos of people, especially children.",
            "Disclose paid partnerships.",
            "Avoid misleading claims, especially health and finance.",
            "Protect customer data in DMs and screenshots.",
          ),
          ...deep({
            about: [
              "Violations can lead to removed posts, muted videos, restricted reach, ad account bans or legal complaints. Some music in platform libraries is cleared for personal use but not for business ads; check commercial libraries.",
              "Privacy: blur names and numbers in testimonial screenshots; don't share customers' locations or orders publicly. Tanzania's Personal Data Protection Act requires lawful, limited use of personal data.",
              "Keep records: permissions for UGC, model releases, licence receipts, and client approvals. If questioned, you can show you acted properly.",
            ],
            steps: [
              "Read the community guidelines of each platform you manage.",
              "Use commercial-safe music for business accounts.",
              "Collect written permissions.",
              "Blur personal data in screenshots.",
              "Keep a rights and approvals log.",
            ],
            example:
              "A brand's reel with a popular song is muted on Instagram because the account is a business account. The manager switches to the commercial sound library, re-edits, and creates a rule to check music licences before scheduling.",
            mistakes: [
              "Using copyrighted songs in ads.",
              "Posting customers' chats with visible numbers.",
              'Health claims like "cures diabetes".',
            ],
            practice: [
              "Find the commercial music library on one platform.",
              "Blur data in a testimonial screenshot.",
              "Create a permissions log template.",
            ],
          }),
        ],
        [
          Q(
            "Business accounts should use…",
            [
              "Commercially licensed music",
              "Any trending song",
              "Radio recordings",
              "Music from movies",
            ],
            0,
            "Avoid mutes and claims.",
          ),
          Q(
            "Testimonial screenshots should…",
            [
              "Hide personal data like phone numbers",
              "Show everything",
              "Include ID numbers",
              "Show addresses",
            ],
            0,
            "Protect privacy.",
          ),
          Q(
            "Which claim is risky?",
            [
              '"This tea cures diabetes"',
              '"Fresh daily"',
              '"Open until 9 pm"',
              '"Free delivery in Mwenge"',
            ],
            0,
            "Health claims need proof and are restricted.",
          ),
        ],
        matchLab(
          "Allowed or risky for a client account?",
          ["Allowed", "Risky"],
          [
            ["Reposting a customer photo with written permission and credit", "Allowed"],
            ["Using a famous song in a paid ad without licence", "Risky"],
            ["Labelling a sponsored post as paid partnership", "Allowed"],
            ["Posting a child's photo without parent consent", "Risky"],
            ["Using the platform's commercial sound library", "Allowed"],
            ["Claiming guaranteed 50% monthly investment returns", "Risky"],
          ],
          "Permission, licences, honesty.",
        ),
      ),
      lesson(
        "sm-ai",
        "AI and automation for social media",
        8,
        "AI tools speed up ideation, captions, editing and replies. Automation handles repetitive tasks. Humans keep the strategy, judgement and relationships.",
        [
          UL(
            "Brainstorm content ideas and hooks.",
            "Draft captions in brand voice (then edit).",
            "Auto captions and editing in CapCut.",
            "Translate between Swahili and English.",
            "Automated replies for FAQs (Meta inbox rules).",
            "Summarise comments and reports.",
          ),
          ...deep({
            about: [
              "Give AI a brand voice guide: audience, tone, words to use and avoid, examples of good posts. Ask for several options and edit with real details. Generic AI captions perform poorly because they lack specifics.",
              'Automations in Meta Business Suite: instant replies, FAQs, keyword-triggered replies ("PRICE" → price list), away messages. They give instant responses but should hand over to a human for complex questions.',
              "Never use AI to fake reviews, impersonate people, or generate misleading product images. Disclose AI-generated imagery where it could mislead.",
            ],
            steps: [
              "Write a brand voice guide for prompts.",
              "Generate 10 hooks; pick and edit 3.",
              "Set up FAQ auto-replies in Meta inbox.",
              "Use AI to summarise monthly comments.",
              "Review all AI output before publishing.",
            ],
            example:
              'A manager sets a keyword automation: comments with "PRICE" get an automatic DM with the price list. Leads double, and she spends her time on content and real conversations.',
            mistakes: [
              "Posting unedited AI captions.",
              "Automations that trap customers in loops.",
              "Misleading AI images of products.",
            ],
            practice: [
              "Write a brand voice prompt.",
              "Set up one FAQ automation.",
              "Compare an AI caption before and after your edits.",
            ],
          }),
        ],
        [
          Q(
            "A keyword automation can…",
            [
              'Send a price list when someone comments "PRICE"',
              "Write strategy for you",
              "Replace all humans",
              "Buy followers",
            ],
            0,
            "Automates a repetitive reply.",
          ),
          Q(
            "To get on-brand AI captions you should…",
            [
              "Provide a brand voice guide and examples",
              "Use one-word prompts",
              "Avoid editing",
              "Copy competitors",
            ],
            0,
            "Context improves output.",
          ),
          Q(
            "Unethical AI use is…",
            [
              "Generating fake reviews",
              "Brainstorming hooks",
              "Translating captions",
              "Summarising comments",
            ],
            0,
            "Deceives customers.",
          ),
        ],
        writeLab(
          "Write a brand-voice prompt (40+ words) for an AI tool that will draft TikTok captions for a youth electronics shop. Include audience, tone, words to avoid, length and number of options.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            {
              type: "any",
              words: ["audience", "students", "youth", "young"],
              label: "Describes the audience",
            },
            {
              type: "any",
              words: ["tone", "friendly", "fun", "casual", "playful"],
              label: "Defines the tone",
            },
            {
              type: "any",
              words: ["avoid", "don't use", "do not use", "never"],
              label: "Lists words to avoid",
            },
            { type: "count", pattern: "\\d+", min: 2, label: "Gives length and number of options" },
          ],
          "Role + audience + tone + do/don't + length + options.",
          {
            rows: 5,
            example:
              "You write TikTok captions for SwiftTech Tz, an electronics shop for students and young makers in Dar es Salaam. Tone: friendly, playful Swahili-English mix with at most one emoji. Avoid words like 'cheap', 'best quality' and 'guaranteed'. Each caption max 25 words with a question hook and a CTA to DM. Give 6 options.",
          },
        ),
      ),
      lesson(
        "sm-growth",
        "Organic growth tactics that work",
        9,
        "Organic growth means gaining real, interested followers without paying for ads, through content, engagement and partnerships.",
        [
          UL(
            "Post content people save and share (useful, relatable, surprising).",
            "Use short video to reach non-followers.",
            "Engage 15–20 minutes daily with your niche community.",
            "Collaborate: Collab posts, guest content, lives with partners.",
            "Cross-promote: WhatsApp status, email signature, packaging, shop signs.",
            "Optimise for search: keywords in captions and on-screen text.",
          ),
          ...deep({
            about: [
              "Shares and saves are the strongest signals for reach: they tell the platform your content is valuable enough to keep or recommend. Ask yourself before posting: would someone send this to a friend?",
              "Growth comes from non-followers discovering you (reels, TikTok For You, search, hashtags) and from followers recommending you. Content for existing fans alone (only offers, inside jokes) rarely grows an account.",
              "Avoid shortcuts: follow/unfollow schemes, engagement pods and bought followers inflate numbers but reduce real reach and trust. Ten genuine local customers are worth more than 1,000 fake followers.",
            ],
            steps: [
              "Find your 5 best posts by shares and saves.",
              "Make 3 new posts in the same style.",
              "Spend 15 minutes daily commenting in your niche.",
              "Plan one collaboration per month.",
              "Put your handle on packaging, receipts and signs.",
            ],
            example:
              'A plant shop notices its "plants that survive in dark rooms" carousel got 600 shares. It turns the idea into a series (dark rooms, hot rooms, small balconies). Followers grow from 2,000 to 9,000 in four months without ads, and weekend shop visits double.',
            mistakes: [
              "Buying followers or joining engagement pods.",
              "Only posting for existing customers.",
              "Never repeating formats that worked.",
            ],
            practice: [
              "List your top 5 posts by shares/saves.",
              "Create a series idea from the best one.",
              "Write a weekly 15-minute engagement routine.",
            ],
          }),
        ],
        [
          Q(
            "Which signals most strongly boost reach?",
            ["Shares and saves", "Number of hashtags", "Post length", "Profile colour"],
            0,
            "They show real value.",
          ),
          Q(
            "Why avoid buying followers?",
            [
              "They don't engage and reduce real reach",
              "They are too active",
              "They buy too much",
              "They are required",
            ],
            0,
            "Fake audiences hurt performance.",
          ),
          Q(
            "Best way to reach non-followers organically?",
            [
              "Short videos and searchable keywords",
              "Only stories",
              "Only DMs",
              "Deleting old posts",
            ],
            0,
            "Discovery surfaces.",
          ),
        ],
        calcLab(
          "An account grows from 3,200 to 4,400 followers in a month. Its best post had 9,000 reach, 270 shares and 450 saves.",
          [
            { label: "Follower growth %", answer: 37.5, tol: 0.001, unit: "%" },
            { label: "Shares as % of reach", answer: 3, tol: 0.001, unit: "%" },
            { label: "Saves as % of reach", answer: 5, tol: 0.001, unit: "%" },
          ],
          "(4,400 − 3,200) ÷ 3,200 × 100; 270 ÷ 9,000; 450 ÷ 9,000.",
        ),
      ),
      lesson(
        "sm-career",
        "Building your career and portfolio",
        8,
        "Clients hire social media managers who can show results. Build a portfolio, case studies and a personal brand.",
        [
          UL(
            "Manage your own account as a showcase.",
            "Practise on a real small business (even free at first, with clear terms).",
            "Write case studies with before/after numbers.",
            "Learn certifications (Meta Blueprint, Google Digital Garage, HubSpot).",
            "Network: local business groups, LinkedIn, events.",
            "Specialise: industry (food, tech, NGOs) or skill (video, ads).",
          ),
          ...deep({
            about: [
              "Case studies sell: client background, goal, what you did, results (numbers), testimonial. Even one strong case study with real growth can win better clients than dozens of nice-looking posts.",
              "Free certifications (Meta Blueprint courses, Google Digital Garage, HubSpot Social Media) teach structure and add credibility. Combine them with real results.",
              "Your own social presence is proof. Share tips, behind-the-scenes and results (with client permission). Potential clients judge you by how you manage your own account.",
            ],
            steps: [
              "Choose a niche.",
              "Get one practice client with written terms.",
              "Track baseline metrics before you start.",
              "After 2–3 months, write a case study.",
              "Share it on LinkedIn/Instagram and in proposals.",
            ],
            example:
              "A graduate manages a café's Instagram for 3 months at a discounted rate, growing monthly DMs from 20 to 140. Her case study and the owner's video testimonial help her sign two paying restaurants.",
            mistakes: [
              "Portfolio with no numbers.",
              "Inconsistent personal account.",
              "Working free indefinitely without terms.",
            ],
            practice: [
              "Write your first case study outline.",
              "Start one free certification.",
              "Post one tip per week on your own account.",
            ],
          }),
        ],
        [
          Q(
            "What makes a strong case study?",
            [
              "Clear goal, actions and measurable results",
              "Only pretty images",
              "Long personal stories",
              "Fake numbers",
            ],
            0,
            "Results persuade.",
          ),
          Q(
            "Why track baseline metrics?",
            [
              "To prove improvement later",
              "Platforms require it",
              "To increase fees automatically",
              "No reason",
            ],
            0,
            "Before vs after.",
          ),
          Q(
            "Your own account matters because…",
            [
              "Clients judge your skills by it",
              "It's required by law",
              "It replaces contracts",
              "Nobody looks",
            ],
            0,
            "It's your living portfolio.",
          ),
        ],
        writeLab(
          "Write a short case study summary (50–120 words) with client type, goal, what you did, at least two numbers and a result.",
          [
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 120, label: "No more than 120 words" },
            { type: "count", pattern: "\\d+", min: 2, label: "At least two numbers" },
            { type: "any", words: ["goal", "aim", "target", "wanted"], label: "States the goal" },
            {
              type: "any",
              words: ["result", "grew", "increased", "rose", "doubled", "from"],
              label: "Describes the result",
            },
          ],
          "Client → goal → actions → numbers → result.",
          {
            rows: 6,
            example:
              "Client: a campus café in Dar. Goal: more weekday lunch orders. What I did: 3 reels per week of daily specials, Instagram stories with polls, a WhatsApp order link and a TSh 60,000/month Messages ad. Results in 3 months: followers grew from 800 to 2,900, monthly DMs from 20 to 140, and weekday lunch orders rose by 45%.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A client's reach is high but DMs are low. First thing to improve?",
      ["Clear CTAs and an easy way to message", "More hashtags", "Change the logo", "Post at 3 am"],
      0,
      "Reach without action needs conversion focus.",
    ),
    Q(
      "A viral complaint is spreading. What do you do first?",
      [
        "Pause scheduled posts and publish a holding reply",
        "Post a discount",
        "Delete all comments",
        "Wait a week",
      ],
      0,
      "Stop harm, acknowledge quickly.",
    ),
    Q(
      "A reel reached 10,000 people with 800 total engagements. Engagement rate by reach?",
      ["8%", "0.8%", "80%", "12.5%"],
      0,
      "800 ÷ 10,000 × 100.",
    ),
    Q(
      "A client wants weekend replies not in the contract.",
      [
        "Offer it as a paid add-on",
        "Do it free forever",
        "Ignore the request",
        "Cancel the contract",
      ],
      0,
      "Manage scope professionally.",
    ),
    Q(
      "Safest way to get access to a client's pages?",
      [
        "Meta Business Manager roles with 2FA",
        "Ask for their password on WhatsApp",
        "Use their phone",
        "Write passwords in the calendar",
      ],
      0,
      "Role-based access.",
    ),
    Q(
      "Which content mix is healthiest for a new brand?",
      [
        "Mostly value and reach content with some offers",
        "100% offers",
        "Only memes",
        "Only reposts",
      ],
      0,
      "Value builds audience.",
    ),
    Q(
      "A business account's reel was muted. Likely reason?",
      ["Unlicensed music for business use", "Too many hashtags", "Vertical format", "Captions"],
      0,
      "Use commercial-safe music.",
    ),
    Q(
      "You must report monthly to a client. Best structure?",
      [
        "Summary, key metrics vs last month, top posts, insights, next actions",
        "Only follower count",
        "Raw screenshots",
        "No report",
      ],
      0,
      "Insight and direction.",
    ),
    Q(
      "Ad A costs TSh 400 per chat, Ad B TSh 900 per chat, same quality.",
      ["Move budget to A", "Move budget to B", "Stop both", "Split evenly forever"],
      0,
      "Scale the efficient ad.",
    ),
    Q(
      "A customer's tagged photo would be great content.",
      [
        "Ask permission and credit them when reposting",
        "Repost without asking",
        "Crop out their tag",
        "Edit their face",
      ],
      0,
      "Respect ownership.",
    ),
    Q(
      "Best hashtags for a Mwanza bakery?",
      [
        "#MwanzaBakery #KekiMwanza #SwiftBakeMwanza",
        "#love #food #instagood",
        "#viral #fyp #trending only",
        "No relevant tags",
      ],
      0,
      "Niche, local, branded.",
    ),
    Q(
      "A monthly Growth package takes 30 hours and your rate is TSh 12,000/hour plus 25% margin. Price?",
      ["TSh 450,000", "TSh 360,000", "TSh 300,000", "TSh 480,000"],
      0,
      "30 × 12,000 = 360,000 × 1.25 = 450,000.",
    ),
  ],
};
