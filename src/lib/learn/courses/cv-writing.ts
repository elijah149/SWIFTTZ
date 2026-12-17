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

type D = Parameters<typeof deep>[0];
type QQ = ReturnType<typeof Q>;
type LabT = Parameters<typeof lesson>[6];
const L = (
  id: string,
  title: string,
  min: number,
  intro: string,
  key: Parameters<typeof lesson>[4][number],
  d: D,
  quiz: QQ[],
  lab: LabT,
) => lesson(id, title, min, intro, [key, ...deep(d)], quiz, lab);

export const course: LearnCourse = {
  slug: "cv-writing-job-application-skills",
  app: "career",
  title: E("CV Writing & Job Application Skills"),
  tagline: E(
    "Land internships and jobs: know what employers want, write a strong CV and cover letter, beat ATS filters, build LinkedIn and a portfolio, find opportunities, ace interviews and negotiate offers, with a writing lab in every lesson.",
  ),
  chapters: [
    chapter("Preparing to apply", "beginner", [
      L(
        "cv-employers",
        "What employers look for",
        8,
        "Employers hire people who can solve their problems. Your application must prove you have the skills, attitude and potential they need.",
        TABLE(
          ["Employers want", "How you show it"],
          ["Relevant skills", "Projects, courses, certificates, internships"],
          ["Results", "Numbers: improved, reduced, built, served"],
          ["Reliability", "References, consistent experience, punctuality"],
          ["Communication", "Clear CV, cover letter and interview answers"],
          ["Teamwork", "Group projects, clubs, volunteering"],
          ["Willingness to learn", "Self-learning, new tools, side projects"],
        ),
        {
          about: [
            "Recruiters often spend under a minute scanning a CV at first. They look for job title match, key skills, education and evidence of results. Make these easy to find.",
            "For fresh graduates, projects, internships (field attachments), leadership in clubs, volunteering and freelance work count as experience.",
            'Soft skills matter: communication, problem-solving, teamwork, time management. Show them through examples, not adjectives ("hard-working" proves nothing).',
          ],
          steps: [
            "Collect 5 job adverts in your field.",
            "Highlight repeated skills and requirements.",
            "List your evidence for each.",
            "Identify gaps.",
            "Plan how to fill one gap this month.",
          ],
          example:
            "Five electrical technician adverts all mention AutoCAD, solar installation and wiring regulations. A student adds her solar field attachment and an AutoCAD course project to the top of her CV, and gets two interview calls.",
          mistakes: [
            "Generic CVs not matched to the job.",
            "Listing duties without results.",
            "Using empty adjectives.",
          ],
          practice: [
            "Analyse 5 adverts and list top skills.",
            "Write one result-based achievement.",
            "Find a free course to fill a skill gap.",
          ],
        },
        [
          Q(
            "Strongest evidence of a skill?",
            [
              "A project or result you achieved",
              'Saying "I am hard-working"',
              "A long hobby list",
              "A big photo",
            ],
            0,
            "Show, don't tell.",
          ),
          Q(
            "For fresh graduates, experience can include…",
            [
              "Projects, internships, clubs, volunteering",
              "Nothing",
              "Only paid jobs",
              "Only government jobs",
            ],
            0,
            "All count.",
          ),
          Q(
            "Recruiters' first CV scan often takes…",
            ["Under a minute", "One hour", "One day", "A week"],
            0,
            "Make key info easy to find.",
          ),
        ],
        matchLab(
          "Strong evidence or weak claim?",
          ["Strong evidence", "Weak claim"],
          [
            ['"Installed 12 solar home systems during field attachment"', "Strong evidence"],
            ['"I am a hard-working person"', "Weak claim"],
            ['"Built an Excel dashboard used by 4 managers"', "Strong evidence"],
            ['"Good team player"', "Weak claim"],
            ['"Led a 6-member team to win DIT innovation week"', "Strong evidence"],
            ['"Fast learner"', "Weak claim"],
          ],
          "Specific actions and numbers prove skills.",
        ),
      ),
      L(
        "cv-self-assess",
        "Know yourself: skills, values and goals",
        8,
        "A strong application starts with knowing what you offer and what you want.",
        UL(
          "Technical skills (AutoCAD, Python, Excel, wiring).",
          "Transferable skills (communication, leadership).",
          "Achievements with numbers.",
          "Values: what matters in a workplace.",
          "Career goals: 1-year and 5-year.",
          "Preferred industries and roles.",
        ),
        {
          about: [
            "Skills inventory: list everything you've done in classes, projects, part-time work and clubs, then name the skills each used. You'll discover more than you expect.",
            "Values guide choices: stability, growth, impact, salary, location, flexibility. A job that fits your values is easier to excel in.",
            'Clear goals help write targeted CVs and answer "Where do you see yourself in 5 years?" confidently.',
          ],
          steps: [
            "List 10 things you've done.",
            "Name the skills each used.",
            "Write 3 achievements with numbers.",
            "Rank your top 5 values.",
            "Write a 1-sentence career goal.",
          ],
          example:
            'A student thinks she has "no experience". Her inventory shows she managed a class WhatsApp group of 80, organised a fundraising event (TSh 1.2M raised) and built two Arduino projects: leadership, finance and technical skills.',
          mistakes: [
            "Underestimating student experience.",
            "Applying to everything without direction.",
            "No clear goal.",
          ],
          practice: [
            "Complete a skills inventory.",
            "Rank your values.",
            "Write a career goal sentence.",
          ],
        },
        [
          Q(
            "Transferable skills are…",
            [
              "Useful across many jobs (e.g. communication)",
              "Only technical",
              "Only for one company",
              "Unimportant",
            ],
            0,
            "Portable.",
          ),
          Q(
            "Why know your values?",
            ["To choose jobs that fit you", "To impress friends", "Required on CVs", "No reason"],
            0,
            "Fit and motivation.",
          ),
          Q(
            "Organising a fundraiser shows…",
            ["Leadership and planning", "Nothing", "Only cooking", "Only typing"],
            0,
            "Real skills.",
          ),
        ],
        matchLab(
          "Technical or transferable skill?",
          ["Technical", "Transferable"],
          [
            ["AutoCAD drawing", "Technical"],
            ["Leading a study group", "Transferable"],
            ["Python scripting", "Technical"],
            ["Explaining ideas to customers", "Transferable"],
            ["Soldering and PCB assembly", "Technical"],
            ["Managing time under pressure", "Transferable"],
          ],
          "Job-specific tools vs skills used everywhere.",
        ),
      ),
      L(
        "cv-research",
        "Researching jobs and employers",
        8,
        "Research helps you target the right opportunities and tailor your application.",
        UL(
          "Read the advert carefully: duties, requirements, deadline.",
          "Visit the company website and social media.",
          "Understand products, customers, values, news.",
          "Find people who work there (LinkedIn).",
          "Check salary ranges.",
          "Note application instructions exactly.",
        ),
        {
          about: [
            'Job adverts separate "required" from "preferred" qualifications. Apply if you meet most requirements and can show potential for the rest.',
            "Following instructions is a test: many candidates are rejected for wrong file formats, missing documents or late submissions.",
            'Company research feeds into your cover letter and interview: "I noticed your expansion of solar mini-grids in Lake Zone…" shows genuine interest.',
          ],
          steps: [
            "Read the advert twice.",
            "Highlight required skills.",
            "Research the company.",
            "Note 2 facts to mention.",
            "Check instructions and deadline.",
          ],
          example:
            'An advert asks for "CV and cover letter in one PDF named FirstName_LastName". Half the applicants send separate Word files and are filtered out. A candidate who follows instructions gets shortlisted.',
          mistakes: [
            "Ignoring instructions.",
            "Applying after the deadline.",
            "No company research.",
          ],
          practice: [
            "Analyse one advert in a table.",
            "Research a company and note 3 facts.",
            "Create a job tracker spreadsheet.",
          ],
        },
        [
          Q(
            '"Preferred" qualifications are…',
            ["Nice to have, not mandatory", "Mandatory", "Irrelevant", "Only for managers"],
            0,
            "Apply if you meet most.",
          ),
          Q(
            "Wrong file format in application may…",
            ["Get you filtered out", "Help you stand out", "Not matter ever", "Be ignored"],
            0,
            "Follow instructions.",
          ),
          Q(
            "Company research helps…",
            ["Tailor your letter and interview", "Waste time", "Nothing", "Only salary talk"],
            0,
            "Show interest.",
          ),
        ],
        orderLab(
          "Order the steps before applying.",
          [
            "Read the advert carefully twice",
            "Highlight required skills and documents",
            "Research the company",
            "Tailor your CV to the advert",
            "Write a targeted cover letter",
            "Check instructions, file names and deadline",
          ],
          "Understand → research → tailor → check.",
        ),
      ),
      L(
        "cv-formats",
        "CV formats and layout",
        9,
        "A clean, well-structured CV makes information easy to find.",
        TABLE(
          ["Format", "Best for"],
          ["Reverse-chronological", "Most people; recent experience first"],
          ["Skills-based (functional)", "Career changers, gaps (use carefully)"],
          ["Combination", "Strong skills + relevant experience"],
          ["Academic CV", "Research/teaching roles; publications"],
        ),
        {
          about: [
            "Length: 1 page for students/fresh graduates, 2 pages for experienced professionals. Academic CVs can be longer.",
            "Design: clear headings, consistent fonts (11–12 pt body), enough white space, simple layout. Avoid heavy graphics, tables that break ATS, and photos unless the region/employer expects them.",
            "Save and send as PDF named clearly: Asha_Juma_CV.pdf. Keep an editable version for tailoring.",
          ],
          steps: [
            "Choose reverse-chronological format.",
            "Set margins and fonts.",
            "Add clear section headings.",
            "Keep to 1–2 pages.",
            "Export to PDF with a clear name.",
          ],
          example:
            "A colourful 3-page CV with tables and icons is unreadable in an ATS. A one-page clean version with standard headings passes the ATS and reads well on phones.",
          mistakes: [
            "3+ pages for fresh graduates.",
            "Fancy designs that break ATS.",
            "File names like CV_final_final.docx.",
          ],
          practice: [
            "Choose a clean template.",
            "Cut your CV to one page.",
            "Rename your file properly.",
          ],
        },
        [
          Q(
            "Best format for most fresh graduates?",
            ["Reverse-chronological", "Functional only", "Video CV", "Handwritten"],
            0,
            "Standard and clear.",
          ),
          Q(
            "Ideal CV length for a student?",
            ["1 page", "4 pages", "10 pages", "Half a line"],
            0,
            "Concise.",
          ),
          Q(
            "Best file name?",
            ["Asha_Juma_CV.pdf", "CV final final.docx", "document1.docx", "mycv(3).pdf"],
            0,
            "Professional.",
          ),
        ],
        orderLab(
          "Order the sections of a graduate CV (reverse-chronological).",
          [
            "Name and contact details",
            "Professional summary",
            "Education",
            "Projects and experience",
            "Skills",
            "Certifications and achievements",
            "Referees",
          ],
          "Most important and relevant first.",
        ),
      ),
      L(
        "cv-contact",
        "Contact details and headline",
        7,
        "The top of your CV must be clear and professional: who you are and how to reach you.",
        UL(
          "Full name in large text.",
          "Professional headline (e.g. Electrical Engineer | Solar & IoT).",
          "Phone number with country code (+255…).",
          "Professional email.",
          "City/region (not full home address).",
          "LinkedIn, GitHub or portfolio link.",
        ),
        {
          about: [
            "Personal details like date of birth, religion, tribe, marital status and ID numbers are usually unnecessary and can lead to bias. Include only what the employer requests.",
            'A headline tells recruiters instantly what you do: "Final-year BEng Electrical student | Solar PV, ESP32 IoT, Python".',
            "Check links work and phone numbers are correct. Recruiters won't search for you if the number is wrong.",
          ],
          steps: [
            "Write your name clearly.",
            "Add a targeted headline.",
            "Add phone, email and city.",
            "Add one or two professional links.",
            "Test links and numbers.",
          ],
          example:
            "A candidate's CV shows email coolboy2000@… and a broken LinkedIn link. Changing to juma.mwita@gmail.com and a working portfolio link brings more recruiter contact.",
          mistakes: [
            "Unprofessional email.",
            "Including ID numbers and too much personal info.",
            "Broken links.",
          ],
          practice: [
            "Write your headline.",
            "Create a professional email.",
            "Shorten your LinkedIn URL.",
          ],
        },
        [
          Q(
            "Which personal detail is usually unnecessary?",
            ["Religion or tribe", "Phone number", "Email", "City"],
            0,
            "Avoid bias.",
          ),
          Q(
            "A headline should…",
            ["Summarise role and key skills", "List hobbies", "Be a quote", "Be your ID"],
            0,
            "Instant clarity.",
          ),
          Q(
            "Phone number format?",
            ["+255 7XX XXX XXX", "Without any digits", "Only landline", "Not included"],
            0,
            "Reachable.",
          ),
        ],
        writeLab(
          "Write a CV header: name, headline, phone with +255, professional email, city and one link (each on its own line).",
          [
            { type: "count", pattern: "\\n", min: 4, label: "At least 5 lines" },
            { type: "any", words: ["+255"], label: "Phone with +255" },
            { type: "count", pattern: "[a-z0-9._]+@[a-z0-9.]+", min: 1, label: "Email address" },
            {
              type: "any",
              words: ["linkedin", "github", "portfolio", "http", ".com", ".io"],
              label: "A professional link",
            },
            {
              type: "any",
              words: ["|", "engineer", "student", "developer", "technician", "designer"],
              label: "A headline",
            },
          ],
          "Name / headline / phone / email / city / link.",
          {
            rows: 6,
            example:
              "ASHA JUMA\nFinal-year BEng Electrical Student | Solar PV, ESP32 IoT, Python\n+255 712 345 678\nasha.juma@gmail.com\nDar es Salaam, Tanzania\nlinkedin.com/in/ashajuma",
          },
        ),
      ),
      L(
        "cv-no-experience",
        "No experience? Building evidence fast",
        8,
        "Many graduates feel stuck: jobs need experience, but experience needs jobs. You can build evidence quickly.",
        UL(
          "Personal projects solving real problems.",
          "Volunteering (NGOs, schools, community).",
          "Freelance or micro-jobs for small businesses.",
          "Competitions and hackathons.",
          "Online certifications with projects.",
          "Student clubs and leadership roles.",
        ),
        {
          about: [
            "A 4–6 week project with a real user (a shop, a farmer, a school) creates CV bullets, a portfolio item and a referee at the same time.",
            'Volunteering counts as experience when described with achievements: "Taught basic computer skills to 40 secondary students over 6 weeks".',
            "Gaps in your CV: explain honestly and positively (caring for family, studying, building projects). Show what you learned.",
          ],
          steps: [
            "Pick a skill your target jobs need.",
            "Find a real user with a problem.",
            "Deliver a small project in 4–6 weeks.",
            "Document results with numbers.",
            "Ask for a testimonial.",
          ],
          example:
            "A graduate without internships builds a stock tracking sheet for his uncle's hardware shop, reducing stock-outs by 30%. He adds it to his CV and portfolio and discusses it in every interview.",
          mistakes: [
            "Waiting for someone to give you experience.",
            "Projects without real users.",
            "Hiding gaps or lying about them.",
          ],
          practice: [
            "Identify one real problem you can solve this month.",
            "Find one volunteering opportunity.",
            "Write a CV line for a volunteer activity.",
          ],
        },
        [
          Q(
            "Fastest way to build evidence?",
            [
              "A real project with a real user",
              "Waiting for a job",
              "Long CV summaries",
              "Adding hobbies",
            ],
            0,
            "Proof.",
          ),
          Q(
            "Volunteering counts when…",
            ["Described with achievements", "Never", "Only if paid", "Only abroad"],
            0,
            "It's experience.",
          ),
          Q(
            "CV gaps should be…",
            [
              "Explained honestly and positively",
              "Hidden with fake jobs",
              "Ignored in interviews",
              "Filled with lies",
            ],
            0,
            "Honesty.",
          ),
        ],
        writeLab(
          "Write a CV bullet (15–35 words) for a volunteer or personal project, starting with an action verb and including a number.",
          [
            { type: "minWords", n: 12, label: "At least 12 words" },
            { type: "maxWords", n: 35, label: "No more than 35 words" },
            { type: "count", pattern: "\\d", min: 1, label: "Includes a number" },
            {
              type: "count",
              pattern:
                "^(Built|Taught|Created|Designed|Organised|Organized|Led|Developed|Installed|Trained|Repaired|Volunteered|Set up)",
              min: 1,
              label: "Starts with an action verb",
            },
          ],
          "Action verb + what + who + result.",
          {
            rows: 2,
            example:
              "Built an Excel stock tracker for a family hardware shop, reducing stock-outs by 30% over two months and saving about 4 hours of counting per week.",
          },
        ),
      ),
      L(
        "cv-proofread",
        "Common CV mistakes and proofreading",
        7,
        "Small mistakes can cost interviews. A careful final check makes your CV professional.",
        UL(
          "Spelling and grammar errors.",
          "Inconsistent dates and formatting.",
          "Wrong company name in tailored versions.",
          "Unprofessional email or photo.",
          "Lies or exaggeration.",
          "Too long, too dense, or irrelevant content.",
        ),
        {
          about: [
            "Proofreading methods: read aloud, read backwards for spelling, print it, use spell check, and ask a friend or mentor to review.",
            "Consistency: same date format (Jan 2025 – Dec 2025), same bullet style, same tense, aligned spacing.",
            "Lies are dangerous: employers verify certificates and call referees. A discovered lie ends your chances and harms your reputation.",
          ],
          steps: [
            "Run spell check.",
            "Read aloud slowly.",
            "Check dates and formatting consistency.",
            "Verify company names and links.",
            "Get a second reviewer.",
          ],
          example:
            'A candidate sends a CV mentioning "my passion for working at SolarMax" to a different company, SunPower. The recruiter rejects it immediately.',
          mistakes: [
            "Skipping proofreading.",
            "Mixed date formats.",
            "Wrong company names after copy-paste.",
          ],
          practice: [
            "Proofread your CV using 3 methods.",
            "Standardise dates and bullets.",
            "Ask a friend to review your CV.",
          ],
        },
        [
          Q(
            "Effective proofreading method?",
            [
              "Reading aloud",
              "Reading very fast once",
              "Only trusting spell check",
              "Never reading",
            ],
            0,
            "Catches errors.",
          ),
          Q(
            "Wrong company name in a cover letter…",
            ["Often leads to rejection", "Doesn't matter", "Looks creative", "Is required"],
            0,
            "Attention to detail.",
          ),
          Q(
            "Exaggerating qualifications…",
            [
              "Can be discovered and ruin your chances",
              "Is expected",
              "Always works",
              "Is legal advice",
            ],
            0,
            "Honesty.",
          ),
        ],
        matchLab(
          "Fine or mistake?",
          ["Fine", "Mistake"],
          [
            ['Dates all formatted as "Jan 2025 – Jun 2025"', "Fine"],
            ["Email: babygirl_2000@…", "Mistake"],
            ["Mixing past and present tense for a past job", "Mistake"],
            ["One-page CV with clear headings", "Fine"],
            ["Cover letter naming a different company", "Mistake"],
            ["PDF named Asha_Juma_CV.pdf", "Fine"],
          ],
          "Consistency and professionalism.",
        ),
      ),
    ]),
    chapter("Writing a strong CV and letter", "intermediate", [
      L(
        "cv-summary",
        "Professional summary",
        8,
        "A summary is 2–4 lines at the top of your CV that sells your value for this specific job.",
        UL(
          "Who you are (role/level).",
          "Key skills relevant to the job.",
          "A top achievement with a number.",
          "What you're seeking/offering.",
          "Tailor to each job.",
          "No clichés.",
        ),
        {
          about: [
            'Formula: [Role] with [skills/experience] who [achievement]. Seeking [role] to [contribute]. Example: "Final-year electrical engineering student skilled in solar PV design and ESP32 IoT, who built a remote monitoring system for 3 rural sites. Seeking a solar technician internship to support reliable installations."',
            'Avoid: "hard-working, passionate, team player" without proof. Recruiters skip these.',
            "Mirror keywords from the advert naturally; this helps both ATS and human readers.",
          ],
          steps: [
            "Read the advert's key requirements.",
            "Pick your 2–3 most relevant skills.",
            "Add one quantified achievement.",
            "State the target role.",
            "Cut to 2–4 lines.",
          ],
          example:
            'Generic: "Hard-working graduate seeking a challenging role." Tailored: "Electrical graduate with hands-on solar installation (12 systems) and AutoCAD skills, seeking a field technician role at SunPower TZ."',
          mistakes: [
            "Generic objective statements.",
            "Too long (8+ lines).",
            "Clichés without evidence.",
          ],
          practice: ["Write 2 summaries for different jobs.", "Remove clichés.", "Add one number."],
        },
        [
          Q(
            "A good summary includes…",
            [
              "Role, relevant skills and a quantified achievement",
              "Hobbies",
              "Family details",
              "Clichés",
            ],
            0,
            "Value proposition.",
          ),
          Q("Ideal length?", ["2–4 lines", "A full page", "1 word", "10 lines"], 0, "Concise."),
          Q(
            "Summaries should be…",
            [
              "Tailored to each job",
              "The same for all jobs",
              "Copied from the internet",
              "Optional always",
            ],
            0,
            "Relevance.",
          ),
        ],
        writeLab(
          "Write a CV summary (30–70 words) for a solar technician internship: role, 2+ relevant skills, one achievement with a number, and target role. Avoid clichés.",
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 70, label: "No more than 70 words" },
            { type: "any", words: ["solar", "pv"], label: "Relevant to solar" },
            { type: "count", pattern: "\\d", min: 1, label: "Achievement with a number" },
            {
              type: "any",
              words: ["seeking", "looking for", "to join", "internship"],
              label: "States the target role",
            },
            {
              type: "none",
              words: ["hard-working", "hardworking", "passionate", "team player", "go-getter"],
              label: "No clichés",
            },
          ],
          "Role + skills + achievement + target.",
          {
            rows: 4,
            example:
              "Final-year electrical engineering student skilled in solar PV sizing, wiring and ESP32 monitoring. Installed 12 solar home systems during field attachment and built a remote battery monitor for 3 sites. Seeking a solar technician internship to support safe, reliable installations.",
          },
        ),
      ),
      L(
        "cv-experience",
        "Experience and achievement bullets",
        10,
        "Experience bullets should show what you achieved, not just what you were responsible for.",
        UL(
          "Start with strong action verbs (Built, Installed, Led, Reduced).",
          "Add what, how and result.",
          "Quantify: numbers, %, money, time.",
          "3–5 bullets per role.",
          "Most relevant bullets first.",
          "Past tense for past roles.",
        ),
        {
          about: [
            'Formula: Action verb + task + tool/method + result. "Designed an Excel inventory tracker using XLOOKUP that cut stock-count time by 50%."',
            "No numbers? Estimate honestly (approximately 30 customers/day), or use scope (for a 6-member team, across 3 sites).",
            'Duties vs achievements: "Responsible for customer service" vs "Handled 40+ customer queries daily with 95% positive feedback".',
          ],
          steps: [
            "List what you did in each role/project.",
            "Turn each into action + method + result.",
            "Add numbers.",
            "Order by relevance.",
            "Cut weak bullets.",
          ],
          example:
            'Before: "Did attachment at TANESCO." After: "Assisted technicians in maintaining 11 kV distribution lines across 4 substations; documented 25 fault reports used for maintenance planning."',
          mistakes: ['"Responsible for…" duty lists.', "No numbers.", "Too many bullets."],
          practice: [
            "Rewrite 5 duty bullets as achievements.",
            "Add numbers to 3 bullets.",
            "Build a list of action verbs.",
          ],
        },
        [
          Q(
            "Best bullet?",
            [
              '"Reduced stock-count time by 50% with an Excel tracker"',
              '"Responsible for stock"',
              '"Did stock"',
              '"Stock things"',
            ],
            0,
            "Action + result.",
          ),
          Q(
            "Bullets should start with…",
            ["Action verbs", '"I was"', '"Responsible for"', "Dates"],
            0,
            "Strong verbs.",
          ),
          Q(
            "If you lack exact numbers…",
            [
              "Use honest estimates or scope",
              "Invent big numbers",
              "Skip results entirely",
              "Use emojis",
            ],
            0,
            "Honesty.",
          ),
        ],
        writeLab(
          'Rewrite this weak bullet into a strong achievement bullet (15–35 words): "Responsible for helping customers at the electronics shop." Start with an action verb and include a number.',
          [
            { type: "minWords", n: 12, label: "At least 12 words" },
            { type: "maxWords", n: 35, label: "No more than 35 words" },
            {
              type: "none",
              words: ["responsible for", "helping customers at"],
              label: "No duty wording",
            },
            { type: "count", pattern: "\\d", min: 1, label: "Includes a number" },
            {
              type: "count",
              pattern:
                "^(Advised|Served|Handled|Assisted|Resolved|Increased|Helped|Recommended|Sold|Supported|Guided|Managed)",
              min: 1,
              label: "Starts with an action verb",
            },
          ],
          "Action verb + what + how + result.",
          {
            rows: 2,
            example:
              "Advised 30+ customers daily on choosing solar kits and components, increasing accessory sales by 20% over three months.",
          },
        ),
      ),
      L(
        "cv-education",
        "Education, projects and certifications",
        8,
        "For students and graduates, education and projects are often the strongest sections.",
        UL(
          "Degree/diploma, institution, years, (GPA if strong).",
          "Relevant courses and final-year project.",
          "Projects with tools and results.",
          "Certifications (Cisco, Google, Microsoft, SwiftTech Academy).",
          "Awards and competitions.",
          "Exclude secondary school details if you have higher education (unless asked).",
        ),
        {
          about: [
            'Projects prove skills: "ESP32 smart energy meter: measured household consumption via CT sensor, sent data to a web dashboard; 3% error vs reference meter."',
            "GPA: include if good (e.g. 4.0/5.0 or First Class/Upper Second). Otherwise, focus on relevant courses and projects.",
            "Certifications should be relevant and verifiable. Include issuing organisation and year; add a verification link if available.",
          ],
          steps: [
            "List qualifications in reverse order.",
            "Add 2–3 relevant projects with results.",
            "Add relevant certifications.",
            "Add awards.",
            "Remove irrelevant old details.",
          ],
          example:
            'A student adds "Final-year project: AI-based solar power output prediction (Python, scikit-learn), R² = 0.92 on 12 months of data". Interviewers ask about it in every interview.',
          mistakes: [
            "Listing all school levels back to primary.",
            "Projects without tools/results.",
            "Irrelevant certificates.",
          ],
          practice: [
            "Write 2 project entries with results.",
            "List relevant certificates.",
            "Decide whether to include GPA.",
          ],
        },
        [
          Q(
            "Best project entry includes…",
            [
              "Tools used and measurable results",
              "Only the title",
              "Group members' phone numbers",
              "Nothing",
            ],
            0,
            "Evidence.",
          ),
          Q(
            "Include GPA when…",
            ["It's strong or requested", "Always, even if low", "Never", "Only on page 3"],
            0,
            "Strategic.",
          ),
          Q(
            "Primary school details on a graduate CV?",
            ["Usually unnecessary", "Essential", "Always first", "Required by law"],
            0,
            "Relevance.",
          ),
        ],
        writeLab(
          "Write a CV project entry (25–60 words) for a technical project: title, tools, what it does, and a measurable result.",
          [
            { type: "minWords", n: 25, label: "At least 25 words" },
            { type: "maxWords", n: 60, label: "No more than 60 words" },
            {
              type: "count",
              pattern:
                "python|esp32|arduino|excel|autocad|proteus|ltspice|c\\+\\+|react|sql|matlab",
              min: 1,
              label: "Names tools",
            },
            { type: "count", pattern: "\\d", min: 1, label: "Includes a measurable result" },
          ],
          "Title (tools): what it does; result.",
          {
            rows: 3,
            example:
              "Smart Energy Meter (ESP32, CT sensor, Python): measures household power use and sends readings every minute to a web dashboard. Tested in 5 homes with under 3% error compared with a reference meter.",
          },
        ),
      ),
      L(
        "cv-skills",
        "Skills section",
        7,
        "A skills section lets recruiters and ATS quickly match you to the job.",
        UL(
          "Group skills: technical, software, languages, soft skills.",
          "Use keywords from the advert.",
          'Be specific ("Excel: PivotTables, XLOOKUP").',
          "Show level honestly (basic, intermediate, advanced).",
          "Languages: Swahili (native), English (fluent).",
          "Don't list skills you can't demonstrate.",
        ),
        {
          about: [
            'Specific skills are more credible: "Python (pandas, scikit-learn)" beats "programming"; "Wiring to TBS standards" beats "electrical".',
            "Rating bars and stars are meaningless to recruiters and confuse ATS. Use words or evidence instead.",
            "Interviewers may test any listed skill. Only include what you can explain and use.",
          ],
          steps: [
            "List all your skills.",
            "Match them to the advert keywords.",
            "Group them.",
            "Add specifics.",
            "Remove unprovable skills.",
          ],
          example:
            'A candidate lists "Excel (advanced)" but can\'t create a PivotTable in a test. Another lists "Excel: SUMIFS, PivotTables, charts" and demonstrates all three confidently.',
          mistakes: ["Skill rating bars.", "Vague skills.", "Exaggerated levels."],
          practice: [
            "Create grouped skills.",
            "Add specifics to each skill.",
            "Remove one exaggerated skill.",
          ],
        },
        [
          Q(
            "Best skills entry?",
            ['"Excel: SUMIFS, PivotTables, charts"', '"Computer"', '"Excel ★★★★☆"', '"Everything"'],
            0,
            "Specific.",
          ),
          Q(
            "Skill rating bars are…",
            ["Unclear and ATS-unfriendly", "Required", "Very precise", "Always good"],
            0,
            "Avoid.",
          ),
          Q(
            "Include skills that…",
            ["You can demonstrate", "You saw once", "Your friend has", "Are trendy"],
            0,
            "Honesty.",
          ),
        ],
        matchLab(
          "Group each skill.",
          ["Technical", "Software/tools", "Soft skills"],
          [
            ["Solar PV sizing", "Technical"],
            ["AutoCAD", "Software/tools"],
            ["Team leadership", "Soft skills"],
            ["Soldering SMD components", "Technical"],
            ["Microsoft Excel", "Software/tools"],
            ["Customer communication", "Soft skills"],
          ],
          "Field skills, tools, interpersonal skills.",
        ),
      ),
      L(
        "cv-ats",
        "Applicant tracking systems (ATS)",
        9,
        "Many employers use software to filter CVs before a human sees them. ATS-friendly CVs get through.",
        UL(
          "Use standard headings (Education, Experience, Skills).",
          "Include keywords from the advert.",
          "Simple layout: avoid text boxes, images, complex tables.",
          "Common fonts (Calibri, Arial).",
          "Submit in requested format (PDF or DOCX).",
          "Spell out acronyms once (Photovoltaic (PV)).",
        ),
        {
          about: [
            "ATS parse text into fields and score keyword matches. If your CV uses a graphic for your name or puts skills in an image, the system may read nothing.",
            'Keywords: use exact terms from the advert ("AutoCAD Electrical", "PLC programming") where truthful.',
            "Test: copy your PDF text into a plain text editor. If the order and words look messy, the ATS may struggle too.",
          ],
          steps: [
            "Extract keywords from the advert.",
            "Add them naturally to summary, skills and bullets.",
            "Remove text boxes and graphics.",
            "Use standard headings.",
            "Test by copying text out of the PDF.",
          ],
          example:
            "A beautiful Canva CV with two columns and icons gets no responses from big companies. A simple one-column version with the same content gets 3 interviews in a month.",
          mistakes: [
            "Graphics-heavy CVs for online portals.",
            "Missing advert keywords.",
            'Unusual headings like "My Journey".',
          ],
          practice: [
            "Do the copy-paste ATS test.",
            "Match 10 advert keywords.",
            "Create an ATS version of your CV.",
          ],
        },
        [
          Q(
            "ATS stands for…",
            [
              "Applicant Tracking System",
              "Automatic Typing Software",
              "Advanced Test Score",
              "Application Transfer Service",
            ],
            0,
            "CV filtering software.",
          ),
          Q(
            "ATS-friendly headings?",
            ["Education, Experience, Skills", "My Story, Vibes", "Icons only", "None"],
            0,
            "Standard.",
          ),
          Q(
            "Quick ATS test?",
            [
              "Copy PDF text into a plain text editor",
              "Print in colour",
              "Add more images",
              "Use 3 columns",
            ],
            0,
            "Check readability.",
          ),
        ],
        calcLab(
          "Keyword match: the advert lists 20 keywords.",
          [
            { label: "Your CV contains 9 of them. Match (%)", answer: 45, tol: 0, unit: "%" },
            { label: "After tailoring you include 16. Match (%)", answer: 80, tol: 0, unit: "%" },
            { label: "Improvement in percentage points", answer: 35, tol: 0, unit: "pts" },
          ],
          "9 ÷ 20; 16 ÷ 20; 80 − 45.",
        ),
      ),
      L(
        "cv-tailoring",
        "Tailoring your CV for each job",
        8,
        "One CV does not fit all. Tailoring increases your chances significantly.",
        UL(
          "Keep a master CV with everything.",
          "Copy and tailor for each job.",
          "Reorder bullets: most relevant first.",
          "Adjust summary and headline.",
          "Add advert keywords truthfully.",
          "Remove irrelevant items to save space.",
        ),
        {
          about: [
            "Tailoring doesn't mean lying; it means selecting and highlighting your most relevant truths.",
            "Time-saving: create 2–3 base versions for your main targets (e.g. solar technician, IT support, data analyst) and fine-tune each application.",
            "Track applications: company, role, date, CV version, status. Helps follow-ups and interview preparation.",
          ],
          steps: [
            "Open your master CV.",
            "Read the advert.",
            "Adjust headline and summary.",
            "Reorder and edit bullets.",
            "Save as a new version and track it.",
          ],
          example:
            "A graduate applies to IT support and solar roles. The IT version leads with networking and troubleshooting; the solar version with installations. Response rates double compared with one generic CV.",
          mistakes: ["Same CV for every job.", "Adding false skills.", "Losing track of versions."],
          practice: [
            "Create a master CV.",
            "Tailor it for one advert.",
            "Start an application tracker.",
          ],
        },
        [
          Q(
            "Tailoring means…",
            [
              "Highlighting your most relevant true experience",
              "Lying",
              "Changing your name",
              "Adding images",
            ],
            0,
            "Relevance.",
          ),
          Q(
            "A master CV contains…",
            ["Everything you've done", "Only one job", "Only hobbies", "Nothing"],
            0,
            "Source document.",
          ),
          Q(
            "Why track applications?",
            ["Follow-ups and interview prep", "To spam employers", "No reason", "To forget them"],
            0,
            "Organisation.",
          ),
        ],
        orderLab(
          "Order the tailoring process.",
          [
            "Open your master CV",
            "Extract keywords from the advert",
            "Update headline and summary",
            "Reorder bullets by relevance",
            "Remove irrelevant items",
            "Save as a named version and log it",
          ],
          "Master → match → edit → save → track.",
        ),
      ),
      L(
        "cv-cover-letter",
        "Writing a cover letter",
        10,
        "A cover letter explains why you want this job and why you're a strong fit, in your own voice.",
        UL(
          "Address to a named person if possible.",
          "Opening: role you're applying for and a hook.",
          "Middle: 2–3 examples matching key requirements.",
          "Why this company specifically.",
          "Closing: enthusiasm and call to action.",
          "One page, 250–400 words.",
        ),
        {
          about: [
            "Don't repeat your CV. Tell a short story of your best evidence and connect it to the company's needs.",
            "Show company knowledge: mention a project, value or expansion that genuinely interests you.",
            'Customise every letter. Generic letters ("Dear Sir/Madam, I am writing to apply for the vacant position…") are easy to spot and ignore.',
          ],
          steps: [
            "Research the company.",
            "Write a strong opening.",
            "Match 2–3 requirements with evidence.",
            "Explain your interest in the company.",
            "Close confidently and proofread.",
          ],
          example:
            'A candidate opens: "When I installed a 3 kW solar system for our department lab, I saw how reliable power changes learning. I\'d love to bring that experience to SunPower TZ as a Field Technician Intern."',
          mistakes: ["Repeating the CV.", "Generic openings.", "Spelling the company name wrong."],
          practice: [
            "Write 3 possible opening lines.",
            "Write a paragraph matching one requirement.",
            "Proofread a letter aloud.",
          ],
        },
        [
          Q(
            "Cover letter length?",
            ["About one page (250–400 words)", "3 pages", "1 sentence", "Unlimited"],
            0,
            "Concise.",
          ),
          Q(
            "Best opening?",
            [
              "A specific hook connecting you to the role",
              '"I am writing to apply…" only',
              "Your date of birth",
              "A joke",
            ],
            0,
            "Engaging.",
          ),
          Q(
            "A cover letter should…",
            [
              "Add stories and motivation, not repeat the CV",
              "Copy the CV",
              "List hobbies",
              "Be generic",
            ],
            0,
            "Complement.",
          ),
        ],
        writeLab(
          "Write the opening paragraph of a cover letter (40–90 words) for a Field Technician Intern role at a solar company. Name the role, include a specific hook and mention the company.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 90, label: "No more than 90 words" },
            {
              type: "any",
              words: ["intern", "technician", "role", "position"],
              label: "Names the role",
            },
            {
              type: "any",
              words: ["when i", "during", "last year", "i installed", "i built", "i led"],
              label: "Includes a specific hook",
            },
            {
              type: "none",
              words: ["i am writing to apply for the vacant"],
              label: "Avoids the generic opening",
            },
          ],
          "Hook story → role → company → why you fit.",
          {
            rows: 5,
            example:
              "When I helped install twelve solar home systems in Kisarawe during my field attachment, I saw how reliable light changed families' evenings. I'm excited to apply for the Field Technician Intern role at SunPower TZ, whose rural mini-grid work I've followed closely, and to bring my hands-on PV and ESP32 monitoring skills to your team.",
          },
        ),
      ),
      L(
        "cv-referees",
        "References and referees",
        6,
        "Referees confirm your skills and character. Choose and prepare them carefully.",
        UL(
          "Choose lecturers, supervisors, managers (not relatives).",
          "Ask permission first.",
          "Share the job advert and your CV with them.",
          "Provide correct names, titles, emails, phones.",
          "2–3 referees are typical.",
          "Thank them and update them on outcomes.",
        ),
        {
          about: [
            "A good referee knows your work well and will speak positively with specific examples. A famous person who barely knows you is less useful.",
            'Prepare referees: tell them which job and which strengths to highlight ("my solar installation skills during attachment").',
            'Some CVs say "References available on request" to save space; this is acceptable unless the advert asks for referees.',
          ],
          steps: [
            "List 3–4 potential referees.",
            "Ask permission.",
            "Send them your CV and the advert.",
            "Add accurate details.",
            "Thank them after.",
          ],
          example:
            "A supervisor called without warning can't remember the student. Another, briefed in advance, describes specific achievements and the candidate gets the job.",
          mistakes: ["Listing relatives.", "Not asking permission.", "Wrong phone numbers."],
          practice: [
            "Write your referee list.",
            "Draft a permission request message.",
            "Send a thank-you message to a past referee.",
          ],
        },
        [
          Q(
            "Best referee?",
            [
              "Your attachment supervisor who knows your work",
              "Your cousin",
              "A celebrity you met once",
              "A friend from church only",
            ],
            0,
            "Knows your work.",
          ),
          Q(
            "Before listing a referee…",
            ["Ask permission", "Surprise them", "Guess their number", "Ignore"],
            0,
            "Courtesy.",
          ),
          Q(
            "Help referees by…",
            [
              "Sharing the advert and your CV",
              "Writing nothing",
              "Asking them to lie",
              "Calling at midnight",
            ],
            0,
            "Preparation.",
          ),
        ],
        writeLab(
          "Write a short message (30–80 words) asking your attachment supervisor to be your referee.",
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 80, label: "No more than 80 words" },
            { type: "any", words: ["referee", "reference"], label: "Asks clearly" },
            {
              type: "any",
              words: ["attach", "cv", "advert", "role", "position"],
              label: "Mentions the job/CV",
            },
            { type: "any", words: ["thank"], label: "Thanks them" },
          ],
          "Greeting → context → request → offer CV/advert → thanks.",
          {
            rows: 4,
            example:
              "Good morning Eng. Mwita. I hope you are well. I'm applying for a Field Technician role at SunPower TZ and would be honoured if you could be one of my referees, based on my solar work during attachment. I can send you my CV and the advert. Thank you for your support.",
          },
        ),
      ),
    ]),
    chapter("Getting hired", "advanced", [
      L(
        "cv-linkedin",
        "LinkedIn profile",
        9,
        "LinkedIn is your online CV and networking platform. Recruiters actively search it.",
        UL(
          "Professional photo and banner.",
          "Headline with role and key skills.",
          "About section: story, skills, goals.",
          "Experience and projects with media.",
          "Skills and endorsements.",
          "Open to work settings (visible to recruiters).",
        ),
        {
          about: [
            'Headlines are searchable: "Electrical Engineer | Solar PV | IoT (ESP32) | Python" helps recruiters find you.',
            "Post regularly about projects, learning and events. Consistency builds visibility.",
            "Recommendations from supervisors and lecturers add credibility; ask after completing good work.",
          ],
          steps: [
            "Upload a clear photo.",
            "Write headline and about section.",
            "Add experience, projects and media.",
            "Add skills.",
            "Turn on Open to Work for recruiters.",
          ],
          example:
            "After updating her headline and posting two project write-ups, a student's profile views rise from 5 to 120 per week, and a recruiter messages her about an internship.",
          mistakes: ["No photo.", "Empty about section.", "Never posting."],
          practice: [
            "Rewrite your headline.",
            "Write a 3-paragraph About.",
            "Post one project update.",
          ],
        },
        [
          Q(
            "LinkedIn headline should include…",
            ["Role and key skills", 'Only "Student"', "Your ID", "A joke"],
            0,
            "Searchable.",
          ),
          Q(
            "Open to Work helps…",
            ["Recruiters find you", "Hide your profile", "Delete posts", "Nothing"],
            0,
            "Visibility.",
          ),
          Q("Recommendations add…", ["Credibility", "Spam", "Ads", "Nothing"], 0, "Social proof."),
        ],
        writeLab(
          "Write a LinkedIn About section (60–150 words): who you are, key skills, a project highlight and what opportunities you're seeking.",
          [
            { type: "minWords", n: 60, label: "At least 60 words" },
            { type: "maxWords", n: 150, label: "No more than 150 words" },
            { type: "any", words: ["i am", "i'm"], label: "First-person introduction" },
            { type: "count", pattern: "\\d", min: 1, label: "Includes a quantified highlight" },
            {
              type: "any",
              words: ["looking for", "seeking", "open to", "interested in"],
              label: "States what you seek",
            },
          ],
          "Intro → skills → project highlight → goal → contact.",
          {
            rows: 7,
            example:
              "I'm a final-year electrical engineering student at DIT who loves turning energy problems into simple, reliable systems. My skills include solar PV design, ESP32 IoT, Python and AutoCAD.\nMy final-year project predicts solar panel power output from weather data with an R² of 0.92, helping installers plan battery storage.\nI'm seeking internships and graduate roles in solar energy and IoT from January 2027. Feel free to connect or message me.",
          },
        ),
      ),
      L(
        "cv-portfolio",
        "Building a portfolio",
        9,
        "A portfolio shows your work: projects, designs, code, reports. It turns claims into proof.",
        UL(
          "Choose 3–6 best projects.",
          "For each: problem, your role, tools, result, images.",
          "Platforms: GitHub, personal website, Google Drive, Behance, Notion.",
          "Keep it updated.",
          "Link it in CV and LinkedIn.",
          "Protect confidential client info.",
        ),
        {
          about: [
            "Quality over quantity: three well-documented projects beat ten unfinished ones.",
            "Engineering portfolios: photos of builds, schematics, PCB layouts, test results, short videos of working prototypes.",
            "For software: GitHub repos with README files (what it does, how to run it, screenshots).",
          ],
          steps: [
            "Pick your best projects.",
            "Write a short case study for each.",
            "Add images/videos.",
            "Publish on a platform.",
            "Link everywhere.",
          ],
          example:
            "An applicant includes a link to a portfolio with a 30-second video of her ESP32 water-level alarm working. The interviewer watches it before the interview and starts with a job-specific discussion.",
          mistakes: ["No visuals.", "Unfinished projects.", "Broken links."],
          practice: [
            "Write one case study.",
            "Create a GitHub README.",
            "Record a 30-second project demo.",
          ],
        },
        [
          Q(
            "Ideal number of portfolio projects?",
            ["3–6 strong ones", "50", "0", "Only 1 forever"],
            0,
            "Quality.",
          ),
          Q(
            "A project case study includes…",
            ["Problem, role, tools, result, images", "Only the title", "Prices only", "Nothing"],
            0,
            "Story.",
          ),
          Q(
            "For code projects, include…",
            [
              "README with description and screenshots",
              "No documentation",
              "Passwords",
              "Only binaries",
            ],
            0,
            "Usability.",
          ),
        ],
        orderLab(
          "Order a portfolio case study.",
          [
            "Project title and one-line summary",
            "The problem",
            "Your role and team",
            "Tools and approach",
            "Results with numbers",
            "Images, video or links",
          ],
          "Problem → role → how → results → proof.",
        ),
      ),
      L(
        "cv-finding-jobs",
        "Finding opportunities",
        8,
        "Opportunities are found through many channels. Use several at once.",
        UL(
          "Job sites: LinkedIn, BrighterMonday, Ajira Portal (public sector), company career pages.",
          "University career office and notice boards.",
          "Networking and referrals.",
          "Professional associations and events.",
          "Internship and graduate programmes.",
          "Freelance platforms for experience.",
        ),
        {
          about: [
            "Hidden job market: many jobs are filled through referrals before advertising. Networking and direct approaches matter.",
            "Speculative applications: email companies you admire with a tailored CV and short letter, even without an advert.",
            "Beware of job scams: real employers don't ask for payment to process applications or guarantee jobs for fees. Verify companies.",
          ],
          steps: [
            "Set up job alerts on 2 sites.",
            "Check university career channels weekly.",
            "Attend one event per month.",
            "Send 2 speculative applications.",
            "Track everything.",
          ],
          example:
            "A graduate applies to 30 online adverts with no response, then sends 5 targeted speculative emails to solar companies and gets 2 interviews within 3 weeks.",
          mistakes: [
            "Only using one job site.",
            'Paying "agents" for jobs.',
            "Waiting for adverts only.",
          ],
          practice: [
            "Set up job alerts.",
            "Draft a speculative application email.",
            "Identify 10 target companies.",
          ],
        },
        [
          Q(
            "Hidden job market means…",
            [
              "Jobs filled through networks before advertising",
              "Illegal jobs",
              "Night shifts",
              "Jobs abroad only",
            ],
            0,
            "Referrals.",
          ),
          Q(
            "A company asks for a fee to process your job application…",
            ["Likely a scam", "Normal", "Required by law", "A bonus"],
            0,
            "Red flag.",
          ),
          Q(
            "Public sector jobs in Tanzania are often on…",
            ["Ajira Portal", "TikTok only", "Gaming sites", "None"],
            0,
            "Official portal.",
          ),
        ],
        matchLab(
          "Genuine opportunity or likely scam?",
          ["Genuine", "Likely scam"],
          [
            ["Company career page with clear role and contact", "Genuine"],
            ['"Pay TSh 50,000 registration to guarantee a job"', "Likely scam"],
            ["University career office internship list", "Genuine"],
            ["WhatsApp job offer with salary 3× market and no interview", "Likely scam"],
            ["Ajira Portal advert", "Genuine"],
            ['"Send ID copy and bank PIN to finalise hiring"', "Likely scam"],
          ],
          "Real employers don't charge fees or ask for PINs.",
        ),
      ),
      L(
        "cv-application-email",
        "Application emails and online forms",
        8,
        "How you send your application matters: email body, attachments and online forms.",
        UL(
          "Subject: Application – [Role] – [Your Name].",
          "Short email body (cover letter attached or in body as requested).",
          "Attach PDF files with clear names.",
          "Check required documents (certificates, ID copies).",
          "Online forms: prepare answers in a document first.",
          "Confirm submission and keep copies.",
        ),
        {
          about: [
            "Email body: greeting, role applied for, 2-line value statement, attachments listed, thanks, signature with phone.",
            "Total attachment size: keep under ~10 MB; compress scanned certificates. Combine into one PDF if requested.",
            "Online portals can time out. Write long answers in a document first, then paste. Save screenshots of submission confirmations.",
          ],
          steps: [
            "Prepare documents as PDFs.",
            "Name files clearly.",
            "Write subject and body.",
            "Attach and double-check.",
            "Send and record.",
          ],
          example:
            'Two candidates apply by email. One sends "cv" as subject with 8 blurry photos of certificates. The other sends a clear subject, short body and one combined PDF. The second is shortlisted.',
          mistakes: ["Empty email body.", "Phone photos of documents.", "Wrong role in subject."],
          practice: [
            "Write an application email template.",
            "Merge certificates into one PDF.",
            "Create a submission log.",
          ],
        },
        [
          Q(
            "Best subject?",
            ["Application – Field Technician – Asha Juma", "cv", "Job", "Hi"],
            0,
            "Clear.",
          ),
          Q(
            "Certificates should be sent as…",
            ["Clear scanned PDFs", "Blurry photos", "Voice notes", "Screenshots of WhatsApp"],
            0,
            "Professional.",
          ),
          Q(
            "For long online forms…",
            [
              "Draft answers in a document first",
              "Type directly and hope",
              "Skip questions",
              "Use one word",
            ],
            0,
            "Avoid losing work.",
          ),
        ],
        writeLab(
          "Write an application email (50–120 words) with Subject:, greeting, role, short value statement, attachments list, thanks and signature with phone.",
          [
            { type: "any", words: ["subject:"], label: "Subject line" },
            { type: "any", words: ["application"], label: "Says it's an application" },
            {
              type: "any",
              words: ["attached", "attachment", "please find"],
              label: "Mentions attachments",
            },
            { type: "any", words: ["+255", "0"], label: "Phone in signature" },
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 120, label: "No more than 120 words" },
          ],
          "Subject → greeting → role → value → attachments → thanks → signature.",
          {
            rows: 8,
            example:
              "Subject: Application – Field Technician Intern – Asha Juma\n\nDear Ms. Kileo,\nPlease find attached my application for the Field Technician Intern position. I'm a final-year electrical engineering student with hands-on experience installing 12 solar home systems and building ESP32 monitoring tools.\nAttached: CV, cover letter and academic certificates (one PDF).\nThank you for considering my application.\nKind regards,\nAsha Juma\n+255 712 345 678",
          },
        ),
      ),
      L(
        "cv-interview-prep",
        "Preparing for interviews",
        10,
        "Preparation turns interviews from stressful to manageable.",
        UL(
          "Research company and role.",
          "Prepare answers to common questions.",
          "Prepare 5 STAR stories.",
          "Prepare questions to ask.",
          "Plan logistics: route, time, documents, outfit.",
          "Practise with a friend or record yourself.",
        ),
        {
          about: [
            "Common questions: Tell me about yourself; Why this company; Strengths and weaknesses; A challenge you overcame; Where do you see yourself in 5 years; Why should we hire you?",
            "Technical interviews: revise fundamentals in your field (Ohm's law, power calculations, wiring standards, Python basics) and be ready to explain your projects in depth.",
            'Weakness answers: choose a real but non-critical weakness and show improvement: "I used to struggle with public speaking, so I joined the debate club and now present confidently."',
          ],
          steps: [
            "Research thoroughly.",
            "Write answers to 10 common questions.",
            "Practise aloud.",
            "Prepare documents and route.",
            "Rest well the night before.",
          ],
          example:
            "A candidate expects only general questions but is asked to size a solar system for a 500 W load running 6 hours. Having revised calculations, he answers confidently.",
          mistakes: [
            "Not researching the company.",
            "Memorised robotic answers.",
            "Arriving late.",
          ],
          practice: [
            "Answer 10 common questions on video.",
            "Revise 5 technical fundamentals.",
            "Do a mock interview.",
          ],
        },
        [
          Q(
            "Best weakness answer?",
            [
              "Real, non-critical, with improvement shown",
              '"I have no weaknesses"',
              '"I\'m always late"',
              '"I hate teamwork"',
            ],
            0,
            "Honest growth.",
          ),
          Q(
            "Technical interview prep includes…",
            [
              "Revising fundamentals and your projects",
              "Only dress code",
              "Nothing",
              "Memorising the website",
            ],
            0,
            "Depth.",
          ),
          Q(
            "Arrive…",
            ["10–15 minutes early", "Exactly on time or late", "One hour late", "Any time"],
            0,
            "Punctuality.",
          ),
        ],
        calcLab(
          "Technical prep: size a simple solar system. Load 500 W for 6 hours per day; 5 peak sun hours; battery 12 V.",
          [
            { label: "Daily energy (Wh)", answer: 3000, tol: 0, unit: "Wh" },
            {
              label: "Panel power needed (W) ignoring losses (3000 ÷ 5)",
              answer: 600,
              tol: 0,
              unit: "W",
            },
            {
              label: "Battery capacity at 12 V for 1 day, 50% depth of discharge (Ah)",
              answer: 500,
              tol: 0,
              unit: "Ah",
            },
          ],
          "500 × 6; 3000 ÷ 5; 3000 ÷ 12 ÷ 0.5.",
        ),
      ),
      L(
        "cv-interview-day",
        "Interview day performance",
        9,
        "On the day, first impressions, clear answers and good questions make the difference.",
        UL(
          "Professional appearance suited to the company.",
          "Greet confidently; remember names.",
          "Listen fully before answering.",
          "Answer with structure (STAR), 1–2 minutes each.",
          "Ask 2–3 thoughtful questions.",
          "Close with thanks and interest.",
        ),
        {
          about: [
            "Panel interviews: make eye contact with the person asking, but include others as you answer.",
            "Online interviews: stable internet, quiet room, good lighting, camera at eye level, test the link early, have your CV open.",
            "If you don't know a technical answer, explain how you'd find out or approach it. Honesty and reasoning impress more than guessing.",
          ],
          steps: [
            "Arrive early or log in early.",
            "Greet and settle.",
            "Answer with structure.",
            "Ask your questions.",
            "Close positively.",
          ],
          example:
            "Asked about a PLC model she hasn't used, a candidate says: \"I haven't used that model, but I've programmed ladder logic on a simulator and would learn its software quickly.\" The panel values her honesty.",
          mistakes: [
            "Interrupting interviewers.",
            "Very long answers.",
            "No questions at the end.",
          ],
          practice: [
            "Practise 2-minute answers.",
            "Prepare 3 questions to ask.",
            "Test your online interview setup.",
          ],
        },
        [
          Q(
            "In panel interviews…",
            [
              "Look at the asker and include others",
              "Look only at the chair",
              "Look at the floor",
              "Close your eyes",
            ],
            0,
            "Engage all.",
          ),
          Q(
            "Don't know an answer?",
            [
              "Explain how you'd approach or find it",
              "Guess confidently",
              "Stay silent",
              "Change the subject",
            ],
            0,
            "Honesty.",
          ),
          Q(
            "Good question to ask?",
            [
              '"What does success look like in the first 3 months?"',
              '"How many holidays?" first',
              '"What does your company do?"',
              "None",
            ],
            0,
            "Thoughtful.",
          ),
        ],
        writeLab(
          "Write 3 thoughtful questions to ask at the end of an interview (one per line).",
          [
            { type: "count", pattern: "\\?", min: 3, label: "Three questions" },
            {
              type: "any",
              words: [
                "success",
                "first 3 months",
                "first three months",
                "challenges",
                "team",
                "training",
                "growth",
                "learn",
              ],
              label: "About the role, team or growth",
            },
            {
              type: "none",
              words: ["what does your company do"],
              label: "Shows you researched the company",
            },
          ],
          "Role success, team, challenges, learning, next steps.",
          {
            rows: 4,
            example:
              "What would success look like for this role in the first three months?\nWhat are the biggest challenges the field team is facing this year?\nWhat training or mentorship do interns receive?",
          },
        ),
      ),
      L(
        "cv-follow-up",
        "Following up after applications and interviews",
        7,
        "Professional follow-up shows interest and keeps you in mind.",
        UL(
          "Thank-you email within 24 hours after interviews.",
          "Mention something specific from the conversation.",
          "Follow up on applications after 1–2 weeks if no reply.",
          "Be polite, brief and not pushy.",
          "Accept rejection gracefully and ask for feedback.",
          "Keep in touch for future roles.",
        ),
        {
          about: [
            "Thank-you emails are rare, so they stand out. Restate your interest and one strength connected to the conversation.",
            "Rejections are part of the process. A polite reply asking for feedback sometimes leads to future opportunities.",
            "Don't call or message repeatedly; one or two well-timed follow-ups are enough.",
          ],
          steps: [
            "Send thank-you within 24 h.",
            "Wait the stated timeline.",
            "Send one polite follow-up.",
            "Respond graciously to outcomes.",
            "Update your tracker.",
          ],
          example:
            "A rejected candidate thanks the interviewer and asks for feedback. Two months later, the company contacts her for a new opening because they remembered her professionalism.",
          mistakes: ["No follow-up.", "Daily calls.", "Angry replies to rejection."],
          practice: [
            "Write a thank-you email template.",
            "Write a polite follow-up.",
            "Write a graceful rejection reply.",
          ],
        },
        [
          Q(
            "Thank-you email timing?",
            ["Within 24 hours", "After a month", "Never", "Before the interview"],
            0,
            "Prompt.",
          ),
          Q(
            "After rejection…",
            ["Thank them and ask for feedback", "Argue", "Insult them online", "Ignore forever"],
            0,
            "Graceful.",
          ),
          Q(
            "How many follow-ups on an application?",
            ["One or two, well-timed", "Daily", "Hourly", "None ever"],
            0,
            "Not pushy.",
          ),
        ],
        writeLab(
          "Write a thank-you email (50–110 words) after an interview. Mention something specific discussed and restate your interest.",
          [
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 110, label: "No more than 110 words" },
            { type: "any", words: ["thank"], label: "Thanks them" },
            {
              type: "any",
              words: [
                "discuss",
                "mentioned",
                "learning about",
                "our conversation",
                "you shared",
                "hearing about",
              ],
              label: "Specific detail from the interview",
            },
            {
              type: "any",
              words: ["excited", "interested", "look forward", "keen"],
              label: "Restates interest",
            },
          ],
          "Thanks → specific detail → fit → interest → close.",
          {
            rows: 6,
            example:
              "Subject: Thank you – Field Technician Intern interview\n\nDear Ms. Kileo,\nThank you for meeting me today. I enjoyed learning about your new mini-grid projects in Mwanza and the remote monitoring challenges your team mentioned. My ESP32 battery monitoring project addresses a similar problem, and I would be excited to contribute.\nI look forward to hearing from you.\nKind regards,\nAsha Juma",
          },
        ),
      ),
      L(
        "cv-offers",
        "Job offers, contracts and salary negotiation",
        9,
        "When you get an offer, understand it fully and negotiate respectfully if appropriate.",
        UL(
          "Read the offer letter and contract carefully.",
          "Check salary, allowances, hours, probation, leave, notice period.",
          "Research typical salary ranges.",
          "Negotiate based on value and market data.",
          "Get final terms in writing.",
          "Respond within the deadline.",
        ),
        {
          about: [
            "Gross vs net pay: gross is before deductions; net (take-home) is after PAYE income tax and social security contributions (e.g. NSSF). Ask HR to clarify deductions.",
            'Negotiate politely: "Thank you for the offer. Based on my solar installation experience and market ranges, I\'d like to discuss a salary of TSh X. Is there flexibility?" Consider non-salary items: transport, training, start date.',
            "Probation periods typically last several months with different notice terms. Understand them before signing.",
          ],
          steps: [
            "Read everything carefully.",
            "List questions.",
            "Research market rates.",
            "Negotiate respectfully if needed.",
            "Accept in writing.",
          ],
          example:
            "A graduate receives TSh 800,000 gross. After researching and politely discussing her IoT skills, the company adds a TSh 100,000 transport allowance and a certification budget.",
          mistakes: [
            "Signing without reading.",
            "Aggressive negotiation.",
            "Confusing gross and net.",
          ],
          practice: [
            "List key contract terms to check.",
            "Research salary ranges for your role.",
            "Practise a negotiation script.",
          ],
        },
        [
          Q(
            "Net salary is…",
            ["Take-home pay after deductions", "Pay before tax", "Bonus only", "Annual pay"],
            0,
            "After deductions.",
          ),
          Q(
            "Besides salary, you can negotiate…",
            [
              "Allowances, training, start date",
              "Nothing",
              "Coworkers' salaries",
              "The company name",
            ],
            0,
            "Total package.",
          ),
          Q(
            "Final agreed terms should be…",
            ["In writing", "Verbal only", "Secret", "Posted online"],
            0,
            "Clarity.",
          ),
        ],
        calcLab(
          "Offer comparison (monthly). Offer A: TSh 900,000 gross, no allowance. Offer B: TSh 800,000 gross + TSh 150,000 transport allowance.",
          [
            { label: "Offer B total monthly package", answer: 950000, tol: 0, unit: "TSh" },
            { label: "Difference B − A", answer: 50000, tol: 0, unit: "TSh" },
            { label: "Offer A annual gross", answer: 10800000, tol: 0, unit: "TSh" },
          ],
          "800,000 + 150,000; 950,000 − 900,000; 900,000 × 12.",
        ),
      ),
      L(
        "cv-first-job",
        "Succeeding in your first job or internship",
        8,
        "Getting hired is the start. The first months shape your reputation and future references.",
        UL(
          "Arrive on time; be reliable.",
          "Learn names, systems and expectations.",
          "Ask questions and take notes.",
          "Seek feedback early.",
          "Document your achievements.",
          "Build relationships across teams.",
        ),
        {
          about: [
            'First 90 days: understand your role, deliver small wins, and build trust. Ask your supervisor: "What should I prioritise in my first month?"',
            'Keep a "brag document": weekly notes of tasks, results and feedback. It helps performance reviews and future CVs.',
            "Professional behaviour: respect confidentiality, follow safety rules, avoid gossip, and communicate early when problems arise.",
          ],
          steps: [
            "Clarify expectations in week 1.",
            "Set 30/60/90-day goals.",
            "Keep a brag document.",
            "Request feedback monthly.",
            "Update your CV every 3 months.",
          ],
          example:
            "An intern keeps weekly notes of all tasks: 18 site visits, 2 process improvements, 1 safety report. At the end, his supervisor writes a strong recommendation using those notes.",
          mistakes: [
            "Waiting for instructions passively.",
            "Hiding mistakes.",
            "Not recording achievements.",
          ],
          practice: [
            "Write 30/60/90-day goals.",
            "Start a brag document.",
            "Ask for feedback this week.",
          ],
        },
        [
          Q(
            "A brag document is…",
            [
              "A record of your achievements and feedback",
              "Social media bragging",
              "A complaint log",
              "A diary of gossip",
            ],
            0,
            "Career evidence.",
          ),
          Q(
            "Made a mistake at work?",
            ["Tell your supervisor early with a solution", "Hide it", "Blame others", "Quit"],
            0,
            "Trust.",
          ),
          Q(
            "Update your CV…",
            ["Regularly, e.g. every 3 months", "Only when fired", "Never", "Every 10 years"],
            0,
            "Fresh evidence.",
          ),
        ],
        orderLab(
          "Order your first-90-days plan.",
          [
            "Clarify expectations with your supervisor",
            "Learn systems, people and safety rules",
            "Deliver a small win",
            "Ask for feedback",
            "Take on a bigger responsibility",
            "Review progress and update your CV",
          ],
          "Learn → contribute → grow.",
        ),
      ),
      L(
        "cv-entrepreneur",
        "Self-employment and freelancing as a career path",
        8,
        "Not everyone starts with employment. Freelancing and small businesses are valid paths, and your CV skills still matter.",
        UL(
          "Portfolio and testimonials replace CVs for clients.",
          "Register business/TIN when ready.",
          "Clear service packages and prices.",
          "Professional proposals and contracts.",
          "Combine part-time job and freelancing early.",
          "Keep learning and networking.",
        ),
        {
          about: [
            "Freelancers win work with proof: portfolio, reviews and clear proposals. Many skills from this course (summaries, achievements, follow-ups) apply directly to client pitches.",
            "Hybrid paths reduce risk: work a job while building a side business until income is stable.",
            "SwiftTech's Introduction to Freelancing course covers pricing, platforms and contracts in depth.",
          ],
          steps: [
            "Define a service you can deliver well.",
            "Build 3 portfolio samples.",
            "Create a one-page service sheet.",
            "Pitch to 10 potential clients.",
            "Collect testimonials.",
          ],
          example:
            "A graduate with no job offer starts building websites for small shops, documents 5 projects and later uses that portfolio to get hired as a junior web developer.",
          mistakes: ["No portfolio.", "Underpricing heavily.", "No written agreements."],
          practice: [
            "Write a one-paragraph service offer.",
            "Ask a past client for a testimonial.",
            "Calculate a project price.",
          ],
        },
        [
          Q(
            "Freelancers win clients mainly with…",
            [
              "Portfolio, testimonials and clear proposals",
              "Long CVs only",
              "Luck",
              "Cheap prices only",
            ],
            0,
            "Proof.",
          ),
          Q(
            "A hybrid path means…",
            [
              "Job plus side business while growing",
              "Two jobs at one company",
              "No work",
              "Only freelancing",
            ],
            0,
            "Lower risk.",
          ),
          Q(
            "Before starting work for a client…",
            [
              "Agree scope and price in writing",
              "Start immediately without terms",
              "Ask for nothing",
              "Post on social media",
            ],
            0,
            "Protection.",
          ),
        ],
        writeLab(
          "Write a one-paragraph service offer (40–90 words) describing what you do, for whom, a result you've achieved and how to contact you.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 90, label: "No more than 90 words" },
            {
              type: "any",
              words: ["i help", "i build", "i design", "i install", "we help"],
              label: "What you do",
            },
            { type: "count", pattern: "\\d", min: 1, label: "A result with a number" },
            {
              type: "any",
              words: ["call", "whatsapp", "email", "contact", "+255"],
              label: "How to contact you",
            },
          ],
          "Service → audience → proof → contact.",
          {
            rows: 4,
            example:
              "I help small shops in Dar es Salaam get online with simple, fast websites that take WhatsApp orders. Last year I built sites for 5 businesses, and one electronics shop increased online orders by 40% in two months. WhatsApp me on +255 712 345 678 for a free consultation.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Which CV bullet is strongest?",
      [
        '"Installed 12 solar home systems, cutting client generator use by 70%"',
        '"Responsible for solar"',
        '"Hard-working technician"',
        '"Did installations"',
      ],
      0,
      "Action + result.",
    ),
    Q(
      "Your two-column Canva CV gets no responses from online portals. Likely cause?",
      ["ATS can't parse it", "Too short", "Too many numbers", "Wrong font colour"],
      0,
      "ATS-friendly layout.",
    ),
    Q(
      "Best CV length for a fresh graduate?",
      ["1 page", "4 pages", "As long as possible", "Half a page always"],
      0,
      "Concise.",
    ),
    Q(
      "Which personal detail should usually be left out?",
      ["Tribe and religion", "Email", "Phone", "City"],
      0,
      "Avoid bias.",
    ),
    Q(
      "An advert asks for one PDF named FirstName_LastName.",
      ["Follow exactly", "Send separate Word files", "Send photos", "Ignore it"],
      0,
      "Instructions.",
    ),
    Q(
      "Best cover letter opening?",
      [
        "A specific hook connecting your experience to the role",
        '"I am writing to apply for the vacant post"',
        "Your date of birth",
        "A list of hobbies",
      ],
      0,
      "Engaging.",
    ),
    Q(
      'Asked "What\'s your weakness?"',
      [
        "Give a real, non-critical weakness and how you're improving",
        '"None"',
        '"I\'m lazy"',
        "Refuse",
      ],
      0,
      "Honest growth.",
    ),
    Q(
      'A "recruiter" asks for TSh 50,000 to guarantee a job.',
      ["Treat it as a scam", "Pay quickly", "Pay half", "Send your PIN"],
      0,
      "Red flag.",
    ),
    Q(
      "After an interview, send a thank-you email…",
      ["Within 24 hours", "After a month", "Never", "Before the interview"],
      0,
      "Prompt.",
    ),
    Q(
      "Offer A: 900k gross. Offer B: 800k + 150k allowance. Monthly package difference?",
      ["B is 50k higher", "A is 100k higher", "Equal", "B is 150k lower"],
      0,
      "950k vs 900k.",
    ),
    Q(
      "Who is the best referee?",
      [
        "Your attachment supervisor who knows your work",
        "A relative",
        "A famous person you met once",
        "A classmate",
      ],
      0,
      "Credible.",
    ),
    Q(
      "Tailoring a CV means…",
      [
        "Highlighting your most relevant true experience for each job",
        "Inventing skills",
        "Using one CV for everything",
        "Adding photos",
      ],
      0,
      "Relevance.",
    ),
  ],
};
