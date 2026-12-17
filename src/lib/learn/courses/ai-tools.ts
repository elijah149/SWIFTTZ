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

/** Compact lesson: one key block (table or list) + deep notes + quiz + lab. */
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
  slug: "ai-tools-for-everyday-productivity",
  app: "ai",
  title: E("AI Tools for Everyday Productivity"),
  tagline: E(
    "Use AI assistants like Claude, ChatGPT and Gemini safely and effectively: prompting, writing, research, summaries, spreadsheets, images, studying, coding help, business tasks, fact-checking and responsible use, with a hands-on prompt lab in every lesson.",
  ),
  chapters: [
    chapter("AI foundations and prompting", "beginner", [
      L(
        "ai-what",
        "What AI assistants are (and aren't)",
        8,
        "AI assistants are programs trained on huge amounts of text (and images) to understand requests and generate useful answers, drafts, code and ideas.",
        TABLE(
          ["Tool", "Made by", "Good at"],
          ["Claude", "Anthropic", "Writing, analysis, long documents, coding"],
          ["ChatGPT", "OpenAI", "General help, images, plugins"],
          ["Gemini", "Google", "Google Workspace integration, search"],
          ["Microsoft Copilot", "Microsoft", "Word/Excel/Outlook integration"],
          ["Perplexity", "Perplexity", "Search with sources"],
        ),
        {
          about: [
            'Large language models (LLMs) predict likely next words based on patterns learned in training. This lets them write, translate, summarise and reason, but they don\'t "know" facts the way a database does.',
            'They can be wrong with confidence ("hallucinations"): made-up statistics, fake references, wrong dates. Always verify important facts, numbers, laws and citations.',
            "AI is best as an assistant: it drafts, explains, brainstorms and checks; you decide, verify and take responsibility for what you submit or publish.",
          ],
          steps: [
            "Create an account on one AI assistant.",
            "Ask it to explain a topic you know well.",
            "Check its answer for mistakes.",
            "Ask a follow-up question.",
            "Note one strength and one weakness.",
          ],
          example:
            "A student asks an AI for the population of Dar es Salaam and gets a precise number with no source. Checking the NBS census website shows a different figure. Lesson: use AI for explanations, verify numbers at the source.",
          mistakes: [
            "Treating AI answers as guaranteed facts.",
            "Submitting AI text without reading it.",
            "Sharing private data with AI tools.",
          ],
          practice: [
            "Ask the same question to two AI tools and compare.",
            "Find one error in an AI answer.",
            "List 5 tasks in your week AI could help with.",
          ],
        },
        [
          Q(
            "A hallucination is…",
            ["A confident but wrong or invented answer", "A virus", "A slow response", "An image"],
            0,
            "Verify facts.",
          ),
          Q(
            "Who is responsible for work you submit using AI?",
            ["You", "The AI company", "Nobody", "Your internet provider"],
            0,
            "You own the output.",
          ),
          Q(
            "Best use of AI?",
            [
              "As an assistant you check",
              "As an unquestioned authority",
              "To replace all learning",
              "To store passwords",
            ],
            0,
            "Human in the loop.",
          ),
        ],
        matchLab(
          "Good task for AI, or verify carefully / avoid?",
          ["Good use", "Verify or avoid"],
          [
            ["Brainstorm 10 names for a mama lishe app", "Good use"],
            ["Exact current TRA tax rates for a filing", "Verify or avoid"],
            ["Rewrite a paragraph more clearly", "Good use"],
            ["Medical dosage for a child", "Verify or avoid"],
            ["Explain a Python error message", "Good use"],
            ["Legal advice for a contract dispute", "Verify or avoid"],
          ],
          "Drafting and explaining are great; facts, law and health need experts and sources.",
        ),
      ),
      L(
        "ai-prompts",
        "Writing good prompts",
        10,
        "A prompt is your instruction to the AI. Clear prompts with context, task, format and examples get much better results.",
        UL(
          "Role/context: who you are and the situation.",
          "Task: exactly what you want.",
          "Details: audience, tone, length, constraints.",
          "Format: bullets, table, email, steps.",
          "Examples of what good looks like.",
          "Iterate: ask for changes.",
        ),
        {
          about: [
            'Compare "write about solar" with "I\'m a 3rd-year electrical engineering student in Dar es Salaam. Write a 150-word introduction for a report on AI-based solar panel output prediction, for lecturers, formal tone, ending with the report\'s objective." The second gives the AI what it needs.',
            'Put long material (articles, notes, data) in the prompt and say what to do with it. Use clear separators, e.g. "Here are my notes: ...".',
            'If the result is off, don\'t start over; give feedback: "Shorter, simpler words, and add one Tanzanian example."',
          ],
          steps: [
            "Write who you are and why.",
            "State the task clearly.",
            "Add audience, tone and length.",
            "Specify the output format.",
            "Review and refine with feedback.",
          ],
          example:
            'A shop owner asks: "Write a WhatsApp message (max 60 words, friendly, Swahili) announcing a 10% discount on phone accessories this Saturday at our Kariakoo shop. End with our number 0712 000 000." The draft is usable immediately.',
          mistakes: [
            "Vague one-line prompts.",
            "No length or format.",
            "Accepting the first answer without refining.",
          ],
          practice: [
            "Rewrite 3 vague prompts with context and format.",
            "Ask for a table instead of paragraphs.",
            "Refine an answer twice with feedback.",
          ],
        },
        [
          Q(
            "Which prompt is better?",
            [
              "One with context, task, audience, length and format",
              '"Write something"',
              "A single keyword",
              "All capitals",
            ],
            0,
            "Specific prompts.",
          ),
          Q(
            "The answer is too long. Best next step?",
            [
              "Ask for a shorter version with a word limit",
              "Start a new account",
              "Give up",
              "Copy it anyway",
            ],
            0,
            "Iterate.",
          ),
          Q(
            "Why specify format?",
            [
              "So output is ready to use (table, bullets, email)",
              "To slow the AI",
              "It's required",
              "No reason",
            ],
            0,
            "Usable results.",
          ),
        ],
        writeLab(
          'Rewrite this vague prompt into a strong one: "write about my project". Include who you are, the task, audience, length and format.',
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "any", words: ["i am", "i'm", "as a"], label: "Says who you are" },
            {
              type: "any",
              words: ["words", "sentences", "paragraph", "bullet", "page"],
              label: "Sets length or format",
            },
            {
              type: "any",
              words: [
                "audience",
                "for my",
                "for lecturers",
                "for customers",
                "for investors",
                "readers",
                "for a",
              ],
              label: "Names the audience",
            },
          ],
          "Context + task + audience + length + format.",
          {
            rows: 5,
            example:
              "I am a final-year electrical engineering student at DIT. Write a 150-word project summary for my lecturers about using AI to predict solar panel power output from weather data. Use a formal tone, one paragraph, and end with the main objective.",
          },
        ),
      ),
      L(
        "ai-privacy",
        "Privacy and safety when using AI",
        8,
        "What you type into AI tools may be stored or reviewed. Protect personal, customer and company data.",
        UL(
          "Never paste passwords, PINs, OTPs or card numbers.",
          "Avoid others' personal data (ID numbers, health info) without permission.",
          "Check your organisation's AI policy.",
          "Review privacy settings (chat history, training opt-out).",
          "Remove names/numbers from documents before pasting (anonymise).",
          "Beware fake AI apps and websites.",
        ),
        {
          about: [
            "Most AI services keep conversations for some time, and some may use them to improve models unless you opt out. Company and paid plans often offer stronger data protection; read the settings.",
            'Anonymise: replace "Juma Ally, 0712…, owes TSh 450,000" with "Customer A owes TSh 450,000". You still get help without exposing the person.',
            'Scammers create fake "AI" apps that steal data or money. Use official apps and websites (claude.ai, chatgpt.com, gemini.google.com).',
          ],
          steps: [
            "Open your AI tool's privacy settings.",
            "Decide on chat history/training settings.",
            "Practise anonymising a document.",
            "Read your school/company AI policy.",
            "Install only official apps.",
          ],
          example:
            "An accountant wants help with a customer debt letter. She replaces names and amounts with placeholders, gets the AI draft, then fills in the real details offline.",
          mistakes: [
            "Pasting customer lists with phone numbers.",
            "Sharing confidential contracts.",
            "Installing unofficial AI apps.",
          ],
          practice: [
            "Anonymise a short paragraph.",
            "Check privacy settings in one AI tool.",
            "Write 3 personal rules for safe AI use.",
          ],
        },
        [
          Q(
            "Which should never be pasted into AI?",
            ["Your bank PIN", "A public news article", "Your own essay draft", "A math question"],
            0,
            "Secrets stay secret.",
          ),
          Q(
            "Anonymising means…",
            [
              "Replacing personal details with placeholders",
              "Deleting the AI app",
              "Using capitals",
              "Translating",
            ],
            0,
            "Privacy-preserving help.",
          ),
          Q(
            "Safest way to get an AI app?",
            [
              "Official website or store listing",
              "APK from a WhatsApp group",
              "Pop-up ad",
              "Unknown website",
            ],
            0,
            "Avoid fakes.",
          ),
        ],
        writeLab(
          'Anonymise this text before pasting into AI: "Juma Ally (0712 345 678) of Mbezi owes TSh 450,000 since 3 March." Keep the amount and date, remove the name, phone and location.',
          [
            {
              type: "none",
              words: ["juma", "ally", "0712", "345", "mbezi"],
              label: "No name, phone or location",
            },
            { type: "all", words: ["450,000", "march"], label: "Keeps amount and date" },
          ],
          "Use placeholders like Customer A, [phone].",
          { rows: 2, example: "Customer A ([phone]) of [area] owes TSh 450,000 since 3 March." },
        ),
      ),
      L(
        "ai-iterate",
        "Conversations, follow-ups and refining",
        8,
        "AI works best as a conversation. Build on answers, correct mistakes and steer towards what you need.",
        UL(
          'Ask follow-ups: "Explain step 3 more simply".',
          'Correct errors: "The deadline is 15 Dec, update it".',
          'Request alternatives: "Give 3 other versions".',
          "Change tone/length/format.",
          "Ask it to critique its own answer.",
          "Start a new chat for unrelated topics.",
        ),
        {
          about: [
            "The AI remembers earlier messages in the same chat, so you don't need to repeat context. But very long chats can drift; summarise and start fresh when needed.",
            'Asking for options ("3 versions: formal, friendly, short") helps you choose instead of accepting one answer.',
            'Self-critique prompts ("What are the weaknesses of this plan?" "Check this for errors") often reveal problems you\'d miss.',
          ],
          steps: [
            "Get a first draft.",
            "Point out what to change.",
            "Ask for 2–3 alternatives.",
            "Ask for a critique.",
            "Finalise and edit yourself.",
          ],
          example:
            'A student gets a generic CV summary. She replies: "Mention my ESP32 IoT project and Excel dashboard; 60 words; confident tone." The second version is specific and strong.',
          mistakes: [
            "Starting new chats for every small change.",
            "Accepting generic output.",
            "Never asking for critique.",
          ],
          practice: [
            "Refine a paragraph three times.",
            "Ask for 3 tone variations.",
            "Ask the AI to list weaknesses of your idea.",
          ],
        },
        [
          Q(
            "The AI got your deadline wrong. Best response?",
            [
              "Correct it in the chat and ask for an update",
              "Start over completely",
              "Ignore it",
              "Report a bug",
            ],
            0,
            "Steer the conversation.",
          ),
          Q(
            "Why ask for 3 versions?",
            ["To choose the best fit", "To waste time", "It's required", "To confuse the AI"],
            0,
            "Options.",
          ),
          Q(
            "When should you start a new chat?",
            ["For a new unrelated topic", "After every message", "Never", "When it's correct"],
            0,
            "Clean context.",
          ),
        ],
        writeLab(
          "Write a follow-up message to an AI whose CV summary was too generic. Ask for specific changes (at least 3 instructions).",
          [
            { type: "minWords", n: 15, label: "At least 15 words" },
            {
              type: "count",
              pattern: "add|mention|include|remove|shorten|make|use|change|limit|keep",
              min: 3,
              label: "At least 3 clear instructions",
            },
          ],
          "Mention what to add, length and tone.",
          {
            rows: 3,
            example:
              'Make it more specific: mention my ESP32 IoT project and my Excel sales dashboard, limit it to 60 words, and use a confident but professional tone. Remove the phrase "hard-working".',
          },
        ),
      ),
      L(
        "ai-hallucination",
        "Fact-checking AI answers",
        9,
        "AI can invent facts, sources and quotes. Fact-checking protects your grades, reputation and decisions.",
        UL(
          "Verify numbers, dates, names, laws and prices.",
          "Ask for sources, then open them.",
          "Prefer official sources (.go.tz, .ac.tz, company sites).",
          "Cross-check with a second source.",
          "Be extra careful with recent events.",
          "Watch for fake references in academic work.",
        ),
        {
          about: [
            "AI may produce references that look real (authors, journal, year) but don't exist. For academic work, search each reference in Google Scholar or the publisher's site before using it.",
            "AI knowledge has a cut-off date and may not know recent changes (new tax rules, exam dates, prices). Tools with web search help, but still open the sources.",
            "Lateral reading: open new tabs to see what other reliable sources say rather than judging one page alone.",
          ],
          steps: [
            "Highlight every factual claim in the AI answer.",
            "Mark claims that matter.",
            "Find a reliable source for each.",
            "Correct or remove wrong claims.",
            "Keep links for your references.",
          ],
          example:
            "A research summary lists 5 references. Searching Google Scholar finds only 3; the other 2 are invented. The student replaces them with real papers before submitting.",
          mistakes: [
            "Copying references without checking.",
            "Trusting precise-looking statistics.",
            "Using AI for very recent news without sources.",
          ],
          practice: [
            "Check 3 facts from an AI answer.",
            "Verify one AI-provided reference.",
            "Find the official source for a Tanzanian regulation.",
          ],
        },
        [
          Q(
            "AI gives a journal reference. You should…",
            [
              "Search it to confirm it exists",
              "Use it directly",
              "Delete all references",
              "Change the year",
            ],
            0,
            "Fake references happen.",
          ),
          Q(
            "Most reliable for Tanzanian tax rules?",
            ["TRA official website", "A forwarded message", "An AI answer alone", "A random blog"],
            0,
            "Official source.",
          ),
          Q(
            "Lateral reading means…",
            [
              "Checking what other sources say",
              "Reading sideways",
              "Reading only one site",
              "Skimming headlines",
            ],
            0,
            "Cross-checking.",
          ),
        ],
        orderLab(
          "Order the fact-checking process.",
          [
            "Identify the claims that matter",
            "Ask the AI for sources",
            "Open and read the sources",
            "Cross-check with an official source",
            "Correct or remove wrong claims",
            "Keep the verified links for references",
          ],
          "Claims → sources → verify → fix → record.",
        ),
      ),
    ]),
    chapter("AI for study and work", "intermediate", [
      L(
        "ai-writing",
        "Writing and editing with AI",
        9,
        "AI is a strong writing partner: outlines, drafts, rewriting, grammar, tone and translation.",
        UL(
          "Outline first, then draft section by section.",
          "Rewrite for clarity, tone or length.",
          "Proofread grammar and spelling.",
          "Translate Swahili ↔ English (check meaning).",
          "Keep your own voice and ideas.",
          "Follow your institution's rules on AI use.",
        ),
        {
          about: [
            "Use AI to improve your writing, not to replace your thinking. Write your key points first; ask AI to organise and polish them. The result sounds like you and contains your ideas.",
            'Editing prompts: "Fix grammar only, don\'t change meaning", "Make this more concise (max 120 words)", "Rewrite for a non-technical audience".',
            "Translation is good but not perfect, especially for local expressions and technical terms. Ask a fluent person to check important documents.",
          ],
          steps: [
            "Write rough bullet points yourself.",
            "Ask AI for an outline.",
            "Draft each section.",
            "Ask for grammar-only edits.",
            "Read aloud and adjust to your voice.",
          ],
          example:
            "A student writes 6 messy bullet points about her internship. AI turns them into a clear 300-word report section; she adds specific details and corrects one technical term.",
          mistakes: [
            "Submitting AI text unchanged.",
            "Losing your own voice.",
            "Breaking academic integrity rules.",
          ],
          practice: [
            'Polish one paragraph with "grammar only".',
            "Translate a notice and check it.",
            "Turn bullets into a short report section.",
          ],
        },
        [
          Q(
            "Best way to keep your voice?",
            [
              "Write your points first, then ask AI to polish",
              "Let AI write everything",
              "Copy online essays",
              "Use only capitals",
            ],
            0,
            "Your ideas, AI polish.",
          ),
          Q(
            "To fix errors without changing meaning, prompt…",
            [
              '"Fix grammar only, don\'t change meaning"',
              '"Rewrite everything"',
              '"Make it longer"',
              '"Translate"',
            ],
            0,
            "Precise editing instruction.",
          ),
          Q(
            "AI translation of a legal notice should be…",
            ["Checked by a fluent person", "Used without review", "Ignored", "Printed immediately"],
            0,
            "Accuracy matters.",
          ),
        ],
        writeLab(
          "Write an editing prompt asking AI to improve a paragraph WITHOUT changing its meaning, with a word limit and a target audience.",
          [
            {
              type: "any",
              words: ["don't change", "do not change", "keep the meaning", "without changing"],
              label: "Protects the meaning",
            },
            { type: "count", pattern: "\\d+", min: 1, label: "Sets a word limit" },
            { type: "any", words: ["for", "audience", "readers"], label: "Names the audience" },
          ],
          "Grammar/clarity + keep meaning + limit + audience.",
          {
            rows: 3,
            example:
              "Improve the grammar and clarity of the paragraph below without changing its meaning. Keep it under 120 words and make it suitable for non-technical community leaders.",
          },
        ),
      ),
      L(
        "ai-summaries",
        "Summarising documents and meetings",
        8,
        "AI can summarise long documents, articles and meeting notes in seconds, saving reading time.",
        UL(
          "Paste or upload the text/PDF (if allowed).",
          "Say the purpose and audience.",
          "Ask for key points, decisions, action items.",
          "Request a length (e.g. 5 bullets).",
          "Ask for quotes/page numbers to check.",
          "Read the important parts yourself.",
        ),
        {
          about: [
            'Good summary prompts state the purpose: "Summarise this 20-page tender for a small electronics shop deciding whether to apply: requirements, deadline, costs, risks."',
            "Meeting notes: ask for decisions, action items (who, what, when) and open questions in a table. This turns messy notes into a clear follow-up email.",
            "Summaries can miss nuances or misread tables. For high-stakes documents (contracts, exam regulations), read the key sections yourself.",
          ],
          steps: [
            "Choose a long document.",
            "Write a purpose-driven summary prompt.",
            "Ask for action items or key numbers.",
            "Ask where each point appears.",
            "Verify the critical points in the original.",
          ],
          example:
            "A 15-page procurement notice is summarised into requirements, deadline, bid security and evaluation criteria. The owner verifies the deadline and bid security amount on the original before preparing documents.",
          mistakes: [
            'Generic "summarise this" without purpose.',
            "Trusting summaries of contracts blindly.",
            "Uploading confidential documents to unapproved tools.",
          ],
          practice: [
            "Summarise an article into 5 bullets.",
            "Turn meeting notes into an action table.",
            "Compare a summary against the original.",
          ],
        },
        [
          Q(
            "Best summary prompt includes…",
            ["Purpose, audience and format", 'Only "summarise"', "Emojis", "Nothing"],
            0,
            "Targeted summaries.",
          ),
          Q(
            "Action items should list…",
            ["Who, what and when", "Only topics", "Only dates", "Jokes"],
            0,
            "Accountability.",
          ),
          Q(
            "For a contract summary you should…",
            [
              "Check key clauses in the original",
              "Trust it fully",
              "Delete the contract",
              "Skip reading",
            ],
            0,
            "High stakes.",
          ),
        ],
        writeLab(
          "Write a prompt to summarise meeting notes into a table of decisions and action items with owner and deadline.",
          [
            { type: "all", words: ["table"], label: "Asks for a table" },
            {
              type: "any",
              words: ["action item", "action items", "tasks"],
              label: "Asks for action items",
            },
            { type: "any", words: ["owner", "who", "responsible"], label: "Includes owner" },
            { type: "any", words: ["deadline", "due", "when"], label: "Includes deadline" },
          ],
          "Decisions + action items with owner and deadline in a table.",
          {
            rows: 3,
            example:
              "Summarise the meeting notes below into a table with columns: Decision, Action item, Owner, Deadline. Then list any open questions in 3 bullets.",
          },
        ),
      ),
      L(
        "ai-study",
        "Studying with AI: tutor, quizzes and flashcards",
        9,
        "AI can explain concepts at your level, quiz you and create flashcards, making revision active and personalised.",
        UL(
          '"Explain like I\'m a first-year student".',
          "Ask for analogies and examples.",
          "Ask it to quiz you one question at a time.",
          "Generate flashcards from your notes.",
          "Ask it to check your solution, not give the answer.",
          "Use it to plan a revision timetable.",
        ),
        {
          about: [
            'Active recall (testing yourself) is more effective than re-reading. Prompt: "Quiz me on Ohm\'s law with 5 questions, one at a time; wait for my answer and explain mistakes."',
            'Socratic tutoring: "Don\'t give me the answer; ask guiding questions" builds understanding for homework and exams.',
            "Verify technical explanations with your lecture notes and textbook; AI can make subtle mistakes in formulas and units.",
          ],
          steps: [
            "Paste a topic from your syllabus.",
            "Ask for a simple explanation with an example.",
            "Ask for a 5-question quiz.",
            "Answer and get feedback.",
            "Create flashcards for the weak points.",
          ],
          example:
            "Before an AI class exam, a student asks for 10 questions on regression metrics (MAE, RMSE, R²), answers them, and revises the two concepts she got wrong.",
          mistakes: [
            "Asking AI to do homework for you.",
            "Passive reading of AI explanations.",
            "Not verifying formulas.",
          ],
          practice: [
            "Get quizzed on one topic.",
            "Create 10 flashcards from notes.",
            "Use Socratic mode for a problem.",
          ],
        },
        [
          Q(
            "Most effective revision method?",
            [
              "Active recall (self-testing)",
              "Re-reading only",
              "Highlighting everything",
              "Copying notes",
            ],
            0,
            "Testing strengthens memory.",
          ),
          Q(
            "Socratic mode means the AI…",
            [
              "Asks guiding questions instead of giving answers",
              "Gives full answers",
              "Refuses to help",
              "Speaks Greek",
            ],
            0,
            "Builds thinking.",
          ),
          Q(
            "AI explains a formula. You should…",
            [
              "Check it against your notes/textbook",
              "Memorise it blindly",
              "Ignore units",
              "Post it online",
            ],
            0,
            "Verify.",
          ),
        ],
        writeLab(
          "Write a prompt asking AI to quiz you on a topic from your course, one question at a time, waiting for your answer and explaining mistakes.",
          [
            { type: "any", words: ["quiz", "test me", "questions"], label: "Asks for a quiz" },
            {
              type: "any",
              words: ["one at a time", "one question at a time", "one by one"],
              label: "One question at a time",
            },
            {
              type: "any",
              words: ["wait", "after i answer", "my answer"],
              label: "Waits for your answer",
            },
            {
              type: "any",
              words: ["explain", "feedback", "correct"],
              label: "Asks for explanations",
            },
          ],
          "Topic + number of questions + one at a time + wait + explain.",
          {
            rows: 3,
            example:
              "Quiz me on Ohm's law and series/parallel resistors with 5 questions, one at a time. Wait for my answer each time, then tell me if it's correct and explain any mistake.",
          },
        ),
      ),
      L(
        "ai-research",
        "Research and brainstorming",
        9,
        "AI accelerates research: understanding topics, generating ideas, structuring projects and finding angles, while real sources remain essential.",
        UL(
          "Brainstorm project ideas or titles.",
          "Explain unfamiliar terms.",
          "Map a topic (subtopics, questions).",
          "Use AI search tools that cite sources (Perplexity, Claude/ChatGPT with web search).",
          "Read original sources.",
          "Record what you verified.",
        ),
        {
          about: [
            'Brainstorming works best with constraints: "10 final-year project ideas using ESP32 and solar, budget under TSh 300,000, solving a Tanzanian problem".',
            "For literature reviews, use AI to suggest search keywords and structure, then search Google Scholar, IEEE Xplore or university databases for real papers.",
            "Critical thinking: ask AI for counter-arguments and limitations to avoid one-sided research.",
          ],
          steps: [
            "Define the problem and constraints.",
            "Brainstorm 10 ideas.",
            "Pick 3 and ask for pros/cons.",
            "Generate search keywords.",
            "Find and read real sources.",
          ],
          example:
            "A team brainstorming a business-startup project gets 15 ideas, filters them to 3 based on local problems (Kariakoo waste, mama lishe orders), then interviews real vendors to validate.",
          mistakes: [
            "Choosing ideas without validation.",
            "Using AI as the only source.",
            "Ignoring limitations.",
          ],
          practice: [
            "Brainstorm 10 ideas with constraints.",
            "Generate search keywords for a topic.",
            "Ask for limitations of your chosen idea.",
          ],
        },
        [
          Q(
            "Better brainstorming prompt has…",
            [
              "Constraints like budget, tools and location",
              "No details",
              "Only one word",
              "Random topics",
            ],
            0,
            "Focused ideas.",
          ),
          Q(
            "For academic sources use…",
            ["Google Scholar / databases", "AI memory only", "WhatsApp", "TikTok"],
            0,
            "Real papers.",
          ),
          Q(
            "Asking AI for counter-arguments helps…",
            ["Avoid one-sided research", "Waste time", "Hide problems", "Nothing"],
            0,
            "Critical thinking.",
          ),
        ],
        writeLab(
          "Write a brainstorming prompt for final-year project ideas with at least 3 constraints (e.g. tools, budget, location, problem).",
          [
            { type: "any", words: ["ideas", "brainstorm"], label: "Asks for ideas" },
            {
              type: "count",
              pattern:
                "budget|tsh|under|using|tanzania|dar|weeks|months|esp32|arduino|python|solar|students|farmers",
              min: 3,
              label: "At least 3 constraints",
            },
            { type: "count", pattern: "\\d+", min: 1, label: "Gives a number (ideas or budget)" },
          ],
          "Number of ideas + technology + budget + local problem.",
          {
            rows: 3,
            example:
              "Give me 10 final-year project ideas using ESP32 and solar power, with a budget under TSh 300,000, that solve a real problem for small farmers in Tanzania. Include one sentence on feasibility for each.",
          },
        ),
      ),
      L(
        "ai-email",
        "Emails, messages and professional communication",
        8,
        "AI helps draft emails, replies, complaints, applications and announcements quickly in the right tone.",
        UL(
          "Give recipient, purpose and key facts.",
          "Specify tone (formal, friendly, firm).",
          "Set length and language.",
          "Ask for a subject line.",
          "Edit names, dates and facts yourself.",
          "Avoid sounding robotic: personalise.",
        ),
        {
          about: [
            "The facts must come from you: dates, amounts, names, order numbers. AI provides structure and wording.",
            'Tone adjustments are a superpower: "Make it firm but polite" for late payments; "warm and grateful" for thank-you notes.',
            "Bilingual business: ask for both Swahili and English versions of customer announcements to reach everyone.",
          ],
          steps: [
            "List the key facts.",
            "Write a prompt with recipient, purpose, tone and length.",
            "Ask for a subject line.",
            "Edit and personalise.",
            "Proofread before sending.",
          ],
          example:
            "A supplier is 2 weeks late. The owner prompts for a firm but polite email with order number, new deadline and consequence. The supplier responds the same day.",
          mistakes: [
            "Letting AI invent facts.",
            "Overly long formal emails for simple requests.",
            "Generic messages without personal details.",
          ],
          practice: [
            "Draft a payment reminder.",
            "Create a bilingual customer announcement.",
            "Rewrite an email in 3 tones.",
          ],
        },
        [
          Q(
            "Who should provide the facts in an AI-drafted email?",
            ["You", "The AI", "The recipient", "Nobody"],
            0,
            "Accuracy.",
          ),
          Q(
            "A late supplier needs a…",
            ["Firm but polite tone", "Angry tone", "Joke", "No message"],
            0,
            "Professional pressure.",
          ),
          Q(
            "Before sending you should…",
            ["Edit and proofread", "Send immediately", "Delete the subject", "Add random facts"],
            0,
            "Quality check.",
          ),
        ],
        writeLab(
          "Write a prompt for a firm but polite email to a late supplier. Include the order number, original date, new deadline and tone.",
          [
            { type: "any", words: ["firm", "polite"], label: "Sets the tone" },
            { type: "any", words: ["order", "po", "invoice"], label: "Mentions the order" },
            { type: "count", pattern: "\\d+", min: 2, label: "Includes specific numbers/dates" },
            { type: "any", words: ["deadline", "by", "before"], label: "Sets a new deadline" },
          ],
          "Recipient + facts + tone + deadline + length.",
          {
            rows: 4,
            example:
              "Write a firm but polite email to our supplier about order #4521 of 200 solar charge controllers, due on 25 November but not yet delivered. Ask for delivery by 15 December or we will cancel. Max 120 words, with a subject line.",
          },
        ),
      ),
      L(
        "ai-spreadsheets",
        "AI for spreadsheets and data",
        10,
        "AI explains formulas, writes complex ones, cleans data ideas and helps interpret results in Excel and Google Sheets.",
        UL(
          "Describe your columns and goal.",
          "Ask for a formula and explanation.",
          "Ask for step-by-step instructions.",
          "Use built-in AI (Copilot in Excel, Gemini in Sheets).",
          "Test formulas on sample data.",
          "Never share confidential data unnecessarily.",
        ),
        {
          about: [
            "Formula prompts need structure: \"Column A dates, B product, C amount. Formula to total amounts for product 'ESP32' in December 2026.\" The AI can then give SUMIFS with correct ranges.",
            'Ask for explanations so you learn: "Explain each part of this formula". This turns AI help into skill.',
            'Interpretation: paste summary numbers (not raw private data) and ask "What are 3 insights and 2 questions to investigate?" Then verify against the data.',
          ],
          steps: [
            "Describe the layout of your sheet.",
            "State the exact calculation.",
            "Get the formula and explanation.",
            "Test on rows you can check by hand.",
            "Ask for insights from summary data.",
          ],
          example:
            'A shop owner asks for a formula to flag items with stock below 10. AI gives =IF(C2<10,"Reorder","OK") and conditional formatting steps. She tests it and saves hours each week.',
          mistakes: [
            "Not describing columns.",
            "Using formulas without testing.",
            "Pasting full customer databases.",
          ],
          practice: [
            "Get a SUMIFS formula for your data.",
            "Ask AI to explain an XLOOKUP.",
            "Get 3 insights from a summary table.",
          ],
        },
        [
          Q(
            "Best formula prompt includes…",
            [
              "Column layout and exact goal",
              'Only "formula please"',
              "Your password",
              "A photo of your keyboard",
            ],
            0,
            "Context.",
          ),
          Q(
            "After getting a formula you should…",
            ["Test it on known rows", "Trust it blindly", "Delete data", "Share it publicly"],
            0,
            "Verify.",
          ),
          Q(
            "To learn, ask AI to…",
            [
              "Explain each part of the formula",
              "Hide the formula",
              "Write in capitals",
              "Skip explanation",
            ],
            0,
            "Build skills.",
          ),
        ],
        calcLab(
          "Check an AI-written SUMIFS by hand. Sales: ESP32 Dec 120,000; Arduino Dec 90,000; ESP32 Nov 80,000; ESP32 Dec 60,000.",
          [
            { label: "Total ESP32 sales in December", answer: 180000, tol: 0, unit: "TSh" },
            { label: "Total all December sales", answer: 270000, tol: 0, unit: "TSh" },
            { label: "ESP32 share of December sales (%)", answer: 66.67, tol: 0.002, unit: "%" },
          ],
          "120,000 + 60,000; + 90,000; 180,000 ÷ 270,000 × 100.",
        ),
      ),
      L(
        "ai-presentations",
        "Presentations and documents with AI",
        8,
        "AI helps outline presentations, write speaker notes, suggest visuals and create document templates.",
        UL(
          "Ask for a slide outline (titles + 3 bullets).",
          "Generate speaker notes.",
          "Ask for chart/visual suggestions.",
          "Use tools: Copilot in PowerPoint, Gamma, Canva Magic.",
          "Keep slides simple: one idea per slide.",
          "Rehearse with AI questions (Q&A practice).",
        ),
        {
          about: [
            'Structure prompts: "10-slide pitch for a mama lishe ordering app to investors: problem, solution, market, business model, traction, team, ask".',
            "AI-generated slides often have too much text. Reduce to key phrases and use visuals; put details in speaker notes.",
            'Practise defence: "Act as a strict examiner; ask me 10 tough questions about my project" prepares you for real questions.',
          ],
          steps: [
            "Define audience and purpose.",
            "Get an outline.",
            "Write slides with key phrases.",
            "Add visuals and charts.",
            "Practise with AI-generated questions.",
          ],
          example:
            "A team prepares an AI class presentation on solar power prediction. AI produces an outline and 10 likely examiner questions; rehearsing answers makes the defence confident.",
          mistakes: [
            "Text-heavy AI slides.",
            "Not rehearsing.",
            "Using AI images that misrepresent facts.",
          ],
          practice: [
            "Get an outline for your next presentation.",
            "Shorten AI slide text by half.",
            "Practise answering 5 AI-generated questions.",
          ],
        },
        [
          Q(
            "AI slides are often…",
            ["Too text-heavy", "Perfect", "Too short", "Image-only"],
            0,
            "Simplify.",
          ),
          Q(
            "Good use for a project defence?",
            [
              "Generate tough practice questions",
              "Write fake results",
              "Avoid rehearsing",
              "Copy another team",
            ],
            0,
            "Preparation.",
          ),
          Q(
            "Details belong in…",
            ["Speaker notes", "Tiny slide text", "Footers", "Nowhere"],
            0,
            "Clean slides.",
          ),
        ],
        orderLab(
          "Order a pitch deck outline.",
          [
            "Problem",
            "Solution",
            "Market size",
            "Business model",
            "Traction and validation",
            "Team",
            "The ask (funding/support)",
          ],
          "Classic investor pitch order.",
        ),
      ),
      L(
        "ai-images",
        "AI images and design",
        8,
        "Image generators create illustrations, mockups and social media visuals from text descriptions.",
        UL(
          "Tools: Canva Magic Media, Adobe Firefly, ChatGPT images, Microsoft Designer.",
          "Describe subject, style, colours, composition.",
          "Check licence/commercial use terms.",
          "Don't create fake photos of real people or events.",
          "Label AI images where appropriate.",
          "Edit results in Canva.",
        ),
        {
          about: [
            'Image prompts: subject + setting + style + lighting + colours + format. "Flat illustration of a woman selling food from a small stall in Dar es Salaam, warm orange and green colours, square, clean background."',
            "AI images can include errors (extra fingers, wrong text). Avoid putting important text inside AI images; add it in Canva.",
            "Ethics and law: don't make misleading images of real people, brands or events. Respect copyright and platform rules.",
          ],
          steps: [
            "Choose an image tool.",
            "Write a detailed prompt.",
            "Generate 3–4 variations.",
            "Pick and edit in Canva.",
            "Add your text and branding.",
          ],
          example:
            "A small business creates a promotional illustration for a solar lamp sale, adds price and logo in Canva, and posts it on Instagram with consistent brand colours.",
          mistakes: [
            "Fake photos of real people.",
            "Relying on AI-generated text in images.",
            "Ignoring licence terms.",
          ],
          practice: [
            "Generate an illustration for a flyer.",
            "Compare 2 prompts with different styles.",
            "Edit an AI image with your text in Canva.",
          ],
        },
        [
          Q(
            "Good image prompt includes…",
            [
              "Subject, style, colours and format",
              "Only one word",
              "Your password",
              "A phone number",
            ],
            0,
            "Detailed descriptions.",
          ),
          Q(
            "Text inside AI images is often…",
            ["Misspelled; add text in Canva", "Perfect", "Required", "Impossible to edit"],
            0,
            "Add text separately.",
          ),
          Q(
            "Which is unethical?",
            [
              "Fake photos of a real politician",
              "An illustration of a market stall",
              "Abstract background",
              "Product mockup",
            ],
            0,
            "Misleading content.",
          ),
        ],
        writeLab(
          "Write an image prompt for a flyer illustration: subject, setting, style, colours and format (at least 25 words).",
          [
            { type: "minWords", n: 25, label: "At least 25 words" },
            {
              type: "any",
              words: [
                "illustration",
                "photo",
                "flat",
                "3d",
                "watercolour",
                "watercolor",
                "cartoon",
                "style",
              ],
              label: "Sets a style",
            },
            {
              type: "any",
              words: [
                "colour",
                "colours",
                "color",
                "colors",
                "orange",
                "blue",
                "green",
                "red",
                "yellow",
              ],
              label: "Sets colours",
            },
            {
              type: "any",
              words: ["square", "portrait", "landscape", "16:9", "1:1", "4:5"],
              label: "Sets format",
            },
          ],
          "Subject + setting + style + colours + format + background.",
          {
            rows: 4,
            example:
              "Flat illustration of a young technician installing a small solar panel on a house roof in a Tanzanian village, bright sunny sky, warm orange and green colours, square format, clean background with empty space at the top for text.",
          },
        ),
      ),
      L(
        "ai-translate",
        "Translation and Swahili content",
        8,
        "AI translates between Swahili, English and many other languages, helping you reach more customers and readers.",
        UL(
          "Give context: audience, tone, region.",
          "Ask for natural, not word-for-word, translation.",
          "Keep technical terms consistent (glossary).",
          "Ask for a back-translation to check meaning.",
          "Have a fluent speaker review important texts.",
          "Watch for Kenyan vs Tanzanian Swahili differences.",
        ),
        {
          about: [
            'Context improves translation: "Translate this product description into natural Tanzanian Swahili for market traders, simple words" beats "translate to Swahili".',
            "Back-translation (translate back to English) quickly reveals meaning changes. Differences point to sentences needing human review.",
            "Build a glossary for technical terms (e.g. charge controller = kidhibiti chaji) and include it in prompts for consistency across documents.",
          ],
          steps: [
            "Choose a short text.",
            "Translate with context.",
            "Back-translate.",
            "Compare meaning.",
            "Fix with a fluent reviewer.",
          ],
          example:
            'A solar company translates installation instructions. Back-translation shows "earth wire" became "soil wire"; the team uses the correct term "waya wa ardhi (earth)" from their glossary.',
          mistakes: [
            "No context or audience.",
            "Trusting technical translations blindly.",
            "Mixing regional terms.",
          ],
          practice: [
            "Translate a notice with context.",
            "Back-translate and compare.",
            "Create a 10-term glossary for your field.",
          ],
        },
        [
          Q(
            "Back-translation helps…",
            ["Check whether meaning changed", "Make text longer", "Hide errors", "Encrypt text"],
            0,
            "Quality check.",
          ),
          Q(
            "Glossaries keep…",
            ["Technical terms consistent", "Files small", "Images sharp", "Passwords safe"],
            0,
            "Consistency.",
          ),
          Q(
            "Important translations should be…",
            [
              "Reviewed by a fluent person",
              "Published immediately",
              "Never translated",
              "Shortened only",
            ],
            0,
            "Accuracy.",
          ),
        ],
        writeLab(
          "Write a translation prompt that gives the target language and region, audience, tone and asks for a back-translation.",
          [
            {
              type: "any",
              words: ["swahili", "kiswahili", "english"],
              label: "Names the language",
            },
            { type: "any", words: ["tanzania", "tanzanian", "kenya"], label: "Names the region" },
            {
              type: "any",
              words: [
                "audience",
                "for customers",
                "for traders",
                "for farmers",
                "for students",
                "readers",
                "for ",
              ],
              label: "Names the audience",
            },
            {
              type: "any",
              words: ["back-translat", "back translat", "translate it back", "back into"],
              label: "Asks for back-translation",
            },
          ],
          "Language + region + audience + tone + back-translation.",
          {
            rows: 3,
            example:
              "Translate the text below into natural Tanzanian Swahili for small market traders, using simple friendly words. Then translate your Swahili version back into English so I can check the meaning.",
          },
        ),
      ),
      L(
        "ai-pdf-chat",
        "Chatting with PDFs and long documents",
        8,
        "Many AI tools let you upload PDFs, reports and textbooks and ask questions about them.",
        UL(
          "Upload or paste the document (if allowed).",
          "Ask specific questions.",
          "Request page/section references.",
          "Extract tables and key numbers.",
          "Compare two documents.",
          "Check answers against the original page.",
        ),
        {
          about: [
            'Ask precise questions: "What is the bid security amount and deadline? Quote the sentence and page." Quotes and page references make checking fast.',
            "Scanned PDFs may need OCR first; poor scans cause errors. Clear text PDFs work best.",
            "Document limits: very long files may be partly processed. Split by chapter if answers seem incomplete.",
          ],
          steps: [
            "Upload a PDF.",
            "Ask for a 5-point overview.",
            "Ask 3 specific questions with page references.",
            "Verify each on the page.",
            "Extract a table into rows.",
          ],
          example:
            "A student uploads a 60-page datasheet and asks for the ESP32's ADC input range and max GPIO current, with page numbers. She confirms both on the datasheet before designing the circuit.",
          mistakes: [
            "Asking vague questions.",
            "Not checking page references.",
            "Uploading confidential files to unapproved tools.",
          ],
          practice: [
            "Ask 3 questions about a datasheet.",
            "Extract a table from a PDF.",
            "Compare two versions of a policy.",
          ],
        },
        [
          Q(
            "Why ask for page references?",
            [
              "To verify answers quickly",
              "To make answers longer",
              "To change the PDF",
              "No reason",
            ],
            0,
            "Traceability.",
          ),
          Q(
            "Scanned PDFs may need…",
            ["OCR", "Compression", "Encryption", "Deletion"],
            0,
            "Text recognition.",
          ),
          Q(
            "Incomplete answers from a 500-page file? Try…",
            ["Splitting it into sections", "Uploading twice", "Changing fonts", "Giving up"],
            0,
            "Length limits.",
          ),
        ],
        writeLab(
          "Write a question to ask an AI about an uploaded tender PDF, requesting two specific facts with quotes and page numbers.",
          [
            { type: "any", words: ["page"], label: "Asks for page numbers" },
            {
              type: "any",
              words: ["quote", "exact sentence", "exact wording"],
              label: "Asks for quotes",
            },
            {
              type: "count",
              pattern: "deadline|amount|security|requirement|date|fee|criteria|eligib",
              min: 2,
              label: "Asks for 2 specific facts",
            },
          ],
          "Specific facts + quote + page.",
          {
            rows: 3,
            example:
              "From the tender PDF, what is the submission deadline and the bid security amount? Quote the exact sentence for each and give the page number.",
          },
        ),
      ),
      L(
        "ai-voice",
        "Voice, transcription and meetings",
        8,
        "AI turns speech into text and text into speech: dictation, meeting transcripts, voice assistants and audio summaries.",
        UL(
          "Voice typing in Google Docs, Windows (Win + H), phones.",
          "Transcription: Otter, Microsoft Teams, Google Meet, Whisper.",
          "Speak clearly; reduce background noise.",
          "Get consent before recording others.",
          "Review transcripts for names and numbers.",
          "Summarise transcripts into action items.",
        ),
        {
          about: [
            "Recording consent matters ethically and sometimes legally. Announce recording at the start of meetings and follow your organisation's rules.",
            "Accuracy drops with noise, accents, overlapping speakers and technical terms. Good microphones and clear turn-taking help.",
            "Workflow: record → transcribe → AI summary of decisions and actions → human check → send minutes.",
          ],
          steps: [
            "Try voice typing for a paragraph.",
            "Record a short meeting with consent.",
            "Transcribe it.",
            "Ask AI for action items.",
            "Correct names and numbers.",
          ],
          example:
            "A student club records its weekly meeting (with consent), transcribes it, and AI produces minutes with 6 action items. The secretary corrects two names and emails minutes in 10 minutes.",
          mistakes: ["Recording without consent.", "Not checking names/numbers.", "Noisy rooms."],
          practice: [
            "Dictate a 100-word note.",
            "Transcribe a 5-minute recording.",
            "Turn a transcript into minutes.",
          ],
        },
        [
          Q(
            "Before recording a meeting you should…",
            ["Get consent", "Hide the phone", "Mute everyone", "Nothing"],
            0,
            "Respect and rules.",
          ),
          Q(
            "Transcripts often get wrong…",
            ["Names, numbers and technical terms", "Nothing", "Only greetings", "Punctuation only"],
            0,
            "Check details.",
          ),
          Q(
            "Windows voice typing shortcut?",
            ["Win + H", "Win + V", "Ctrl + T", "Alt + H"],
            0,
            "Dictation.",
          ),
        ],
        orderLab(
          "Order the AI meeting-minutes workflow.",
          [
            "Announce recording and get consent",
            "Record the meeting",
            "Generate the transcript",
            "Ask AI for decisions and action items",
            "Correct names, numbers and owners",
            "Send the minutes to participants",
          ],
          "Consent → record → transcribe → summarise → check → send.",
        ),
      ),
      L(
        "ai-planning",
        "Planning, scheduling and personal productivity",
        8,
        "AI helps plan study timetables, projects, events and weekly priorities.",
        UL(
          "Give deadlines, available hours and priorities.",
          "Ask for a table schedule.",
          "Break big tasks into steps.",
          "Plan buffers for unexpected events.",
          "Review weekly and adjust.",
          "Use calendar reminders.",
        ),
        {
          about: [
            "AI planning prompts need real constraints: deadlines, fixed commitments (lectures, work), energy levels and buffers. Without them, plans are unrealistic.",
            'Work breakdown: "Break my final-year project into weekly tasks until 20 March, with milestones" turns a big goal into manageable steps.',
            'Plans fail without review. Ask AI to replan when things change: "I lost 3 days; adjust the plan."',
          ],
          steps: [
            "List deadlines and fixed commitments.",
            "State available hours per day.",
            "Ask for a schedule table.",
            "Add buffers.",
            "Put tasks in your calendar.",
          ],
          example:
            "A finalist with 4 deadlines in 3 weeks gets an AI timetable with daily 2-hour blocks and a buffer day each week. She finishes all tasks a day early.",
          mistakes: ["No buffers.", "Unrealistic hours.", "Not reviewing the plan."],
          practice: [
            "Create a 2-week study plan.",
            "Break a project into weekly milestones.",
            "Replan after a delay.",
          ],
        },
        [
          Q(
            "A realistic plan includes…",
            [
              "Buffers for unexpected events",
              "Every hour filled",
              "No deadlines",
              "Only fun tasks",
            ],
            0,
            "Slack time.",
          ),
          Q(
            "Work breakdown means…",
            [
              "Splitting big tasks into steps",
              "Stopping work",
              "Deleting tasks",
              "Working nonstop",
            ],
            0,
            "Manageable chunks.",
          ),
          Q(
            "When plans change…",
            [
              "Ask AI to replan with new constraints",
              "Abandon the plan",
              "Ignore it",
              "Start from zero",
            ],
            0,
            "Adapt.",
          ),
        ],
        calcLab(
          "Plan a project: 60 hours of work, 3 hours available per day, plus 1 buffer day per week.",
          [
            { label: "Working days needed (no buffer)", answer: 20, tol: 0, unit: "days" },
            { label: "Weeks needed if you work 5 days/week", answer: 4, tol: 0, unit: "weeks" },
            {
              label: "Total days including 1 buffer day per week",
              answer: 24,
              tol: 0,
              unit: "days",
            },
          ],
          "60 ÷ 3; 20 ÷ 5; 20 + 4.",
        ),
      ),
    ]),
    chapter("AI for business, coding and responsible use", "advanced", [
      L(
        "ai-business",
        "AI for small businesses",
        9,
        "AI helps small businesses with marketing, customer service, planning, pricing and admin, at very low cost.",
        UL(
          "Social media captions and content calendars.",
          "Product descriptions in Swahili and English.",
          "Customer FAQ and reply templates.",
          "Business plans and pitch outlines.",
          "Simple financial analysis from summaries.",
          "Market research questions.",
        ),
        {
          about: [
            'Content calendars: "30-day Instagram plan for an electronics shop in Dar: 3 posts/week, mix of tips, products and testimonials, with captions in Swahili". Then adjust to real products and stock.',
            "Customer service templates save time: delivery questions, payment methods, warranty. Personalise before sending.",
            "AI doesn't know your customers. Use it to prepare questions and plans, then validate with real customers and data.",
          ],
          steps: [
            "List repetitive business tasks.",
            "Pick 3 for AI help.",
            "Create prompt templates.",
            "Review outputs for accuracy.",
            "Measure time saved.",
          ],
          example:
            "A phone accessories shop uses AI for weekly captions, FAQ replies and product descriptions. The owner saves about 5 hours per week and posts more consistently.",
          mistakes: [
            "Publishing without checking prices/facts.",
            "Generic content without local flavour.",
            "Replacing customer research with AI guesses.",
          ],
          practice: [
            "Create a 1-week content plan.",
            "Write 5 FAQ reply templates.",
            "Write product descriptions for 3 items.",
          ],
        },
        [
          Q(
            "AI marketing content should be…",
            ["Checked and personalised", "Posted unchanged", "Only in English", "Without prices"],
            0,
            "Quality and accuracy.",
          ),
          Q(
            "AI can't replace…",
            ["Talking to real customers", "Drafting captions", "Writing FAQs", "Brainstorming"],
            0,
            "Validation.",
          ),
          Q(
            "A content calendar is…",
            ["A planned schedule of posts", "A wall calendar", "A payment plan", "A stock list"],
            0,
            "Consistency.",
          ),
        ],
        calcLab(
          "Time saved with AI (owner's time valued at TSh 5,000/hour).",
          [
            {
              label: "5 hours saved per week × 4 weeks = hours per month",
              answer: 20,
              tol: 0,
              unit: "h",
            },
            { label: "Value of time saved per month", answer: 100000, tol: 0, unit: "TSh" },
            {
              label: "Net benefit if an AI plan costs TSh 55,000/month",
              answer: 45000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "5 × 4; × 5,000; − 55,000.",
        ),
      ),
      L(
        "ai-coding",
        "AI for coding help",
        10,
        "AI assistants explain code, find bugs, write examples and teach programming concepts, making them powerful learning tools.",
        UL(
          "Paste the error message and code.",
          "Ask for explanation, not just a fix.",
          "Request small, testable changes.",
          "Ask for comments and tests.",
          "Run and test everything.",
          "Never paste secrets (API keys, passwords).",
        ),
        {
          about: [
            'Good debugging prompt: language/framework, what you expected, what happened, the full error, and the relevant code. "Python 3.12, reading CSV, expected totals, got ValueError...".',
            "AI code can look right but have subtle bugs, security issues or outdated APIs. Read it, run it and test edge cases.",
            "For learning, ask AI to explain line by line, then write the next version yourself. Tools: Claude, ChatGPT, GitHub Copilot, Gemini Code Assist.",
          ],
          steps: [
            "Reproduce the error.",
            "Write a prompt with context and the full error.",
            "Read the explanation.",
            "Apply a small fix and test.",
            "Ask why it works.",
          ],
          example:
            "A student's ESP32 code fails to connect to Wi-Fi. AI points out the board is set to 5 GHz network (ESP32 supports 2.4 GHz). Switching networks fixes it.",
          mistakes: [
            "Pasting API keys.",
            "Copying large code without understanding.",
            "Not testing edge cases.",
          ],
          practice: [
            "Ask AI to explain an error.",
            "Ask for comments on your code.",
            "Ask for 3 test cases for a function.",
          ],
        },
        [
          Q(
            "Best debugging prompt includes…",
            [
              "Language, expected result, actual error, code",
              'Only "it doesn\'t work"',
              "Your API key",
              "A screenshot of your desk",
            ],
            0,
            "Context.",
          ),
          Q(
            "AI-generated code should be…",
            ["Read, run and tested", "Trusted blindly", "Never used", "Only printed"],
            0,
            "Verify.",
          ),
          Q(
            "Never paste into AI…",
            ["API keys and passwords", "Error messages", "Small code snippets", "Questions"],
            0,
            "Secrets.",
          ),
        ],
        writeLab(
          "Write a debugging prompt for this situation: Python script reading sales.csv raises ValueError: invalid literal for int() with base 10: 'N/A'. Include language, goal, error and what you want.",
          [
            { type: "any", words: ["python"], label: "States the language" },
            { type: "any", words: ["valueerror", "invalid literal"], label: "Includes the error" },
            { type: "any", words: ["explain", "why"], label: "Asks for an explanation" },
            { type: "any", words: ["fix", "handle", "skip", "solution"], label: "Asks for a fix" },
          ],
          "Context → expected → error → request explanation + fix.",
          {
            rows: 4,
            example:
              "I'm using Python 3 to read sales.csv and total the amount column. I get ValueError: invalid literal for int() with base 10: 'N/A'. Explain why this happens and show how to skip or handle rows with missing amounts. Here is my code: ...",
          },
        ),
      ),
      L(
        "ai-automation",
        "AI automation and agents",
        9,
        "AI is increasingly built into workflows: email assistants, meeting notes, document processing and agents that complete multi-step tasks.",
        UL(
          "Meeting assistants (notes, action items).",
          "Email triage and drafts.",
          "Document extraction (invoices, forms).",
          "No-code automation (Zapier, Make) with AI steps.",
          "AI agents that browse, write and run tasks.",
          "Human review for important actions.",
        ),
        {
          about: [
            "Automation saves time on repetitive tasks, but errors can spread at scale. Start small, monitor outputs and keep humans approving payments, emails to customers and deletions.",
            "Agents (like Claude with tools) can research, create files and run code. Give clear goals, limits and checkpoints.",
            "Measure value: time saved, errors reduced, faster responses. Drop automations that create more work than they save.",
          ],
          steps: [
            "Choose one repetitive workflow.",
            "Map the steps.",
            "Identify which step AI can do.",
            "Add a human review step.",
            "Measure results for 2 weeks.",
          ],
          example:
            "A small company uses an AI step to extract supplier, date and total from emailed invoices into a sheet. An accountant reviews entries weekly; data entry time drops by 70%.",
          mistakes: [
            "Fully automating payments without review.",
            "No monitoring.",
            "Automating a broken process.",
          ],
          practice: [
            "Map a workflow you repeat weekly.",
            "Identify one AI step.",
            "Define what a human must approve.",
          ],
        },
        [
          Q(
            "Which action needs human approval?",
            ["Sending payments", "Drafting a caption", "Summarising notes", "Suggesting titles"],
            0,
            "High-risk actions.",
          ),
          Q(
            "Before automating, you should…",
            [
              "Map and fix the process",
              "Automate everything immediately",
              "Skip testing",
              "Remove reviews",
            ],
            0,
            "Don't automate chaos.",
          ),
          Q(
            "An AI agent…",
            [
              "Completes multi-step tasks with tools",
              "Is a phone model",
              "Is a password",
              "Is a spreadsheet",
            ],
            0,
            "Tool-using AI.",
          ),
        ],
        orderLab(
          "Order the steps to introduce an AI automation safely.",
          [
            "Pick one repetitive workflow",
            "Map each step",
            "Choose the step AI will do",
            "Add a human review checkpoint",
            "Pilot for 2 weeks and measure",
            "Expand or drop based on results",
          ],
          "Start small, review, measure.",
        ),
      ),
      L(
        "ai-ethics",
        "Responsible and ethical AI use",
        9,
        "Using AI responsibly means honesty, fairness, privacy and respect for others' work.",
        UL(
          "Follow academic integrity rules; disclose AI use when required.",
          "Don't create misinformation or deepfakes.",
          "Watch for bias in outputs.",
          "Respect copyright and creators.",
          "Protect privacy.",
          "Take responsibility for decisions.",
        ),
        {
          about: [
            "Bias: AI learns from internet data, which contains stereotypes. Outputs may underrepresent African contexts or favour certain groups. Review content for fairness, especially in hiring, lending or education decisions.",
            "Academic integrity: many institutions allow AI for brainstorming or editing but not for writing graded work. When unsure, ask your lecturer and disclose how you used AI.",
            "Deepfakes (fake audio/video/images of real people) can cause real harm and may be illegal. Don't create or share them.",
          ],
          steps: [
            "Read your institution's AI policy.",
            "Decide how you'll disclose AI use.",
            "Review an AI output for bias.",
            "Check copyright for images/text.",
            "Keep human judgement in decisions.",
          ],
          example:
            'A student includes a short note: "AI (Claude) was used to brainstorm structure and check grammar; all analysis and data are my own." The lecturer appreciates the transparency.',
          mistakes: [
            "Hiding AI use where disclosure is required.",
            'Sharing deepfakes "for fun".',
            "Using AI to screen job applicants without review.",
          ],
          practice: [
            "Write an AI-use disclosure statement.",
            "Check an AI answer for bias.",
            "Discuss AI rules with classmates.",
          ],
        },
        [
          Q(
            "Bias in AI comes from…",
            [
              "Patterns in its training data",
              "Your keyboard",
              "Internet speed",
              "The colour theme",
            ],
            0,
            "Learned stereotypes.",
          ),
          Q(
            "If unsure whether AI use is allowed in an assignment…",
            ["Ask the lecturer and disclose", "Hide it", "Use it anyway", "Copy a friend"],
            0,
            "Integrity.",
          ),
          Q(
            "Deepfakes of real people…",
            [
              "Can cause harm and may be illegal",
              "Are always fine",
              "Are educational always",
              "Are unchangeable",
            ],
            0,
            "Ethics.",
          ),
        ],
        writeLab(
          "Write a short AI-use disclosure statement (20–60 words) for a project report, saying which tool you used and for what, and what is your own work.",
          [
            { type: "minWords", n: 20, label: "At least 20 words" },
            { type: "maxWords", n: 60, label: "No more than 60 words" },
            {
              type: "any",
              words: ["claude", "chatgpt", "gemini", "copilot", "ai"],
              label: "Names the AI tool",
            },
            {
              type: "any",
              words: ["my own", "i wrote", "own work", "were mine", "by me"],
              label: "States what is your own work",
            },
          ],
          "Tool + purpose + your own contribution.",
          {
            rows: 3,
            example:
              "AI disclosure: Claude was used to brainstorm the report structure and to check grammar. All data collection, analysis, results and conclusions are my own work, and I verified every reference.",
          },
        ),
      ),
      L(
        "ai-careers",
        "AI skills for jobs and the future of work",
        8,
        "AI is changing jobs. People who use AI well become more productive and valuable.",
        UL(
          "Learn to prompt, verify and integrate AI into your field.",
          "Show AI-assisted projects in your portfolio.",
          "Combine AI with domain skills (electronics, business, design).",
          "Learn data and Python basics.",
          "Stay updated: tools change quickly.",
          "Focus on human skills: judgement, communication, creativity.",
        ),
        {
          about: [
            "Most jobs will change rather than disappear: AI takes repetitive parts, while people handle decisions, relationships and complex problems. Learn to do your job better with AI.",
            'Portfolio evidence: "Used AI to build a sales report automation saving 5 hours/week" or "Built an AI-based solar output prediction model in Python" shows practical skill.',
            "Career paths: AI-assisted roles in every field, plus specialist roles (data analyst, ML engineer, AI product manager, prompt/AI trainer).",
          ],
          steps: [
            "List tasks in your field AI can help with.",
            "Practise one AI workflow weekly.",
            "Document results in a portfolio.",
            "Learn Python and data basics.",
            "Follow trusted AI news sources.",
          ],
          example:
            "An electrical engineering graduate combines solar knowledge, Python and AI tools to build a prediction dashboard for a solar installer, landing a data-focused role.",
          mistakes: [
            "Ignoring AI entirely.",
            "Relying on AI without domain skills.",
            "No evidence of skills.",
          ],
          practice: [
            "Write one CV line about AI skills.",
            "Plan one AI-assisted portfolio project.",
            "Choose a weekly AI practice habit.",
          ],
        },
        [
          Q(
            "Most valuable combination?",
            ["Domain skills + AI skills", "AI only", "Neither", "Only typing"],
            0,
            "Complementary.",
          ),
          Q(
            "Strong portfolio evidence?",
            [
              "A project showing results achieved with AI",
              'Saying "I know AI"',
              "Screenshots of chats",
              "A list of tools only",
            ],
            0,
            "Results.",
          ),
          Q(
            "Human skills that remain important?",
            [
              "Judgement and communication",
              "Memorising phone numbers",
              "Handwriting speed",
              "None",
            ],
            0,
            "Uniquely human.",
          ),
        ],
        writeLab(
          "Write one strong CV bullet (15–40 words) describing how you used AI in a project, with a measurable result.",
          [
            { type: "minWords", n: 15, label: "At least 15 words" },
            { type: "maxWords", n: 40, label: "No more than 40 words" },
            { type: "count", pattern: "\\d+", min: 1, label: "Includes a number/result" },
            {
              type: "any",
              words: ["ai", "claude", "chatgpt", "model", "machine learning", "copilot"],
              label: "Mentions AI",
            },
          ],
          "Action verb + AI tool + task + result with a number.",
          {
            rows: 2,
            example:
              "Built a Python and AI-assisted model predicting solar panel output from weather data, reaching 92% accuracy (R² 0.92) and presented results to 3 lecturers.",
          },
        ),
      ),
      L(
        "ai-chatbots",
        "Customer service chatbots",
        9,
        "Businesses use AI chatbots on WhatsApp, websites and social media to answer common questions 24/7.",
        UL(
          "Start with an FAQ list (delivery, prices, payment, hours).",
          "Give the bot clear rules and tone.",
          "Hand over to a human for complaints and payments.",
          "Keep information updated.",
          "Test with real questions.",
          "Tell customers they're chatting with a bot.",
        ),
        {
          about: [
            "A chatbot is only as good as its knowledge base. Outdated prices or wrong delivery info create angry customers. Assign someone to update it weekly.",
            "Escalation rules: complaints, refunds, payment issues and anything uncertain should go to a human quickly.",
            "Platforms: WhatsApp Business API providers, website chat widgets, and no-code builders with AI. Start simple with WhatsApp Business quick replies before full AI bots.",
          ],
          steps: [
            "Collect the top 20 customer questions.",
            "Write accurate answers.",
            "Configure the bot with rules.",
            "Define human handover triggers.",
            "Test and improve weekly.",
          ],
          example:
            "An online electronics shop's bot answers delivery and stock questions in Swahili and English. Complaints go to a human. Response time drops from hours to seconds.",
          mistakes: [
            "No human handover.",
            "Outdated information.",
            "Pretending the bot is a person.",
          ],
          practice: [
            "Write 10 FAQ answers.",
            "Write handover rules.",
            "Test a bot with tricky questions.",
          ],
        },
        [
          Q(
            "Which should go to a human?",
            ["Refund complaints", "Opening hours", "Location", "Delivery areas"],
            0,
            "Sensitive issues.",
          ),
          Q(
            "Chatbot quality depends most on…",
            ["Accurate, updated knowledge", "Colourful icons", "Long replies", "Emojis"],
            0,
            "Knowledge base.",
          ),
          Q(
            "Being honest means telling customers…",
            ["They're talking to a bot", "Nothing", "The bot is a manager", "Fake names"],
            0,
            "Transparency.",
          ),
        ],
        matchLab(
          "Bot answer or human handover?",
          ["Bot", "Human"],
          [
            ['"What time do you open?"', "Bot"],
            ['"I paid but didn\'t receive my order"', "Human"],
            ['"Do you deliver to Mbezi?"', "Bot"],
            ['"The charger burned my phone"', "Human"],
            ['"Which payment methods do you accept?"', "Bot"],
            ['"I want a refund"', "Human"],
          ],
          "Routine info → bot; money, safety and complaints → human.",
        ),
      ),
      L(
        "ai-compare-tools",
        "Choosing the right AI tool",
        8,
        "Different AI tools fit different tasks, budgets and privacy needs.",
        TABLE(
          ["Need", "Good options"],
          ["General writing & analysis", "Claude, ChatGPT, Gemini"],
          ["Research with sources", "Perplexity, AI with web search"],
          ["Office integration", "Copilot (Microsoft 365), Gemini (Google Workspace)"],
          ["Images/design", "Canva AI, Firefly, ChatGPT images"],
          ["Coding", "Claude, Copilot, Cursor"],
          ["Transcription", "Whisper, Otter, Teams/Meet"],
        ),
        {
          about: [
            "Evaluate tools on: quality for your task, cost, data privacy terms, language support (Swahili), integration with your apps, and offline/low-data options.",
            "Free tiers have limits (messages per day, features). Paid plans often add better models, file uploads and privacy controls.",
            "Test with your real tasks: give 2–3 tools the same prompt and compare accuracy, clarity and usefulness.",
          ],
          steps: [
            "List your top 3 AI tasks.",
            "Pick 2–3 candidate tools.",
            "Test with the same prompts.",
            "Compare results and costs.",
            "Choose and learn one tool well.",
          ],
          example:
            "A small team tests three assistants on Swahili captions, Excel formulas and a report summary. They choose the one that handled Swahili best and fits their Google Workspace.",
          mistakes: [
            "Choosing by hype.",
            "Ignoring privacy terms.",
            "Using too many tools superficially.",
          ],
          practice: [
            "Run one prompt in 2 tools and compare.",
            "Read one tool's privacy page.",
            "Make a comparison table.",
          ],
        },
        [
          Q(
            "Best way to choose an AI tool?",
            [
              "Test with your real tasks",
              "Pick the most advertised",
              "Random choice",
              "Ask once and decide",
            ],
            0,
            "Evidence-based.",
          ),
          Q(
            "For Microsoft 365 integration consider…",
            ["Copilot", "Canva", "Otter", "Perplexity"],
            0,
            "Built into Office apps.",
          ),
          Q(
            "What to check besides quality?",
            ["Privacy terms and cost", "Logo colour", "Founder's age", "Nothing"],
            0,
            "Practical factors.",
          ),
        ],
        calcLab(
          "Compare costs for a team of 4: Tool A TSh 52,000/user/month; Tool B TSh 78,000/user/month but saves 2 more hours/user/month valued at TSh 10,000/hour.",
          [
            { label: "Tool A monthly cost (4 users)", answer: 208000, tol: 0, unit: "TSh" },
            { label: "Tool B monthly cost (4 users)", answer: 312000, tol: 0, unit: "TSh" },
            {
              label: "Value of Tool B's extra time saved (4 users)",
              answer: 80000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "52,000 × 4; 78,000 × 4; 2 × 10,000 × 4. Tool B's extra cost (104,000) exceeds its value (80,000).",
        ),
      ),
      L(
        "ai-limits",
        "When not to use AI",
        7,
        "Knowing AI's limits is as important as knowing its strengths.",
        UL(
          "High-stakes decisions without expert review (medical, legal, financial).",
          "Tasks meant to build your own skills (exams, graded work if disallowed).",
          "Confidential data in unapproved tools.",
          "Very recent or local facts without sources.",
          "Personal, sensitive conversations needing human care.",
          "Creating misleading content.",
        ),
        {
          about: [
            "AI can inform but shouldn't replace professionals for health, legal and major financial decisions. Use it to prepare questions for your doctor, lawyer or accountant.",
            "Skill building: if you always let AI do the thinking, you don't learn. Use AI as a tutor, not a substitute, especially for core skills in your field.",
            "Local knowledge: AI may not know Tanzanian specifics (local prices, procedures, new regulations). Ask local experts and official offices.",
          ],
          steps: [
            "Before using AI, ask: is this high-stakes?",
            "Is it confidential?",
            "Am I supposed to learn this myself?",
            "Do I need current/local facts?",
            "If yes, use AI carefully or not at all.",
          ],
          example:
            "A student uses AI to prepare questions about a land purchase contract, then consults a lawyer who finds a critical clause issue AI had missed.",
          mistakes: [
            "Medical self-diagnosis from AI.",
            "AI doing assignments meant to build skills.",
            "Using AI for local regulations without checking.",
          ],
          practice: [
            "List 3 tasks you'll not use AI for.",
            "Prepare expert questions with AI help.",
            "Check a local fact with an official office.",
          ],
        },
        [
          Q(
            "For a legal contract dispute, AI should…",
            [
              "Help prepare questions for a lawyer",
              "Replace the lawyer",
              "Write the judgment",
              "Be ignored totally",
            ],
            0,
            "Support, not replace.",
          ),
          Q(
            "Why not let AI do all your coursework?",
            ["You won't build the skills", "It's too fast", "It's too slow", "No reason"],
            0,
            "Learning.",
          ),
          Q(
            "Local regulations should be checked with…",
            ["Official sources or offices", "AI only", "Social media rumours", "Guesswork"],
            0,
            "Accuracy.",
          ),
        ],
        matchLab(
          "Use AI freely, or with expert/official check?",
          ["Use AI freely", "Expert or official check"],
          [
            ["Brainstorm names for a club event", "Use AI freely"],
            ["Dosage of a medicine", "Expert or official check"],
            ["Rephrase a thank-you note", "Use AI freely"],
            ["Land purchase contract terms", "Expert or official check"],
            ["Ideas for a study timetable", "Use AI freely"],
            ["New import duty rates", "Expert or official check"],
          ],
          "Low-stakes creative help is fine; health, law and money need experts.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "An AI gives a precise statistic with no source for your report.",
      [
        "Verify it from an official source before using",
        "Use it as is",
        "Round it up",
        "Delete the report",
      ],
      0,
      "Hallucination risk.",
    ),
    Q(
      "Which prompt will produce the most useful result?",
      ["Context + task + audience + length + format", '"Help"', "One keyword", "All caps request"],
      0,
      "Specific prompts.",
    ),
    Q(
      "You need help with a customer debt letter.",
      [
        "Anonymise names and phone numbers first",
        "Paste the full customer database",
        "Include their ID number",
        "Share bank PINs",
      ],
      0,
      "Privacy.",
    ),
    Q(
      "AI lists 5 academic references.",
      [
        "Check each in Google Scholar before using",
        "Copy all",
        "Delete the bibliography",
        "Change author names",
      ],
      0,
      "Fake references.",
    ),
    Q(
      "Your AI-drafted email to a supplier contains a wrong order number.",
      ["Correct it yourself; you provide facts", "Send anyway", "Blame the AI", "Delete the email"],
      0,
      "You own facts.",
    ),
    Q(
      "Best way to revise with AI for exams?",
      [
        "Ask it to quiz you one question at a time",
        "Ask it to write the exam answers",
        "Only read AI summaries",
        "Avoid practice",
      ],
      0,
      "Active recall.",
    ),
    Q(
      "An AI-generated SUMIFS formula…",
      [
        "Should be tested on rows you can check",
        "Is always right",
        "Can't be explained",
        "Must be deleted",
      ],
      0,
      "Verify.",
    ),
    Q(
      "AI-generated slides have long paragraphs.",
      [
        "Reduce to key phrases; details to notes",
        "Use smaller font",
        "Add more text",
        "Present as is",
      ],
      0,
      "Clear slides.",
    ),
    Q(
      "Which should a human approve in an AI automation?",
      [
        "Payments and customer-facing emails",
        "Draft captions only",
        "Internal brainstorming",
        "Spelling suggestions",
      ],
      0,
      "High-risk steps.",
    ),
    Q(
      "Which is an unethical use of AI images?",
      [
        "A fake photo of a real leader at an event that never happened",
        "Illustrating a flyer",
        "Creating a product mockup",
        "Abstract art",
      ],
      0,
      "Misinformation.",
    ),
    Q(
      "Your code works on your PC but you pasted it into AI with your API key.",
      ["Revoke/rotate the key immediately", "Ignore it", "Post it on GitHub", "Share with friends"],
      0,
      "Exposed secrets.",
    ),
    Q(
      "Unsure if AI is allowed in an assignment.",
      [
        "Ask the lecturer and disclose your use",
        "Use it secretly",
        "Copy a classmate",
        "Skip the assignment",
      ],
      0,
      "Integrity.",
    ),
  ],
};
