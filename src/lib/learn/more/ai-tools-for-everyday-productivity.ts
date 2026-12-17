import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "ai-what": M(
    "AI assistants such as ChatGPT, Claude, Gemini and Copilot are built on large language models (LLMs) trained on huge amounts of text. They predict likely next words based on patterns, which lets them write, summarise, translate, explain and reason surprisingly well. They do not 'know' facts the way a database does, may lack recent information unless connected to search, and can sound confident while being wrong.",
    "A shop owner uses an AI assistant to write a product description in minutes, but checks the price, size and warranty details herself because the AI cannot know her stock.",
    [
      ["LLM", "Large language model that generates text"],
      ["Training data", "Text used to teach the model patterns"],
      ["Knowledge cutoff", "Date after which a model lacks training information"],
    ],
    "Think of AI as a fast, capable intern: great for first drafts and ideas, but you remain responsible for the final work.",
  ),
  "ai-prompts": M(
    "A good prompt gives role, task, context, format and constraints. For example: 'You are a marketing assistant. Write three Instagram captions for a Dar es Salaam juice bar targeting university students. Friendly tone, under 40 words, include a call to action.' Examples of the desired style, step-by-step instructions and specifying the audience all improve results.",
    "A teacher's vague prompt 'make questions on photosynthesis' gives generic results. A specific prompt with form level, number of questions, difficulty mix and answer key produces a ready-to-use quiz.",
    [
      ["Prompt", "Instructions given to an AI model"],
      ["Context", "Background information the AI needs"],
      ["Constraint", "A rule such as word limit or tone"],
    ],
    "If the result is not right, tell the AI exactly what to change rather than starting again from scratch.",
  ),
  "ai-privacy": M(
    "Text you enter into AI tools may be stored, reviewed or used to improve services depending on the provider and settings. Avoid entering passwords, ID numbers, bank details, private health information, confidential business data or other people's personal data. Check privacy settings, use business versions with data protection when handling work information and follow your organisation's AI policy.",
    "An HR officer wants AI help writing a warning letter. She replaces the employee's name and details with placeholders, gets the draft, then adds the real details offline.",
    [
      ["Personal data", "Information identifying a person"],
      ["Data retention", "How long a provider keeps your inputs"],
      ["Anonymise", "Remove identifying details"],
    ],
    "Rule of thumb: if you would not post it publicly, do not paste it into a public AI tool.",
  ),
  "ai-iterate": M(
    "AI works best as a conversation. Start with a draft, then refine: ask for a shorter version, a different tone, more examples, a table, or a version for a different audience. You can ask the AI to critique its own output, list assumptions or ask you clarifying questions before answering. Each follow-up builds on the context of the conversation.",
    "A student asks for an essay outline, then requests more local examples, then asks the AI to point out weak arguments. After four rounds the outline is far stronger than the first answer.",
    [
      ["Iteration", "Improving through repeated rounds"],
      ["Follow-up prompt", "A new instruction building on previous output"],
      ["Context window", "How much of the conversation the AI can consider"],
    ],
    "Start a new chat for an unrelated task so old context does not confuse the AI.",
  ),
  "ai-hallucination": M(
    "Hallucinations are confident but false statements, such as invented statistics, fake references, wrong laws or non-existent quotes. They happen because models generate plausible text rather than looking facts up. Verify important facts with reliable sources: official websites, textbooks, academic databases or experts. Be especially careful with numbers, names, dates, legal and medical information.",
    "A student includes an AI-generated reference in a report. The lecturer cannot find the article because it does not exist, and the student loses marks. Checking each source on Google Scholar would have prevented this.",
    [
      ["Hallucination", "AI output that is false or invented"],
      ["Verification", "Checking information against reliable sources"],
      ["Primary source", "Original document or data"],
    ],
    "Ask the AI for sources, then open and read them yourself. Never cite a source you have not seen.",
  ),
  "ai-writing": M(
    "AI can brainstorm, outline, draft, rewrite, simplify, expand, correct grammar and adjust tone. Your role is to provide ideas, facts and judgement, then edit the output so it sounds like you and meets the purpose. For academic work, follow your institution's rules about AI use; submitting AI-written work as your own may be treated as misconduct.",
    "A job seeker writes her own cover letter, then asks AI to improve clarity and grammar while keeping her voice. The final letter is polished but still personal and accurate.",
    [
      ["Draft", "An early version to improve"],
      ["Tone", "The attitude of writing: formal, friendly, persuasive"],
      ["Academic integrity", "Honesty in academic work"],
    ],
    "Give the AI a sample of your own writing and ask it to match your style.",
  ),
  "ai-summaries": M(
    "AI can summarise long documents, reports, articles and meeting transcripts into key points, action items, decisions or simple explanations. Specify the summary type, length and audience. Summaries may omit important details or misinterpret nuance, so check critical sections in the original, especially numbers, conditions and deadlines.",
    "A manager receives a 40-page policy document. AI summarises the main changes and deadlines in one page; she then reads the sections that affect her department in full.",
    [
      ["Executive summary", "Brief overview for decision-makers"],
      ["Action items", "Tasks agreed or required"],
      ["Nuance", "Subtle details that change meaning"],
    ],
    "Ask for 'key numbers and deadlines' separately; they are easily lost in general summaries.",
  ),
  "ai-study": M(
    "AI can be a patient tutor: explain topics at different levels, give examples, create practice questions, quiz you and give feedback. Active learning works best: try to answer before seeing explanations, ask the AI to quiz you, and explain concepts back in your own words. Use AI to support understanding, not to skip learning.",
    "A Form Four student asks AI to explain electrolysis using simple steps, then requests ten exam-style questions and checks her answers, finding which topics need more revision.",
    [
      ["Active recall", "Retrieving information from memory to strengthen learning"],
      ["Spaced repetition", "Reviewing at increasing intervals"],
      ["Socratic method", "Learning through guided questions"],
    ],
    "Prompt: 'Do not give me the answer. Ask me questions step by step until I solve it myself.'",
  ),
  "ai-research": M(
    "AI is strong for brainstorming, exploring a topic, generating research questions, outlining and comparing ideas. For factual research, use AI tools with web search and citations, academic tools and original sources. Combine AI brainstorming with reliable evidence. Keep notes of sources and quotes so your work can be checked.",
    "A business student uses AI to brainstorm factors affecting mobile money adoption, then searches the Bank of Tanzania and academic papers for actual data to support the chosen factors.",
    [
      ["Brainstorming", "Generating many ideas quickly"],
      ["Citation", "Reference to a source of information"],
      ["Literature review", "Summary of existing research on a topic"],
    ],
    "Use AI to widen your thinking, then use real sources to prove your points.",
  ),
  "ai-email": M(
    "AI helps draft emails, replies, messages, apologies, requests and announcements with the right tone. Provide key facts: who, what, when, desired outcome and relationship with the reader. Always check names, dates, amounts and commitments before sending, and make sure the message sounds natural, not robotic.",
    "A small business owner asks AI to write a polite payment reminder to a client who is 30 days late, firm but friendly. She edits the amount and invoice number and sends it within minutes.",
    [
      ["Tone", "The emotional style of a message"],
      ["Call to action", "What you want the reader to do"],
      ["Proofreading", "Checking for errors before sending"],
    ],
    "Add 'keep it under 120 words' to email prompts. Busy readers prefer short messages.",
  ),
  "ai-spreadsheets": M(
    "AI can explain formulas, write Excel or Google Sheets formulas from descriptions, suggest charts, clean data, find patterns and create sample datasets. Tools such as Copilot in Excel and Gemini in Sheets work directly inside spreadsheets. Always test formulas on sample data and check that results make sense before relying on them.",
    'A shop owner asks: \'Write an Excel formula to total sales in column C where column A is "Sugar".\' The AI gives =SUMIF(A:A,"Sugar",C:C), which she tests on her sheet.',
    [
      ["Formula", "Calculation in a spreadsheet"],
      ["Data cleaning", "Fixing errors and inconsistencies in data"],
      ["Pivot table", "Tool summarising data by categories"],
    ],
    "Describe your columns clearly in the prompt (e.g. 'A = date, B = product, C = amount'). Better context means better formulas.",
  ),
  "ai-presentations": M(
    "AI can outline presentations, write slide text, suggest visuals, create speaker notes and generate full drafts in tools like Copilot, Gamma or Canva. Good slides still need human judgement: one main idea per slide, minimal text, strong visuals and a clear story. Check facts and add your own examples and data.",
    "A team asks AI for a 10-slide outline for a project proposal, then designs slides in Canva with their own photos and budget figures, saving hours of planning.",
    [
      ["Outline", "Structure of main points"],
      ["Speaker notes", "Notes for the presenter, not shown to the audience"],
      ["Storyline", "The logical flow of a presentation"],
    ],
    "Ask AI for a presentation storyline first, then for slide content. Structure matters more than decoration.",
  ),
  "ai-images": M(
    "Image generators (DALL·E, Midjourney, Firefly, Canva AI) create images from text prompts describing subject, style, lighting, composition and mood. They are useful for concepts, illustrations and social media, but may produce distorted hands, text errors or biased depictions. Check usage rights and platform rules, avoid realistic images of real people that could mislead and disclose AI generation when appropriate.",
    "A café uses AI to generate a playful illustration of a coffee cup on a Zanzibar beach for a poster, then adds real photos of its drinks for the menu so customers see what they actually get.",
    [
      ["Text-to-image", "Generating images from written descriptions"],
      ["Style prompt", "Words describing artistic style"],
      ["Deepfake", "Realistic fake image or video of a person"],
    ],
    "Never use AI images to misrepresent products. Customers who feel deceived do not return.",
  ),
  "ai-translate": M(
    "AI translation handles English–Swahili well for many everyday texts, but may miss idioms, regional usage, formality levels and technical terms. Provide context (audience, region, formal or casual) and ask for natural rather than literal translation. For legal, medical or official documents, have a fluent human check the result.",
    "An NGO translates a health poster into Swahili with AI, then a local nurse reviews it, replacing a literal phrase with words community members actually use.",
    [
      ["Literal translation", "Word-for-word translation"],
      ["Localisation", "Adapting content to local language and culture"],
      ["Back-translation", "Translating back to check meaning"],
    ],
    "Ask the AI to translate back into English. If the meaning changes, the translation needs work.",
  ),
  "ai-pdf-chat": M(
    "Some AI tools let you upload PDFs or long documents and ask questions about them, extract key points, compare sections or create summaries. They are powerful for reports, manuals, contracts and research papers. However, they may misread tables, scanned pages or complex layouts. Ask the AI to quote the section it relies on so you can verify it.",
    "A procurement officer uploads a 60-page tender document and asks for all submission requirements and deadlines. She checks each quoted section before preparing the bid.",
    [
      ["Upload", "Sending a file to a tool"],
      ["Extraction", "Pulling specific information from a document"],
      ["OCR", "Turning scanned images into text"],
    ],
    "Do not upload confidential contracts or personal data to public tools without permission.",
  ),
  "ai-voice": M(
    "Speech-to-text and transcription tools convert audio to text; AI meeting assistants can record, transcribe, summarise and list action items. Voice assistants handle quick tasks by speech. Accuracy depends on audio quality, accents, background noise and language support. Always inform participants and get consent before recording meetings.",
    "A student records a lecture (with permission), transcribes it, and asks AI to create revision notes and questions from the transcript.",
    [
      ["Transcription", "Converting speech into written text"],
      ["Speaker diarisation", "Identifying who spoke when"],
      ["Consent", "Permission from participants"],
    ],
    "Use a good microphone close to the speaker. Clear audio improves transcription more than any setting.",
  ),
  "ai-planning": M(
    "AI can turn goals into plans, break projects into tasks, build study schedules, prioritise to-do lists and prepare checklists. Provide constraints: available hours, deadlines, energy levels and commitments. Treat the result as a draft plan, then adjust it to your real life and put tasks in your calendar.",
    "A student with exams in six weeks asks AI for a revision plan covering eight subjects with two hours a day. She adjusts it around her part-time job and follows it in Google Calendar.",
    [
      ["Prioritisation", "Ordering tasks by importance and urgency"],
      ["Milestone", "Significant checkpoint in a plan"],
      ["Time block", "Scheduled period for a task"],
    ],
    "Ask the AI to include buffer time. Plans without slack fail at the first surprise.",
  ),
  "ai-business": M(
    "Small businesses use AI for marketing content, customer replies, product descriptions, business plans, market research, financial analysis drafts, translation and training materials. The biggest gains come from repeated tasks. Start with one use case, measure time saved, protect customer data and keep humans responsible for decisions and customer relationships.",
    "A hardware shop uses AI to write product descriptions for 200 items in its online catalogue in one afternoon, a task that would have taken a week by hand.",
    [
      ["Use case", "A specific task AI helps with"],
      ["ROI", "Return on investment: value gained vs cost"],
      ["Workflow", "Sequence of steps to complete a task"],
    ],
    "Create a shared document of your best prompts so staff get consistent, high-quality results.",
  ),
  "ai-coding": M(
    "AI coding assistants explain code, write functions, find bugs, convert between languages, write tests and document code. They speed up learning and development, but can produce insecure, outdated or incorrect code. Understand every line you use, run tests and never paste secrets such as API keys or passwords into prompts.",
    "A student stuck on a Python error pastes the traceback and asks for an explanation. The AI explains the cause and the fix; the student then rewrites the solution herself to understand it.",
    [
      ["Code completion", "AI suggesting the next lines of code"],
      ["Refactoring", "Improving code structure without changing behaviour"],
      ["Security vulnerability", "Weakness attackers can exploit"],
    ],
    "Ask 'explain this code line by line' before using it. If you cannot explain it, do not ship it.",
  ),
  "ai-automation": M(
    "Automation tools (Zapier, Make, Power Automate) connect apps and can include AI steps, for example: when a form is submitted, summarise it with AI and post to a team channel. AI agents can take multi-step actions such as researching, filling forms or managing files. Automations need monitoring, clear limits and human approval for important actions.",
    "An NGO automates survey responses: each new Google Form entry is summarised by AI and added to a spreadsheet with a category, saving hours of manual sorting.",
    [
      ["Trigger", "Event that starts an automation"],
      ["Agent", "AI system that performs multi-step tasks"],
      ["Human approval", "Requiring a person to confirm actions"],
    ],
    "Start with low-risk automations and log every action so you can spot mistakes.",
  ),
  "ai-ethics": M(
    "Responsible AI use means honesty (disclose AI use where expected), fairness (watch for bias in outputs), privacy, respect for copyright and accountability for results. AI can reflect biases in its training data, producing stereotypes or unfair recommendations. Do not use AI to deceive, harass, create misinformation or impersonate others.",
    "A recruiter notices an AI tool ranks CVs from certain universities higher regardless of skills. She stops using it for screening and reviews applications based on clear criteria.",
    [
      ["Bias", "Systematic unfairness in outputs"],
      ["Transparency", "Being open about AI use"],
      ["Accountability", "Taking responsibility for outcomes"],
    ],
    "Ask yourself: would I be comfortable telling the affected person that AI was used here?",
  ),
  "ai-careers": M(
    "AI is changing jobs by automating routine tasks and increasing demand for skills such as critical thinking, communication, creativity, domain expertise and AI literacy. Workers who use AI effectively in their field often become more productive and valuable. Learning to prompt, verify, integrate AI into workflows and understand its limits is a practical career skill.",
    "An accountant who learns to use AI for reconciliations and report drafting handles more clients and focuses more on advising, increasing her value to employers.",
    [
      ["AI literacy", "Understanding how to use AI well and safely"],
      ["Augmentation", "AI helping people work better rather than replacing them"],
      ["Reskilling", "Learning new skills for changing jobs"],
    ],
    "Mention concrete AI skills on your CV, e.g. 'used AI tools to cut report preparation time by 40%'.",
  ),
  "ai-chatbots": M(
    "Customer service chatbots answer common questions, take orders, book appointments and route complex issues to humans. Good chatbots have accurate knowledge (FAQs, policies, prices), clear limits, polite language, easy handover to a person and regular updates. Poor chatbots frustrate customers by giving wrong answers or trapping them in loops.",
    "A clinic's WhatsApp chatbot answers opening hours, services and fees, and books appointments. When a patient describes urgent symptoms, it immediately connects them to a nurse.",
    [
      ["FAQ", "Frequently asked questions"],
      ["Handover", "Transferring a chat to a human"],
      ["Knowledge base", "Information the chatbot uses to answer"],
    ],
    "Always give customers a simple way to reach a human, for example by typing 'agent'.",
  ),
  "ai-compare-tools": M(
    "Different AI tools have different strengths: general assistants (ChatGPT, Claude, Gemini, Copilot) for writing and reasoning, search-focused tools for current information with citations, image tools for visuals, transcription tools for audio and specialised tools for coding or design. Compare accuracy, cost, privacy, language support, file handling and integration with tools you already use.",
    "A small team tests three AI tools with the same five real tasks. They pick one for writing and analysis and another for meeting transcription, based on results rather than hype.",
    [
      ["Free tier", "Limited free version of a tool"],
      ["Integration", "How well a tool connects with other apps"],
      ["Benchmark", "Standard test to compare tools"],
    ],
    "Test tools on your own real tasks. Reviews cannot tell you how well a tool handles your work.",
  ),
  "ai-limits": M(
    "AI is not suitable when accuracy is critical and cannot be verified, when decisions affect people's rights or safety, when confidential data is involved without proper protection, when original thinking is the point (exams, personal reflection) or when human empathy is essential. AI also struggles with very recent events, local specifics and tasks requiring physical-world knowledge.",
    "A student is tempted to use AI during an exam. Apart from breaking rules, she realises the exam measures her own understanding, which she will need on the job.",
    [
      ["High-stakes decision", "Decision with serious consequences"],
      ["Human judgement", "Decisions requiring context, ethics and empathy"],
      ["Over-reliance", "Depending on AI so much that skills weaken"],
    ],
    "Use AI to support thinking, not replace it. Keep practising core skills without AI too.",
  ),
};
