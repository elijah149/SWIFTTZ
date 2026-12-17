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
  TIP,
  UL,
  WARN,
  writeLab,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

export const course: LearnCourse = {
  slug: "digital-marketing-basics",
  app: "marketing",
  title: E("Digital Marketing Basics"),
  tagline: E(
    "Find customers online and turn them into buyers: audience, branding, content, WhatsApp, social media, Google, email, ads, analytics and campaign planning, with a practice tool in every lesson.",
  ),
  chapters: [
    chapter("Marketing foundations", "beginner", [
      lesson(
        "dm-what",
        "What digital marketing is",
        8,
        "Digital marketing means promoting products or services through online channels: social media, search engines, websites, email, WhatsApp and online ads.",
        [
          TABLE(
            ["Channel", "Best for", "Cost to start"],
            ["WhatsApp Business", "Existing customers, quick sales", "Free"],
            ["Instagram / TikTok / Facebook", "Discovery, brand awareness", "Free (ads paid)"],
            ["Google Business Profile", 'Local searches ("phone repair near me")', "Free"],
            ["Website", "Credibility, information, online orders", "Domain + hosting"],
            ["Email", "Repeat customers, newsletters", "Free–low"],
            ["Paid ads", "Fast, targeted reach", "From ~TSh 5,000/day"],
          ),
          ...deep({
            about: [
              "Traditional marketing (radio, posters, newspapers) talks to everyone at once and is hard to measure. Digital marketing lets a small business target specific people (age, location, interests), start with little money, and measure exactly what happened: how many saw, clicked, messaged and bought.",
              "In Tanzania, most people access the internet on smartphones, and WhatsApp, Instagram, Facebook and TikTok are where customers spend time. Mobile money makes it easy to pay right after seeing an offer. That is why even a small shop or freelancer can compete online.",
              "Marketing is not only adverts. It covers understanding customers, deciding what to offer, setting prices, choosing channels, creating messages, and keeping customers coming back. The digital part is the toolset.",
            ],
            steps: [
              "Write what you sell and who buys it.",
              "List where those buyers spend time online.",
              "Pick 1–2 channels to start (don't try all).",
              "Set one measurable goal for the next month.",
              "Track results weekly in a simple sheet.",
            ],
            example:
              "A phone accessories shop in Kariakoo used to rely on walk-in customers. It creates a WhatsApp Business catalogue, posts 4 times a week on Instagram, and sets up a Google Business Profile. Within two months, 30% of sales come from customers who first found the shop online.",
            mistakes: [
              "Opening accounts on every platform and posting nowhere consistently.",
              "Posting only adverts, never useful content.",
              "Not measuring anything, so you don't know what works.",
            ],
            practice: [
              "List the 3 online channels your ideal customer uses most.",
              "Write one measurable goal for next month.",
              "Find two local businesses that market well online and note what they do.",
            ],
          }),
        ],
        [
          Q(
            "Which is an advantage of digital over traditional marketing?",
            [
              "Results can be measured precisely",
              "It never costs money",
              "It reaches only old people",
              "It doesn't need a plan",
            ],
            0,
            "Clicks, messages and sales can be tracked.",
          ),
          Q(
            'Best free channel for "near me" searches?',
            ["Google Business Profile", "Email", "Radio", "Billboards"],
            0,
            "It appears in Google Maps and local search.",
          ),
          Q(
            "How many channels should a small business start with?",
            ["1–2 done well", "All of them", "None", "10"],
            0,
            "Consistency beats being everywhere.",
          ),
        ],
        matchLab(
          "Match each goal to the best starting channel.",
          ["WhatsApp Business", "Google Business Profile", "Instagram/TikTok"],
          [
            ["Remind existing customers about new stock", "WhatsApp Business"],
            ['Appear when people search "printing near me"', "Google Business Profile"],
            ["Reach young people who don't know you yet", "Instagram/TikTok"],
            ["Send a price list to a customer who asked", "WhatsApp Business"],
            ["Collect reviews and show opening hours on Maps", "Google Business Profile"],
            ["Show short videos of your products in use", "Instagram/TikTok"],
          ],
          "Existing customers → WhatsApp; local search → Google; discovery → short video platforms.",
        ),
      ),
      lesson(
        "dm-customer",
        "Know your customer: personas",
        9,
        'Marketing to "everyone" reaches no one. A customer persona is a short profile of your ideal buyer that guides every message.',
        [
          UL(
            "Demographics: age, gender, location, income, job or school.",
            "Goals and problems: what they want and what stops them.",
            "Online habits: platforms, time online, language.",
            "Buying behaviour: price sensitivity, how they pay, who influences them.",
          ),
          ...deep({
            about: [
              'A persona turns data and conversations into one realistic person, for example "Neema, 21, DIT student, budget TSh 50,000/month, wants a laptop charger fast, uses Instagram and WhatsApp in the evening, pays with M-Pesa". When you write a post, you write it for Neema.',
              "Build personas from real information: ask customers questions, read comments and reviews, look at your sales records and Instagram Insights. Most businesses have 2–3 personas; more than that becomes confusing.",
              'Pain points are the problems your product solves. Strong marketing starts from the pain ("Your phone dies before lunch?") and then shows the solution ("10,000 mAh power bank, charges twice").',
            ],
            steps: [
              "Talk to 5 recent customers and ask why they bought.",
              "Note common patterns: age, place, problems, platforms.",
              "Write one persona with a name, photo idea, goals, pains and habits.",
              "List the words they use to describe their problem.",
              "Check every new post: would this persona care?",
            ],
            example:
              'A solar shop finds two personas: "Baba Juma", 45, rural household head who wants reliable light and pays in instalments; and "Rehema", 30, small shop owner in town who wants to run a fridge during outages. Messages for Baba Juma focus on durability and instalments; for Rehema, on lost sales during blackouts.',
            mistakes: [
              "Inventing personas without talking to customers.",
              'Making personas too broad ("18–60, everyone").',
              "Creating personas and never using them when writing content.",
            ],
            practice: [
              "Interview 3 people who could buy your product.",
              "Write one persona using the template above.",
              "Rewrite a recent post so it speaks to that persona's pain.",
            ],
          }),
        ],
        [
          Q(
            "What is a customer persona?",
            ["A profile of an ideal customer", "A logo", "A price list", "An advert"],
            0,
            "It guides messaging and targeting.",
          ),
          Q(
            "Where should persona information come from?",
            ["Real customers and data", "Imagination only", "Competitors' logos", "Random guesses"],
            0,
            "Research makes personas accurate.",
          ),
          Q(
            "A pain point is…",
            [
              "A problem your customer wants solved",
              "A product feature",
              "A discount",
              "A hashtag",
            ],
            0,
            "Marketing starts with the problem.",
          ),
        ],
        writeLab(
          "Write a short persona (at least 40 words) for a customer of a phone repair shop. Include age, location, a problem (pain) and the platform they use.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "count", pattern: "\\b\\d{2}\\b", min: 1, label: "Includes an age (a number)" },
            {
              type: "any",
              words: [
                "Dar",
                "Arusha",
                "Mwanza",
                "Dodoma",
                "Mbeya",
                "Kariakoo",
                "Mwenge",
                "Sinza",
                "town",
                "village",
                "lives",
              ],
              label: "Mentions a location",
            },
            {
              type: "any",
              words: [
                "problem",
                "worried",
                "frustrated",
                "needs",
                "wants",
                "pain",
                "broken",
                "cracked",
              ],
              label: "Describes a problem or need",
            },
            {
              type: "any",
              words: ["Instagram", "WhatsApp", "TikTok", "Facebook", "Google", "YouTube"],
              label: "Names an online platform",
            },
          ],
          "Use the structure: Name, age, where they live, what they do, what problem they have, where they spend time online.",
          {
            rows: 6,
            example:
              "Juma, 27, boda boda rider living in Sinza, Dar. His phone screen cracked and he is worried about missing customer calls. He needs a fast, affordable repair the same day. He watches TikTok at lunchtime and contacts businesses on WhatsApp. He pays with M-Pesa.",
          },
        ),
      ),
      lesson(
        "dm-value",
        "Value proposition and positioning",
        8,
        "A value proposition explains in one sentence why a customer should choose you instead of a competitor.",
        [
          TABLE(
            ["Weak", "Strong"],
            [
              '"We sell quality phones"',
              '"Original phones with 6-month warranty, delivered in Dar the same day"',
            ],
            [
              '"Best training"',
              '"Learn Arduino in 4 weekends with your own kit, certificate included"',
            ],
          ),
          ...deep({
            about: [
              "A good value proposition is specific (numbers, time, place), customer-focused (benefit, not just feature) and different from competitors. Formula: For [customer] who [need], we provide [solution] that [key benefit], unlike [alternative].",
              "Positioning is the place you hold in the customer's mind: cheapest, fastest, most reliable, most premium, most local, best for students. You can't be everything; choose a position you can actually deliver every day.",
              "Features describe the product (10,000 mAh). Benefits describe what it means for the customer (charges your phone twice, so you never miss a call). Customers buy benefits.",
            ],
            steps: [
              "List your top 3 features.",
              'Turn each into a benefit ("so that…").',
              "Compare with 3 competitors: what do you do better?",
              "Write the value proposition with the formula.",
              "Test it on 5 customers and simplify.",
            ],
            example:
              'A printing service near DIT writes: "For students with deadlines, we print and bind reports in 30 minutes, open until 10 pm, unlike town printers that close at 6." It puts this line on its WhatsApp profile, flyer and Google listing.',
            mistakes: [
              'Vague claims like "best quality".',
              "Listing features without benefits.",
              'Claiming a position you can\'t deliver ("fastest" but often late).',
            ],
            practice: [
              "Write 3 features and their benefits for your product.",
              "Write your value proposition using the formula.",
              "Put it in your WhatsApp Business description.",
            ],
          }),
        ],
        [
          Q(
            "A value proposition should be…",
            [
              "Specific and customer-focused",
              "Long and technical",
              "Same as competitors",
              "Secret",
            ],
            0,
            "Clear benefits beat vague claims.",
          ),
          Q(
            '"Charges your phone twice" is a…',
            ["Benefit", "Feature", "Price", "Channel"],
            0,
            "It explains what the feature means for the customer.",
          ),
          Q(
            "Positioning is…",
            [
              "The place you hold in the customer's mind",
              "Your shop's GPS location",
              "Your logo colour",
              "Your ad budget",
            ],
            0,
            "e.g. fastest, cheapest, most reliable.",
          ),
        ],
        writeLab(
          "Write a value proposition (max 160 characters) for a laptop repair service. Include a time or number and a clear benefit.",
          [
            { type: "maxChars", n: 160, label: "160 characters or fewer" },
            {
              type: "count",
              pattern: "\\d+",
              min: 1,
              label: "Includes a number (time, price, warranty)",
            },
            {
              type: "any",
              words: ["same day", "hours", "warranty", "minutes", "days", "free"],
              label: "Mentions a concrete benefit (time, warranty…)",
            },
            {
              type: "none",
              words: ["best quality", "number one", "#1"],
              label: 'Avoids vague claims like "best quality"',
            },
          ],
          "Use: For [who] who [need], we [solution] in [time], with [benefit].",
          {
            rows: 3,
            example:
              "Laptop repairs for students in Dar: most fixes in 3 hours, 30-day warranty, free diagnosis.",
          },
        ),
      ),
      lesson(
        "dm-funnel",
        "The customer journey (marketing funnel)",
        9,
        "People rarely buy the first time they see you. They move through stages: awareness, interest, consideration, purchase and loyalty.",
        [
          TABLE(
            ["Stage", "Customer thinks", "Content that helps"],
            ["Awareness", '"I have a problem"', "Short videos, tips, reels"],
            ["Interest", '"Who can help?"', "Educational posts, comparisons"],
            ["Consideration", '"Can I trust them?"', "Reviews, demos, prices, FAQs"],
            ["Purchase", '"How do I buy?"', "Clear CTA, WhatsApp link, payment info"],
            ["Loyalty", '"Will I come back?"', "After-sales tips, offers, thank-you messages"],
          ),
          ...deep({
            about: [
              "The funnel helps you choose the right message for the right moment. A stranger who just found you on TikTok is not ready for a long price list; a customer comparing three shops needs reviews and warranty details, not another entertaining video.",
              "Each stage has its own metrics. Awareness: reach and views. Interest: profile visits, follows, saves. Consideration: link clicks, WhatsApp messages. Purchase: orders and revenue. Loyalty: repeat purchases and referrals.",
              "Most small businesses lose customers between consideration and purchase: slow replies, unclear prices, complicated payment. Fixing these leaks is often cheaper than finding more new customers.",
            ],
            steps: [
              "Map your current content to the 5 stages.",
              "Find the weakest stage (no content or many drop-offs).",
              "Create 2 pieces of content for that stage.",
              "Remove friction at purchase (fast replies, clear payment).",
              "Follow up with buyers to build loyalty.",
            ],
            example:
              'A bakery posts many beautiful cake photos (awareness) but gets few orders. Mapping the funnel shows no prices, no order instructions and slow replies. It adds a price highlight, a "How to order" post and quick replies on WhatsApp. Orders double without extra ad spend.',
            mistakes: [
              "Only creating awareness content.",
              "Hiding prices and how to buy.",
              "Forgetting existing customers.",
            ],
            practice: [
              "Put your last 10 posts into funnel stages.",
              "Write one post for the stage you're missing.",
              "Write a thank-you message for new buyers.",
            ],
          }),
        ],
        [
          Q(
            "A customer reading reviews and comparing prices is in which stage?",
            ["Consideration", "Awareness", "Loyalty", "None"],
            0,
            "They are evaluating options.",
          ),
          Q(
            "Which metric fits the awareness stage?",
            ["Reach/views", "Repeat purchases", "Refunds", "Invoices"],
            0,
            "Awareness is about being seen.",
          ),
          Q(
            "Where do small businesses often lose buyers?",
            ["Between consideration and purchase", "Before awareness", "After loyalty", "Never"],
            0,
            "Slow replies and unclear prices cause drop-off.",
          ),
        ],
        orderLab(
          "Put the customer journey stages in order.",
          [
            "Awareness: sees a TikTok about cracked screens",
            "Interest: follows the shop and watches more tips",
            "Consideration: reads reviews and asks for the price",
            "Purchase: pays with M-Pesa and books a slot",
            "Loyalty: returns for a battery and refers a friend",
          ],
          "Aware → interested → comparing → buying → returning.",
        ),
      ),
      lesson(
        "dm-brand",
        "Branding basics for small businesses",
        8,
        "Your brand is what people think and feel about your business. Consistent name, look and voice make you recognisable and trusted.",
        [
          UL(
            "Name and logo that are easy to say and remember.",
            "Consistent colours and fonts on every post and sign.",
            "A clear voice: friendly, professional, youthful, expert.",
            "A promise you keep: quality, speed, honesty.",
          ),
          ...deep({
            about: [
              "Brand recognition grows through repetition. When customers see the same colours, logo position, photo style and tone again and again, they recognise you before reading your name. This is why big brands rarely change their look.",
              "Tone of voice is how you write and speak. A youth tech brand may use friendly Swahili-English mix and emojis; a law firm writes formally. Choose a voice that fits your customers and use it everywhere: captions, replies, voice notes, packaging.",
              "Trust signals strengthen a brand online: real photos of your shop and team, a physical address, reviews, clear return policy, and consistent business name across platforms.",
            ],
            steps: [
              "Choose 2–3 brand colours and 2 fonts.",
              "Write 3 words that describe your voice.",
              "Create a profile photo (logo) and cover image for every platform.",
              "Use the same business name and handle everywhere.",
              "Add trust signals: address, hours, reviews, real photos.",
            ],
            example:
              '"FixIt Mwenge" uses green and white, a wrench logo, and a friendly voice ("Tutakusaidia haraka!"). Every post has the logo bottom-right and the same font. Customers start tagging the shop in their own posts because they recognise it.',
            mistakes: [
              "Different names or handles on each platform.",
              "Changing colours and style every week.",
              "Using only stock photos instead of real ones.",
            ],
            practice: [
              "Write your brand's 3 voice words.",
              "Make sure your name and handle match on 3 platforms.",
              "Replace one stock photo with a real photo of your work.",
            ],
          }),
        ],
        [
          Q(
            "Brand recognition grows mainly through…",
            [
              "Consistency and repetition",
              "Changing styles often",
              "More hashtags",
              "Lower prices",
            ],
            0,
            "Same look and voice everywhere.",
          ),
          Q(
            "Tone of voice means…",
            [
              "How your brand writes and speaks",
              "Your logo size",
              "Your ad budget",
              "Your website speed",
            ],
            0,
            "It should fit your audience.",
          ),
          Q(
            "Which is a trust signal?",
            [
              "Real photos and customer reviews",
              "Random stock images",
              "Hidden address",
              "No prices",
            ],
            0,
            "Real evidence builds trust.",
          ),
        ],
        matchLab(
          "Is it good or bad for the brand?",
          ["Builds the brand", "Weakens the brand"],
          [
            ["Same handle on Instagram, TikTok and Facebook", "Builds the brand"],
            ["Changing logo colours every month", "Weakens the brand"],
            ["Real photos of the team at work", "Builds the brand"],
            ["Replying rudely to a complaint", "Weakens the brand"],
            ["Consistent friendly tone in replies", "Builds the brand"],
            ["Copying another shop's logo", "Weakens the brand"],
          ],
          "Consistency and honesty build trust.",
        ),
      ),
      lesson(
        "dm-whatsapp",
        "WhatsApp Business for selling",
        10,
        "WhatsApp is where many Tanzanian customers buy. WhatsApp Business adds a business profile, catalogue, quick replies, labels and automated messages.",
        [
          TABLE(
            ["Feature", "Use it for"],
            ["Business profile", "Address, hours, website, description"],
            ["Catalogue", "Products with photos, prices and descriptions"],
            ["Quick replies", "Saved answers: prices, location, payment"],
            ["Labels", "New customer, pending payment, paid, delivered"],
            ["Greeting/away messages", "Automatic replies when you're busy or closed"],
            ["Status", "Daily offers seen by your contacts"],
            ["Short link / QR", "Start a chat from posters or Instagram"],
          ),
          ...deep({
            about: [
              "A complete profile builds trust: logo, category, description with your value proposition, address with a landmark, opening hours and a link. Customers who see a complete profile are more likely to send money.",
              'The catalogue lets customers browse without asking "bei gani?" for every item. Each item needs a clear photo, name, price and short description. Share catalogue links in status and social media.',
              "Speed matters: many buyers message 3 shops and buy from the first good reply. Quick replies (type / to choose) and labels to track orders make you fast and organised. Broadcast lists send offers to many customers, but only people who saved your number receive them; ask customers to save it.",
            ],
            steps: [
              "Install WhatsApp Business and verify your business number.",
              "Complete the profile fully.",
              "Add 10 products to the catalogue with prices.",
              "Create quick replies for price, location and payment.",
              "Set greeting and away messages.",
              "Create labels and use them for every chat.",
            ],
            example:
              "A clothing seller creates quick replies: /bei (price list link), /location (map + landmark), /lipa (M-Pesa till and name). Replies that took 3 minutes now take 10 seconds. Labels show 12 orders waiting for payment, so she follows up before they forget.",
            mistakes: [
              "Using personal WhatsApp for business.",
              "No prices in the catalogue.",
              "Spamming broadcasts daily until people block you.",
            ],
            practice: [
              "Write your business description (max 256 characters).",
              "Create 3 quick replies.",
              "Add 5 products with prices to your catalogue.",
            ],
          }),
        ],
        [
          Q(
            "What do quick replies save?",
            ["Time typing common answers", "Phone storage", "Data bundles", "Battery"],
            0,
            "Type / to insert saved answers.",
          ),
          Q(
            "Who receives a broadcast message?",
            ["Contacts who saved your number", "Everyone in Tanzania", "Only groups", "Nobody"],
            0,
            "Ask customers to save your number.",
          ),
          Q(
            "Best use of labels?",
            [
              "Tracking order status per chat",
              "Changing colours",
              "Blocking customers",
              "Sending ads",
            ],
            0,
            "e.g. New, Pending payment, Paid, Delivered.",
          ),
        ],
        writeLab(
          "Write a WhatsApp greeting message (max 300 characters) that welcomes customers, says how fast you reply, and asks what they need.",
          [
            { type: "maxChars", n: 300, label: "300 characters or fewer" },
            {
              type: "any",
              words: ["karibu", "welcome", "hello", "habari", "hi "],
              label: "Greets the customer",
            },
            {
              type: "any",
              words: ["minutes", "dakika", "shortly", "soon", "hour", "saa"],
              label: "Sets a reply-time expectation",
            },
            {
              type: "count",
              pattern: "\\?",
              min: 1,
              label: "Ends with a question to start the conversation",
            },
          ],
          "Short, friendly, sets expectations, asks a question.",
          {
            rows: 4,
            example:
              "Karibu SwiftTech Tz! 👋 Tunajibu ndani ya dakika 10 (8am–8pm). Unatafuta kifaa gani au huduma gani leo?",
          },
        ),
      ),
      lesson(
        "dm-google-profile",
        "Google Business Profile and local search",
        9,
        'When people search "phone repair near me" or open Google Maps, Google Business Profile decides which shops appear. It is free and powerful for local businesses.',
        [
          UL(
            "Correct name, category, address and map pin.",
            "Opening hours (including holidays).",
            "Phone, WhatsApp link and website.",
            "Photos: outside, inside, products, team.",
            "Reviews and your replies.",
            "Posts: offers, events, new products.",
          ),
          ...deep({
            about: [
              "Google ranks local results by relevance (does your profile match the search?), distance (how close you are) and prominence (reviews, activity, links). You can't change distance, but you can improve relevance with the right category and description, and prominence with reviews and photos.",
              "Reviews are powerful: more recent, positive reviews push you up and convince customers. Ask happy customers for a review with a direct link, and reply to every review, including negative ones, politely and helpfully.",
              "Keep information accurate. Wrong hours or an old phone number create bad experiences and bad reviews. Update holiday hours and post at least once a week.",
            ],
            steps: [
              "Go to google.com/business and create or claim your profile.",
              "Choose the most specific category.",
              "Verify (by phone, email, video or postcard as offered).",
              "Add hours, phone, WhatsApp link, description and 10+ photos.",
              "Share your review link with recent customers.",
              "Reply to reviews and post weekly.",
            ],
            example:
              'A small printing shop near Mwenge has no Google listing. After creating a profile with photos, hours and a "Printing service" category, and collecting 25 reviews in a month, it appears in the top 3 for "printing Mwenge" and gets daily calls from Maps.',
            mistakes: [
              "Wrong map pin or hours.",
              "Never asking for reviews.",
              "Ignoring negative reviews or replying angrily.",
            ],
            practice: [
              "Search your business type + area on Google Maps; note the top 3 and why.",
              "Write a 250-character business description.",
              "Write a polite reply to a 2-star review.",
            ],
          }),
        ],
        [
          Q(
            "Which three factors drive local ranking?",
            [
              "Relevance, distance, prominence",
              "Price, colour, logo",
              "Likes, shares, views",
              "Age, gender, income",
            ],
            0,
            "Google's local ranking factors.",
          ),
          Q(
            "How should you respond to a negative review?",
            ["Politely, helpfully and publicly", "Delete your profile", "Argue", "Ignore forever"],
            0,
            "Professional replies build trust.",
          ),
          Q(
            "How often should you post on your profile?",
            ["About weekly", "Never", "Once a year", "Every minute"],
            0,
            "Activity helps prominence.",
          ),
        ],
        writeLab(
          'A customer left a 2-star review: "Waited 2 hours for my phone." Write a professional public reply (30–90 words).',
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 90, label: "No more than 90 words" },
            { type: "any", words: ["sorry", "apolog", "samahani"], label: "Apologises" },
            { type: "any", words: ["thank", "asante"], label: "Thanks the customer" },
            {
              type: "any",
              words: ["call", "whatsapp", "contact", "0", "piga"],
              label: "Offers a way to follow up",
            },
            {
              type: "none",
              words: ["your fault", "liar", "stupid"],
              label: "No blaming or insults",
            },
          ],
          "Thank, apologise, explain briefly what you're changing, invite them to contact you.",
          {
            rows: 5,
            example:
              "Thank you for your feedback, and we're sorry you waited two hours. That isn't the service we want to give. We've added a technician on busy afternoons and now send WhatsApp updates on repair progress. Please contact us on 0676 100 171 so we can make this right.",
          },
        ),
      ),
      lesson(
        "dm-content",
        "Content marketing: give value first",
        9,
        "Content marketing means sharing useful, entertaining or inspiring content that attracts customers, instead of only posting adverts.",
        [
          TABLE(
            ["Content type", "Example"],
            ["Educate", '"3 signs your phone battery needs replacing"'],
            ["Entertain", "Funny before/after repair reel"],
            ["Inspire", "Customer story: student who built a robot"],
            ["Show proof", "Reviews, results, behind the scenes"],
            ["Sell", "Offer with price and CTA"],
          ),
          ...deep({
            about: [
              "Useful content builds trust and keeps you in people's minds. When the customer finally needs your product, they think of the brand that helped them before. A common guideline is 80% value content and 20% direct selling.",
              "Content pillars are 3–5 themes you post about regularly, connected to your business: tips, products, behind the scenes, customer stories, industry news. Pillars make planning easier and help people know what to expect.",
              "Repurpose: one idea can become a reel, a carousel, a WhatsApp status, a blog post and an email. This saves time and reaches people on different platforms.",
            ],
            steps: [
              "Choose 3–4 content pillars.",
              "List 10 questions customers ask; each is a content idea.",
              "Create one useful post per question.",
              'Add a soft CTA ("Save this", "Ask us on WhatsApp").',
              "Repurpose the best posts into other formats.",
            ],
            example:
              'An electronics shop posts "How to choose the right power bank" as a carousel. It gets many saves and shares. Two weeks later, people who saved it message to buy, mentioning the post. The shop turns the carousel into a reel and a WhatsApp status too.',
            mistakes: [
              'Only posting prices and "BUY NOW".',
              "Content unrelated to the business (random memes).",
              "Creating once and never repurposing.",
            ],
            practice: [
              "Write 10 customer questions as content ideas.",
              "Define your 4 content pillars.",
              "Write a caption for an educational post with a soft CTA.",
            ],
          }),
        ],
        [
          Q(
            "What is the common value-to-selling ratio?",
            ["80/20", "0/100", "50/50 always", "100/0"],
            0,
            "Mostly value, some selling.",
          ),
          Q(
            "Content pillars are…",
            ["Regular themes you post about", "Physical shop pillars", "Ads only", "Hashtags"],
            0,
            "They guide planning.",
          ),
          Q(
            "Repurposing means…",
            [
              "Turning one idea into several formats",
              "Deleting old posts",
              "Copying competitors",
              "Buying followers",
            ],
            0,
            "Saves time, increases reach.",
          ),
        ],
        matchLab(
          "Sort the posts by type.",
          ["Educate", "Proof", "Sell"],
          [
            ['"How to know your charger is fake" carousel', "Educate"],
            ["Screenshot of a happy customer's review", "Proof"],
            ['"Power banks 20% off until Friday, WhatsApp us"', "Sell"],
            ["Video: 3 ways to make your battery last longer", "Educate"],
            ["Before/after photos of a repaired laptop", "Proof"],
            ["New stock price list with order link", "Sell"],
          ],
          "Teaching = educate; evidence = proof; offer = sell.",
        ),
      ),
      lesson(
        "dm-copywriting",
        "Copywriting: words that sell",
        10,
        "Copywriting is writing that makes people act: click, message, buy. Good copy is clear, specific and focused on the customer.",
        [
          TABLE(
            ["Formula", "Structure"],
            ["AIDA", "Attention → Interest → Desire → Action"],
            ["PAS", "Problem → Agitate → Solution"],
            ["FAB", "Feature → Advantage → Benefit"],
            ["Before–After–Bridge", "Life before → life after → your product is the bridge"],
          ),
          ...deep({
            about: [
              'The headline or first line matters most because most people read nothing else. Use a question, a number, a bold claim you can prove, or a direct call-out ("Students in Dar:").',
              "Write like you talk to one person. Use \"you\", short sentences, simple words, and the customer's own language (Swahili, English or a natural mix). Remove words that don't add meaning.",
              'Every piece of copy needs one clear call to action (CTA): "Tuma ujumbe WhatsApp", "Order now", "Book your slot". Tell people exactly what to do next and make it easy.',
            ],
            steps: [
              "Pick one persona and one goal.",
              "Write 5 headline options; choose the clearest.",
              "Use PAS or AIDA for the body.",
              "Add proof (number, review, guarantee).",
              "End with one CTA and contact.",
              "Cut 20% of the words.",
            ],
            example:
              "PAS caption: \"Simu inazima saa nne asubuhi? (Problem) Unakosa simu za wateja na picha muhimu. (Agitate) Power bank ya 10,000 mAh inachaji simu mara 2 — TSh 35,000 tu. (Solution) Tuma 'POWER' WhatsApp 0676 100 171. (CTA)\"",
            mistakes: [
              "Long introductions before the point.",
              "Several CTAs that confuse.",
              "Exaggerated claims you can't prove.",
            ],
            practice: [
              "Write 5 headlines for the same product.",
              "Rewrite a long caption to half its length.",
              "Write a PAS caption for a service you know.",
            ],
          }),
        ],
        [
          Q(
            "In PAS, the A stands for…",
            ["Agitate", "Action", "Attention", "Advantage"],
            0,
            "Problem → Agitate → Solution.",
          ),
          Q(
            "How many CTAs should a post have?",
            ["One clear CTA", "Five", "None", "As many as possible"],
            0,
            "One action reduces confusion.",
          ),
          Q(
            "Which part of copy is read most?",
            ["The headline/first line", "The last hashtag", "The disclaimer", "The footnote"],
            0,
            "Most people stop there.",
          ),
        ],
        writeLab(
          "Write a PAS caption (40–100 words) for a 10,000 mAh power bank at TSh 35,000. End with one CTA that includes a phone number or WhatsApp.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            { type: "count", pattern: "\\?", min: 1, label: "Opens with a problem question" },
            { type: "any", words: ["35,000", "35000", "35k"], label: "States the price" },
            {
              type: "any",
              words: ["whatsapp", "call", "piga", "tuma", "0676", "+255"],
              label: "Includes a CTA with contact",
            },
          ],
          "Problem question → why it hurts → your solution with price → one CTA.",
          {
            rows: 6,
            example:
              "Simu inazima kabla ya mchana? Unakosa simu za wateja, ramani ya bodaboda na picha za siku. Power bank yetu ya 10,000 mAh inachaji simu yako mara mbili kamili, ni nyepesi kubeba, na ina dhamana ya miezi 3. Bei: TSh 35,000 tu. Tuma neno POWER WhatsApp 0676 100 171 tukuletee leo.",
          },
        ),
      ),
    ]),
    chapter("Channels and campaigns", "intermediate", [
      lesson(
        "dm-social",
        "Social media marketing essentials",
        9,
        "Each platform has its own culture and formats. Choose the platforms where your customers are and adapt content to each.",
        [
          TABLE(
            ["Platform", "Audience (TZ, typical)", "Best content"],
            ["Instagram", "Youth, urban, visual buyers", "Reels, carousels, stories"],
            ["TikTok", "Teens–30s, discovery", "Short entertaining/educational videos"],
            ["Facebook", "Broad, older, groups", "Posts, groups, Marketplace, ads"],
            ["LinkedIn", "Professionals, B2B", "Expertise, case studies"],
            ["X (Twitter)", "News, opinions", "Short updates, threads"],
            ["YouTube", "Search-driven learning", "Tutorials, reviews"],
          ),
          ...deep({
            about: [
              "Algorithms reward content that keeps people engaged: watch time, saves, shares and comments. The first second matters, captions should invite interaction, and consistent posting helps the platform understand who to show your content to.",
              "Organic reach (free) builds a community over time; paid reach (ads) buys immediate visibility. Most businesses combine both: organic to build trust, ads to amplify the best content.",
              "Engagement is two-way. Reply to comments and messages quickly, ask questions in captions, use polls in stories, and show real people. Social media is social.",
            ],
            steps: [
              "Pick 1–2 main platforms from your persona's habits.",
              "Optimise each profile (photo, bio, link, highlights).",
              "Post consistently (e.g. 3–4 times a week).",
              "Reply to comments within hours.",
              "Review insights weekly and double down on what works.",
            ],
            example:
              "A youth coding club posts short TikToks of students' projects and Instagram carousels with coding tips. Facebook is used only for parents in a group. Each platform gets content suited to its users, and registrations increase from all three.",
            mistakes: [
              "Posting identical content everywhere without adapting.",
              "Ignoring comments and DMs.",
              "Buying fake followers (no real buyers, damages reach).",
            ],
            practice: [
              "Audit your profile bios on 2 platforms.",
              "Plan one week of posts for your main platform.",
              "Reply to every comment from your last 3 posts.",
            ],
          }),
        ],
        [
          Q(
            "Which platform is strongest for search-based tutorials?",
            ["YouTube", "WhatsApp status", "X", "Snapchat"],
            0,
            "People search YouTube to learn.",
          ),
          Q(
            "Why avoid buying followers?",
            [
              "They don't buy and hurt engagement",
              "They are expensive only",
              "They are illegal everywhere",
              "They post too much",
            ],
            0,
            "Fake followers reduce real reach.",
          ),
          Q(
            "Algorithms mostly reward…",
            [
              "Engagement like watch time, saves, shares",
              "Long hashtags",
              "Posting at random",
              "Logos",
            ],
            0,
            "Engaging content gets shown more.",
          ),
        ],
        matchLab(
          "Pick the best platform for each goal.",
          ["TikTok", "LinkedIn", "Facebook"],
          [
            ["Reach teenagers with fun product videos", "TikTok"],
            ["Offer IT services to companies", "LinkedIn"],
            ["Sell used items locally on Marketplace", "Facebook"],
            ["Show a 15-second phone repair transformation", "TikTok"],
            ["Share a case study for corporate clients", "LinkedIn"],
            ["Run a community group for parents", "Facebook"],
          ],
          "Match platform culture to the goal.",
        ),
      ),
      lesson(
        "dm-seo",
        "SEO basics: being found on Google",
        10,
        "Search Engine Optimisation (SEO) helps your website or page appear when people search for what you offer, without paying for ads.",
        [
          UL(
            'Keywords: the words people type ("laptop repair Dar es Salaam").',
            "On-page: titles, headings, descriptions, image alt text contain keywords naturally.",
            "Technical: fast, mobile-friendly, secure (https) website.",
            "Off-page: links from other websites, mentions, reviews.",
            "Content: useful pages that answer real questions.",
          ),
          ...deep({
            about: [
              'Search intent is what the searcher wants: information ("how to fix a slow laptop"), navigation ("SwiftTech Tz website"), or purchase ("buy Arduino Uno Dar"). Create pages that match intent: a tips article for information, a product page with price for purchase.',
              'Local SEO combines your Google Business Profile with location keywords on your website ("Mwenge, Dar es Salaam"), consistent name/address/phone, and local reviews. For most small Tanzanian businesses, local SEO brings the fastest results.',
              "SEO takes time (weeks to months) and compounds: a good page can bring visitors for years. Tools like Google Search Console show which searches bring visitors and which pages need improvement.",
            ],
            steps: [
              "List 10 keywords customers use (ask them, check Google suggestions).",
              "Give each important page one main keyword.",
              "Put it in the page title, first heading and first paragraph naturally.",
              "Write a meta description that invites clicks (≤ 155 characters).",
              "Make the site fast and mobile-friendly.",
              "Set up Google Search Console and check monthly.",
            ],
            example:
              'A repair shop adds a page titled "Laptop Screen Replacement in Dar es Salaam – Same Day" with prices, photos and FAQs. Within three months it ranks on page one for "laptop screen replacement Dar" and gets weekly bookings from Google.',
            mistakes: [
              "Stuffing keywords unnaturally.",
              "Slow websites with huge images.",
              "No page for each main service.",
            ],
            practice: [
              "Write 10 keywords for your business.",
              "Write a page title (≤ 60 characters) and meta description (≤ 155).",
              "Check your site speed with PageSpeed Insights.",
            ],
          }),
        ],
        [
          Q(
            '"buy Arduino Uno Dar" shows which intent?',
            ["Purchase", "Information", "Navigation", "Entertainment"],
            0,
            "The searcher wants to buy.",
          ),
          Q(
            "Where should the main keyword appear?",
            [
              "Title, first heading, first paragraph naturally",
              "Only in hidden text",
              "100 times in the footer",
              "Nowhere",
            ],
            0,
            "Natural placement in key spots.",
          ),
          Q(
            "Which free tool shows the searches bringing visitors?",
            ["Google Search Console", "Canva", "CapCut", "WhatsApp"],
            0,
            "It reports queries and pages.",
          ),
        ],
        writeLab(
          'Write a Google meta description (max 155 characters) for a page about "phone screen replacement in Dar es Salaam".',
          [
            { type: "maxChars", n: 155, label: "155 characters or fewer" },
            { type: "all", words: ["screen", "Dar"], label: "Includes the keyword (screen + Dar)" },
            {
              type: "count",
              pattern: "\\d+",
              min: 1,
              label: "Includes a number (time, price, warranty)",
            },
            {
              type: "any",
              words: ["book", "call", "whatsapp", "visit", "order", "get"],
              label: "Ends with a call to action",
            },
          ],
          "Keyword early, a concrete benefit, then a short CTA.",
          {
            rows: 3,
            example:
              "Phone screen replacement in Dar es Salaam in 1 hour, original parts, 3-month warranty. Book on WhatsApp 0676 100 171.",
          },
        ),
      ),
      lesson(
        "dm-email",
        "Email marketing and newsletters",
        9,
        "Email reaches people you own a relationship with: no algorithm decides if they see it. It's great for repeat customers, B2B clients and courses.",
        [
          UL(
            "Build a list with permission (sign-up form, checkout opt-in).",
            "Send useful content, not only offers.",
            "Segment: students, businesses, past buyers.",
            "Use a tool (Mailchimp, Brevo, MailerLite) with unsubscribe links.",
            "Track open rate, click rate and unsubscribes.",
          ),
          ...deep({
            about: [
              "Permission is essential: only email people who agreed. Buying email lists damages your reputation and gets your emails marked as spam. Offer something useful to sign up: a free guide, discount or course notes.",
              "Subject lines decide opens. Keep them short (under ~50 characters), specific and honest. The preview text (first line) supports the subject. Inside, one main message and one main button work best.",
              "Automation sends emails based on actions: a welcome series after sign-up, a reminder after an abandoned cart, a thank-you after purchase. Automations work 24/7 once set up.",
            ],
            steps: [
              "Create a free account on an email tool.",
              "Add a sign-up form to your website/Instagram link.",
              "Write a 3-email welcome series.",
              "Send one newsletter per month with tips + one offer.",
              "Check open and click rates; test subject lines.",
            ],
            example:
              "A training centre collects emails from workshop registrations. A monthly newsletter shares a free tip, upcoming classes and one alumni story. About 35% open it, and each newsletter fills 8–12 seats in the next class.",
            mistakes: [
              "Emailing people without permission.",
              "Clickbait subjects that don't match content.",
              "No unsubscribe option.",
            ],
            practice: [
              "Write 5 subject lines for the same newsletter.",
              "Write a welcome email for new subscribers.",
              "Design a simple sign-up incentive.",
            ],
          }),
        ],
        [
          Q(
            "Why not buy email lists?",
            [
              "No permission; leads to spam and damage",
              "They're always cheap",
              "They have too few emails",
              "It's faster",
            ],
            0,
            "Permission-based lists perform and comply.",
          ),
          Q(
            "Good subject line length?",
            ["Under about 50 characters", "200 characters", "1 word always", "No subject"],
            0,
            "Short and specific.",
          ),
          Q(
            "A welcome series is an example of…",
            ["Automation", "SEO", "Paid ads", "Influencer marketing"],
            0,
            "Triggered by sign-up.",
          ),
        ],
        writeLab(
          "Write an email subject line (max 50 characters) for a newsletter announcing a new weekend Arduino class with 10 seats.",
          [
            { type: "maxChars", n: 50, label: "50 characters or fewer" },
            { type: "any", words: ["arduino"], label: "Mentions Arduino" },
            { type: "count", pattern: "\\d+", min: 1, label: "Includes a number (seats, date…)" },
            { type: "none", words: ["FREE!!!", "!!!", "URGENT"], label: "No spammy shouting" },
          ],
          "Short, specific, honest; a number adds urgency.",
          { rows: 2, example: "New Arduino weekend class – only 10 seats" },
        ),
      ),
      lesson(
        "dm-ads",
        "Paid ads: Meta and Google basics",
        11,
        "Paid ads show your content to chosen audiences. Meta ads (Facebook/Instagram) target people by interests and location; Google ads show when people search.",
        [
          TABLE(
            ["", "Meta (FB/IG) Ads", "Google Search Ads"],
            ["When shown", "While scrolling", "When searching"],
            ["Targeting", "Location, age, interests, lookalikes", "Keywords, location"],
            ["Best for", "Awareness, new products, retargeting", "High-intent buyers"],
            ["Pricing", "Per 1,000 views (CPM) or click", "Per click (CPC)"],
          ),
          ...deep({
            about: [
              'Every ad campaign needs an objective (awareness, traffic, messages, sales), an audience, a budget and schedule, and creative (image/video + text). Choose the objective that matches what you want; a "Messages" objective is often best for WhatsApp-based businesses.',
              'Start small (e.g. TSh 5,000–10,000 per day for 5–7 days), test 2–3 versions, and keep the winner. Use Meta\'s "Boost" for quick tests, but Ads Manager gives more control.',
              "Important metrics: CTR (click-through rate = clicks ÷ impressions), CPC (cost per click), cost per message or lead, conversion rate, and ROAS (return on ad spend = revenue ÷ ad cost).",
            ],
            steps: [
              "Choose one objective (e.g. WhatsApp messages).",
              "Define the audience: location radius, age, interests.",
              "Set a small daily budget and 7-day schedule.",
              "Create 2 ad versions with different images/headlines.",
              "Track cost per message and sales.",
              "Stop the weaker ad and increase budget on the winner.",
            ],
            example:
              "A furniture maker spends TSh 70,000 over 7 days on a Messages ad within 10 km of Sinza. It gets 140 WhatsApp messages (TSh 500 each), 9 sales averaging TSh 180,000. ROAS = 1,620,000 ÷ 70,000 ≈ 23.",
            mistakes: [
              "Targeting all of Tanzania for a local shop.",
              "Boosting random posts with no goal.",
              "Not tracking sales from ads.",
            ],
            practice: [
              "Write an ad objective and audience for your business.",
              "Calculate CTR, CPC and ROAS from sample numbers.",
              "Design two ad versions to test.",
            ],
          }),
        ],
        [
          Q(
            "Which ad type reaches people actively searching?",
            ["Google Search Ads", "Instagram Story ads", "Billboards", "Radio"],
            0,
            "Search ads appear for keywords.",
          ),
          Q(
            "ROAS means…",
            ["Revenue ÷ ad spend", "Clicks ÷ views", "Followers gained", "Cost per 1,000 views"],
            0,
            "Return on ad spend.",
          ),
          Q(
            "Best first step with a small budget?",
            [
              "Test 2–3 versions and keep the winner",
              "Spend everything on one day",
              "Target the whole country",
              "Skip tracking",
            ],
            0,
            "Testing reduces waste.",
          ),
        ],
        calcLab(
          "An ad got 20,000 impressions and 400 clicks for TSh 60,000, leading to 12 sales worth TSh 540,000.",
          [
            { label: "CTR (clicks ÷ impressions) in %", answer: 2, tol: 0.001, unit: "%" },
            { label: "CPC (cost per click)", answer: 150, tol: 0.001, unit: "TSh" },
            { label: "ROAS (revenue ÷ ad cost)", answer: 9, tol: 0.001, unit: "×" },
          ],
          "CTR = 400 ÷ 20,000 × 100; CPC = 60,000 ÷ 400; ROAS = 540,000 ÷ 60,000.",
        ),
      ),
      lesson(
        "dm-influencers",
        "Influencers and partnerships",
        8,
        "Influencers are people whose followers trust them. Partnering with the right ones can introduce your brand to a ready audience.",
        [
          TABLE(
            ["Type", "Followers", "Typical strength"],
            ["Nano", "1k–10k", "Very engaged, cheap, local"],
            ["Micro", "10k–100k", "Niche trust, good value"],
            ["Macro", "100k–1M", "Wide reach"],
            ["Celebrity", "1M+", "Awareness, expensive"],
          ),
          ...deep({
            about: [
              "Fit matters more than follower count. A tech-review creator with 15,000 engaged followers in Dar can sell more power banks than a celebrity with 2 million mostly uninterested followers. Check engagement rate (likes + comments ÷ followers) and comment quality.",
              'Agree terms in writing: deliverables (1 reel + 3 stories), dates, key message, link or discount code, payment, usage rights, and disclosure (#ad or "paid partnership"). Codes and links let you measure sales from each influencer.',
              "Other partnerships: cross-promotions with non-competing businesses (a phone shop and a printing shop), student clubs, events, and customer referral programmes.",
            ],
            steps: [
              "List 10 creators your persona follows.",
              "Check engagement and audience fit.",
              "Send a clear, personal proposal.",
              "Agree deliverables, code and payment in writing.",
              "Track sales by code and decide whether to repeat.",
            ],
            example:
              'A gadget shop gives a micro-influencer (25k followers, 6% engagement) a free smartwatch and TSh 150,000 for one review reel and a code "NEEMA10". The code brings 22 sales in two weeks. The shop books her again monthly.',
            mistakes: [
              "Choosing by follower count only.",
              "No tracking code or link.",
              "Hiding that the post is paid.",
            ],
            practice: [
              "Calculate engagement rate for 3 creators.",
              "Write a short partnership proposal.",
              "Design a referral offer for your customers.",
            ],
          }),
        ],
        [
          Q(
            "Which matters most when choosing an influencer?",
            [
              "Audience fit and engagement",
              "Only follower count",
              "Their phone brand",
              "Their age",
            ],
            0,
            "Relevance drives sales.",
          ),
          Q(
            "How do you measure an influencer's sales?",
            ["Unique discount code or link", "Guessing", "Counting likes only", "Asking them"],
            0,
            "Codes attribute sales.",
          ),
          Q(
            "Paid posts should be…",
            ["Clearly disclosed", "Hidden", "Deleted after a day", "Unlabelled"],
            0,
            "Honesty and platform rules.",
          ),
        ],
        calcLab(
          "Compare two creators.",
          [
            {
              label:
                "Creator A: 20,000 followers, avg 1,200 likes + 200 comments. Engagement rate %",
              answer: 7,
              tol: 0.001,
              unit: "%",
            },
            {
              label:
                "Creator B: 200,000 followers, avg 3,500 likes + 500 comments. Engagement rate %",
              answer: 2,
              tol: 0.001,
              unit: "%",
            },
            {
              label:
                "A's code brought 25 sales × TSh 40,000 profit each; fee TSh 300,000. Net profit",
              answer: 700000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "Engagement = (likes + comments) ÷ followers × 100.",
        ),
      ),
      lesson(
        "dm-landing",
        "Websites and landing pages that convert",
        10,
        "A landing page has one goal: get the visitor to take one action, such as register, buy or message.",
        [
          UL(
            "Headline with the main benefit.",
            "Supporting image or video.",
            "3–5 benefits or features.",
            "Proof: reviews, numbers, logos of clients.",
            "Price or offer.",
            "One clear CTA button repeated.",
            "FAQs that remove doubts.",
            "Fast loading on phones.",
          ),
          ...deep({
            about: [
              "Conversion rate = conversions ÷ visitors × 100. If 1,000 people visit and 30 register, the conversion rate is 3%. Improving the page from 3% to 6% doubles results without more traffic.",
              "Remove distractions: no menu with 10 links, no unrelated offers. Every element should support the single action. Mobile-first design matters because most Tanzanian visitors use phones.",
              "Tools: Google Sites, Carrd, WordPress, Wix, or a page on your own site. A WhatsApp click-to-chat link (https://wa.me/255…) can be the CTA for businesses that sell through chat.",
            ],
            steps: [
              "Define the one action.",
              "Write the headline and 3 benefits.",
              "Add proof and FAQs.",
              "Add one CTA button (and repeat it).",
              "Test on a phone; check speed.",
              "Measure visits and conversions.",
            ],
            example:
              'A coding bootcamp page: headline "Build your first website in 4 weekends", a short video, 4 benefits, 3 student testimonials, price TSh 120,000 with M-Pesa instructions, FAQs, and a "Register on WhatsApp" button. Conversion improves from 2% to 5% after removing the menu and adding testimonials.',
            mistakes: [
              "Many goals on one page.",
              "No price or unclear next step.",
              "Slow pages with huge images.",
            ],
            practice: [
              "Write a landing page outline for one offer.",
              "Calculate conversion rates for two page versions.",
              "Create a wa.me link with a pre-filled message.",
            ],
          }),
        ],
        [
          Q(
            "A landing page should have…",
            ["One main goal", "As many goals as possible", "No CTA", "Long menus"],
            0,
            "Focus improves conversion.",
          ),
          Q(
            "1,000 visitors and 30 sign-ups is a conversion rate of…",
            ["3%", "30%", "0.3%", "33%"],
            0,
            "30 ÷ 1,000 × 100.",
          ),
          Q(
            "Why mobile-first?",
            [
              "Most visitors use phones",
              "Phones are cheaper",
              "Desktop is illegal",
              "It's required by law",
            ],
            0,
            "Design for the main device.",
          ),
        ],
        orderLab(
          "Order the sections of a high-converting landing page from top to bottom.",
          [
            "Headline with the main benefit",
            "Short video or hero image",
            "Three key benefits",
            "Testimonials and numbers (proof)",
            "Price and offer",
            "FAQs",
            "Final CTA button",
          ],
          "Hook → explain → prove → price → remove doubts → act.",
        ),
      ),
      lesson(
        "dm-calendar",
        "Content calendars and consistency",
        8,
        "A content calendar plans what you'll post, where and when. It turns marketing from random to reliable.",
        [
          TABLE(
            ["Day", "Pillar", "Format", "Platform"],
            ["Mon", "Tip", "Carousel", "Instagram"],
            ["Tue", "Product", "Status", "WhatsApp"],
            ["Wed", "Behind the scenes", "Reel", "Instagram/TikTok"],
            ["Fri", "Customer story", "Post", "Facebook"],
            ["Sat", "Offer", "Story + broadcast", "Instagram/WhatsApp"],
          ),
          ...deep({
            about: [
              "Consistency beats intensity: posting 3–4 good pieces every week for six months beats posting daily for two weeks and stopping. Algorithms and customers both reward reliability.",
              "Plan around key dates: school openings, holidays (Christmas, Eid, Idd el Fitr), Black Friday, month-end salary days, and local events. Seasonal offers perform well when planned ahead.",
              "Batch creation saves time: write all captions in one session, shoot all photos in another, schedule with Meta Business Suite or Buffer. Keep a backlog of evergreen posts for busy weeks.",
            ],
            steps: [
              "Choose posting frequency you can sustain.",
              "Assign pillars to weekdays.",
              "Mark key dates for the month.",
              "Fill the calendar with ideas and formats.",
              "Batch-create and schedule.",
              "Review monthly and adjust.",
            ],
            example:
              'A beauty shop plans December around Christmas and month-end paydays: gift-guide carousels in week 1, a holiday offer in week 3, and "thank you" content after Christmas. Sales peak exactly when posts were planned.',
            mistakes: [
              "Planning a frequency you can't keep.",
              "Ignoring holidays and paydays.",
              "No backlog for busy weeks.",
            ],
            practice: [
              "Create a 2-week calendar in Google Sheets.",
              "List 6 key dates for your business this year.",
              "Batch-write 5 captions in one session.",
            ],
          }),
        ],
        [
          Q(
            "What matters more for growth?",
            ["Consistency over months", "Posting 10 times one day", "Random timing", "Only ads"],
            0,
            "Reliable posting builds reach and trust.",
          ),
          Q(
            "Why plan around paydays?",
            [
              "People have money to spend",
              "Platforms require it",
              "Ads are free",
              "Nobody posts then",
            ],
            0,
            "Timing offers with buying power.",
          ),
          Q(
            "Batch creation means…",
            [
              "Creating many posts in one session",
              "Posting all at once",
              "Deleting old posts",
              "Buying content",
            ],
            0,
            "Saves time and keeps quality.",
          ),
        ],
        calcLab(
          "Plan your monthly content workload.",
          [
            { label: "4 posts/week for 4 weeks = posts", answer: 16, tol: 0, unit: "posts" },
            {
              label: "Each post: 20 min writing + 25 min design. Total hours",
              answer: 12,
              tol: 0,
              unit: "h",
            },
            { label: "Batching saves 25%. Hours needed", answer: 9, tol: 0, unit: "h" },
          ],
          "16 × 45 min = 720 min = 12 h; × 0.75.",
        ),
      ),
      lesson(
        "dm-video",
        "Short-form video marketing",
        9,
        "Reels, TikToks and Shorts are the fastest way to reach new people. A good short video hooks in 1–3 seconds, delivers one idea, and ends with a clear next step.",
        [
          TABLE(
            ["Video idea", "Example"],
            ["Before/after", "Cracked screen → new screen in 15 s"],
            ["How-to tip", "3 ways to make your battery last"],
            ["Behind the scenes", "Packing today's orders"],
            ["Customer reaction", "Student receiving a repaired laptop"],
            ["Myth vs fact", '"Charging overnight kills batteries?"'],
            ["Trend + product", "Trending sound with your product"],
          ),
          ...deep({
            about: [
              "Platforms favour videos people watch to the end and replay. Start with movement or a bold text hook, keep it short (7–30 seconds), use captions because many watch without sound, and cut every second that doesn't add value.",
              "You don't need expensive gear: a clean phone lens, daylight, a steady hand or cheap tripod, and clear audio are enough. Authentic videos often outperform polished adverts on TikTok and Reels.",
              'Consistency and series help: "Repair of the week", "Tip Tuesday", "Customer Friday". Series make people follow to see the next episode and make planning easier for you.',
            ],
            steps: [
              "Pick one idea and write a 1-line hook.",
              "Film 3–5 short clips in good light.",
              "Edit to under 30 s with captions (CapCut).",
              "Add a trending or licensed sound at low volume.",
              "Post with a short caption and CTA; reply to comments.",
            ],
            example:
              'A repair shop starts a weekly series: "Can we save this phone?" Each 20-second video shows the damaged phone, quick repair steps and the result. After 8 weeks, the series has 200,000 views, and customers walk in asking for "the shop from the TikTok".',
            mistakes: [
              "Long logo intros before the hook.",
              "No captions.",
              "Posting one video and giving up.",
            ],
            practice: [
              "Write 5 hooks for short videos.",
              "Film and edit one 20-second before/after video.",
              "Plan a 4-episode video series.",
            ],
          }),
        ],
        [
          Q(
            "Where should the hook be?",
            ["In the first 1–3 seconds", "At the end", "In the caption only", "Nowhere"],
            0,
            "Viewers decide quickly.",
          ),
          Q(
            "Why add captions?",
            [
              "Many people watch without sound",
              "To make files bigger",
              "Platforms require them",
              "To hide the video",
            ],
            0,
            "Sound-off viewing is common.",
          ),
          Q(
            "A video series helps because…",
            [
              "People follow to see the next episode",
              "It costs more",
              "Algorithms ban single videos",
              "It removes the need for hooks",
            ],
            0,
            "Series build habit and followers.",
          ),
        ],
        orderLab(
          "Order the steps to produce a short marketing video.",
          [
            "Choose one idea and write the hook",
            "Film short clips in good light",
            "Edit to under 30 seconds",
            "Add captions and low-volume music",
            "Post with a CTA",
            "Reply to comments and review insights",
          ],
          "Idea → film → edit → captions → post → engage.",
        ),
      ),
      lesson(
        "dm-sales-chat",
        "Closing sales in chat and mobile money",
        9,
        "Many Tanzanian sales happen in WhatsApp or Instagram DMs and are paid by mobile money. How you answer and handle payment decides whether interest becomes a sale.",
        [
          UL(
            "Reply fast and greet by name.",
            "Answer the question, then ask one helpful question back.",
            "Share price, delivery time and payment options clearly.",
            "Use a registered business till/Lipa Namba with your business name.",
            "Confirm the order in writing and send a receipt.",
            "Follow up politely if they go quiet.",
          ),
          ...deep({
            about: [
              'A sales chat is a conversation, not a price list. Understand the need ("Which phone model?" "For school or business?"), recommend one option, and handle objections (price, trust, delivery) with facts, reviews and guarantees.',
              "Trust is the biggest barrier to paying a stranger online. Use a business till or Lipa Namba that shows your business name, share your physical location and reviews, offer pay-on-delivery for nearby customers if possible, and always send a receipt.",
              'Follow-up converts many "I\'ll think about it" chats. A polite message after 24 hours ("Bado unahitaji ile power bank? Leo tuna delivery ya bure Mwenge") often closes the sale.',
            ],
            steps: [
              "Reply within minutes with a greeting.",
              "Ask 1–2 questions to understand the need.",
              "Recommend one product with price and delivery time.",
              "Send payment details with business name.",
              "Confirm payment and send a receipt.",
              "Follow up after delivery.",
            ],
            example:
              'A customer asks "bei gani laptop bag?". Instead of only the price, the seller replies: "Karibu! Ni ya laptop ya inch ngapi? Tuna 15.6" kwa TSh 35,000, inazuia maji, delivery leo Dar. Lipa kwa Lipa Namba 123456 (SwiftTech Tz)." The customer pays within 10 minutes.',
            mistakes: [
              "Replying only with a number.",
              "Using a personal number without a business name for payment.",
              "Never following up.",
            ],
            practice: [
              "Write replies to the 5 most common customer questions.",
              "Write a polite 24-hour follow-up message.",
              "Create a simple receipt template.",
            ],
          }),
        ],
        [
          Q(
            'Best reply to "bei gani?"',
            [
              "Greeting, one clarifying question, price, delivery and payment info",
              "Just the number",
              "No reply",
              "A voice note of 5 minutes",
            ],
            0,
            "Helpful replies convert.",
          ),
          Q(
            "What builds trust when asking for mobile money payment?",
            [
              "Business till/Lipa Namba showing your business name and a receipt",
              "Personal number only",
              "Asking for PIN",
              "Hiding location",
            ],
            0,
            "Transparency reduces fear.",
          ),
          Q(
            "When should you follow up a quiet chat?",
            ["Politely after about a day", "Every hour", "Never", "After a year"],
            0,
            "A gentle reminder closes many sales.",
          ),
        ],
        writeLab(
          'Reply to a customer who wrote "Bei gani power bank?" Include a greeting, a clarifying question, the price (TSh 35,000), delivery time and how to pay.',
          [
            {
              type: "any",
              words: ["karibu", "habari", "hello", "hi", "welcome"],
              label: "Greets the customer",
            },
            { type: "count", pattern: "\\?", min: 1, label: "Asks a clarifying question" },
            { type: "any", words: ["35,000", "35000"], label: "Gives the price" },
            {
              type: "any",
              words: ["delivery", "leo", "today", "kesho", "tomorrow", "hours", "saa"],
              label: "States delivery time",
            },
            {
              type: "any",
              words: ["lipa", "till", "m-pesa", "mpesa", "tigo", "airtel", "pay"],
              label: "Explains how to pay",
            },
          ],
          "Greet → ask → recommend with price → delivery → payment.",
          {
            rows: 5,
            example:
              "Karibu! 😊 Unatumia simu gani, na unahitaji ichaji mara ngapi? Power bank yetu ya 10,000 mAh ni TSh 35,000, inachaji simu mara 2. Delivery leo ndani ya Dar (saa 2–3). Lipa kwa Lipa Namba 123456 – SwiftTech Tz, kisha tuma screenshot.",
          },
        ),
      ),
    ]),
    chapter("Measuring and growing", "advanced", [
      lesson(
        "dm-analytics",
        "Analytics: reading the numbers",
        10,
        "Analytics tell you what's working. Every platform has insights; Google Analytics tracks website visitors.",
        [
          TABLE(
            ["Metric", "Meaning", "Good for"],
            ["Reach", "Unique people who saw content", "Awareness"],
            ["Impressions", "Total views (incl. repeats)", "Frequency"],
            ["Engagement rate", "Interactions ÷ reach", "Content quality"],
            ["CTR", "Clicks ÷ impressions", "Ad/headline strength"],
            ["Conversion rate", "Actions ÷ visitors", "Page/offer strength"],
            ["CAC", "Marketing cost ÷ new customers", "Efficiency"],
          ),
          ...deep({
            about: [
              "Vanity metrics (likes, followers) feel good but don't pay bills. Business metrics connect to money: messages, leads, sales, cost per customer, repeat purchase rate. Track both, but decide using business metrics.",
              'UTM parameters are tags added to links (?utm_source=instagram&utm_campaign=december) so Google Analytics shows exactly which post or ad brought each visitor. For WhatsApp-based sales, ask "How did you hear about us?" and record it.',
              "Look for trends, not single days. Compare this month with last month, one post type with another, and test one change at a time.",
            ],
            steps: [
              "Choose 3–5 key metrics for your goal.",
              "Collect them weekly in a sheet.",
              "Add UTM tags to links in bio and ads.",
              "Ask every new customer how they found you.",
              "Review monthly: keep what works, stop what doesn't.",
            ],
            example:
              "A shop's sheet shows reels get 5× the reach of photos, but carousels bring the most WhatsApp messages. It keeps reels for awareness and carousels for selling. Cost per customer drops from TSh 9,000 to TSh 5,500 in two months.",
            mistakes: [
              "Celebrating likes while sales fall.",
              "Changing many things at once.",
              "Not recording where customers came from.",
            ],
            practice: [
              "Build a weekly metrics sheet.",
              "Create a UTM link with Google's Campaign URL Builder.",
              "Calculate your CAC for last month.",
            ],
          }),
        ],
        [
          Q(
            "Which is a business metric?",
            ["Cost per new customer", "Number of likes", "Follower count", "Emoji count"],
            0,
            "It connects to money.",
          ),
          Q(
            "UTM parameters help you…",
            [
              "Track which link/campaign brought visitors",
              "Make links shorter",
              "Hide links",
              "Get free ads",
            ],
            0,
            "They tag traffic sources.",
          ),
          Q(
            "CAC is calculated as…",
            [
              "Marketing cost ÷ new customers",
              "Sales ÷ followers",
              "Likes ÷ posts",
              "Clicks × price",
            ],
            0,
            "Customer acquisition cost.",
          ),
        ],
        calcLab(
          "Monthly results: TSh 240,000 spent on marketing, 1,600 website visitors, 48 orders, 40 of them from new customers.",
          [
            { label: "Conversion rate (orders ÷ visitors) %", answer: 3, tol: 0.001, unit: "%" },
            { label: "CAC (cost ÷ new customers)", answer: 6000, tol: 0, unit: "TSh" },
            { label: "Cost per order", answer: 5000, tol: 0, unit: "TSh" },
          ],
          "48 ÷ 1,600; 240,000 ÷ 40; 240,000 ÷ 48.",
        ),
      ),
      lesson(
        "dm-campaign",
        "Planning a complete campaign",
        11,
        "A campaign is a coordinated set of activities with one goal, a timeline and a budget, such as a back-to-school laptop promotion.",
        [
          UL(
            "Goal: SMART (Specific, Measurable, Achievable, Relevant, Time-bound).",
            "Audience and persona.",
            "Offer and message.",
            "Channels and content plan.",
            "Budget and schedule.",
            "Metrics and reporting.",
          ),
          ...deep({
            about: [
              'SMART goals turn wishes into plans. "Sell more" becomes "Sell 40 laptop bags to students in Dar between 5 and 31 January through Instagram and WhatsApp, with TSh 200,000 ad budget."',
              'The campaign message should be one clear idea repeated across channels: "Back to school ready – bags from TSh 25,000". Each channel adapts the format but keeps the message, visuals and offer consistent.',
              "Run a short test before the full launch, monitor daily during the campaign, and write a short report after: results vs goal, what worked, what to change next time.",
            ],
            steps: [
              "Write a SMART goal.",
              "Define audience and offer.",
              "Choose channels and content for each funnel stage.",
              "Set budget and timeline.",
              'Prepare tracking (codes, UTM, "how did you hear").',
              "Launch, monitor, adjust, report.",
            ],
            example:
              'Back-to-school campaign: goal 40 bags in 4 weeks; teaser reels week 1; carousel "choosing a laptop bag" week 2; Messages ads TSh 150,000 weeks 2–3; influencer code week 3; last-chance status week 4. Result: 52 bags, CAC TSh 4,800.',
            mistakes: [
              "Vague goals with no number or date.",
              "Different messages on each channel.",
              "No report afterwards.",
            ],
            practice: [
              "Write a SMART goal for a campaign.",
              "Build a 4-week campaign plan in a sheet.",
              "Write a one-page results template.",
            ],
          }),
        ],
        [
          Q(
            "Which goal is SMART?",
            [
              "Sell 40 bags to students by 31 Jan using IG + WhatsApp",
              "Sell more",
              "Be famous",
              "Post a lot",
            ],
            0,
            "Specific, measurable, time-bound.",
          ),
          Q(
            "A campaign message should be…",
            ["One clear idea across channels", "Different everywhere", "Secret", "Very long"],
            0,
            "Consistency strengthens recall.",
          ),
          Q(
            "After a campaign you should…",
            [
              "Report results vs goal and lessons",
              "Delete everything",
              "Never review",
              "Double budget blindly",
            ],
            0,
            "Learning improves the next campaign.",
          ),
        ],
        orderLab(
          "Order the campaign planning steps.",
          [
            "Write a SMART goal",
            "Define audience and offer",
            "Choose channels and content",
            "Set budget and timeline",
            "Set up tracking",
            "Launch and monitor daily",
            "Report results and lessons",
          ],
          "Goal first, report last.",
        ),
      ),
      lesson(
        "dm-budget",
        "Marketing budgets and ROI",
        9,
        "Marketing is an investment. You need to know how much you can spend to win a customer and still make profit.",
        [
          TABLE(
            ["Term", "Formula"],
            ["Gross profit per sale", "Price − cost of goods"],
            ["ROI", "(Profit from campaign − cost) ÷ cost × 100"],
            ["Break-even CAC", "Gross profit per customer"],
            ["Customer Lifetime Value (CLV)", "Average profit per purchase × purchases over time"],
          ),
          ...deep({
            about: [
              "If you earn TSh 15,000 gross profit on a product, spending TSh 20,000 in ads per customer loses money, unless they buy again. CLV explains why repeat customers justify higher acquisition costs.",
              "Many small businesses allocate 5–10% of revenue to marketing. Start small, prove what works, then reinvest. Split the budget: most for proven channels, some for testing new ideas.",
              "Include all costs: ads, content creation time, influencer fees, printing, discounts. Hidden costs make campaigns look more profitable than they are.",
            ],
            steps: [
              "Calculate gross profit per sale.",
              "Estimate how many times a customer buys per year.",
              "Set a maximum CAC.",
              "Allocate budget: 70% proven, 20% improving, 10% testing.",
              "Calculate ROI after each campaign.",
            ],
            example:
              "A print shop earns TSh 8,000 profit per order and customers order 6 times a year: CLV = TSh 48,000. It can spend up to TSh 12,000 to win a customer and still profit well. Its Google ads cost TSh 6,500 per new customer, so it increases the budget.",
            mistakes: [
              "Ignoring cost of goods when judging ads.",
              "Not counting discounts as a cost.",
              "Spending everything on untested channels.",
            ],
            practice: [
              "Calculate CLV for your business.",
              "Set your maximum CAC.",
              "Plan a 70/20/10 budget split.",
            ],
          }),
        ],
        [
          Q(
            "CLV helps you decide…",
            ["How much you can spend to win a customer", "Your logo", "Post frequency", "Hashtags"],
            0,
            "Repeat buyers justify higher CAC.",
          ),
          Q(
            "ROI formula is…",
            ["(Profit − cost) ÷ cost × 100", "Clicks ÷ views", "Price − cost", "Revenue × 2"],
            0,
            "Return on investment.",
          ),
          Q(
            "A typical small-business marketing budget is…",
            ["About 5–10% of revenue", "90% of revenue", "Zero", "Equal to rent always"],
            0,
            "A common starting range.",
          ),
        ],
        calcLab(
          "A campaign cost TSh 300,000 and produced 60 sales. Each sale gives TSh 12,000 gross profit.",
          [
            { label: "Total gross profit from the campaign", answer: 720000, tol: 0, unit: "TSh" },
            { label: "ROI %", answer: 140, tol: 0.001, unit: "%" },
            { label: "Cost per sale", answer: 5000, tol: 0, unit: "TSh" },
          ],
          "60 × 12,000; (720,000 − 300,000) ÷ 300,000 × 100; 300,000 ÷ 60.",
        ),
      ),
      lesson(
        "dm-retention",
        "Customer retention and loyalty",
        8,
        "Keeping a customer is usually cheaper than finding a new one. Retention turns one-time buyers into regulars and promoters.",
        [
          UL(
            "Excellent first experience: fast, friendly, honest.",
            "Follow-up after purchase (tips, check-in).",
            "Loyalty offers: 10th service free, member discounts.",
            "Personal touches: names, birthdays, preferences.",
            "Referral rewards for bringing friends.",
            "Handling complaints quickly and fairly.",
          ),
          ...deep({
            about: [
              "Repeat customers spend more, trust more and recommend you. Even a small increase in repeat purchases can significantly raise profit because you don't pay to acquire them again.",
              "Use your data: WhatsApp labels, a simple customer sheet (name, phone, last purchase, product), and reminders. A battery shop can message customers after 12 months; a salon after 4 weeks.",
              'Net Promoter Score (NPS) asks "How likely are you to recommend us (0–10)?" Promoters (9–10) minus detractors (0–6) gives a simple loyalty measure. Contact detractors to fix problems.',
            ],
            steps: [
              "Create a simple customer list with purchases.",
              "Send a thank-you message after each sale.",
              "Set a reminder message for the next likely purchase.",
              "Launch a simple loyalty or referral offer.",
              "Ask for NPS or feedback monthly.",
            ],
            example:
              'A laptop repair shop texts each customer 3 days after repair: "Is everything working well?" and offers 10% off cleaning in 6 months. 30% of customers return, and many bring friends with a referral voucher.',
            mistakes: [
              "Forgetting customers after payment.",
              "Loyalty programmes too complicated to understand.",
              "Ignoring complaints.",
            ],
            practice: [
              "Write an after-sales follow-up message.",
              "Design a simple loyalty offer.",
              "Calculate NPS from sample scores.",
            ],
          }),
        ],
        [
          Q(
            "Why focus on retention?",
            [
              "It's cheaper and repeat customers spend more",
              "It's required by law",
              "New customers are bad",
              "It replaces products",
            ],
            0,
            "Retention drives profit.",
          ),
          Q(
            "NPS = …",
            ["% promoters − % detractors", "Likes ÷ followers", "Price ÷ cost", "Visitors × 10"],
            0,
            "Net Promoter Score.",
          ),
          Q(
            "A good after-sales action is…",
            [
              "Checking satisfaction a few days later",
              "Blocking the customer",
              "Raising prices",
              "Doing nothing",
            ],
            0,
            "Shows care and catches problems.",
          ),
        ],
        calcLab(
          "Survey of 50 customers: 30 scored 9–10, 12 scored 7–8, 8 scored 0–6.",
          [
            { label: "% promoters", answer: 60, tol: 0.001, unit: "%" },
            { label: "% detractors", answer: 16, tol: 0.001, unit: "%" },
            { label: "NPS", answer: 44, tol: 0.001, unit: "" },
          ],
          "30 ÷ 50; 8 ÷ 50; 60 − 16.",
        ),
      ),
      lesson(
        "dm-ai",
        "Using AI tools in marketing",
        8,
        "AI tools (ChatGPT, Claude, Gemini, Canva Magic, CapCut AI) help draft captions, ideas, images and translations faster. You stay responsible for accuracy and voice.",
        [
          UL(
            "Idea generation: 20 post ideas for a persona.",
            "First drafts: captions, emails, ad variations.",
            "Translation and tone changes (English ↔ Swahili).",
            "Image editing and background removal.",
            "Summarising customer reviews and comments.",
          ),
          ...deep({
            about: [
              'Good prompts give context: who you are, the customer, the goal, the format, tone, length and examples. "Write 5 Instagram captions in friendly Swahili-English for students in Dar, promoting a TSh 35,000 power bank, max 60 words, each ending with a WhatsApp CTA."',
              "Always edit AI output: check prices, facts, names and cultural fit; remove generic phrases; add real details and photos. Customers notice generic, robotic content.",
              "Respect privacy and rights: don't paste customers' private data into public AI tools, don't create fake reviews or impersonate people, and don't generate images that copy brands or celebrities.",
            ],
            steps: [
              "Write a prompt with context, goal, format and tone.",
              "Ask for several options.",
              "Pick the best and edit with real details.",
              "Check facts and prices.",
              "Keep a library of prompts that worked.",
            ],
            example:
              "A shop owner asks an AI tool for 10 TikTok hook ideas for phone screen protectors. She picks 3, films them with real customers, and writes the captions herself using two AI suggestions as starting points. Production time halves.",
            mistakes: [
              "Publishing AI text without checking.",
              "Creating fake testimonials.",
              "Vague prompts that produce generic content.",
            ],
            practice: [
              "Write a detailed prompt for 5 captions.",
              "Compare outputs from a vague and a detailed prompt.",
              "Save 3 prompts that worked in a note.",
            ],
          }),
        ],
        [
          Q(
            "What makes a better AI prompt?",
            ["Context, goal, format, tone and length", "One word", "Only emojis", "No details"],
            0,
            "Specific prompts give useful output.",
          ),
          Q(
            "Which AI use is unethical?",
            [
              "Generating fake customer reviews",
              "Drafting a caption",
              "Translating a post",
              "Brainstorming ideas",
            ],
            0,
            "Fake reviews deceive customers.",
          ),
          Q(
            "After getting AI text you should…",
            ["Edit and check facts", "Post immediately", "Delete your account", "Copy competitors"],
            0,
            "You're responsible for accuracy.",
          ),
        ],
        writeLab(
          "Write a detailed AI prompt (40+ words) asking for Instagram captions. Include the audience, product, price, tone, length limit and the number of options.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            {
              type: "any",
              words: ["students", "customers", "audience", "for "],
              label: "States the audience",
            },
            {
              type: "count",
              pattern: "\\d+",
              min: 2,
              label: "Includes numbers (price, length or options)",
            },
            {
              type: "any",
              words: ["tone", "friendly", "formal", "funny", "professional"],
              label: "Specifies the tone",
            },
            {
              type: "any",
              words: ["words", "characters", "max", "short"],
              label: "Sets a length limit",
            },
          ],
          "Who you are + who it's for + what + tone + length + how many options.",
          {
            rows: 5,
            example:
              "You are a social media marketer for an electronics shop in Dar es Salaam. Write 5 Instagram captions for university students promoting a 10,000 mAh power bank at TSh 35,000. Use a friendly Swahili-English tone, max 60 words each, include one emoji, and end each with 'WhatsApp 0676 100 171'.",
          },
        ),
      ),
      lesson(
        "dm-ethics",
        "Ethics, privacy and advertising rules",
        8,
        "Honest marketing builds long-term trust. Misleading claims, spam and misuse of personal data damage reputation and can break laws and platform rules.",
        [
          UL(
            "Truthful claims you can prove.",
            "Clear prices and conditions (no hidden fees).",
            "Permission for emails/SMS and an easy opt-out.",
            "Disclose paid partnerships.",
            "Protect customer data (phone numbers, IDs).",
            "Respect copyright: music, images, logos.",
          ),
          ...deep({
            about: [
              "Tanzania's Personal Data Protection Act (2022) sets rules for collecting and using personal data: collect only what you need, explain why, keep it secure and don't share it without consent. Platforms like Meta also have advertising policies (e.g. restricted products, no misleading claims).",
              "Misleading practices include fake discounts (inflating the old price), fake reviews, bait-and-switch (advertising an item you don't have), and hiding important terms. They may bring short-term sales but create complaints and lost trust.",
              "Sensitive categories (health, finance, children) need extra care. Don't promise cures, guaranteed profits or target children with inappropriate products.",
            ],
            steps: [
              "Check every claim: can you prove it?",
              "Show prices and key conditions clearly.",
              "Collect contact data with consent and a reason.",
              "Store customer data securely; limit access.",
              "Label paid content and use licensed media.",
            ],
            example:
              'A shop advertises "80% OFF" on phones by inflating the original price. Customers compare online, expose it in comments, and the post goes viral for the wrong reason. A competitor with honest pricing and clear warranty gains the trust instead.',
            mistakes: [
              "Fake before-prices or fake scarcity.",
              "Adding people to broadcast lists without permission.",
              "Sharing customer screenshots with phone numbers visible.",
            ],
            practice: [
              "Review your last 5 ads for unprovable claims.",
              "Write a short privacy note for your sign-up form.",
              "Blur personal data in a testimonial screenshot.",
            ],
          }),
        ],
        [
          Q(
            "Which practice is misleading?",
            [
              "Inflating the old price to fake a discount",
              "Showing real customer reviews",
              "Clear warranty terms",
              "Disclosing #ad",
            ],
            0,
            "Fake discounts deceive buyers.",
          ),
          Q(
            "Personal data should be…",
            [
              "Collected with consent and kept secure",
              "Shared freely",
              "Sold to others",
              "Posted publicly",
            ],
            0,
            "Data protection principles.",
          ),
          Q(
            "Influencer posts you paid for should be…",
            ["Disclosed as paid", "Hidden", "Anonymous", "Deleted"],
            0,
            "Transparency is required.",
          ),
        ],
        matchLab(
          "Ethical or not?",
          ["Ethical", "Not ethical"],
          [
            ["Showing the full price including delivery", "Ethical"],
            ['"Only 2 left!" when you have 200', "Not ethical"],
            ["Asking permission before adding someone to a broadcast", "Ethical"],
            ["Posting a customer's chat with their number visible", "Not ethical"],
            ["Labelling a sponsored review as an ad", "Ethical"],
            ["Writing fake 5-star reviews from friends", "Not ethical"],
          ],
          "Honesty, consent and transparency.",
        ),
      ),
      lesson(
        "dm-strategy",
        "Your digital marketing strategy on one page",
        10,
        "Bring everything together: a one-page plan you can follow and review every month.",
        [
          TABLE(
            ["Section", "Example"],
            ["Goal", "60 new customers/month by June"],
            ["Persona", "Students in Dar, 18–25, Instagram + WhatsApp"],
            ["Value proposition", "Same-day repairs, 30-day warranty"],
            ["Channels", "Instagram, WhatsApp, Google Business Profile"],
            ["Content pillars", "Tips, repairs, reviews, offers"],
            ["Budget", "TSh 300,000/month (ads 60%, content 40%)"],
            ["Metrics", "Messages, sales, CAC, repeat rate"],
          ),
          ...deep({
            about: [
              "Strategy is choosing what to do and what not to do. A one-page plan forces clarity: one main goal, a few channels, a clear message and a budget. It also makes it easy to brief a team member or freelancer.",
              "Review monthly: compare results with the goal, keep what works, cut what doesn't, and test one new idea. Marketing improves through small, measured experiments.",
              "Your strategy should fit your capacity. A one-person business can't run five platforms well. It's better to excel at two channels than be average on five.",
            ],
            steps: [
              "Write the goal and persona.",
              "Write the value proposition.",
              "Choose 2–3 channels and pillars.",
              "Set budget and calendar.",
              "Choose 3–5 metrics.",
              "Schedule a monthly review.",
            ],
            example:
              "A student freelancer selling phone accessories writes a one-page plan: goal 30 sales/month; Instagram reels + WhatsApp status; TSh 50,000/month ads; pillars tips/products/reviews. After three months of reviews and tweaks, she reaches 45 sales/month.",
            mistakes: [
              "Plans so long nobody reads them.",
              "No review date.",
              "Choosing channels by trend, not by persona.",
            ],
            practice: [
              "Write your one-page strategy.",
              "Share it with someone and ask what's unclear.",
              "Put a monthly review in your calendar.",
            ],
          }),
        ],
        [
          Q(
            "Strategy means…",
            [
              "Choosing what to do and not do",
              "Doing everything",
              "Copying competitors",
              "Only ads",
            ],
            0,
            "Focus is the core of strategy.",
          ),
          Q(
            "How often should you review the plan?",
            ["Monthly", "Never", "Every 5 years", "Hourly"],
            0,
            "Regular reviews keep it relevant.",
          ),
          Q(
            "For a one-person business it's better to…",
            [
              "Excel on 2 channels",
              "Be on 6 channels badly",
              "Use no channels",
              "Only use billboards",
            ],
            0,
            "Match strategy to capacity.",
          ),
        ],
        writeLab(
          "Write a one-paragraph strategy summary (50–120 words) that includes a numeric goal, a persona, at least two channels and a monthly budget.",
          [
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 120, label: "No more than 120 words" },
            { type: "count", pattern: "\\d+", min: 2, label: "Includes a numeric goal and budget" },
            {
              type: "count",
              pattern: "instagram|whatsapp|tiktok|facebook|google|email|linkedin|youtube",
              min: 2,
              label: "Names at least two channels",
            },
            {
              type: "any",
              words: [
                "student",
                "customers aged",
                "women",
                "men",
                "owners",
                "parents",
                "persona",
                "aged",
              ],
              label: "Describes the target customer",
            },
          ],
          "Goal → who → message → channels → budget → how you'll measure.",
          {
            rows: 6,
            example:
              "Goal: 40 new repair customers per month by March. Target: university students aged 18–25 in Dar who rely on their phones and use Instagram and WhatsApp. Message: same-day screen repairs with 30-day warranty. Channels: Instagram reels 3×/week, WhatsApp status daily, Google Business Profile weekly posts. Budget: TSh 200,000/month (TSh 120,000 Messages ads, TSh 80,000 content). Metrics: WhatsApp chats, sales, cost per customer and repeat rate, reviewed monthly.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A local phone shop wants more walk-in customers from people searching on Google Maps. First priority?",
      [
        "Complete and verify Google Business Profile and collect reviews",
        "Run nationwide TikTok ads",
        "Buy followers",
        "Start a podcast",
      ],
      0,
      "Local search drives walk-ins.",
    ),
    Q(
      "An ad has many clicks but almost no sales. Where do you look first?",
      [
        "The landing page/WhatsApp follow-up (conversion)",
        "The logo colour",
        "The number of hashtags",
        "The font of the ad",
      ],
      0,
      "Clicks without sales point to conversion problems.",
    ),
    Q(
      "A product earns TSh 10,000 gross profit and customers buy once. Ads cost TSh 14,000 per customer. What should you do?",
      [
        "Stop or fix the campaign; it loses money",
        "Increase budget",
        "Keep it as it is",
        "Lower prices further",
      ],
      0,
      "CAC above profit per customer loses money unless they repeat.",
    ),
    Q(
      "Which goal is SMART?",
      [
        "Get 50 WhatsApp orders from Arusha students by 30 March",
        "Be popular online",
        "Post more",
        "Get more likes",
      ],
      0,
      "Specific, measurable, time-bound.",
    ),
    Q(
      "Your carousel tips get many saves, and buyers mention them weeks later. This shows…",
      [
        "Content marketing builds trust before purchase",
        "Saves are useless",
        "You should stop posting tips",
        "Ads are better always",
      ],
      0,
      "Value content nurtures buyers.",
    ),
    Q(
      "A micro-influencer (8% engagement) vs a celebrity (0.5%) for a niche gadget launch. Better first choice?",
      [
        "The micro-influencer with a tracked code",
        "The celebrity only",
        "Neither",
        "Buy followers",
      ],
      0,
      "Fit and engagement drive niche sales.",
    ),
    Q(
      "A customer complains publicly about late delivery. Best response?",
      [
        "Reply politely, apologise, fix it and follow up privately",
        "Delete the comment",
        "Argue publicly",
        "Ignore it",
      ],
      0,
      "Professional handling protects reputation.",
    ),
    Q(
      "1,200 visitors, 36 sign-ups. You redesign and get 60 sign-ups from 1,200 visitors. Conversion improved from…",
      ["3% to 5%", "36% to 60%", "1% to 2%", "No change"],
      0,
      "36 ÷ 1,200 = 3%; 60 ÷ 1,200 = 5%.",
    ),
    Q(
      "You want to know which Instagram post brought website visitors.",
      ["Use UTM-tagged links", "Guess by date", "Count likes", "Ask Google"],
      0,
      "UTMs attribute traffic.",
    ),
    Q(
      "Which practice could break data-protection rules?",
      [
        "Adding customers to broadcasts and sharing their numbers without consent",
        "Asking permission for emails",
        "Securing a customer list",
        "Offering opt-out",
      ],
      0,
      "Consent and security are required.",
    ),
    Q(
      "Best use of a small ad budget (TSh 50,000)?",
      [
        "Test 2 versions with a clear objective for a local audience",
        "Spend all on one random boost",
        "Target all of Africa",
        "Skip ads and buy followers",
      ],
      0,
      "Focused tests reduce waste.",
    ),
    Q(
      'An AI tool wrote a caption claiming "100% waterproof" for a splash-resistant speaker.',
      [
        "Correct it before posting; you're responsible",
        "Post it; AI wrote it",
        "Add more emojis",
        "Translate it",
      ],
      0,
      "Check AI output for accuracy.",
    ),
  ],
};
