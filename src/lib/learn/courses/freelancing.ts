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
  slug: "introduction-to-freelancing",
  app: "freelancing",
  title: E("Introduction to Freelancing"),
  tagline: E(
    "Earn from your skills online and locally: choosing a service, building a portfolio, profiles on Upwork and Fiverr, proposals, pricing, contracts, getting paid in Tanzania, delivering great work and growing a freelance business.",
  ),
  chapters: [
    chapter("Getting started", "beginner", [
      lesson(
        "fl-what",
        "What freelancing is",
        8,
        "A freelancer sells skills to clients project by project instead of working for one employer. You choose clients, prices and working hours, and you carry the responsibility for finding work.",
        [
          TABLE(
            ["", "Employment", "Freelancing"],
            ["Income", "Fixed salary", "Variable, depends on clients"],
            ["Schedule", "Set by employer", "You decide (within deadlines)"],
            ["Benefits", "Leave, pension, insurance", "You arrange your own"],
            ["Clients", "One employer", "Many clients"],
            ["Growth", "Promotion", "Higher rates, more clients, team"],
          ),
          ...deep({
            about: [
              "Popular freelance services include graphic design, social media management, video editing, web and app development, data entry and analysis, writing and translation (including Swahili–English), virtual assistance, photography, electronics repair and IoT prototyping.",
              "Freelancing can be local (businesses in Dar, Arusha, Mwanza), remote for international clients via platforms (Upwork, Fiverr, Freelancer, Toptal) or through direct networking (LinkedIn, referrals). Many Tanzanian freelancers mix local and international work.",
              "Freelancing is a business: you are responsible for marketing, sales, delivery, invoicing, saving for quiet months, and taxes. Treating it professionally from day one is what separates part-time hustlers from sustainable freelancers.",
            ],
            steps: [
              "List the skills you can sell now.",
              "Choose one service to start.",
              "Identify who needs it (local and online).",
              "Prepare 3 portfolio samples.",
              "Get your first client, even small.",
            ],
            example:
              "A DIT student who edits videos for her church starts offering Reels editing to small businesses for TSh 30,000 per video. After 3 months she has 6 regular clients and earns more than many entry-level salaries, while studying.",
            mistakes: [
              'Offering "I can do anything".',
              'Waiting until you\'re "perfect" to start.',
              "Ignoring the business side (contracts, savings).",
            ],
            practice: [
              "Write 5 skills you can sell.",
              "Choose one service and its ideal client.",
              "Find 3 freelancers in your field and study their profiles.",
            ],
          }),
        ],
        [
          Q(
            "A key difference of freelancing vs employment?",
            [
              "Income varies and you find your own clients",
              "Guaranteed salary",
              "No deadlines",
              "No responsibilities",
            ],
            0,
            "You run a small business.",
          ),
          Q(
            "Which is a freelance service?",
            [
              "Social media management for a bakery",
              "Full-time bank cashier",
              "Government clerk",
              "School headteacher",
            ],
            0,
            "Project-based service.",
          ),
          Q(
            "Best way to start?",
            [
              "Pick one service and get a first small client",
              "Wait for perfect skills",
              "Offer everything",
              "Buy expensive equipment first",
            ],
            0,
            "Focus and start.",
          ),
        ],
        matchLab(
          "Freelancing or employment?",
          ["Freelancing", "Employment"],
          [
            ["Designing logos for 5 different clients this month", "Freelancing"],
            ["Monthly salary with paid leave", "Employment"],
            ["Charging per video edited", "Freelancing"],
            ["Employer sets your 8–5 schedule", "Employment"],
            ["Finding clients on Upwork", "Freelancing"],
            ["Pension contributions deducted by HR", "Employment"],
          ],
          "Projects and many clients = freelancing.",
        ),
      ),
      lesson(
        "fl-niche",
        "Choosing your service and niche",
        9,
        "A niche is a specific service for a specific type of client. Specialists are easier to find, trust and pay well.",
        [
          UL(
            "Skill: what you do well (or can learn fast).",
            "Market: who pays for it and how much.",
            "Interest: what you enjoy doing repeatedly.",
            "Proof: samples you can show.",
            'Niche statement: "I help [client] get [result] with [service]".',
          ),
          ...deep({
            about: [
              'Compare "I\'m a graphic designer" with "I design menus and social posts for restaurants in Dar". The second tells restaurants you understand them, and it\'s easier to market and to charge more.',
              "Research demand: search platforms (Upwork/Fiverr) for your service, note the number of jobs, budgets and competition. Locally, ask businesses what they struggle with and what they'd pay to solve.",
              "You can widen later. Start narrow to build a portfolio and reputation, then add related services (e.g. menus → full restaurant branding → social media).",
            ],
            steps: [
              "List skills, interests and markets.",
              "Research demand and rates.",
              "Pick one service and client type.",
              "Write your niche statement.",
              "Test it with 5 potential clients.",
            ],
            example:
              'An electronics student chooses "Arduino and ESP32 prototypes for university final-year projects". Students and lecturers immediately understand the offer; referrals spread through campuses.',
            mistakes: [
              'Too broad ("IT services").',
              "Choosing only by what pays, ignoring skill.",
              "Never testing with real clients.",
            ],
            practice: [
              "Write 3 possible niche statements.",
              "Search one platform for each and note demand.",
              "Ask 3 potential clients for feedback.",
            ],
          }),
        ],
        [
          Q(
            "A niche is…",
            [
              "A specific service for a specific client type",
              "Any service for anyone",
              "A website",
              "A payment method",
            ],
            0,
            "Specialisation.",
          ),
          Q(
            "Why choose a niche?",
            [
              "Easier to market and charge more",
              "It limits income forever",
              "Platforms require it",
              "No reason",
            ],
            0,
            "Clear positioning.",
          ),
          Q(
            "Best niche statement?",
            [
              "I help restaurants in Dar get more orders with Instagram content",
              "I do everything",
              "Graphic designer",
              "IT",
            ],
            0,
            "Client + result + service.",
          ),
        ],
        writeLab(
          "Write your niche statement (max 140 characters) using: I help [client] get [result] with [service].",
          [
            { type: "maxChars", n: 140, label: "140 characters or fewer" },
            { type: "all", words: ["help"], label: 'Uses "help" (client-focused)' },
            { type: "any", words: ["with", "through", "using", "by"], label: "Names the service" },
            {
              type: "none",
              words: ["anything", "everything", "all services"],
              label: 'Not "anything/everything"',
            },
          ],
          "Be specific about who and what result.",
          {
            rows: 2,
            example:
              "I help small restaurants in Dar get more weekday orders with Instagram reels and menu design.",
          },
        ),
      ),
      lesson(
        "fl-first-client",
        "Landing your first client",
        9,
        "The first client is the hardest. A small, well-delivered project gives you a testimonial, confidence and referrals.",
        [
          UL(
            "Start with your network: family businesses, lecturers, clubs, churches.",
            "Offer a clearly defined pilot project.",
            "A discount is fine, but put it in writing with an end date.",
            "Over-communicate and deliver early.",
            "Ask for a testimonial and referrals afterwards.",
          ),
          ...deep({
            about: [
              "A pilot is a small, low-risk version of your service: 3 reels instead of 12, a one-page site instead of ten pages. It lets a hesitant client try you without a big commitment.",
              'Discounting is acceptable for first projects, but be clear: "Introductory price TSh 100,000 (normal price TSh 160,000) for the first project." This anchors your real price for later.',
              "Working completely free can attract clients who never pay later. If you do free work for a portfolio, limit it (one project), get a written testimonial in return, and choose clients who can refer you.",
            ],
            steps: [
              "List 20 people/businesses in your network.",
              "Design a pilot offer with clear scope.",
              "Message 5 people per day.",
              "Deliver the pilot excellently and early.",
              "Ask for a testimonial and two referrals.",
            ],
            example:
              "A new web developer offers her uncle's hardware shop a one-page website for an introductory TSh 150,000 (normal TSh 300,000). She delivers in 5 days with a WhatsApp order button. The uncle recommends her to two other shop owners, who pay full price.",
            mistakes: [
              "Waiting for perfect skills.",
              "Unlimited free work.",
              "Unclear pilot scope.",
            ],
            practice: [
              "Write a pilot offer with normal and introductory price.",
              "List 20 network contacts.",
              "Write a testimonial request message.",
            ],
          }),
        ],
        [
          Q(
            "A pilot project is…",
            [
              "A small, low-risk first version of your service",
              "A free unlimited project",
              "An airline job",
              "A long retainer",
            ],
            0,
            "Easy first yes.",
          ),
          Q(
            "When discounting, you should…",
            [
              "State the normal price and that it's introductory",
              "Hide the normal price",
              "Discount forever",
              "Never discount",
            ],
            0,
            "Anchors future pricing.",
          ),
          Q(
            "After the first project ask for…",
            ["A testimonial and referrals", "Nothing", "A bigger discount", "Their password"],
            0,
            "Fuel for the next client.",
          ),
        ],
        writeLab(
          "Write a pilot offer message (40–100 words) to a small business. Include the pilot scope, introductory price with the normal price, and a deadline.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            { type: "count", pattern: "\\d", min: 2, label: "Includes prices/numbers" },
            {
              type: "any",
              words: ["normal", "usual", "regular", "instead of"],
              label: "Mentions the normal price",
            },
            { type: "any", words: ["days", "week", "by "], label: "Gives a delivery time" },
          ],
          "Scope → introductory vs normal price → delivery time → question.",
          {
            rows: 5,
            example:
              "Hello Mr. Ally, I'd like to help your shop get more WhatsApp orders. As a pilot, I'll create 3 short product reels and a simple price-list post for an introductory TSh 60,000 (normal price TSh 100,000). I can deliver within 5 days after receiving the products to film. Would you like to start this week?",
          },
        ),
      ),
      lesson(
        "fl-skills",
        "Skills, tools and equipment",
        8,
        "Freelancers need professional skills, reliable tools and a workspace that lets them deliver on time.",
        [
          TABLE(
            ["Need", "Examples"],
            ["Device", "Laptop (preferred), smartphone"],
            ["Internet", "Reliable data bundles + backup (second network or Wi-Fi)"],
            ["Power", "Power bank, UPS or small solar for outages"],
            ["Software", "Canva, CapCut, VS Code, Google Workspace, Office"],
            ["Communication", "Gmail, WhatsApp Business, Zoom/Meet"],
            ["Organisation", "Google Calendar, Trello/Notion, Drive"],
          ),
          ...deep({
            about: [
              "Soft skills matter as much as technical skills: clear communication, meeting deadlines, asking good questions, handling feedback and being honest when problems arise. Many clients rehire freelancers because they are easy to work with.",
              "Plan for Tanzanian realities: power cuts and network outages. Keep a backup internet option, charge devices overnight, save work to the cloud, and tell clients about delays early.",
              "Keep learning: free courses (YouTube, Coursera audits, Google, Meta Blueprint, freeCodeCamp) and practice projects. Your skill level determines your rates.",
            ],
            steps: [
              "List the tools your service needs.",
              "Set up backup internet and power.",
              "Organise cloud folders for clients.",
              "Learn one new skill per month.",
              "Practise communication: summarise every client call in writing.",
            ],
            example:
              "A freelance web developer keeps a 4G router with a different network as backup and a small UPS. During a 6-hour outage, he continues working and delivers on time, impressing an international client.",
            mistakes: [
              "No backup for internet or power.",
              "Working only from local files (no cloud).",
              "Ignoring soft skills.",
            ],
            practice: [
              "Write your tool list and missing items.",
              "Set up cloud backup for current projects.",
              "Pick a free course to start this week.",
            ],
          }),
        ],
        [
          Q(
            "Why have backup internet and power?",
            [
              "Outages can cause missed deadlines",
              "For decoration",
              "To spend more",
              "Clients require two laptops",
            ],
            0,
            "Reliability.",
          ),
          Q(
            "Which soft skill helps you get rehired?",
            [
              "Clear communication and meeting deadlines",
              "Ignoring messages",
              "Changing prices often",
              "Arguing",
            ],
            0,
            "Clients value reliability.",
          ),
          Q(
            "Where should client files be saved?",
            [
              "Cloud folders with backups",
              "Only on a flash disk",
              "On the desktop only",
              "Nowhere",
            ],
            0,
            "Avoid loss.",
          ),
        ],
        orderLab(
          "Order the steps to prepare your freelance workspace.",
          [
            "List tools your service needs",
            "Set up reliable internet and a backup",
            "Arrange power backup (UPS/power bank)",
            "Create organised cloud folders",
            "Set up professional email and WhatsApp Business",
            "Schedule weekly learning time",
          ],
          "Tools → connectivity → power → files → communication → growth.",
        ),
      ),
      lesson(
        "fl-portfolio",
        "Building a portfolio",
        10,
        "Clients hire from proof. A portfolio shows your best work, the problems you solved and the results.",
        [
          UL(
            "6–10 best samples in your niche.",
            "Short case studies: problem → solution → result.",
            "Mock-ups showing work in real context.",
            "Testimonials with names (with permission).",
            "Easy to view on a phone: Behance, Google Drive PDF, GitHub, website.",
          ),
          ...deep({
            about: [
              "No clients yet? Create self-initiated projects: redesign a local brand (labelled as concept), build a demo website for a fictional business, edit a sample reel, or do a discounted project for a real small business with clear terms.",
              'Show your thinking: a short explanation of the goal, your approach and the result makes you look like a professional, not just a tool operator. Numbers help: "reduced page load from 6 s to 2 s", "increased DMs by 80%".',
              "Tailor the portfolio to the job: when applying, send the 3 most relevant samples rather than everything.",
            ],
            steps: [
              "Collect your best work.",
              "Create 2–3 concept projects if needed.",
              "Write a 3–5 line case study for each.",
              "Publish on a platform suited to your field.",
              "Ask past clients for testimonials.",
            ],
            example:
              "A beginner designer creates 3 concept rebrands for local shops, clearly labelled as concepts, plus one real project for her aunt's salon. Her Behance link wins her first two paid clients within a month.",
            mistakes: [
              "Including weak or unrelated work.",
              "No context or results.",
              "Presenting concept work as real clients.",
            ],
            practice: [
              "Select your top 6 samples.",
              "Write one case study.",
              "Publish a portfolio link.",
            ],
          }),
        ],
        [
          Q(
            "No clients yet? You can…",
            [
              "Create labelled concept projects",
              "Copy others' work",
              "Wait for years",
              "Invent fake clients",
            ],
            0,
            "Honest self-initiated work.",
          ),
          Q(
            "A good case study includes…",
            ["Problem, solution and result", "Only images", "Your life story", "Prices only"],
            0,
            "Shows value.",
          ),
          Q(
            "When applying to a job, send…",
            [
              "The 3 most relevant samples",
              "Everything you've ever made",
              "Nothing",
              "Unrelated work",
            ],
            0,
            "Relevance wins.",
          ),
        ],
        writeLab(
          "Write a short portfolio case study (50–110 words): client type, problem, what you did, and a result with a number.",
          [
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 110, label: "No more than 110 words" },
            {
              type: "any",
              words: ["problem", "challenge", "needed", "struggled"],
              label: "States the problem",
            },
            {
              type: "any",
              words: ["i ", "designed", "built", "created", "edited", "wrote", "set up"],
              label: "Explains what you did",
            },
            { type: "count", pattern: "\\d+", min: 1, label: "Includes a measurable result" },
          ],
          "Client → problem → action → result (number).",
          {
            rows: 6,
            example:
              "Client: a small bakery in Sinza. Problem: few orders outside weekends and an outdated menu. I designed a new menu and 12 Instagram posts, and set up a WhatsApp order link. Result: weekday orders increased by 40% in the first month and the owner now orders 8 posts every month.",
          },
        ),
      ),
      lesson(
        "fl-platforms",
        "Freelance platforms: Upwork, Fiverr and others",
        10,
        "Platforms connect freelancers with clients worldwide and handle contracts and payments, in exchange for fees.",
        [
          TABLE(
            ["Platform", "How it works", "Notes"],
            [
              "Upwork",
              "Clients post jobs; you send proposals (uses Connects)",
              "Profile approval can take time; strong for long-term clients",
            ],
            [
              "Fiverr",
              'You create "gigs" (packages); buyers order',
              "Good for clear, productised services",
            ],
            ["Freelancer.com", "Bidding on projects", "Very competitive"],
            [
              "LinkedIn",
              "Networking, ProFinder in some regions",
              "Great for B2B and professional services",
            ],
            ["Local", "WhatsApp groups, Facebook groups, referrals", "Often fastest first clients"],
          ),
          ...deep({
            about: [
              "Platform fees reduce earnings: typically a percentage of each payment (check each platform's current fee page). Withdrawal methods and fees also matter; some offer bank transfer, Payoneer or other options available in Tanzania.",
              "Verification requires accurate identity information. Never create accounts with fake names or someone else's identity; accounts get banned and earnings lost.",
              'Avoid scams: clients asking you to pay to get a job, moving payment off-platform before a contract, sending suspicious files, or "test tasks" that are actually unpaid full projects. Keep communication and payments on the platform until you have an established relationship.',
            ],
            steps: [
              "Choose one platform suited to your service.",
              "Read its terms and current fees.",
              "Create a complete, honest profile.",
              "Apply to small, well-matched jobs first.",
              "Deliver excellently to earn reviews.",
            ],
            example:
              'A Swahili–English translator creates a Fiverr gig "Professional Swahili translation, 500 words in 24 hours" with three packages. After five 5-star reviews, orders grow steadily and she raises prices by 30%.',
            mistakes: [
              "Fake identity or misleading profiles.",
              "Taking payments off-platform too early.",
              "Applying to every job with the same copy-paste proposal.",
            ],
            practice: [
              "Compare fees and withdrawal options of 2 platforms.",
              "Write a gig title and 3 packages.",
              "List 5 scam warning signs.",
            ],
          }),
        ],
        [
          Q(
            "On Fiverr, freelancers mainly…",
            [
              "Create gigs that buyers order",
              "Bid on government tenders",
              "Wait for salaries",
              "Sell physical goods",
            ],
            0,
            "Productised services.",
          ),
          Q(
            "Which is a scam warning sign?",
            [
              "Client asks you to pay to get the job",
              "Clear job description",
              "Payment through the platform",
              "Reasonable deadline",
            ],
            0,
            "Legit clients pay you.",
          ),
          Q(
            "Why keep payments on-platform early on?",
            [
              "Protection against non-payment",
              "Higher fees are good",
              "It's faster always",
              "No reason",
            ],
            0,
            "Escrow and dispute support.",
          ),
        ],
        matchLab(
          "Safe or scam?",
          ["Safe", "Scam warning"],
          [
            ["Client pays into milestone escrow on the platform", "Safe"],
            ['"Pay TSh 50,000 registration to receive the project"', "Scam warning"],
            ["Clear brief with budget and deadline", "Safe"],
            ['"Download this .exe to see the brief"', "Scam warning"],
            ["Small paid test task with agreed price", "Safe"],
            ['"Do the whole website free as a test"', "Scam warning"],
          ],
          "Legitimate clients pay you and share normal documents.",
        ),
      ),
      lesson(
        "fl-profile",
        "Writing a strong freelancer profile",
        9,
        "Your profile is your sales page: photo, title, overview, skills, portfolio and reviews. It should speak to your ideal client.",
        [
          UL(
            "Professional, friendly photo (clear face, good light).",
            'Specific title: "Shopify & WordPress Developer for Small Businesses".',
            "Overview: client problem → how you solve it → proof → CTA.",
            "Relevant skills and tools.",
            "Portfolio items with descriptions.",
            "Rates, availability and response time.",
          ),
          ...deep({
            about: [
              'The first two lines of the overview appear in search results. Start with the client\'s need, not your biography: "Need a fast website that brings enquiries?" beats "My name is Juma and I was born in…".',
              'Use keywords clients search for ("WordPress", "logo design", "Swahili translation", "Arduino") naturally in the title and overview.',
              "Honesty builds long-term success: list only skills you have, and describe experience truthfully. Overpromising leads to bad reviews.",
            ],
            steps: [
              "Take a clear profile photo.",
              "Write a specific title with keywords.",
              "Write the overview using the formula.",
              "Add 3–6 portfolio items.",
              "Set clear rates and availability.",
            ],
            example:
              'Before: "Hard-working graphic designer." After: "Restaurant menus & social media designs that increase orders | 5+ years Canva & Illustrator". The new title attracts more relevant invitations.',
            mistakes: [
              "Generic titles.",
              "Overviews about yourself instead of the client.",
              "Low-quality photos.",
            ],
            practice: [
              "Rewrite your profile title.",
              "Write the first two lines of your overview.",
              "Add keywords naturally.",
            ],
          }),
        ],
        [
          Q(
            "A strong overview starts with…",
            [
              "The client's problem or need",
              "Your birthplace",
              "Your hobbies",
              "Your school grades",
            ],
            0,
            "Client-focused.",
          ),
          Q(
            "Why add keywords?",
            ["Clients search with them", "To fill space", "To confuse algorithms", "Not needed"],
            0,
            "Discoverability.",
          ),
          Q(
            "Best profile photo?",
            [
              "Clear, friendly face in good light",
              "Group photo",
              "Cartoon",
              "Blurry selfie at night",
            ],
            0,
            "Trust.",
          ),
        ],
        writeLab(
          "Write the opening of a freelancer overview (40–100 words) for a web developer. Start with a client-focused question, mention one result or proof, and end with a call to action.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "count",
              pattern: "\\?",
              min: 1,
              label: "Starts with a client-focused question",
            },
            { type: "count", pattern: "\\d+", min: 1, label: "Includes proof with a number" },
            {
              type: "any",
              words: ["message me", "contact me", "invite me", "let's", "send me", "get in touch"],
              label: "Ends with a CTA",
            },
          ],
          "Question → what you do → proof → CTA.",
          {
            rows: 5,
            example:
              "Need a fast, mobile-friendly website that turns visitors into WhatsApp enquiries? I build WordPress and custom sites for small businesses and NGOs. In the last year I delivered 14 websites, cutting average load time from 6 to 2 seconds. Send me your idea and I'll reply with a free plan within 24 hours.",
          },
        ),
      ),
      lesson(
        "fl-finding",
        "Finding clients locally and online",
        9,
        "Clients come from many channels: referrals, social media, cold outreach, platforms, events and partnerships.",
        [
          UL(
            "Tell everyone what you do (friends, family, lecturers).",
            "Show work publicly (Instagram, LinkedIn, TikTok).",
            "Cold outreach: personalised messages to businesses that need you.",
            "Join communities: tech hubs, WhatsApp/Facebook groups, events.",
            "Partner with complementary freelancers (designer + developer).",
            "Ask happy clients for referrals.",
          ),
          ...deep({
            about: [
              "Referrals are often the best clients: they already trust you. Make it easy to refer you: a short description, portfolio link and a referral thank-you (discount or gift).",
              'Cold outreach works when personalised: mention something specific about the business, a problem you noticed, and a small idea. Generic "Do you need a website?" messages are ignored.',
              "Track your pipeline in a sheet: lead, source, contact date, status (contacted, replied, proposal, won, lost), value. Follow up politely after 3–5 days.",
            ],
            steps: [
              "List 20 potential clients in your niche.",
              "Research each briefly.",
              "Send 5 personalised messages per day.",
              "Track replies in a pipeline sheet.",
              "Follow up once after 3–5 days.",
            ],
            example:
              "A video editor notices a gym posts only static photos. She sends a message with a 15-second sample reel made from the gym's public photos and a short offer. The gym signs for 8 reels per month.",
            mistakes: ["Waiting for clients to find you.", "Copy-paste messages.", "No follow-up."],
            practice: [
              "Build a list of 20 leads.",
              "Write 3 personalised outreach messages.",
              "Create a pipeline tracking sheet.",
            ],
          }),
        ],
        [
          Q(
            "Best clients often come from…",
            ["Referrals", "Random spam", "Fake reviews", "Ignoring networks"],
            0,
            "Trust transfers.",
          ),
          Q(
            "Effective cold outreach is…",
            ["Personalised with a specific idea", "Generic copy-paste", "Daily spam", "Rude"],
            0,
            "Relevance gets replies.",
          ),
          Q(
            "When to follow up?",
            ["Once after 3–5 days", "Every hour", "Never", "After a year"],
            0,
            "Polite persistence.",
          ),
        ],
        writeLab(
          "Write a cold outreach message (50–120 words) to a local café whose Instagram has no reels. Mention something specific, offer one idea, and suggest a next step.",
          [
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 120, label: "No more than 120 words" },
            {
              type: "any",
              words: ["noticed", "saw", "i see", "nimeona"],
              label: "Mentions something specific you noticed",
            },
            { type: "any", words: ["reel", "video"], label: "Offers a relevant idea" },
            { type: "count", pattern: "\\?", min: 1, label: "Ends with a question/next step" },
          ],
          "Personal → observation → idea → small proof → question.",
          {
            rows: 6,
            example:
              "Hello Mama Neema, I noticed your café's Instagram has beautiful photos of the chapati and chai, but no reels yet. Short videos of fresh food being made get far more reach. I edit reels for small food businesses in Sinza and made a quick 10-second sample from your posts (attached). Would you be open to a 10-minute chat this week about 4 reels a month?",
          },
        ),
      ),
    ]),
    chapter("Winning and delivering work", "intermediate", [
      lesson(
        "fl-proposals",
        "Writing proposals that win",
        10,
        "A proposal shows the client you understand their problem and can solve it. Short, specific proposals win more than long generic ones.",
        [
          UL(
            "Open with their goal or problem (prove you read the brief).",
            "Explain your approach in 2–4 steps.",
            "Show relevant proof (1–3 samples, results).",
            "Give price, timeline and what's included.",
            "Ask a smart question or suggest a call.",
            "Professional sign-off.",
          ),
          ...deep({
            about: [
              'Clients scan dozens of proposals. The first two lines decide whether they read more. Avoid "Dear Sir/Madam, I am a hard-working…". Start with something specific: "Your goal is to launch the bakery site before December with online ordering…".',
              'Asking a thoughtful question ("Do you already have product photos, or should I include a shoot?") shows expertise and starts a conversation.',
              "Price clearly: fixed price with deliverables or an hourly estimate with a range. Unclear pricing creates doubt.",
            ],
            steps: [
              "Read the brief twice; note goals and requirements.",
              "Write a specific opening line.",
              "Outline your approach.",
              "Attach the most relevant samples.",
              "State price, timeline, revisions.",
              "End with a question or call invitation.",
            ],
            example:
              'Proposal opening: "You need 20 product photos edited with white backgrounds for your Shopify store by Friday. I\'ve edited 600+ product photos for online shops (samples below) and can deliver in 2 days." The client replies within an hour.',
            mistakes: [
              "Generic templates.",
              "Talking only about yourself.",
              "No price or timeline.",
            ],
            practice: [
              "Write a proposal for a real job post.",
              "Prepare 3 reusable proof snippets.",
              "Write 3 smart questions for common projects.",
            ],
          }),
        ],
        [
          Q(
            "A winning proposal opens with…",
            [
              "The client's goal or problem",
              "Your full biography",
              '"Dear Sir/Madam"',
              "Your price only",
            ],
            0,
            "Show you understood.",
          ),
          Q(
            "Why ask a question at the end?",
            [
              "Starts a conversation and shows expertise",
              "To delay",
              "Platforms require it",
              "To confuse the client",
            ],
            0,
            "Engagement.",
          ),
          Q(
            "Best length?",
            ["Short and specific", "As long as possible", "One word", "A full book"],
            0,
            "Respect the client's time.",
          ),
        ],
        writeLab(
          'Write a proposal (80–180 words) for: "Need a logo and 5 Instagram templates for a new juice bar in Arusha, budget USD 150, 1 week." Include their goal, approach, price, timeline and a question.',
          [
            { type: "minWords", n: 80, label: "At least 80 words" },
            { type: "maxWords", n: 180, label: "No more than 180 words" },
            {
              type: "any",
              words: ["juice", "arusha"],
              label: "Refers to the client's specific brief",
            },
            {
              type: "any",
              words: ["step", "first", "then", "1.", "approach"],
              label: "Explains your approach",
            },
            { type: "any", words: ["usd", "$", "tsh", "price"], label: "States the price" },
            {
              type: "any",
              words: ["days", "week", "deadline", "deliver"],
              label: "States the timeline",
            },
            { type: "count", pattern: "\\?", min: 1, label: "Asks a question" },
          ],
          "Their goal → your plan → proof → price/timeline → question.",
          {
            rows: 9,
            example:
              "Hi! You're opening a juice bar in Arusha and need a fresh logo plus 5 Instagram templates you can reuse for daily specials, within a week.\nMy approach:\n1. A short questionnaire about your style and customers.\n2. Three logo concepts in 2 days; you choose one and get 2 rounds of changes.\n3. Five Canva templates (menu, special of the day, new flavour, offer, quote) in your brand colours, editable by your team.\nI've designed brands for 6 food businesses (samples attached), including a café whose Instagram orders grew 40%.\nPrice: USD 150, delivered in 6 days, with source files.\nQuick question: do you prefer a playful tropical look or a clean, modern one?",
          },
        ),
      ),
      lesson(
        "fl-pricing",
        "Pricing your services",
        10,
        "Your price must cover your costs, time and profit, match the value to the client, and fit the market.",
        [
          TABLE(
            ["Model", "Best for", "Watch out"],
            ["Hourly", "Unclear scope, ongoing support", "Clients may feel uncertain about total"],
            ["Fixed project", "Clear deliverables", "Scope creep"],
            ["Packages", "Repeatable services (5 posts, 3 reels)", "Define limits clearly"],
            ["Retainer (monthly)", "Ongoing work", "Set hours/deliverables per month"],
            ["Value-based", "High-impact work", "Needs strong understanding of client value"],
          ),
          ...deep({
            about: [
              "Minimum rate = (monthly costs + savings goal) ÷ billable hours. Freelancers rarely bill all working hours: marketing, admin and learning take time. Assume 50–70% billable.",
              "International clients often pay more than local ones for the same work, but competition is global and platform fees apply. Local clients may pay less but offer quick referrals and no fees.",
              "Raise prices as demand grows: when you're fully booked, increase rates for new clients by 10–20%. Communicate changes to existing clients in advance.",
            ],
            steps: [
              "Calculate your minimum hourly rate.",
              "Estimate hours for typical projects.",
              "Create 3 packages (basic, standard, premium).",
              "Compare with market rates.",
              "Review prices every 3–6 months.",
            ],
            example:
              "A developer needs TSh 1,500,000/month and can bill 100 hours: minimum TSh 15,000/hour. A 5-page website takes about 40 hours → TSh 600,000 minimum; she prices it at TSh 750,000 with hosting setup and training included.",
            mistakes: [
              'Pricing far below costs to "get clients".',
              "No defined limits in packages.",
              "Never raising prices.",
            ],
            practice: [
              "Calculate your minimum rate.",
              "Price 3 packages for your service.",
              "Research 5 competitors' rates.",
            ],
          }),
        ],
        [
          Q(
            "Minimum hourly rate =",
            [
              "(Monthly costs + savings) ÷ billable hours",
              "Competitor price ÷ 2",
              "Random number",
              "Hours × 10",
            ],
            0,
            "Covers your needs.",
          ),
          Q(
            "Why use packages?",
            [
              "Clear choices and easier sales",
              "To hide prices",
              "To avoid deliverables",
              "No reason",
            ],
            0,
            "Productised services sell easily.",
          ),
          Q(
            "When should you raise prices?",
            [
              "When demand is high and you're well booked",
              "Never",
              "Every week",
              "When you have no clients",
            ],
            0,
            "Supply and demand.",
          ),
        ],
        calcLab(
          "You need TSh 1,200,000 per month plus TSh 300,000 savings. You can bill 75 hours per month.",
          [
            { label: "Minimum hourly rate", answer: 20000, tol: 0, unit: "TSh" },
            {
              label: "A project takes 18 hours. Minimum price",
              answer: 360000,
              tol: 0,
              unit: "TSh",
            },
            { label: "With 20% profit margin added", answer: 432000, tol: 0, unit: "TSh" },
          ],
          "(1,200,000 + 300,000) ÷ 75; × 18; × 1.2.",
        ),
      ),
      lesson(
        "fl-negotiation",
        "Negotiating rates and terms",
        9,
        "Negotiation is about finding an agreement that works for both sides without undervaluing your work.",
        [
          UL(
            "Know your minimum rate before talking.",
            "Ask about budget and priorities early.",
            "Trade, don't just discount: reduce scope for a lower price.",
            "Use anchoring: present the full package first.",
            "Stay calm and polite; be willing to walk away.",
            "Confirm the final agreement in writing.",
          ),
          ...deep({
            about: [
              'When a client says "too expensive", ask what matters most. Offer options: fewer deliverables, longer timeline, or simpler design for a lower price. Lowering price without changing scope teaches clients to always push.',
              'Value framing helps: connect your price to the client\'s results ("if the website brings 5 extra customers a month, it pays for itself in two months").',
              "Walking away from bad deals protects your time and reputation. A client who negotiates aggressively over small amounts often creates more problems later.",
            ],
            steps: [
              "Set your minimum (walk-away) price.",
              "Ask questions about goals and budget.",
              "Present good/better/best options.",
              "Adjust scope, not just price.",
              "Write down the agreed terms.",
            ],
            example:
              "A client offers TSh 200,000 for a TSh 350,000 website. The freelancer proposes a 3-page version for TSh 220,000 with an option to add pages later. Both agree, and later the client pays for the extra pages.",
            mistakes: [
              "Dropping price immediately.",
              "No walk-away point.",
              "Verbal-only agreements.",
            ],
            practice: [
              "Write your minimum rates.",
              "Create good/better/best options for one service.",
              'Write a reply to "your price is too high".',
            ],
          }),
        ],
        [
          Q(
            'Best response to "too expensive"?',
            [
              "Offer reduced scope options at lower prices",
              "Immediately halve the price",
              "Insult the client",
              "Ignore",
            ],
            0,
            "Trade scope for price.",
          ),
          Q(
            "A walk-away price is…",
            [
              "The minimum you'll accept",
              "Your highest price",
              "The client's budget",
              "A transport fee",
            ],
            0,
            "Protects you.",
          ),
          Q(
            "Value framing means…",
            [
              "Linking price to the client's results",
              "Hiding the price",
              "Using bigger fonts",
              "Discounting",
            ],
            0,
            "Shows return on investment.",
          ),
        ],
        writeLab(
          'A client says "Your TSh 400,000 price is too high." Write a reply (40–100 words) offering a lower-scope option with its price.',
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "any",
              words: ["understand", "thank", "appreciate"],
              label: "Acknowledges politely",
            },
            {
              type: "any",
              words: ["option", "instead", "could", "version", "reduce"],
              label: "Offers an alternative scope",
            },
            { type: "count", pattern: "\\d", min: 2, label: "Gives the new price" },
          ],
          "Acknowledge → option with smaller scope and price → keep the door open.",
          {
            rows: 5,
            example:
              "Thank you for being open about the budget, I understand. One option is a smaller version: 4 social media templates instead of 8 and one revision round instead of two, for TSh 250,000. We can add the remaining templates later when you're ready. Would that work for you?",
          },
        ),
      ),
      lesson(
        "fl-contracts",
        "Contracts, scope and deposits",
        10,
        "A simple written agreement prevents most disputes: what you'll deliver, when, for how much, and what happens if things change.",
        [
          UL(
            "Parties and contact details.",
            "Scope: deliverables, quantities, formats.",
            "Timeline and milestones.",
            "Price, deposit and payment schedule.",
            "Revisions included and extra revision cost.",
            "Ownership/usage rights after payment.",
            "Cancellation and late payment terms.",
            "Confidentiality if needed.",
          ),
          ...deep({
            about: [
              'A contract doesn\'t need to be complex. A one-page agreement or a detailed email confirmed by the client ("I agree") is much better than nothing. Platforms have built-in contracts; still define scope in messages.',
              "Deposits (often 30–50%) protect your time and show client commitment. Milestone payments suit bigger projects: e.g. 40% start, 30% design approval, 30% delivery.",
              'Scope creep: when clients ask for extras, respond positively but clearly: "Happy to add that; it\'s outside the agreed scope, so it will be TSh X and add 2 days. Shall I proceed?"',
            ],
            steps: [
              "Use a contract template.",
              "Define deliverables precisely.",
              "Agree timeline and milestones.",
              "Collect the deposit before starting.",
              "Handle changes with written change requests.",
            ],
            example:
              'A client asks a designer for "just a few more" social templates after the agreed 5. Because the contract lists 5 templates and 2 revisions, she offers 3 more at TSh 15,000 each; the client agrees happily.',
            mistakes: [
              "Starting without a deposit.",
              'Vague scope like "a website".',
              "Unlimited revisions.",
            ],
            practice: [
              "Write a one-page contract template.",
              "Define milestones for a project.",
              "Write a polite change-request reply.",
            ],
          }),
        ],
        [
          Q(
            "Why ask for a deposit?",
            [
              "Protects your time and shows commitment",
              "To avoid working",
              "Platforms forbid it",
              "It's rude",
            ],
            0,
            "Reduces risk.",
          ),
          Q(
            "Scope creep is…",
            ["Extra requests beyond the agreement", "A software bug", "A payment method", "A tax"],
            0,
            "Manage with change requests.",
          ),
          Q(
            "Usage rights usually transfer…",
            ["After full payment", "Before any payment", "Never", "Randomly"],
            0,
            "Protects you.",
          ),
        ],
        orderLab(
          "Order the steps from enquiry to project start.",
          [
            "Discuss the client's needs",
            "Send a proposal with scope and price",
            "Agree and sign the contract",
            "Receive the deposit",
            "Kick-off: collect content and access",
            "Start the work",
          ],
          "Agree before you work; get paid before you start.",
        ),
      ),
      lesson(
        "fl-payments",
        "Getting paid in Tanzania",
        9,
        "Getting paid safely and affordably is essential. Options depend on whether clients are local or international.",
        [
          TABLE(
            ["Client", "Common options"],
            [
              "Local individuals/businesses",
              "Mobile money (M-Pesa, Tigo Pesa/Mixx, Airtel Money, HaloPesa), bank transfer, cash with receipt",
            ],
            ["Local companies/NGOs", "Bank transfer against invoice"],
            [
              "Platforms (Upwork, Fiverr)",
              "Platform withdrawal methods available in your country (check current options and fees)",
            ],
            [
              "International direct clients",
              "Bank wire, payment services available in Tanzania (check availability and fees)",
            ],
          ),
          ...deep({
            about: [
              "Always issue an invoice with your name/business, client, description, amount, currency, due date and payment details. Professional invoices get paid faster.",
              "Compare fees: platform fees, withdrawal fees, currency conversion spreads and bank charges. A 3% difference matters over a year. Keep records of all fees as business expenses.",
              'Protect yourself: avoid overpayment scams ("I sent too much, please refund the difference"), confirm funds have actually arrived before delivering final files, and never share PINs or OTPs.',
            ],
            steps: [
              "Choose payment methods for local and international clients.",
              "Create an invoice template.",
              "Send invoices immediately at milestones.",
              "Confirm receipt before releasing final files.",
              "Record income and fees in your books.",
            ],
            example:
              "A freelancer receives USD 500 via a platform. Platform fee and withdrawal charges reduce it to about USD 430 in her account. Knowing this, she prices international work to account for fees.",
            mistakes: [
              "No invoices.",
              "Delivering final files before payment arrives.",
              "Falling for overpayment refund scams.",
            ],
            practice: [
              "Create an invoice template.",
              "Calculate net income after sample fees.",
              "List payment methods you'll accept.",
            ],
          }),
        ],
        [
          Q(
            "Before delivering final files you should…",
            [
              "Confirm payment has arrived",
              "Trust a screenshot only",
              "Send everything first",
              "Ask for their PIN",
            ],
            0,
            "Screenshots can be faked.",
          ),
          Q(
            "Overpayment scam means…",
            [
              'Client "overpays" and asks you to refund the difference',
              "You overcharge",
              "Platform pays twice",
              "Bank error in your favour",
            ],
            0,
            "The original payment later reverses.",
          ),
          Q(
            "An invoice should include…",
            [
              "Client, description, amount, due date, payment details",
              "Only a phone number",
              "A selfie",
              "Nothing",
            ],
            0,
            "Professional and clear.",
          ),
        ],
        calcLab(
          "A USD 400 project on a platform with a 10% service fee, then a USD 3 withdrawal fee. Rate: 1 USD = 2,600 TSh.",
          [
            { label: "Amount after service fee (USD)", answer: 360, tol: 0, unit: "USD" },
            { label: "Amount after withdrawal fee (USD)", answer: 357, tol: 0, unit: "USD" },
            { label: "Value in TSh", answer: 928200, tol: 0, unit: "TSh" },
          ],
          "400 × 0.9; − 3; × 2,600.",
        ),
      ),
      lesson(
        "fl-communication",
        "Client communication",
        9,
        "Good communication prevents misunderstandings and turns one-time clients into long-term ones.",
        [
          UL(
            "Confirm requirements in writing after every call.",
            "Set expectations: response times, working hours, update schedule.",
            "Send progress updates before the client asks.",
            "Report problems early with a solution.",
            "Be polite, clear and concise.",
            "Use the client's preferred channel (email, WhatsApp, platform).",
          ),
          ...deep({
            about: [
              "A kick-off summary avoids confusion: goals, deliverables, timeline, what you need from the client (logos, text, access) and when. Many delays come from clients not sending materials; a clear list helps.",
              "Under-promise and over-deliver: if you think 4 days, promise 5 and deliver in 4. Missing deadlines damages trust more than a slightly longer timeline.",
              "Cultural awareness matters with international clients: time zones, holidays, directness and formality vary. Confirm time zones in meeting invites.",
            ],
            steps: [
              "Send a kick-off summary.",
              "Agree update frequency.",
              "Share progress at milestones.",
              "Flag risks early.",
              "Close with a delivery summary and next steps.",
            ],
            example:
              "A freelancer realises a client's photos are too low-quality for a website. She messages immediately with examples and two options (a quick photo shoot or stock images). The client chooses the shoot, and the project stays on schedule.",
            mistakes: [
              "Disappearing for days.",
              "Hiding problems until the deadline.",
              "Long confusing messages.",
            ],
            practice: [
              "Write a kick-off summary template.",
              "Write a progress update message.",
              "Write a message reporting a delay with a solution.",
            ],
          }),
        ],
        [
          Q(
            "After a client call you should…",
            [
              "Summarise agreements in writing",
              "Forget it",
              "Start without confirmation",
              "Change the price",
            ],
            0,
            "Prevents disputes.",
          ),
          Q(
            "If you'll miss a deadline…",
            [
              "Tell the client early with a new plan",
              "Stay silent",
              "Blame the client",
              "Delete the chat",
            ],
            0,
            "Honesty preserves trust.",
          ),
          Q(
            '"Under-promise and over-deliver" means…',
            [
              "Set realistic timelines and beat them",
              "Promise little and deliver nothing",
              "Overcharge",
              "Avoid deadlines",
            ],
            0,
            "Exceed expectations.",
          ),
        ],
        writeLab(
          "Write a message (40–100 words) telling a client their website will be 2 days late because the payment gateway approval is pending. Offer a solution and a new date.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            { type: "any", words: ["sorry", "apolog", "samahani"], label: "Apologises" },
            {
              type: "any",
              words: ["because", "due to", "approval", "pending"],
              label: "Explains the reason",
            },
            {
              type: "any",
              words: ["meanwhile", "in the meantime", "option", "instead", "temporar"],
              label: "Offers a solution",
            },
            {
              type: "any",
              words: [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "saturday",
                "sunday",
                "december",
                "january",
                "/",
              ],
              label: "Gives a new date",
            },
          ],
          "Bad news early → reason → solution → new date.",
          {
            rows: 5,
            example:
              "Hello Mr. Juma, I'm sorry to share that the website launch will move from Wednesday to Friday because the payment gateway approval is still pending. Meanwhile, I can launch the site on Wednesday with WhatsApp ordering as a temporary option, then switch on online payments as soon as approval arrives. Would you like me to proceed that way?",
          },
        ),
      ),
      lesson(
        "fl-delivery",
        "Delivering excellent work",
        9,
        "Delivery is where reputation is built: quality, organisation, on-time handover and a professional final package.",
        [
          UL(
            "Work in milestones and get approval at each.",
            "Use checklists for quality (spelling, sizes, links, mobile view).",
            "Deliver organised files with clear names.",
            "Include instructions or a short training video.",
            "Ask for feedback and a review.",
          ),
          ...deep({
            about: [
              "Quality control catches mistakes before the client does: proofread text, test websites on phones, check video audio levels, check print bleed. A checklist per service makes this consistent.",
              "A delivery package might include: final files (and source files if agreed), a short guide, links, passwords via a secure method, and a summary of what was done.",
              "Post-delivery support (e.g. 7–14 days of small fixes) increases satisfaction and reviews. Define it in the contract so it doesn't become unlimited free work.",
            ],
            steps: [
              "Create a QC checklist for your service.",
              "Review work against the brief.",
              "Prepare the delivery package.",
              "Deliver with a summary message.",
              "Request feedback and a review.",
            ],
            example:
              "A web developer delivers a site with a 5-minute screen-recorded tutorial on updating products. The client praises the tutorial in a review, and new clients mention it when hiring.",
            mistakes: [
              "Delivering untested work.",
              "Messy file names (final_final2).",
              "No instructions.",
            ],
            practice: [
              "Write a QC checklist.",
              "Create a delivery message template.",
              "Record a short tutorial for a past project.",
            ],
          }),
        ],
        [
          Q(
            "Why use a QC checklist?",
            [
              "Catch mistakes before the client does",
              "To slow work",
              "Clients require paper",
              "Not needed",
            ],
            0,
            "Consistent quality.",
          ),
          Q(
            "A good delivery package includes…",
            ["Organised files, guide and summary", "Random files", "Only an invoice", "Nothing"],
            0,
            "Professional handover.",
          ),
          Q(
            "Post-delivery support should be…",
            ["Defined in time and scope", "Unlimited forever", "Refused always", "Secret"],
            0,
            "Clear boundaries.",
          ),
        ],
        orderLab(
          "Order the delivery process.",
          [
            "Complete final milestone",
            "Run the quality checklist",
            "Fix any issues",
            "Prepare organised files and guide",
            "Send delivery message with summary",
            "Confirm payment and request a review",
          ],
          "Check → fix → package → deliver → close.",
        ),
      ),
      lesson(
        "fl-reviews",
        "Reviews, reputation and repeat clients",
        8,
        "Reviews and repeat clients make freelancing easier: each good project brings the next one.",
        [
          UL(
            "Ask for a review right after successful delivery.",
            "Make it easy: send the link and a gentle prompt.",
            "Respond professionally to all reviews.",
            "Stay in touch: check-ins, useful tips, offers.",
            "Offer retainers to clients with ongoing needs.",
          ),
          ...deep({
            about: [
              "On platforms, early reviews matter enormously for ranking. Choose first projects you can deliver excellently, communicate a lot, and slightly over-deliver.",
              "Never buy fake reviews or trade reviews; platforms detect it and ban accounts. Real reviews from real clients are the only sustainable path.",
              'Repeat clients cost nothing to acquire. A short message a month after delivery ("How is the website performing? I have an idea to increase enquiries…") often leads to new work.',
            ],
            steps: [
              "Deliver and confirm satisfaction.",
              "Ask for a review with a direct link.",
              "Thank the client publicly.",
              "Schedule a 30-day check-in.",
              "Propose a retainer where useful.",
            ],
            example:
              "After delivering 4 reels, a freelancer asks for a review and schedules a check-in. A month later she suggests a monthly package; the client signs a 6-month retainer.",
            mistakes: [
              "Never asking for reviews.",
              "Buying fake reviews.",
              "Forgetting past clients.",
            ],
            practice: [
              "Write a review request message.",
              "List 5 past clients to check in with.",
              "Design a retainer offer.",
            ],
          }),
        ],
        [
          Q(
            "When to ask for a review?",
            ["Right after a successful delivery", "Before starting", "Never", "A year later"],
            0,
            "Satisfaction is fresh.",
          ),
          Q(
            "Buying fake reviews…",
            ["Can get your account banned", "Is recommended", "Is free", "Improves skills"],
            0,
            "Against platform rules.",
          ),
          Q(
            "A retainer is…",
            [
              "A monthly agreement for ongoing work",
              "A deposit refund",
              "A fee to platforms",
              "A type of review",
            ],
            0,
            "Stable income.",
          ),
        ],
        writeLab(
          "Write a review request message (max 280 characters) to a happy client, with thanks and a clear ask.",
          [
            { type: "maxChars", n: 280, label: "280 characters or fewer" },
            { type: "any", words: ["thank", "asante"], label: "Thanks the client" },
            {
              type: "any",
              words: ["review", "feedback", "recommend", "rating"],
              label: "Asks for a review",
            },
            {
              type: "any",
              words: ["link", "here", "minute", "quick"],
              label: "Makes it easy (link/quick)",
            },
          ],
          "Thanks → quick ask → link.",
          {
            rows: 3,
            example:
              "Thank you for working with me on the new menu! If you're happy with the result, could you leave a quick review here? It takes a minute and really helps me grow. 🙏 [link]",
          },
        ),
      ),
      lesson(
        "fl-time",
        "Time management for freelancers",
        8,
        "Freelancers manage their own time. Good systems prevent missed deadlines and burnout.",
        [
          UL(
            "One calendar for all deadlines and calls.",
            "Time blocks for deep work, admin and learning.",
            "Task board (To do, Doing, Review, Done).",
            "Limit active projects to what you can handle.",
            "Buffer time for revisions and outages.",
            "Rest days to avoid burnout.",
          ),
          ...deep({
            about: [
              "Estimate realistically: track how long tasks actually take for a few weeks. Most people underestimate; add 20–30% buffer to estimates.",
              "Batch similar tasks (all client emails at 9:00 and 16:00, all design in the morning) to reduce switching. Turn off notifications during deep work.",
              "Saying no is a skill. If a new project would endanger existing deadlines, decline politely or offer a later start date.",
            ],
            steps: [
              "Put all deadlines in one calendar.",
              "Create a task board per client.",
              "Block deep-work hours daily.",
              "Track time for one week.",
              "Add buffers to future estimates.",
            ],
            example:
              "A freelancer who used to work until 2 am tracks her time and finds 3 hours a day lost to WhatsApp interruptions. Checking messages at set times frees enough time to take an extra client and still rest.",
            mistakes: [
              "Accepting every project.",
              "No buffer for revisions.",
              "Working all night regularly.",
            ],
            practice: [
              "Set up a task board.",
              "Track your time for 3 days.",
              "Write a polite message declining a project.",
            ],
          }),
        ],
        [
          Q(
            "Why add buffer time?",
            ["Revisions and outages happen", "To charge more", "To avoid work", "Not needed"],
            0,
            "Realistic planning.",
          ),
          Q(
            "Batching tasks helps by…",
            [
              "Reducing context switching",
              "Increasing interruptions",
              "Delaying deadlines",
              "Hiding work",
            ],
            0,
            "Focus.",
          ),
          Q(
            "If a new project threatens deadlines you should…",
            [
              "Decline or offer a later start",
              "Accept and hope",
              "Ignore old clients",
              "Raise prices silently",
            ],
            0,
            "Protect commitments.",
          ),
        ],
        calcLab(
          "You estimate a project at 20 hours and want a 25% buffer. You can work 5 focused hours per day.",
          [
            { label: "Hours with buffer", answer: 25, tol: 0, unit: "h" },
            { label: "Working days needed", answer: 5, tol: 0, unit: "days" },
            {
              label: "If you already have 10 hours of other work this week, total hours",
              answer: 35,
              tol: 0,
              unit: "h",
            },
          ],
          "20 × 1.25; ÷ 5; + 10.",
        ),
      ),
    ]),
    chapter("Running a freelance business", "advanced", [
      lesson(
        "fl-money",
        "Managing irregular income",
        9,
        "Freelance income goes up and down. Good money habits turn irregular income into stable finances.",
        [
          UL(
            "Separate business and personal accounts.",
            'Pay yourself a fixed monthly "salary".',
            "Keep 3–6 months of expenses as an emergency fund.",
            "Set aside money for taxes.",
            "Track income, expenses and profit monthly.",
            "Invest in skills and equipment wisely.",
          ),
          ...deep({
            about: [
              'The "profit first" idea: when money comes in, divide it immediately into accounts (e.g. 50% owner pay, 15% tax, 10% savings/emergency, 25% business expenses). Adjust percentages to your situation.',
              "Smooth income by building retainers and repeat clients, offering packages, and planning for slow months (December holidays for some clients, fiscal year-ends for others).",
              "Keep basic bookkeeping (see the Bookkeeping course): invoices, income by client, expenses by category. It helps with taxes, loans and decisions.",
            ],
            steps: [
              "Open a separate account or wallet for business.",
              "Choose your allocation percentages.",
              "Pay yourself a fixed amount monthly.",
              "Build the emergency fund.",
              "Review finances monthly.",
            ],
            example:
              "A developer earns TSh 2.4M one month and TSh 600k the next. With a business account and a fixed TSh 900k monthly salary to himself, plus savings from good months, his personal budget stays stable.",
            mistakes: [
              "Spending big months fully.",
              "No tax savings.",
              "Mixing personal and business money.",
            ],
            practice: [
              "Choose your allocation percentages.",
              "Calculate your 3-month emergency fund target.",
              "Set up a simple income tracker.",
            ],
          }),
        ],
        [
          Q(
            "Why pay yourself a fixed amount?",
            [
              "Stable personal budget despite irregular income",
              "To avoid taxes",
              "Banks require it",
              "To spend more",
            ],
            0,
            "Smoothing.",
          ),
          Q(
            "Emergency fund target?",
            ["3–6 months of expenses", "1 day", "10 years", "Nothing"],
            0,
            "Covers slow periods.",
          ),
          Q(
            "Which helps stabilise income?",
            [
              "Retainers and repeat clients",
              "One-off random jobs only",
              "Lower prices",
              "Fewer clients",
            ],
            0,
            "Predictable revenue.",
          ),
        ],
        calcLab(
          "This month you received TSh 2,000,000. Allocation: 50% owner pay, 15% tax, 10% savings, 25% business costs.",
          [
            { label: "Owner pay", answer: 1000000, tol: 0, unit: "TSh" },
            { label: "Tax set-aside", answer: 300000, tol: 0, unit: "TSh" },
            { label: "Savings", answer: 200000, tol: 0, unit: "TSh" },
          ],
          "Multiply 2,000,000 by each percentage.",
        ),
      ),
      lesson(
        "fl-legal",
        "Registration, tax and legal basics",
        9,
        "As your freelance work grows, formalising it protects you and opens bigger clients who require invoices, TINs and contracts.",
        [
          UL(
            "Keep records of all income from the start.",
            "Learn about TIN registration and tax obligations with TRA.",
            "Consider business name registration (BRELA) when you grow.",
            "Use contracts and invoices.",
            "Respect intellectual property and confidentiality.",
            "Get advice from a tax consultant or accountant.",
          ),
          ...deep({
            about: [
              "Rules for individuals earning from services, including income from abroad, depend on your situation and current law. This course gives awareness, not legal or tax advice: check TRA guidance and consult a professional.",
              "Many companies, NGOs and government projects can only pay registered suppliers with a TIN and proper invoices. Formal registration can unlock larger contracts.",
              "Intellectual property: clarify who owns the final work and source files. Don't use pirated software, unlicensed fonts, music or images in client work; it exposes you and the client to legal risk.",
            ],
            steps: [
              "Start a record of all income and expenses.",
              "Read TRA guidance for individuals/small businesses.",
              "Decide when to register a business name.",
              "Add IP and confidentiality clauses to contracts.",
              "Book a consultation with an accountant yearly.",
            ],
            example:
              "An NGO wants to hire a freelance designer for a TSh 6 million project but requires a TIN and EFD/VFD receipts where applicable. The freelancer who has already registered and keeps records wins the contract.",
            mistakes: [
              "Ignoring tax until a problem appears.",
              "Using pirated software for client work.",
              "No IP terms in contracts.",
            ],
            practice: [
              "Find TRA guidance relevant to you.",
              "List licensed tools you use.",
              "Add an IP clause to your contract template.",
            ],
          }),
        ],
        [
          Q(
            "Why might registration help?",
            [
              "Bigger clients require TIN and proper invoices",
              "It removes all taxes",
              "It's only for fun",
              "It hides income",
            ],
            0,
            "Unlocks contracts.",
          ),
          Q(
            "Who should confirm your tax obligations?",
            [
              "TRA guidance and a qualified professional",
              "A random group chat",
              "Your client",
              "Nobody",
            ],
            0,
            "Rules vary and change.",
          ),
          Q(
            "Using pirated software for client work…",
            ["Creates legal risk", "Is fine", "Improves quality", "Is required"],
            0,
            "Use licensed tools.",
          ),
        ],
        matchLab(
          "Match each item to its purpose.",
          ["Tax & registration", "Contracts & IP", "Records"],
          [
            ["Getting a TIN", "Tax & registration"],
            ["Clause stating client owns final files after payment", "Contracts & IP"],
            ["Monthly income and expense sheet", "Records"],
            ["Business name registration", "Tax & registration"],
            ["Confidentiality clause for client data", "Contracts & IP"],
            ["Numbered invoices", "Records"],
          ],
          "Register, protect, record.",
        ),
      ),
      lesson(
        "fl-international",
        "Working with international clients",
        9,
        "International clients can pay well but require reliability across time zones, cultures and payment systems.",
        [
          UL(
            "Clear English (or the client's language), written summaries.",
            "Time zone awareness: confirm times with zones (EAT = UTC+3).",
            "Professional tools: email, Zoom/Meet, shared docs.",
            "Reliable internet and backup.",
            "Understand payment fees and currency conversion.",
            "Professional profile and portfolio.",
          ),
          ...deep({
            about: [
              "Time zones: when it's 09:00 in Dar (EAT, UTC+3), it's 06:00 in London (in winter, UTC+0) and 01:00 in New York (in winter, UTC−5). Use tools like Google Calendar with time zones to avoid mistakes.",
              "Communication styles differ: some clients are very direct; others expect formality. Ask about preferences and adapt. Written summaries reduce language misunderstandings.",
              "Your advantages can include competitive rates, strong skills, Swahili/English language ability and East African market knowledge. Highlight them honestly.",
            ],
            steps: [
              "Note each client's time zone.",
              "Agree on overlap hours for calls.",
              "Send written summaries after calls.",
              "Price including platform and conversion fees.",
              "Deliver reliably to build long-term trust.",
            ],
            example:
              "A Dar-based developer works with a UK client. They agree on 11:00–14:00 EAT for calls (08:00–11:00 UK winter time). Daily written updates mean the client wakes up to progress, which they love.",
            mistakes: [
              "Missing calls due to time zone confusion.",
              "Long silence between updates.",
              "Ignoring fees when pricing.",
            ],
            practice: [
              "Convert 3 meeting times between EAT and other zones.",
              "Write a daily update template.",
              "Add time zones to your calendar.",
            ],
          }),
        ],
        [
          Q(
            "Tanzania's time zone is…",
            ["EAT (UTC+3)", "UTC−5", "UTC+8", "UTC+0"],
            0,
            "East Africa Time.",
          ),
          Q(
            "Best way to avoid time zone mistakes?",
            [
              "Calendar invites with time zones",
              "Guessing",
              "Using only your local time",
              "Ignoring meetings",
            ],
            0,
            "Tools handle conversion.",
          ),
          Q(
            "Why send written summaries?",
            [
              "Reduce misunderstandings across languages and time zones",
              "To waste time",
              "Clients dislike them",
              "Not needed",
            ],
            0,
            "Clarity.",
          ),
        ],
        calcLab(
          "Time conversion practice (winter, no daylight saving). EAT = UTC+3.",
          [
            { label: "A 15:00 UTC call is what hour in Dar (EAT)?", answer: 18, tol: 0, unit: "h" },
            { label: "10:00 EAT is what hour UTC?", answer: 7, tol: 0, unit: "h" },
            { label: "10:00 EAT in New York (UTC−5)?", answer: 2, tol: 0, unit: "h" },
          ],
          "EAT = UTC + 3; New York = UTC − 5 (winter).",
        ),
      ),
      lesson(
        "fl-growth",
        "Growing: specialise, productise, scale",
        9,
        "After the first clients, growth comes from higher rates, better clients, productised services and eventually a team.",
        [
          UL(
            "Specialise further and raise rates.",
            "Productise: fixed packages with clear deliverables.",
            "Create templates and processes to save time.",
            "Subcontract or partner for overflow.",
            "Build passive products (templates, courses) when ready.",
            "Track which clients are most profitable.",
          ),
          ...deep({
            about: [
              'Productised services are easier to sell and deliver: "Brand starter kit – logo, colours, 4 templates, 5 days, TSh 450,000". Clients understand them, and you can refine the process each time.',
              "Scaling with others: hire junior freelancers for parts of the work, with clear quality standards and fair pay. You focus on sales, strategy and quality control.",
              "Profitability analysis: some clients take a lot of time for little money. Calculate effective hourly rate per client (payment ÷ hours spent) and adjust or let go of unprofitable ones.",
            ],
            steps: [
              "Calculate effective hourly rate per client.",
              "Create one productised offer.",
              "Document your process as a checklist.",
              "Find one reliable partner for overflow.",
              "Raise rates for new clients.",
            ],
            example:
              'A social media freelancer productises a "Restaurant Instagram Starter" package and trains a junior designer to create templates. She now serves twice as many clients while focusing on strategy and client relationships.',
            mistakes: [
              "Growing without processes.",
              "Keeping unprofitable clients forever.",
              "Hiring without quality checks.",
            ],
            practice: [
              "Calculate effective rates for 3 clients.",
              "Write one productised package.",
              "Document your delivery process.",
            ],
          }),
        ],
        [
          Q(
            "Effective hourly rate =",
            [
              "Payment ÷ hours actually spent",
              "Hours × payment",
              "Price list rate",
              "Platform fee",
            ],
            0,
            "True earnings.",
          ),
          Q(
            "Productised service means…",
            [
              "Fixed package with clear deliverables and price",
              "Selling products in a shop",
              "Unlimited custom work",
              "Free work",
            ],
            0,
            "Easier to sell and repeat.",
          ),
          Q(
            "Before hiring help you need…",
            [
              "Clear processes and quality standards",
              "Nothing",
              "Only a logo",
              "More social media",
            ],
            0,
            "Maintain quality.",
          ),
        ],
        calcLab(
          "Client A pays TSh 400,000/month and takes 20 hours. Client B pays TSh 300,000 and takes 30 hours.",
          [
            { label: "Effective rate A (TSh/h)", answer: 20000, tol: 0, unit: "TSh/h" },
            { label: "Effective rate B (TSh/h)", answer: 10000, tol: 0, unit: "TSh/h" },
            {
              label: "Price B should pay for 30 hours to match A's rate",
              answer: 600000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "Payment ÷ hours.",
        ),
      ),
      lesson(
        "fl-personal-brand",
        "Personal branding and LinkedIn",
        9,
        "A personal brand makes clients come to you. LinkedIn is powerful for professional services, NGOs and companies.",
        [
          UL(
            "Professional photo and banner.",
            "Headline: who you help + how.",
            "About section: story, services, proof, CTA.",
            "Featured: portfolio, case studies.",
            "Post regularly: tips, projects, lessons learned.",
            "Engage with clients' and peers' posts.",
          ),
          ...deep({
            about: [
              "Consistency across platforms (same photo, name, niche statement) makes you memorable. People should understand in 5 seconds what you do and for whom.",
              "Content ideas: before/after project breakdowns, tips for your niche, lessons from mistakes, tools you use, client results (with permission). Show expertise generously.",
              "LinkedIn's audience includes decision-makers at companies and NGOs. A thoughtful post about \"how we cut a client's website load time in half\" can bring inbound enquiries.",
            ],
            steps: [
              "Update your LinkedIn headline and about.",
              "Add featured portfolio items.",
              "Post once a week for 8 weeks.",
              "Comment thoughtfully on 5 posts weekly.",
              "Connect with 10 potential clients weekly.",
            ],
            example:
              "A data analyst posts weekly Excel tips and a case study about an NGO dashboard. After two months, an NGO program manager messages her for a paid dashboard project.",
            mistakes: [
              "Empty LinkedIn profile.",
              'Only posting "I\'m available for work".',
              "Inconsistent names and photos.",
            ],
            practice: [
              "Rewrite your LinkedIn headline.",
              "Write your first expertise post.",
              "Plan 8 weekly post topics.",
            ],
          }),
        ],
        [
          Q(
            "A strong LinkedIn headline states…",
            ["Who you help and how", 'Only "Student"', "Your phone number", "A quote"],
            0,
            "Clarity.",
          ),
          Q(
            "Best content to attract clients?",
            [
              "Expertise: tips, case studies, lessons",
              'Only "Hire me"',
              "Unrelated memes",
              "Nothing",
            ],
            0,
            "Show value.",
          ),
          Q(
            "Why engage with others' posts?",
            [
              "Builds relationships and visibility",
              "It's spam",
              "Platforms forbid it",
              "No reason",
            ],
            0,
            "Networking.",
          ),
        ],
        writeLab(
          "Write a LinkedIn headline (max 120 characters) stating who you help, the result, and your main skill.",
          [
            { type: "maxChars", n: 120, label: "120 characters or fewer" },
            { type: "any", words: ["help", "for "], label: "Mentions who you serve" },
            { type: "count", pattern: "\\|", min: 1, label: "Uses | to separate parts" },
            {
              type: "none",
              words: ["unemployed", "looking for any job"],
              label: "Positive, specific wording",
            },
          ],
          "Result for whom | skill | location (optional).",
          {
            rows: 2,
            example:
              "I help NGOs turn data into decisions | Excel & Power BI dashboards | Dar es Salaam",
          },
        ),
      ),
      lesson(
        "fl-wellbeing",
        "Avoiding burnout and staying motivated",
        8,
        "Freelancing can be isolating and stressful. Sustainable routines protect your health and your business.",
        [
          UL(
            "Set working hours and rest days.",
            "Separate workspace from rest space if possible.",
            "Exercise, sleep and breaks.",
            "Community: co-working spaces, hubs, freelancer groups.",
            "Celebrate wins and track progress.",
            "Handle rejection as part of the process.",
          ),
          ...deep({
            about: [
              'Rejection is normal: even experienced freelancers win only a fraction of proposals. Track your proposal win rate and improve gradually instead of taking each "no" personally.',
              "Community helps: tech hubs and co-working spaces in Dar es Salaam, Arusha and other cities host events, workshops and networking. Peers share leads, advice and support.",
              "Watch for burnout signs: constant tiredness, irritability, missed deadlines, losing interest. Reduce workload, rest and talk to someone you trust; consider professional support if needed.",
            ],
            steps: [
              "Define working hours.",
              "Plan one full rest day per week.",
              "Join one freelancer community.",
              "Track wins weekly.",
              "Review workload monthly.",
            ],
            example:
              "A freelancer working 7 days a week feels exhausted and makes mistakes. She sets a 6-day schedule with Sunday off and joins a co-working space twice a week. Her productivity and mood improve, and she gets two referrals from co-workers.",
            mistakes: [
              "Working every day without breaks.",
              "Isolating yourself.",
              "Taking rejection personally.",
            ],
            practice: [
              "Write your weekly schedule with rest.",
              "Find a local community or online group.",
              "Start a weekly wins list.",
            ],
          }),
        ],
        [
          Q(
            "Proposal rejections are…",
            [
              "Normal; track and improve your win rate",
              "Proof you should quit",
              "Rare for professionals",
              "Always your fault",
            ],
            0,
            "Part of the process.",
          ),
          Q(
            "Which helps avoid isolation?",
            [
              "Joining hubs or freelancer communities",
              "Never leaving home",
              "Avoiding peers",
              "Working 24/7",
            ],
            0,
            "Support and leads.",
          ),
          Q(
            "A burnout sign is…",
            [
              "Constant exhaustion and missed deadlines",
              "Feeling rested",
              "Enjoying work",
              "Meeting goals",
            ],
            0,
            "Act early.",
          ),
        ],
        orderLab(
          "Order a healthy weekly routine for a freelancer.",
          [
            "Monday: plan the week and priorities",
            "Tuesday–Friday: focused client work in time blocks",
            "Daily: check messages at set times",
            "Friday afternoon: invoices and admin",
            "Saturday: learning or light work",
            "Sunday: full rest day",
          ],
          "Plan → work → admin → learn → rest.",
        ),
      ),
      lesson(
        "fl-ai",
        "Using AI tools as a freelancer",
        8,
        "AI tools can speed up research, drafts, code and editing. Clients pay for your judgement, quality and responsibility, so use AI as an assistant, not a replacement.",
        [
          UL(
            "Research and outlines.",
            "First drafts of text, proposals and emails.",
            "Code suggestions and debugging help.",
            "Image editing and background removal.",
            "Translation and summarising.",
            "Always review, test and edit.",
          ),
          ...deep({
            about: [
              "Check each client's or platform's policy on AI use. Some clients want to know if AI was used; some contracts forbid sharing their data with external tools. Never paste confidential client data into public AI tools without permission.",
              "Quality control is your job: verify facts, test code, check images for errors, and adapt tone. Unedited AI output is easy to spot and can damage your reputation.",
              "AI can help you deliver faster, but price on value and quality, not only hours. Use saved time to improve quality or serve more clients.",
            ],
            steps: [
              "Identify repetitive tasks AI can assist with.",
              "Write detailed prompts with context.",
              "Review and edit all output.",
              "Protect client confidentiality.",
              "Be transparent when required.",
            ],
            example:
              "A freelance writer uses AI to create outlines for 10 blog posts, then writes and fact-checks each with local examples. She delivers in half the time with better structure, and the client renews.",
            mistakes: [
              "Submitting unedited AI text or untested code.",
              "Sharing confidential data with AI tools.",
              "Claiming AI work as fully hand-made when clients asked otherwise.",
            ],
            practice: [
              "List 3 tasks AI could speed up for you.",
              "Write a detailed prompt for one task.",
              "Create a review checklist for AI output.",
            ],
          }),
        ],
        [
          Q(
            "Before pasting client data into an AI tool you should…",
            [
              "Check confidentiality and get permission",
              "Paste everything",
              "Delete the contract",
              "Post it publicly",
            ],
            0,
            "Protect clients.",
          ),
          Q(
            "Who is responsible for AI-assisted work quality?",
            ["You, the freelancer", "The AI company", "The client", "Nobody"],
            0,
            "Your name is on it.",
          ),
          Q(
            "Good use of AI?",
            [
              "Drafting outlines, then editing and fact-checking",
              "Fake reviews",
              "Submitting unedited output",
              "Ignoring client policies",
            ],
            0,
            "Assistant, not replacement.",
          ),
        ],
        matchLab(
          "Appropriate or inappropriate AI use?",
          ["Appropriate", "Inappropriate"],
          [
            ["Drafting a proposal outline, then personalising it", "Appropriate"],
            ["Pasting a client's confidential contracts into a public chatbot", "Inappropriate"],
            ["Using AI to suggest code, then testing it", "Appropriate"],
            ["Generating fake testimonials for your profile", "Inappropriate"],
            ["Translating a draft, then reviewing it with a native speaker", "Appropriate"],
            ["Delivering unreviewed AI images with obvious errors", "Inappropriate"],
          ],
          "Review, protect data, stay honest.",
        ),
      ),
      lesson(
        "fl-plan",
        "Your freelance business plan",
        10,
        "A one-page freelance business plan brings everything together: service, clients, pricing, marketing, finances and goals.",
        [
          TABLE(
            ["Section", "Example"],
            ["Niche statement", "I help restaurants in Dar get more orders with Instagram content"],
            ["Services & prices", "Starter TSh 250k, Growth TSh 450k, Pro TSh 800k"],
            ["Channels", "Referrals, Instagram, LinkedIn, cold outreach"],
            ["Monthly goal", "5 retainer clients = TSh 1.8M"],
            ["Tools & costs", "Canva Pro, internet, phone, transport"],
            ["Finance rules", "50/15/10/25 allocation, 3-month emergency fund"],
            ["Learning plan", "Meta ads course this quarter"],
          ),
          ...deep({
            about: [
              "Work backwards from your income goal: how many clients at what price? How many leads and proposals are needed if you win 1 in 4? This turns a vague goal into daily actions.",
              "Review the plan quarterly. Track: revenue, clients, win rate, average project value and hours worked. Adjust niche, prices or marketing based on data.",
              "A plan also helps you say no: if a request doesn't fit your niche or goals, you can decline confidently or refer it to someone else.",
            ],
            steps: [
              "Write your niche statement.",
              "Set a monthly revenue goal.",
              "Calculate clients and proposals needed.",
              "Choose marketing channels and weekly actions.",
              "Set finance rules and a learning plan.",
              "Review quarterly.",
            ],
            example:
              "Goal: TSh 1.8M/month. Average retainer TSh 450k → 4 clients. Win rate 25% → 16 proposals over the next months. Weekly actions: 5 outreach messages, 1 LinkedIn post, 1 portfolio update. In 4 months, she reaches 4 retainers.",
            mistakes: ["Goals without numbers.", "No weekly actions.", "Never reviewing."],
            practice: [
              "Write your one-page plan.",
              "Calculate proposals needed for your goal.",
              "Schedule a quarterly review.",
            ],
          }),
        ],
        [
          Q(
            "Working backwards from an income goal means…",
            [
              "Calculating clients and proposals needed",
              "Ignoring numbers",
              "Waiting for luck",
              "Lowering prices",
            ],
            0,
            "Goal → actions.",
          ),
          Q(
            "How often should you review the plan?",
            ["Quarterly", "Never", "Daily", "Every 10 years"],
            0,
            "Adjust with data.",
          ),
          Q(
            "A plan helps you…",
            [
              "Say no to work that doesn't fit",
              "Accept everything",
              "Avoid clients",
              "Stop learning",
            ],
            0,
            "Focus.",
          ),
        ],
        calcLab(
          "Your goal is TSh 2,000,000/month. Average project is TSh 400,000. Your proposal win rate is 20%.",
          [
            { label: "Projects needed per month", answer: 5, tol: 0, unit: "projects" },
            { label: "Proposals needed per month", answer: 25, tol: 0, unit: "proposals" },
            { label: "Proposals per week (4 weeks)", answer: 6.25, tol: 0, unit: "per week" },
          ],
          "2,000,000 ÷ 400,000; ÷ 0.2; ÷ 4.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A client asks for 3 extra designs not in the contract. Best response?",
      [
        "Agree positively as paid extra with a new timeline",
        "Do them free silently",
        "Refuse rudely",
        "Ignore the message",
      ],
      0,
      "Manage scope professionally.",
    ),
    Q(
      'A "client" says they overpaid and asks you to refund the difference before funds clear.',
      [
        "Wait until funds clear in your account; it's a common scam",
        "Refund immediately",
        "Send your PIN",
        "Send double",
      ],
      0,
      "Overpayment scam.",
    ),
    Q(
      "Monthly needs TSh 1,000,000 + TSh 200,000 savings, 80 billable hours. Minimum rate?",
      ["TSh 15,000/hour", "TSh 12,500/hour", "TSh 10,000/hour", "TSh 20,000/hour"],
      0,
      "1,200,000 ÷ 80.",
    ),
    Q(
      "Best opening line for a proposal?",
      [
        "Restate the client's specific goal",
        '"Dear Sir/Madam, I am hardworking"',
        "Your price only",
        "Your school history",
      ],
      0,
      "Show understanding.",
    ),
    Q(
      "You'll miss a deadline due to a power outage.",
      [
        "Inform the client early with a new plan",
        "Say nothing",
        "Deliver incomplete work silently",
        "Block the client",
      ],
      0,
      "Transparency.",
    ),
    Q(
      "Client A pays TSh 500,000 for 50 hours; Client B TSh 300,000 for 15 hours. Which is more profitable per hour?",
      ["Client B (TSh 20,000/h)", "Client A (TSh 10,000/h)", "Equal", "Neither"],
      0,
      "Effective hourly rate.",
    ),
    Q(
      "A platform job asks you to download an .exe to read the brief.",
      ["Decline; likely malware", "Download and run it", "Share with friends", "Pay a fee"],
      0,
      "Security risk.",
    ),
    Q(
      "Why ask for a 40% deposit?",
      [
        "Protects your time and confirms commitment",
        "It's illegal",
        "Clients prefer no deposit",
        "To avoid delivering",
      ],
      0,
      "Reduces risk.",
    ),
    Q(
      "Income target TSh 1.6M, average project TSh 400k, win rate 25%. Proposals needed?",
      ["16", "4", "8", "25"],
      0,
      "4 projects ÷ 0.25.",
    ),
    Q(
      "Before delivering final source files you should…",
      [
        "Confirm full payment has arrived",
        "Trust a payment screenshot",
        "Send everything first",
        "Wait a year",
      ],
      0,
      "Screenshots can be faked.",
    ),
    Q(
      "Which helps irregular income most?",
      [
        "Retainers and a fixed owner salary with savings",
        "Spending big months fully",
        "Lowering prices",
        "Avoiding records",
      ],
      0,
      "Smoothing and stability.",
    ),
    Q(
      "An international client is in London (UTC+0, winter). You propose 14:00 EAT. Their time?",
      ["11:00", "14:00", "17:00", "08:00"],
      0,
      "EAT = UTC+3.",
    ),
  ],
};
