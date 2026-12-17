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
  slug: "effective-communication-skills",
  app: "communication",
  title: E("Effective Communication Skills"),
  tagline: E(
    "Speak, write and listen with confidence: clear messages, active listening, body language, professional emails and WhatsApp, presentations, meetings, feedback, conflict, negotiation, customer service and intercultural communication, with a practice lab in every lesson.",
  ),
  chapters: [
    chapter("Foundations of communication", "beginner", [
      L(
        "com-process",
        "How communication works",
        8,
        "Communication is sending a message so that the other person understands it the way you intended. Most problems happen between sending and understanding.",
        TABLE(
          ["Element", "Meaning", "Example"],
          ["Sender", "Who has the message", "Team leader"],
          ["Message", "The idea or information", "Meeting moved to 2 pm"],
          ["Channel", "How it travels", "WhatsApp, email, face-to-face"],
          ["Receiver", "Who gets it", "Team members"],
          ["Feedback", "Response showing understanding", '"Got it, 2 pm in Lab 3"'],
          ["Noise", "Anything that blocks understanding", "Poor network, jargon, emotions"],
        ),
        {
          about: [
            "The message you send isn't always the message received. Words, tone, culture, mood and channel all change meaning. Good communicators check understanding instead of assuming it.",
            "Noise can be physical (a loud workshop), technical (bad connection), language (jargon, unfamiliar words), or psychological (stress, anger, bias).",
            "Choose the channel by urgency, complexity and sensitivity: quick updates via WhatsApp, records via email, sensitive matters face-to-face or by call.",
          ],
          steps: [
            "Define your purpose: inform, request, persuade, or connect.",
            "Know your audience.",
            "Choose the right channel.",
            "Send a clear message.",
            "Ask for feedback to confirm understanding.",
          ],
          example:
            'A supervisor sends "Meeting moved" on WhatsApp. Half the team goes to the old room. Next time she writes "Meeting moved to 2 pm in Lab 3 today; reply 👍 when seen" and everyone arrives.',
          mistakes: [
            "Assuming the message was understood.",
            "Using the wrong channel for sensitive issues.",
            "Ignoring noise like jargon or bad timing.",
          ],
          practice: [
            "Identify the noise in a recent misunderstanding.",
            "Rewrite a vague message with all key details.",
            "Choose channels for 5 different situations.",
          ],
        },
        [
          Q(
            "Feedback in communication is…",
            [
              "The receiver's response showing understanding",
              "Criticism only",
              "The message",
              "The channel",
            ],
            0,
            "Confirms understanding.",
          ),
          Q(
            "Jargon with non-experts is an example of…",
            ["Noise", "Feedback", "Channel", "Receiver"],
            0,
            "Blocks understanding.",
          ),
          Q(
            "Best channel for a sensitive personal issue?",
            ["Face-to-face or call", "Group WhatsApp", "Public post", "Notice board"],
            0,
            "Privacy and tone.",
          ),
        ],
        matchLab(
          "Pick the best channel.",
          ["WhatsApp/SMS", "Email", "Face-to-face/call"],
          [
            ["Quick reminder: bus leaves at 7 am", "WhatsApp/SMS"],
            ["Formal quotation to a client", "Email"],
            ["Telling a colleague their performance is a concern", "Face-to-face/call"],
            ['"I\'m 5 minutes late"', "WhatsApp/SMS"],
            ["Internship application with CV", "Email"],
            ["Resolving a heated disagreement", "Face-to-face/call"],
          ],
          "Quick → chat; formal records → email; sensitive → talk.",
        ),
      ),
      L(
        "com-clarity",
        "Clear and concise messages",
        9,
        "Clear messages are easy to understand the first time. Concise messages respect the reader's time.",
        UL(
          "Lead with the main point.",
          "One idea per sentence.",
          "Use simple words instead of complicated ones.",
          "Give specifics: who, what, when, where, how much.",
          'Cut filler words ("basically", "kindly be informed that").',
          "End with the action you need.",
        ),
        {
          about: [
            "BLUF (Bottom Line Up Front): start with the conclusion or request, then give details. Busy readers may only read the first lines.",
            'Specific beats vague: "Please send the report by Friday 5 pm" vs "Send the report soon". Numbers, dates and names reduce follow-up questions.',
            'Plain language isn\'t childish; it\'s efficient. Replace "utilise" with "use", "in the event that" with "if", "at this point in time" with "now".',
          ],
          steps: [
            "Write your main point in one sentence.",
            "Put it first.",
            "Add only necessary details.",
            "Replace vague words with specifics.",
            "End with a clear action and deadline.",
          ],
          example:
            'Before: "Kindly be informed that there will be a need for all members to make contributions at some point." After: "Each member please pay TSh 10,000 by Friday 13 Dec to 0712 000 000 (Asha)."',
          mistakes: [
            "Burying the request at the end.",
            "Long sentences with many ideas.",
            'Vague timings like "soon" and "ASAP".',
          ],
          practice: [
            "Rewrite 3 vague messages.",
            "Cut a 100-word message to 50.",
            "Practise BLUF in your next email.",
          ],
        },
        [
          Q(
            "BLUF means…",
            [
              "Bottom line up front",
              "Be loud until finished",
              "Brief lines underneath",
              "Basic language usage",
            ],
            0,
            "Main point first.",
          ),
          Q(
            "Clearest request?",
            [
              '"Send the budget by Fri 13 Dec, 5 pm"',
              '"Send it soon"',
              '"ASAP please"',
              '"Whenever"',
            ],
            0,
            "Specific.",
          ),
          Q(
            'Plain language replaces "utilise" with…',
            ["use", "make utilisation of", "apply usage", "employ the use"],
            0,
            "Simpler word.",
          ),
        ],
        writeLab(
          'Rewrite this vague message clearly in 40 words or fewer: "Kindly be informed that there will be a need for all members to make contributions for the event at some point in the near future." Include amount, deadline and how to pay.',
          [
            { type: "maxWords", n: 40, label: "40 words or fewer" },
            {
              type: "count",
              pattern: "\\d",
              min: 2,
              label: "Includes specific numbers (amount, date)",
            },
            { type: "any", words: ["by", "before", "deadline"], label: "Gives a deadline" },
            {
              type: "any",
              words: ["pay", "send", "m-pesa", "mpesa", "tigo", "airtel", "account", "lipa"],
              label: "Says how to pay",
            },
            {
              type: "none",
              words: ["kindly be informed", "near future", "at some point"],
              label: "No vague filler phrases",
            },
          ],
          "Who pays + amount + deadline + how.",
          {
            rows: 3,
            example:
              "Each member, please pay TSh 10,000 for the graduation party by Friday 13 December via M-Pesa to 0712 000 000 (Asha). Thank you!",
          },
        ),
      ),
      L(
        "com-listening",
        "Active listening",
        9,
        "Listening is half of communication. Active listening means fully concentrating, understanding, responding and remembering.",
        UL(
          "Give full attention; put the phone away.",
          "Don't interrupt; let them finish.",
          'Show you\'re listening: nods, "I see", eye contact.',
          'Paraphrase: "So you\'re saying…".',
          "Ask open questions.",
          "Notice emotions as well as facts.",
        ),
        {
          about: [
            "Most people listen to reply, not to understand. Active listening shifts focus to the speaker, which builds trust and reduces mistakes.",
            'Paraphrasing checks understanding and shows respect: "So the main problem is late deliveries on Mondays, right?"',
            'Reflecting feelings ("You sound frustrated about the delays") helps people feel heard, especially in complaints and conflicts.',
          ],
          steps: [
            "Remove distractions.",
            "Listen without planning your reply.",
            "Paraphrase the key point.",
            "Ask one clarifying question.",
            "Summarise agreed actions.",
          ],
          example:
            "A customer complains loudly about a faulty charger. The shop assistant listens fully, paraphrases the problem, acknowledges the frustration and offers a replacement. The customer calms down and returns later.",
          mistakes: [
            "Interrupting with solutions.",
            "Checking the phone while listening.",
            "Assuming you know what they'll say.",
          ],
          practice: [
            "In one conversation, paraphrase twice.",
            "Ask 3 open questions today.",
            "Summarise a meeting's actions at the end.",
          ],
        },
        [
          Q(
            "Paraphrasing means…",
            [
              "Restating what you heard in your own words",
              "Changing the topic",
              "Interrupting",
              "Writing notes only",
            ],
            0,
            "Checks understanding.",
          ),
          Q(
            "Open question example?",
            ['"What happened next?"', '"Did you go?"', '"Is it red?"', '"Yes or no?"'],
            0,
            "Invites explanation.",
          ),
          Q(
            "Biggest barrier to listening?",
            ["Planning your reply while they speak", "Eye contact", "Nodding", "Paraphrasing"],
            0,
            "Listen to understand.",
          ),
        ],
        writeLab(
          'A colleague says: "I\'m tired of doing all the work in our group while others just add their names." Write an active-listening response that paraphrases, acknowledges feelings and asks an open question.',
          [
            {
              type: "any",
              words: ["so you", "sounds like", "you're saying", "you feel", "if i understand"],
              label: "Paraphrases",
            },
            {
              type: "any",
              words: ["frustrat", "tired", "unfair", "upset", "annoy", "stress"],
              label: "Acknowledges feelings",
            },
            { type: "any", words: ["what", "how", "which"], label: "Asks an open question" },
            { type: "count", pattern: "\\?", min: 1, label: "Ends with a question" },
          ],
          "Paraphrase → name the feeling → open question.",
          {
            rows: 3,
            example:
              "So you're doing most of the work while others get credit, and that sounds really frustrating and unfair. What parts of the project have you been handling, and how would you like the work to be shared?",
          },
        ),
      ),
      L(
        "com-nonverbal",
        "Body language and tone",
        8,
        "How you say something often matters more than what you say. Body language and tone can support or contradict your words.",
        UL(
          "Posture: upright and open, not slouched or crossed arms.",
          "Eye contact: steady but natural (culturally appropriate).",
          "Facial expression matches your message.",
          "Gestures: natural, not distracting.",
          "Voice: clear pace, volume and warm tone.",
          "Personal space and touch vary by culture.",
        ),
        {
          about: [
            'When words and body language disagree, people tend to believe the body language. Saying "I\'m happy to help" with a frown and crossed arms sends a mixed message.',
            'Tone in text: without voice, messages can sound harsher. "OK." can seem cold; "OK, thanks! I\'ll do it today." is warmer. Emojis can help in informal chats but avoid them in formal writing.',
            'Cultural awareness: in many Tanzanian contexts, respect for elders affects eye contact and greetings (e.g. "Shikamoo"). Adapt respectfully to your audience.',
          ],
          steps: [
            "Check your posture in a mirror or video.",
            "Practise a firm greeting and smile.",
            "Record yourself speaking and listen to tone and pace.",
            "Read your messages aloud before sending.",
            "Observe others' body language in meetings.",
          ],
          example:
            "In an interview, a candidate answers well but avoids eye contact and fidgets with a pen. After practising with friends on video, she sits upright, maintains natural eye contact and gets the next job offer.",
          mistakes: [
            "Crossed arms when listening.",
            "Speaking too fast when nervous.",
            "Short, cold text replies.",
          ],
          practice: [
            "Record a 1-minute introduction and review.",
            "Rewrite 3 cold text replies warmly.",
            "Practise a confident greeting.",
          ],
        },
        [
          Q(
            "When words and body language conflict, people usually believe…",
            ["Body language", "Words", "Neither", "The loudest person"],
            0,
            "Nonverbal signals dominate.",
          ),
          Q(
            '"OK." in a text may seem…',
            ["Cold or annoyed", "Very warm", "Formal and polite always", "Funny"],
            0,
            "Tone in text.",
          ),
          Q(
            "Good listening posture?",
            [
              "Upright, open, facing the speaker",
              "Arms crossed, looking away",
              "Checking phone",
              "Turning your back",
            ],
            0,
            "Open signals.",
          ),
        ],
        matchLab(
          "Positive or negative signal?",
          ["Positive", "Negative"],
          [
            ["Leaning slightly forward while listening", "Positive"],
            ["Crossed arms and frowning", "Negative"],
            ["Nodding and smiling", "Positive"],
            ["Looking at your phone during a talk", "Negative"],
            ["Warm, steady voice", "Positive"],
            ["Sighing loudly when asked a question", "Negative"],
          ],
          "Open, attentive signals build trust.",
        ),
      ),
      L(
        "com-audience",
        "Knowing your audience",
        8,
        "The same message must be adapted for different audiences: a lecturer, a customer, a child, an investor or a technician.",
        UL(
          "What do they already know?",
          "What do they care about?",
          "What language/level suits them?",
          "How much time do they have?",
          "What do you want them to do?",
          "Which channel do they prefer?",
        ),
        {
          about: [
            'Technical explanations change with the audience. For an engineer: "The ESP32 reads the DHT22 via GPIO 4 and posts JSON over MQTT." For a farmer: "The small device measures temperature and sends an alert to your phone."',
            "People care about benefits to them (WIIFM: What's In It For Me?). Investors care about returns, customers about price and convenience, managers about results and risk.",
            "Language choice matters: Swahili may connect better with local customers; English may be expected in formal or international contexts. Some audiences prefer a mix.",
          ],
          steps: [
            "Name your audience.",
            "List what they know and care about.",
            "Choose words and examples they understand.",
            "Highlight benefits to them.",
            "Ask for the action that fits them.",
          ],
          example:
            "A student explains her solar prediction project to three audiences: lecturers (methods and accuracy), a solar company (cost savings), and villagers (fewer blackouts). Each version gets strong interest.",
          mistakes: [
            "Same message for every audience.",
            "Jargon with non-experts.",
            "Talking about features, not benefits.",
          ],
          practice: [
            "Explain your project to a child, a lecturer and a customer.",
            "List WIIFM for 3 audiences.",
            "Rewrite a technical sentence for a non-expert.",
          ],
        },
        [
          Q(
            "WIIFM stands for…",
            [
              "What's In It For Me?",
              "When Is It Finally Made?",
              "Why Is It Formally Made?",
              "Wait, I'm In For More",
            ],
            0,
            "Audience benefit.",
          ),
          Q(
            "For a farmer, describe a sensor system by…",
            [
              "What it does for them in simple words",
              "GPIO pin numbers",
              "Code details",
              "Datasheet values",
            ],
            0,
            "Audience-appropriate.",
          ),
          Q(
            "Investors mainly care about…",
            ["Returns and risk", "Font choice", "Your hobbies", "Office colours"],
            0,
            "Their priorities.",
          ),
        ],
        writeLab(
          'Explain this to a market vendor in 1–3 simple sentences (no jargon): "The system uses an ESP32 microcontroller with a load cell and HX711 amplifier to transmit weight data via Wi-Fi to a cloud dashboard."',
          [
            { type: "maxWords", n: 60, label: "60 words or fewer" },
            {
              type: "none",
              words: [
                "esp32",
                "microcontroller",
                "hx711",
                "amplifier",
                "load cell",
                "cloud",
                "dashboard",
              ],
              label: "No technical jargon",
            },
            { type: "any", words: ["you", "your"], label: "Speaks to the vendor (you/your)" },
            {
              type: "any",
              words: ["phone", "weigh", "scale", "weight"],
              label: "Describes what it does simply",
            },
          ],
          "What it does + how it helps them, in everyday words.",
          {
            rows: 3,
            example:
              "It's a small digital scale that weighs your goods and sends the weight straight to your phone. You can see what you sold each day without writing it down.",
          },
        ),
      ),
      L(
        "com-questions",
        "Asking good questions",
        8,
        "Good questions uncover information, solve problems faster and show interest.",
        TABLE(
          ["Type", "Example", "Use"],
          ["Open", '"How do you currently track orders?"', "Explore and understand"],
          ["Closed", '"Do you need it by Friday?"', "Confirm facts"],
          ["Probing", '"Can you give an example?"', "Go deeper"],
          ["Clarifying", '"When you say soon, do you mean this week?"', "Remove ambiguity"],
          ["Leading (avoid)", '"You agree this is the best option, right?"', "Pushes an answer"],
        ),
        {
          about: [
            'In customer and research interviews, open questions reveal real problems. "What\'s the hardest part of running your food stall?" gets richer answers than "Is running a stall hard?"',
            'The 5 Whys technique digs to root causes: ask "why?" repeatedly until you find the underlying issue.',
            "When asking for help (lecturers, forums, colleagues), include context, what you tried and the exact problem. Good questions get good answers.",
          ],
          steps: [
            "Decide what you need to learn.",
            "Start with open questions.",
            "Probe with follow-ups.",
            "Clarify vague answers.",
            "Confirm with a closed question.",
          ],
          example:
            'A team asks mama lishe vendors "Would you use an ordering app?" (everyone says yes). Switching to "How do customers order from you now? What goes wrong?" reveals the real pain: unpaid credit orders.',
          mistakes: [
            "Only yes/no questions.",
            "Leading questions.",
            "Asking for help without context.",
          ],
          practice: [
            "Write 5 open questions for a customer interview.",
            "Use the 5 Whys on a problem.",
            "Rewrite a vague help request.",
          ],
        },
        [
          Q(
            "Which is an open question?",
            ['"What challenges do you face?"', '"Is it good?"', '"Did you pay?"', '"Yes?"'],
            0,
            "Invites detail.",
          ),
          Q(
            "A leading question…",
            [
              "Pushes the person toward an answer",
              "Is neutral",
              "Is always closed",
              "Is a follow-up",
            ],
            0,
            "Avoid bias.",
          ),
          Q(
            "5 Whys is used to find…",
            ["Root causes", "Phone numbers", "Prices", "Grammar errors"],
            0,
            "Dig deeper.",
          ),
        ],
        matchLab(
          "Classify each question.",
          ["Open", "Closed", "Leading"],
          [
            ['"How do you choose a supplier?"', "Open"],
            ['"Did you receive the invoice?"', "Closed"],
            ["\"You'd obviously pay more for quality, wouldn't you?\"", "Leading"],
            ['"What would make your work easier?"', "Open"],
            ['"Is the meeting at 2 pm?"', "Closed"],
            ['"Don\'t you think our app is better?"', "Leading"],
          ],
          "Open explores; closed confirms; leading pushes.",
        ),
      ),
      L(
        "com-barriers",
        "Barriers to communication",
        8,
        "Understanding what blocks communication helps you prevent misunderstandings.",
        UL(
          "Language and jargon.",
          "Emotions: anger, fear, stress.",
          "Cultural differences.",
          "Assumptions and stereotypes.",
          "Information overload.",
          "Physical/technical: noise, poor network, distance.",
        ),
        {
          about: [
            'Emotional barriers are powerful: when people are upset, they hear less. Calm the emotion first ("I can see this is stressful"), then discuss facts.',
            "Information overload: long messages with many topics get skimmed. Split into separate messages or use headings and bullets.",
            'Assumptions: "Everyone knows the deadline" leads to missed deadlines. State important facts explicitly.',
          ],
          steps: [
            "Identify the barrier in a situation.",
            "Choose a strategy (simplify, calm, clarify, change channel).",
            "Deliver the message.",
            "Check understanding.",
            "Follow up in writing if important.",
          ],
          example:
            "During a power cut, a technician explains repairs over a bad phone line. The customer misunderstands the cost. Following up with a WhatsApp message listing parts and total avoids a dispute.",
          mistakes: [
            "Arguing facts with someone who is very upset.",
            "Sending long multi-topic messages.",
            "Assuming shared knowledge.",
          ],
          practice: [
            "Name the barrier in 3 recent misunderstandings.",
            "Split a long message into clear parts.",
            "Confirm a verbal agreement in writing.",
          ],
        },
        [
          Q(
            "Someone is very angry. First…",
            [
              "Acknowledge the emotion and calm things",
              "Argue facts immediately",
              "Walk away forever",
              "Raise your voice",
            ],
            0,
            "Emotion first.",
          ),
          Q(
            "Information overload is solved by…",
            [
              "Shorter messages, headings, one topic each",
              "Longer messages",
              "More topics",
              "Smaller font",
            ],
            0,
            "Simplify.",
          ),
          Q(
            "Important verbal agreements should be…",
            ["Confirmed in writing", "Forgotten", "Only remembered", "Posted publicly"],
            0,
            "Record.",
          ),
        ],
        matchLab(
          "Name the barrier.",
          ["Emotional", "Language/jargon", "Technical/physical"],
          [
            ["Customer too angry to hear the solution", "Emotional"],
            ['Engineer says "impedance mismatch" to a shop owner', "Language/jargon"],
            ["Call keeps dropping in a basement", "Technical/physical"],
            ["Student panics and forgets the question", "Emotional"],
            ["Lecture full of untranslated acronyms", "Language/jargon"],
            ["Loud generator next to the meeting", "Technical/physical"],
          ],
          "Feelings, words, or environment.",
        ),
      ),
      L(
        "com-confidence",
        "Confidence and assertiveness",
        9,
        "Assertive communication expresses your needs and opinions clearly and respectfully, without being passive or aggressive.",
        TABLE(
          ["Style", "Sounds like", "Result"],
          ["Passive", '"It\'s fine, whatever you want"', "Needs ignored, resentment"],
          ["Aggressive", '"You always mess up!"', "Conflict, fear"],
          ["Passive-aggressive", '"Nice of you to finally show up"', "Hidden hostility"],
          [
            "Assertive",
            '"I need the data by Thursday so I can finish the report"',
            "Respect and solutions",
          ],
        ),
        {
          about: [
            'I-statements express needs without blame: "I feel stressed when files arrive late because I can\'t meet the deadline. Can we agree on Wednesday?"',
            'Saying no politely is a skill: "I can\'t take this on this week because of exams, but I can help next Monday." Offer alternatives when possible.',
            "Confidence grows with preparation and practice. Prepare key points, practise aloud, and start with small situations.",
          ],
          steps: [
            "Identify your need.",
            "Use an I-statement.",
            "Be specific about what you want.",
            "Listen to the other side.",
            "Agree on a solution.",
          ],
          example:
            'A team member always submits late. Instead of complaining to others, Juma says: "When parts come after Thursday, I can\'t compile on time. Can you send yours by Wednesday evening?" The problem stops.',
          mistakes: [
            "Saying yes to everything.",
            'Blaming with "you always".',
            "Hinting instead of asking clearly.",
          ],
          practice: [
            "Write 3 I-statements for real situations.",
            "Practise saying no with an alternative.",
            "Make one clear request this week.",
          ],
        },
        [
          Q(
            "Assertive statement?",
            [
              '"I need the report by Thursday to finish on time"',
              '"You\'re useless"',
              '"Whatever, it\'s fine"',
              '"Nice of you to remember"',
            ],
            0,
            "Clear and respectful.",
          ),
          Q(
            "I-statements focus on…",
            ["Your feelings and needs", "Blaming others", "Avoiding the issue", "Sarcasm"],
            0,
            "No blame.",
          ),
          Q(
            "Polite no includes…",
            ["A reason and possibly an alternative", "Silence", "Anger", "Lies"],
            0,
            "Respectful refusal.",
          ),
        ],
        writeLab(
          "Write an assertive I-statement to a group member who keeps submitting their part late. Include your feeling, the impact and a specific request.",
          [
            {
              type: "any",
              words: ["i feel", "i'm", "i am", "i get"],
              label: "Uses an I-statement",
            },
            { type: "any", words: ["because", "so", "which means"], label: "Explains the impact" },
            {
              type: "any",
              words: ["can you", "could you", "please", "would you"],
              label: "Makes a specific request",
            },
            {
              type: "none",
              words: ["you always", "you never", "useless", "lazy"],
              label: "No blaming words",
            },
          ],
          "I feel … when … because … Could you …?",
          {
            rows: 3,
            example:
              "I feel stressed when sections arrive after Thursday because I can't compile and check the report on time. Could you please send your part by Wednesday at 8 pm?",
          },
        ),
      ),
    ]),
    chapter("Professional communication", "intermediate", [
      L(
        "com-email",
        "Professional emails",
        10,
        "Emails remain the main formal channel at work and school. Clear, polite emails get faster replies.",
        UL(
          "Specific subject line.",
          "Appropriate greeting (Dear Dr. …, Hello Ms …).",
          "Purpose in the first sentence.",
          "Short paragraphs; bullets for lists.",
          "Clear request and deadline.",
          "Polite closing and full signature.",
        ),
        {
          about: [
            'Subject lines should let the reader know what\'s inside: "Request: Extension for Lab Report 3 – Asha Juma (ETE 3)". Vague subjects like "Hello" get ignored.',
            "Formality: use titles for lecturers and managers (Dr., Eng., Prof., Mr./Ms.) until they invite otherwise. Avoid slang, all capitals and too many exclamation marks.",
            "Before sending: check attachments, recipients (Reply vs Reply all), names spelled correctly and tone. Read it once as the receiver.",
          ],
          steps: [
            "Write a specific subject.",
            "Greet appropriately.",
            "State purpose first.",
            "Add details briefly.",
            "Close with request, thanks and signature.",
          ],
          example:
            'A student emails: Subject "Request: Meeting about final-year project proposal – Neema Moshi". The email states purpose, proposes two times and attaches the draft. The supervisor replies within an hour.',
          mistakes: [
            "No subject.",
            "Overly casual tone with lecturers.",
            "Forgetting attachments.",
          ],
          practice: [
            "Rewrite 3 subject lines.",
            "Write a meeting request email.",
            "Create a professional signature.",
          ],
        },
        [
          Q(
            "Best subject line?",
            [
              '"Request: Extension for Lab Report 3 – Asha Juma"',
              '"Hello"',
              '"URGENT!!!"',
              '"(no subject)"',
            ],
            0,
            "Specific.",
          ),
          Q(
            "First sentence should…",
            ["State the purpose", "Describe the weather", "Apologise for writing", "List hobbies"],
            0,
            "BLUF.",
          ),
          Q(
            "Before sending, check…",
            ["Attachments, recipients and tone", "Font colour only", "Nothing", "Emoji count"],
            0,
            "Avoid mistakes.",
          ),
        ],
        writeLab(
          "Write a professional email (60–150 words) to your supervisor requesting a meeting to discuss your project proposal. Include a Subject: line, greeting, purpose, two possible times, thanks and your name.",
          [
            { type: "any", words: ["subject:"], label: "Has a Subject: line" },
            { type: "any", words: ["dear", "hello", "good morning"], label: "Has a greeting" },
            { type: "any", words: ["meeting", "meet", "discuss"], label: "States the purpose" },
            {
              type: "count",
              pattern: "\\d{1,2}(:\\d{2})?\\s?(am|pm)|monday|tuesday|wednesday|thursday|friday",
              min: 2,
              label: "Proposes two times",
            },
            { type: "any", words: ["thank"], label: "Thanks the reader" },
            { type: "minWords", n: 60, label: "At least 60 words" },
            { type: "maxWords", n: 150, label: "No more than 150 words" },
          ],
          "Subject → greeting → purpose → 2 time options → thanks → name.",
          {
            rows: 8,
            example:
              "Subject: Request: Meeting about final-year project proposal – Neema Moshi\n\nDear Dr. Mushi,\nI would like to meet to discuss my draft proposal on AI-based solar power output prediction, especially the data collection plan. Would Tuesday at 10 am or Thursday at 2 pm work for you? I have attached the draft for reference.\nThank you for your time and guidance.\nKind regards,\nNeema Moshi\nBEng Electrical, Year 3, DIT",
          },
        ),
      ),
      L(
        "com-whatsapp",
        "WhatsApp and instant messaging at work",
        8,
        "WhatsApp is everywhere in Tanzanian business and school life. Professional habits make it efficient and respectful.",
        UL(
          "Greet and identify yourself to new contacts.",
          "One complete message, not 6 fragments.",
          "Respect working hours.",
          "Use groups for group matters; DM for personal issues.",
          "Voice notes: short, and only when the receiver is OK with them.",
          "Confirm important agreements by email or document.",
        ),
        {
          about: [
            'First messages to new contacts should introduce you: "Habari, my name is Asha Juma, a DIT student. Dr. Mushi gave me your number regarding internship opportunities." Just "Hi" often gets ignored.',
            "Group etiquette: stay on topic, avoid forwarding unverified content, don't reply-all for personal thanks, and mute rather than leave abruptly.",
            "WhatsApp Business offers catalogues, quick replies, labels and away messages: useful for shops and freelancers.",
          ],
          steps: [
            "Introduce yourself to new contacts.",
            "Write complete messages.",
            "Choose group vs private chat.",
            "Respect time.",
            "Follow up important points in writing.",
          ],
          example:
            'A freelancer sends a client: "Hello Mr. Ally, Asha here from SwiftTech. Your website\'s first draft is ready: [link]. Please share feedback by Friday so we can launch on 20 Dec." The client replies with clear feedback.',
          mistakes: [
            'Messaging "Hi" then waiting.',
            "Long voice notes to busy people.",
            "Discussing private issues in groups.",
          ],
          practice: [
            "Write an intro message to a new contact.",
            "Set up WhatsApp Business quick replies.",
            "Combine fragmented messages into one.",
          ],
        },
        [
          Q(
            "First message to a new professional contact?",
            [
              "Greeting + who you are + why you're writing",
              '"Hi"',
              "A voice note only",
              "A sticker",
            ],
            0,
            "Context.",
          ),
          Q(
            "Personal performance issues should be discussed…",
            ["Privately", "In the class group", "On status", "In public"],
            0,
            "Respect.",
          ),
          Q(
            "WhatsApp Business feature for common answers?",
            ["Quick replies", "Stickers", "Themes", "Archive"],
            0,
            "Saves time.",
          ),
        ],
        writeLab(
          "Write a first WhatsApp message (25–70 words) to a company contact you got from your lecturer, asking about internship opportunities.",
          [
            { type: "minWords", n: 25, label: "At least 25 words" },
            { type: "maxWords", n: 70, label: "No more than 70 words" },
            { type: "any", words: ["my name is", "i am", "i'm"], label: "Introduces yourself" },
            {
              type: "any",
              words: ["dr.", "dr ", "prof", "lecturer", "gave me your number", "referred"],
              label: "Mentions the referral",
            },
            {
              type: "any",
              words: ["internship", "attachment", "field"],
              label: "States the purpose",
            },
          ],
          "Greeting → who you are → who referred you → request → thanks.",
          {
            rows: 4,
            example:
              "Good morning Mr. Ally. My name is Asha Juma, a final-year electrical engineering student at DIT. Dr. Mushi gave me your number. I'm looking for an internship in solar installation from January. Could I send you my CV? Thank you.",
          },
        ),
      ),
      L(
        "com-phone",
        "Phone calls and voice etiquette",
        7,
        "Professional phone calls are fast and personal when done well.",
        UL(
          "Prepare: purpose and key points.",
          "Greet and introduce yourself.",
          "Ask if it's a good time.",
          "Speak clearly; smile (it changes your voice).",
          "Summarise next steps.",
          "Follow up in writing for important details.",
        ),
        {
          about: [
            'Calling without warning can interrupt. For non-urgent matters, send a short message first: "Can I call you for 5 minutes about the order?"',
            "Notes during calls: write names, numbers, dates and agreed actions. Read numbers back to confirm.",
            "Voicemail and missed calls: leave a short message with your name, purpose and number, or send a text.",
          ],
          steps: [
            "Write 3 key points before calling.",
            "Introduce yourself and purpose.",
            "Ask if it's a good time.",
            "Confirm numbers by reading back.",
            "Summarise and send a follow-up text.",
          ],
          example:
            'A procurement officer reads back a quoted price ("So that\'s TSh 1,250,000 for 50 units?") and catches that the supplier said 15,000 per unit, not 25,000, avoiding a costly error.',
          mistakes: [
            "Calling without preparation.",
            "Not confirming numbers.",
            "Long calls when a message would do.",
          ],
          practice: [
            "Script your next important call.",
            "Practise reading numbers back.",
            "Send a follow-up text after a call.",
          ],
        },
        [
          Q(
            "Why read numbers back?",
            ["To confirm accuracy", "To waste time", "To sound smart", "No reason"],
            0,
            "Avoid errors.",
          ),
          Q(
            "Early in a call you should…",
            [
              "Introduce yourself and ask if it's a good time",
              "Start complaining",
              "Put them on hold",
              "Eat",
            ],
            0,
            "Courtesy.",
          ),
          Q(
            "After an important call…",
            ["Send a written summary", "Forget it", "Delete the number", "Post it online"],
            0,
            "Record agreements.",
          ),
        ],
        orderLab(
          "Order a professional business call.",
          [
            "Prepare purpose and key points",
            "Greet and introduce yourself",
            "Ask if it's a good time",
            "Discuss the main points",
            "Read back numbers and agreements",
            "Thank them and send a follow-up message",
          ],
          "Prepare → open → discuss → confirm → follow up.",
        ),
      ),
      L(
        "com-presentations",
        "Presentations and public speaking",
        10,
        "Public speaking is a learnable skill. Structure, practice and connection with the audience matter more than talent.",
        UL(
          "Structure: opening, 3 key points, conclusion.",
          "Hook the audience in the first 30 seconds.",
          "Slides support you; don't read them.",
          "Eye contact across the room.",
          "Practise aloud at least 3 times.",
          "Prepare for questions.",
        ),
        {
          about: [
            'Openings: a question ("How many of you lost power this week?"), a surprising fact, or a short story. Avoid starting with apologies or technical setup.',
            "Nervousness is normal. Breathe slowly, arrive early, test equipment, and focus on helping the audience rather than on yourself.",
            "Handling questions: listen fully, repeat the question if needed, answer briefly, and say \"I'll check and get back to you\" if you don't know.",
          ],
          steps: [
            "Define your key message.",
            "Outline opening, 3 points, close.",
            "Create simple slides.",
            "Rehearse and time yourself.",
            "Prepare answers to likely questions.",
          ],
          example:
            'A student opens a project defence with: "Last year, solar farms in Tanzania lost output they couldn\'t predict. Our model predicts it with 92% accuracy." The panel is engaged from the first sentence.',
          mistakes: ["Reading slides word for word.", "No rehearsal.", "Going over time."],
          practice: [
            "Write 3 possible openings for your next talk.",
            "Rehearse a 3-minute talk and time it.",
            "List 5 likely questions and answers.",
          ],
        },
        [
          Q(
            "Strong opening?",
            [
              "A relevant question or surprising fact",
              '"Sorry, I\'m not prepared"',
              "Reading the title slide",
              "Silence",
            ],
            0,
            "Hook.",
          ),
          Q(
            "If you don't know an answer…",
            ["Say you'll check and follow up", "Make something up", "Ignore the question", "Leave"],
            0,
            "Honesty.",
          ),
          Q(
            "Slides should…",
            [
              "Support your talk with key points/visuals",
              "Contain your full script",
              "Be read aloud",
              "Have tiny text",
            ],
            0,
            "Visual aid.",
          ),
        ],
        orderLab(
          "Order a 5-minute presentation structure.",
          [
            "Hook: question or surprising fact",
            "Introduce yourself and the topic",
            "Key point 1 with example",
            "Key point 2 with evidence",
            "Key point 3 with example",
            "Conclusion and call to action",
            "Questions",
          ],
          "Hook → points → close → Q&A.",
        ),
      ),
      L(
        "com-meetings",
        "Running and participating in meetings",
        9,
        "Good meetings have a clear purpose, agenda, participation and actions.",
        UL(
          "Share an agenda in advance.",
          "Start and end on time.",
          "Facilitator keeps discussion on topic.",
          "Encourage everyone to contribute.",
          "Record decisions and action items (who, what, when).",
          "Send minutes within 24 hours.",
        ),
        {
          about: [
            "Ask: does this need a meeting? Many updates can be messages. Meetings are best for decisions, brainstorming and sensitive discussions.",
            "Parking lot: note off-topic issues to discuss later so the meeting stays focused.",
            "Participants: prepare, arrive on time, speak concisely, and follow through on actions. Silence in meetings is often taken as agreement.",
          ],
          steps: [
            "Define meeting purpose.",
            "Share agenda and materials.",
            "Facilitate with timing.",
            "Capture decisions and actions.",
            "Send minutes and follow up.",
          ],
          example:
            "A student club's 2-hour meetings achieved little. Introducing a 5-item agenda, 45-minute limit and action table doubled the completed tasks each month.",
          mistakes: ["No agenda.", "No action owners.", "Meetings that should be messages."],
          practice: [
            "Write an agenda for your next meeting.",
            "Take minutes with an action table.",
            "Replace one meeting with a written update.",
          ],
        },
        [
          Q(
            "Action items must have…",
            ["Owner, task and deadline", "Only a topic", "A joke", "Nothing"],
            0,
            "Accountability.",
          ),
          Q(
            'A "parking lot" is for…',
            ["Off-topic issues to discuss later", "Cars", "Snacks", "Minutes"],
            0,
            "Focus.",
          ),
          Q(
            "Minutes should be sent…",
            ["Within 24 hours", "Next month", "Never", "Only if asked"],
            0,
            "Momentum.",
          ),
        ],
        writeLab(
          "Write a meeting agenda for a 45-minute project team meeting: include date/time, purpose and at least 4 items with time allocations.",
          [
            { type: "any", words: ["purpose", "objective", "goal"], label: "States the purpose" },
            { type: "count", pattern: "min", min: 4, label: "At least 4 timed items" },
            { type: "count", pattern: "\\d", min: 4, label: "Includes date/time and durations" },
            {
              type: "any",
              words: ["action", "next steps", "aob", "any other business"],
              label: "Ends with actions/next steps",
            },
          ],
          "Header → purpose → timed items → actions.",
          {
            rows: 8,
            example:
              "Project Team Meeting – Thursday 12 Dec, 4:00–4:45 pm, Lab 3\nPurpose: agree on data collection plan\n1. Progress updates (10 min)\n2. Sensor choice and budget (10 min)\n3. Data collection schedule (15 min)\n4. Report sections and owners (5 min)\n5. Action items and next meeting (5 min)",
          },
        ),
      ),
      L(
        "com-feedback",
        "Giving and receiving feedback",
        9,
        "Feedback helps people improve. Given well, it builds trust; received well, it accelerates growth.",
        UL(
          "Be specific about behaviour, not personality.",
          "Use SBI: Situation, Behaviour, Impact.",
          "Balance positives and improvements honestly.",
          "Suggest a next step.",
          "Receive feedback: listen, thank, clarify, reflect.",
          "Don't take it personally.",
        ),
        {
          about: [
            'SBI example: "In yesterday\'s client meeting (situation), you interrupted the client twice (behaviour), and she seemed frustrated (impact). Next time, let her finish before responding."',
            "Timing and privacy: give corrective feedback privately and soon; praise can be public.",
            'Receiving feedback: avoid defending immediately. Ask "Can you give an example?" and decide what to apply. Thank the giver; feedback takes courage.',
          ],
          steps: [
            "Choose the right time and place.",
            "Describe the situation.",
            "Describe the specific behaviour.",
            "Explain the impact.",
            "Agree on next steps.",
          ],
          example:
            "A supervisor tells an intern: \"Your report's analysis was strong. The charts lacked labels, so the manager couldn't read them. Add axis titles next time.\" The intern improves immediately.",
          mistakes: [
            'Vague feedback ("Do better").',
            'Attacking personality ("You\'re careless").',
            "Defensive reactions to feedback.",
          ],
          practice: [
            "Write SBI feedback for a classmate.",
            "Ask a lecturer for feedback on one assignment.",
            "Respond to criticism with a clarifying question.",
          ],
        },
        [
          Q(
            "SBI stands for…",
            [
              "Situation, Behaviour, Impact",
              "Simple, Brief, Intelligent",
              "Start, Build, Improve",
              "Speak, Behave, Ignore",
            ],
            0,
            "Feedback model.",
          ),
          Q(
            "Best feedback focuses on…",
            ["Specific behaviour", "Personality", "Rumours", "Appearance"],
            0,
            "Actionable.",
          ),
          Q(
            "When receiving criticism, first…",
            ["Listen and ask for examples", "Argue", "Leave", "Blame others"],
            0,
            "Openness.",
          ),
        ],
        writeLab(
          "Write SBI feedback (30–80 words) for a teammate whose slides had too much text during your presentation.",
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 80, label: "No more than 80 words" },
            {
              type: "any",
              words: ["in yesterday", "during", "in the", "at the"],
              label: "Situation",
            },
            { type: "any", words: ["slides", "text"], label: "Specific behaviour" },
            {
              type: "any",
              words: ["audience", "panel", "hard to", "couldn't", "difficult"],
              label: "Impact",
            },
            {
              type: "any",
              words: ["next time", "could you", "try", "suggest"],
              label: "Next step",
            },
          ],
          "Situation → behaviour → impact → suggestion.",
          {
            rows: 4,
            example:
              "During yesterday's project presentation, your slides had full paragraphs of text. The panel spent time reading instead of listening, and it was hard to follow your points. Next time, could you keep 3 short bullets per slide and put details in your notes?",
          },
        ),
      ),
      L(
        "com-writing",
        "Writing reports and documents",
        9,
        "Reports, proposals and memos must be organised and easy to scan.",
        UL(
          "Know the purpose and reader.",
          "Use headings and logical structure.",
          "Executive summary first for long documents.",
          "Short paragraphs, clear topic sentences.",
          "Tables and charts for data.",
          "Proofread and check facts.",
        ),
        {
          about: [
            "Common report structure: title, summary, introduction, method, findings, discussion, recommendations, references, appendices.",
            "Topic sentences: start each paragraph with its main idea, so skimmers get the message.",
            'Active voice is clearer: "The team tested 3 sensors" vs "3 sensors were tested by the team". Use passive only when the actor doesn\'t matter.',
          ],
          steps: [
            "Outline with headings.",
            "Write the body.",
            "Write the summary last.",
            "Add visuals.",
            "Edit for clarity and proofread.",
          ],
          example:
            "An internship report's summary states the main achievement and recommendation in 5 sentences. The company manager reads only that and approves the recommendation.",
          mistakes: ["No summary.", "Walls of text.", "Unchecked numbers."],
          practice: [
            "Outline a report with headings.",
            "Rewrite passive sentences actively.",
            "Write a 100-word summary of a document.",
          ],
        },
        [
          Q(
            "Executive summary is written…",
            [
              "Last, placed first",
              "First, placed last",
              "Never",
              "Only for long reports in appendices",
            ],
            0,
            "Summarise findings.",
          ),
          Q(
            "Active voice example?",
            [
              '"The team tested three sensors"',
              '"Three sensors were tested"',
              '"Testing was done"',
              '"It was decided"',
            ],
            0,
            "Actor first.",
          ),
          Q(
            "Topic sentences help readers…",
            ["Skim and understand quickly", "Get bored", "Skip everything", "Find typos"],
            0,
            "Structure.",
          ),
        ],
        orderLab(
          "Order a typical technical report.",
          [
            "Title page",
            "Executive summary",
            "Introduction",
            "Methodology",
            "Results",
            "Discussion and recommendations",
            "References",
          ],
          "Standard report structure.",
        ),
      ),
      L(
        "com-customer",
        "Customer service communication",
        9,
        "How you communicate with customers decides whether they return and recommend you.",
        UL(
          "Greet warmly and promptly.",
          "Listen to understand the need.",
          "Use the customer's name.",
          "Explain options clearly.",
          "Handle complaints with empathy and solutions.",
          "Follow up after the sale.",
        ),
        {
          about: [
            "LAST for complaints: Listen, Apologise (for the experience), Solve, Thank. Even when the customer is partly wrong, empathy calms the situation.",
            "Promise only what you can deliver. Under-promise and over-deliver: say delivery in 3 days and deliver in 2.",
            "Written customer messages should be friendly, clear and quick. Use templates for common questions but personalise them.",
          ],
          steps: [
            "Greet and listen.",
            "Clarify the need.",
            "Offer solutions.",
            "Confirm agreement.",
            "Follow up.",
          ],
          example:
            "A customer receives a faulty ESP32 board. The shop apologises, sends a replacement the same day and adds a free jumper wire pack. The customer posts a positive review.",
          mistakes: [
            "Arguing with customers.",
            "Over-promising delivery times.",
            "Ignoring messages for days.",
          ],
          practice: [
            "Write a complaint response using LAST.",
            "Create 3 quick-reply templates.",
            "Follow up with a recent customer.",
          ],
        },
        [
          Q(
            "LAST stands for…",
            [
              "Listen, Apologise, Solve, Thank",
              "Laugh, Argue, Shout, Tell",
              "Look, Ask, Sell, Talk",
              "Leave, Avoid, Stop, Try",
            ],
            0,
            "Complaint handling.",
          ),
          Q(
            "Best delivery promise?",
            ["Under-promise, over-deliver", "Promise tomorrow always", "Don't say", "Overpromise"],
            0,
            "Trust.",
          ),
          Q(
            "Customer messages should be answered…",
            ["Promptly", "After a week", "Never", "Only on weekends"],
            0,
            "Responsiveness.",
          ),
        ],
        writeLab(
          'Reply to this complaint using LAST (40–100 words): "The power bank I bought last week stopped charging. I\'m very disappointed!"',
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "any",
              words: ["sorry", "apologise", "apologize", "apologies"],
              label: "Apologises",
            },
            {
              type: "any",
              words: ["replace", "replacement", "refund", "repair", "exchange"],
              label: "Offers a solution",
            },
            { type: "any", words: ["thank"], label: "Thanks the customer" },
          ],
          "Acknowledge → apologise → solution → thanks.",
          {
            rows: 5,
            example:
              "Hello Mr. Ally, thank you for letting us know, and I'm sorry the power bank stopped charging after only a week. That's not the quality we want for you. Please bring it with your receipt any day this week and we'll replace it immediately, or we can arrange pickup in town. Thank you for your patience.",
          },
        ),
      ),
      L(
        "com-negotiation",
        "Negotiation basics",
        9,
        "Negotiation is communication aimed at agreement: prices, salaries, deadlines, group roles.",
        UL(
          "Prepare: your goal, limit, and alternatives (BATNA).",
          "Understand the other side's interests.",
          "Start with a reasonable anchor.",
          "Look for win-win trades.",
          "Stay calm and respectful.",
          "Confirm agreement in writing.",
        ),
        {
          about: [
            "BATNA (Best Alternative To a Negotiated Agreement) is your fallback. Knowing it gives confidence: if a supplier won't drop the price, can you buy elsewhere?",
            'Interests vs positions: a client\'s position is "lower price"; their interest might be cash flow. Offering instalments may satisfy them without a discount.',
            'Trade, don\'t just concede: "I can reduce the price by 5% if you pay 50% upfront".',
          ],
          steps: [
            "Define your goal and walk-away point.",
            "Research the market price.",
            "Learn their interests.",
            "Make offers with trades.",
            "Write down the agreement.",
          ],
          example:
            "A freelancer quoted TSh 800,000 for a website. The client offers 500,000. She proposes 650,000 with 2 fewer pages, or 800,000 in 3 instalments. The client chooses instalments.",
          mistakes: ["Accepting the first offer.", "No walk-away point.", "Making it personal."],
          practice: [
            "Define BATNA for a purchase.",
            "Practise a trade offer.",
            "Role-play a salary negotiation.",
          ],
        },
        [
          Q(
            "BATNA means…",
            [
              "Your best alternative if no deal",
              "A bank account",
              "The final price",
              "A contract type",
            ],
            0,
            "Fallback.",
          ),
          Q(
            "Better than conceding is…",
            [
              'Trading ("If you…, then I…")',
              "Giving everything",
              "Walking out immediately",
              "Shouting",
            ],
            0,
            "Value exchange.",
          ),
          Q(
            "Interests differ from positions because…",
            ["They're the underlying needs", "They're the same", "They're prices", "They're rules"],
            0,
            "Find win-win.",
          ),
        ],
        calcLab(
          "Negotiation maths. Your quote: TSh 800,000.",
          [
            {
              label: "Client offers 640,000. Discount requested (%)",
              answer: 20,
              tol: 0,
              unit: "%",
            },
            {
              label: "You offer 5% discount for 50% upfront: final price",
              answer: 760000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Upfront payment at that price", answer: 380000, tol: 0, unit: "TSh" },
          ],
          "(800−640)/800; 800,000 × 0.95; ÷ 2.",
        ),
      ),
      L(
        "com-conflict",
        "Managing conflict",
        9,
        "Conflict is normal in teams. Handled well, it leads to better ideas and stronger relationships.",
        TABLE(
          ["Style", "When it fits"],
          ["Collaborating", "Important issue, time to find win-win"],
          ["Compromising", "Moderate importance, need quick fair solution"],
          ["Accommodating", "Relationship matters more than the issue"],
          ["Competing", "Urgent safety or ethics issue"],
          ["Avoiding", "Trivial issue or cooling-off time"],
        ),
        {
          about: [
            'Separate people from problems: focus on the issue ("The deadline was missed") not the person ("You\'re unreliable").',
            "Steps to resolve: calm down, meet privately, each side explains, find common goals, brainstorm options, agree and follow up.",
            "Mediation: if two people can't resolve it, a neutral third party (team leader, lecturer) can help.",
          ],
          steps: [
            "Cool down before discussing.",
            "Meet privately.",
            "Let each side speak without interruption.",
            "Identify shared goals.",
            "Agree on actions and review later.",
          ],
          example:
            "Two group members argue over whose design to use. The leader asks each to explain criteria, they agree on cost and reliability as goals, and combine the best parts of both designs.",
          mistakes: [
            "Avoiding important conflicts until they explode.",
            "Personal attacks.",
            "Resolving in public groups.",
          ],
          practice: [
            "Identify your default conflict style.",
            "Plan a private conversation for a current issue.",
            "Practise separating person from problem.",
          ],
        },
        [
          Q(
            "Best style for important issues with time?",
            ["Collaborating", "Avoiding", "Competing always", "Ignoring"],
            0,
            "Win-win.",
          ),
          Q(
            "Separate people from problems means…",
            [
              "Focus on the issue, not personal attacks",
              "Remove people from the team",
              "Ignore problems",
              "Blame individuals",
            ],
            0,
            "Respect.",
          ),
          Q(
            "Where should conflicts be discussed?",
            ["Privately", "Class WhatsApp group", "Social media", "Notice board"],
            0,
            "Dignity.",
          ),
        ],
        orderLab(
          "Order the conflict resolution steps.",
          [
            "Let emotions cool down",
            "Meet privately",
            "Each side explains without interruption",
            "Identify shared goals",
            "Brainstorm options together",
            "Agree on actions and follow up",
          ],
          "Calm → listen → common ground → solutions.",
        ),
      ),
    ]),
    chapter("Advanced and career communication", "advanced", [
      L(
        "com-persuasion",
        "Persuasion and influence",
        9,
        "Persuasion helps you win support for ideas, products and proposals ethically.",
        UL(
          "Ethos: credibility (experience, evidence).",
          "Pathos: emotion (stories, values).",
          "Logos: logic (data, reasoning).",
          "Problem → solution → benefit structure.",
          "Social proof: testimonials, numbers.",
          "Clear call to action.",
        ),
        {
          about: [
            "Strong persuasion combines all three: a credible speaker (ethos), a story that touches people (pathos) and solid data (logos).",
            "Problem-Agitate-Solve: describe the problem, show its cost, present your solution. Effective for pitches and marketing.",
            "Ethics: never manipulate with false urgency or lies. Persuasion based on truth builds long-term trust.",
          ],
          steps: [
            "Know your audience's needs.",
            "State the problem clearly.",
            "Show evidence and a story.",
            "Present your solution and benefits.",
            "Ask for a specific action.",
          ],
          example:
            "A student pitches a waste collection app to Kariakoo traders: a photo of overflowing waste (pathos), data on lost customers (logos), and endorsement from a market leader (ethos). Traders sign up for the pilot.",
          mistakes: ["Only facts without story.", "Exaggerating claims.", "No call to action."],
          practice: [
            "Write a 60-second pitch with ethos, pathos, logos.",
            "Find social proof for your idea.",
            "End every pitch with a clear ask.",
          ],
        },
        [
          Q(
            "Logos refers to…",
            ["Logic and evidence", "Emotion", "Credibility", "Logos/branding"],
            0,
            "Reasoning.",
          ),
          Q(
            "Pathos uses…",
            ["Emotion and stories", "Statistics", "Credentials", "Law"],
            0,
            "Feelings.",
          ),
          Q(
            "Ethical persuasion avoids…",
            ["False urgency and lies", "Data", "Stories", "Testimonials"],
            0,
            "Trust.",
          ),
        ],
        matchLab(
          "Ethos, pathos or logos?",
          ["Ethos", "Pathos", "Logos"],
          [
            ['"As a licensed electrical engineer with 10 years\' experience…"', "Ethos"],
            ['"Imagine your child studying by a dim kerosene lamp…"', "Pathos"],
            ['"Our solar kit cuts lighting costs by 60%"', "Logos"],
            ['"Endorsed by TANESCO-certified installers"', "Ethos"],
            ["Story of a mama lishe losing customers", "Pathos"],
            ['"Survey of 120 vendors shows 78% lack records"', "Logos"],
          ],
          "Credibility, emotion, evidence.",
        ),
      ),
      L(
        "com-storytelling",
        "Storytelling for impact",
        8,
        "Stories make messages memorable. Facts tell; stories sell and teach.",
        UL(
          "Character: a real person or customer.",
          "Challenge: the problem they faced.",
          "Action: what changed.",
          "Result: specific outcome.",
          "Lesson: why it matters to the audience.",
          "Keep it short and true.",
        ),
        {
          about: [
            "Simple story structure: Situation → Complication → Resolution. Works for interviews (STAR), pitches, marketing and reports.",
            'Specific details create pictures: "Mama Rehema in Jangwani" beats "a vendor". Numbers make results credible.',
            "Use stories ethically: get permission to share real people's stories and protect their privacy.",
          ],
          steps: [
            "Pick a real example.",
            "Describe the person and challenge.",
            "Explain the action.",
            "Share the result with a number.",
            "Connect to your message.",
          ],
          example:
            'Instead of "Our app improves sales", a team says: "Mama Rehema used to lose TSh 50,000 a week in unpaid credit. After using our app for a month, she recovered 80% of it."',
          mistakes: [
            "Long stories without a point.",
            "Invented stories presented as real.",
            "No result.",
          ],
          practice: [
            "Write a 5-sentence customer story.",
            "Turn a fact into a story.",
            "Tell a story in under 60 seconds.",
          ],
        },
        [
          Q(
            "Story structure?",
            [
              "Situation → Complication → Resolution",
              "Random facts",
              "Only numbers",
              "Conclusion only",
            ],
            0,
            "Narrative arc.",
          ),
          Q(
            "Why use specific names/details?",
            ["They create vivid, memorable pictures", "To confuse", "Required by law", "No reason"],
            0,
            "Memorability.",
          ),
          Q(
            "Ethical storytelling requires…",
            ["Permission and truth", "Exaggeration", "Fake names presented as real", "Nothing"],
            0,
            "Integrity.",
          ),
        ],
        writeLab(
          'Turn this fact into a short story (40–90 words): "Our solar lamp reduces household lighting costs by 60%." Include a person, challenge, action, result with a number.',
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 90, label: "No more than 90 words" },
            { type: "count", pattern: "\\b[A-Z][a-z]+\\b", min: 3, label: "Names a person/place" },
            { type: "count", pattern: "\\d", min: 1, label: "Includes a number" },
            {
              type: "any",
              words: ["used to", "struggled", "problem", "every night", "spent"],
              label: "Describes the challenge",
            },
          ],
          "Person → challenge → action → result.",
          {
            rows: 4,
            example:
              "Mama Neema in Kibaha used to spend TSh 15,000 every month on kerosene so her children could study at night. Last year she bought our solar lamp. Now she spends about TSh 6,000 a month, and the light is brighter and safer. The savings pay for school notebooks.",
          },
        ),
      ),
      L(
        "com-intercultural",
        "Intercultural and multilingual communication",
        8,
        "Tanzania is diverse, and work often involves people from other regions and countries. Respectful, adaptable communication builds strong relationships.",
        UL(
          "Learn greetings and courtesy norms (Shikamoo, Marahaba).",
          "Adjust directness: some cultures prefer indirect communication.",
          "Avoid idioms and slang with non-native speakers.",
          "Be patient with accents; ask politely to repeat.",
          "Respect religious and cultural practices.",
          "Check understanding without condescension.",
        ),
        {
          about: [
            "Code-switching between Swahili and English is common. Choose the language your audience is most comfortable with, and avoid excluding people in mixed groups.",
            "High-context cultures rely on relationships and implied meaning; low-context cultures prefer explicit details. In international teams, be clear and also invest in relationships.",
            "Time and formality differ: some partners expect formal titles and punctuality; others are more relaxed. Observe and ask.",
          ],
          steps: [
            "Learn about your audience's culture.",
            "Use simple, clear language.",
            "Observe norms (greetings, titles).",
            "Check understanding respectfully.",
            "Ask when unsure.",
          ],
          example:
            "A Tanzanian startup working with Chinese suppliers adds written summaries after every call. Misunderstandings about specifications drop sharply.",
          mistakes: [
            "Using slang with international partners.",
            "Speaking only Swahili in mixed meetings.",
            "Assuming silence means agreement.",
          ],
          practice: [
            "Learn greetings in another language.",
            "Rewrite a message without idioms.",
            "Write a summary after a cross-cultural call.",
          ],
        },
        [
          Q(
            "With non-native speakers avoid…",
            ["Idioms and slang", "Clear sentences", "Summaries", "Patience"],
            0,
            "Clarity.",
          ),
          Q(
            "In a mixed-language meeting…",
            [
              "Use a language everyone understands",
              "Speak only your language",
              "Whisper",
              "Use slang",
            ],
            0,
            "Inclusion.",
          ),
          Q(
            "Silence in some cultures may mean…",
            [
              "Disagreement or politeness, not agreement",
              "Always agreement",
              "Boredom only",
              "Anger only",
            ],
            0,
            "Don't assume.",
          ),
        ],
        writeLab(
          'Rewrite this message for an international supplier using clear, simple English without slang (20–60 words): "Hey bro, the stuff ya sent is kinda off, can ya sort it ASAP?"',
          [
            { type: "minWords", n: 20, label: "At least 20 words" },
            { type: "maxWords", n: 60, label: "No more than 60 words" },
            {
              type: "none",
              words: ["bro", "ya ", "kinda", "sort it", "asap", "stuff"],
              label: "No slang",
            },
            { type: "any", words: ["dear", "hello", "good morning"], label: "Polite greeting" },
            { type: "any", words: ["please", "could you", "kindly"], label: "Polite request" },
            { type: "count", pattern: "\\d", min: 1, label: "Specific detail (number/date)" },
          ],
          "Greeting → specific problem → clear request with date → thanks.",
          {
            rows: 4,
            example:
              "Dear Mr. Chen, we received order #2231 today. 40 of the 200 relays are 5 V instead of 12 V. Could you please send 40 replacement 12 V relays by 20 December? Thank you for your help.",
          },
        ),
      ),
      L(
        "com-interviews",
        "Interview communication",
        10,
        "Interviews test communication as much as knowledge. Prepare stories and practise answers.",
        UL(
          "Research the organisation.",
          "Prepare a 60-second self-introduction.",
          "Use STAR for behavioural questions.",
          "Ask thoughtful questions at the end.",
          "Body language: posture, eye contact, smile.",
          "Follow up with a thank-you email.",
        ),
        {
          about: [
            'STAR: Situation, Task, Action, Result. "Tell me about a time you solved a problem" → describe a specific situation, your task, what you did, and the measurable result.',
            '"Tell me about yourself": present → past → future in 60–90 seconds, connected to the job.',
            'Good questions to ask: "What does success look like in the first 3 months?" "What are the team\'s biggest current challenges?"',
          ],
          steps: [
            "Research the company.",
            "Prepare 5 STAR stories.",
            "Practise your introduction aloud.",
            "Prepare 3 questions to ask.",
            "Send a thank-you email within 24 hours.",
          ],
          example:
            "Asked about teamwork, Juma uses STAR: group project behind schedule (S), he coordinated tasks (T), created a shared tracker and daily check-ins (A), finished 2 days early with an A grade (R).",
          mistakes: [
            "Rambling answers.",
            "No questions for the interviewer.",
            "Speaking negatively about past employers.",
          ],
          practice: [
            "Write your 60-second introduction.",
            "Write 3 STAR stories.",
            "Do a mock interview on video.",
          ],
        },
        [
          Q(
            "STAR stands for…",
            [
              "Situation, Task, Action, Result",
              "Start, Talk, Answer, Repeat",
              "Skills, Training, Attitude, Results",
              "Smile, Talk, Ask, Return",
            ],
            0,
            "Behavioural answers.",
          ),
          Q(
            '"Tell me about yourself" should…',
            [
              "Connect your background to the job in ~60–90 s",
              "Cover your whole life",
              "Be one word",
              "List hobbies only",
            ],
            0,
            "Focused.",
          ),
          Q(
            "After an interview…",
            [
              "Send a thank-you email",
              "Wait silently forever",
              "Call 10 times",
              "Post about it angrily",
            ],
            0,
            "Professional follow-up.",
          ),
        ],
        writeLab(
          'Write a STAR answer (60–140 words) to: "Tell me about a time you solved a problem in a team." Label or clearly include Situation, Task, Action and Result with a measurable result.',
          [
            { type: "minWords", n: 60, label: "At least 60 words" },
            { type: "maxWords", n: 140, label: "No more than 140 words" },
            {
              type: "any",
              words: ["situation", "during", "in my", "last year", "when"],
              label: "Situation",
            },
            {
              type: "any",
              words: ["task", "my role", "i was responsible", "i needed"],
              label: "Task",
            },
            {
              type: "any",
              words: [
                "i created",
                "i organised",
                "i organized",
                "i set up",
                "i suggested",
                "action",
                "i built",
                "i led",
              ],
              label: "Action",
            },
            { type: "count", pattern: "\\d", min: 1, label: "Measurable result" },
          ],
          "S: context; T: your responsibility; A: what you did; R: number.",
          {
            rows: 7,
            example:
              "Situation: In my third-year group project on a solar monitoring system, we were two weeks behind schedule.\nTask: As coordinator, I needed to get the team back on track.\nAction: I created a shared task tracker, split the work by strengths and set 10-minute daily check-ins on WhatsApp.\nResult: We finished 2 days before the deadline and scored 85%, the highest in the class.",
          },
        ),
      ),
      L(
        "com-networking",
        "Networking and professional relationships",
        8,
        "Many opportunities come through people. Networking is building genuine, helpful relationships.",
        UL(
          "Attend events, workshops and hackathons.",
          "Prepare a short introduction.",
          "Ask about others; listen.",
          "Follow up within 48 hours.",
          "Give value: share resources, help others.",
          "Maintain relationships, not just when you need help.",
        ),
        {
          about: [
            "LinkedIn is important for professionals: a clear photo, headline, summary, skills and project posts. Connect with a personal note.",
            'The follow-up is where most people fail. A short message ("Great meeting you at the DIT innovation week; here\'s the article I mentioned") keeps the connection alive.',
            "Informational interviews: ask professionals for 15 minutes to learn about their career. Most people are happy to help if you're respectful and prepared.",
          ],
          steps: [
            "Set a networking goal.",
            "Prepare your introduction.",
            "Meet people and listen.",
            "Follow up with value.",
            "Keep in touch periodically.",
          ],
          example:
            "At a tech meetup, a student chats with a solar company engineer, follows up with her project summary on LinkedIn, and later gets an internship referral.",
          mistakes: ["Only asking for jobs.", "No follow-up.", "Generic connection requests."],
          practice: [
            "Update your LinkedIn profile.",
            "Send 3 personalised connection requests.",
            "Request one informational interview.",
          ],
        },
        [
          Q(
            "Networking is mainly about…",
            [
              "Building genuine, helpful relationships",
              "Collecting business cards",
              "Asking for jobs only",
              "Selling",
            ],
            0,
            "Relationships.",
          ),
          Q(
            "Follow up after meeting someone…",
            ["Within 48 hours", "After a year", "Never", "Only if they call"],
            0,
            "Keep it fresh.",
          ),
          Q(
            "Good LinkedIn request includes…",
            [
              "A personal note about how you met/why",
              "No message",
              "A sales pitch",
              "Your CV only",
            ],
            0,
            "Personalisation.",
          ),
        ],
        writeLab(
          "Write a LinkedIn connection note (max 300 characters) to an engineer you met at an event.",
          [
            { type: "maxChars", n: 300, label: "300 characters or fewer" },
            {
              type: "any",
              words: ["met", "meeting", "talk", "session", "event"],
              label: "Mentions where you met",
            },
            { type: "any", words: ["thank", "enjoyed", "great"], label: "Shows appreciation" },
            {
              type: "any",
              words: ["connect", "stay in touch", "learn"],
              label: "States why you want to connect",
            },
          ],
          "Where you met + something specific + why connect.",
          {
            rows: 3,
            example:
              "Hello Eng. Mwita, it was great meeting you at the DIT Innovation Week and hearing about your solar mini-grid work. I'm a final-year student working on solar output prediction and would love to connect and learn from your experience.",
          },
        ),
      ),
      L(
        "com-online-presence",
        "Communicating online professionally",
        8,
        "Your online presence communicates who you are to employers, clients and partners.",
        UL(
          "Consistent name and professional photo.",
          "Clear bio: what you do and for whom.",
          "Share your work: projects, articles, achievements.",
          "Engage respectfully in comments.",
          "Avoid public arguments and offensive posts.",
          "Separate personal and professional accounts if needed.",
        ),
        {
          about: [
            "Employers search candidates online. A LinkedIn with projects and a clean social profile help; offensive or careless posts hurt.",
            'Posting your work (with lessons learned) builds credibility: "Built a temperature logger with ESP32; here\'s what I learned about calibration."',
            "Online disagreements: respond calmly with facts or move to private messages. Screenshots last forever.",
          ],
          steps: [
            "Search your name online.",
            "Update profile photos and bios.",
            "Post one project update.",
            "Review old posts.",
            "Engage helpfully in a professional group.",
          ],
          example:
            "A graduate posts monthly about her IoT projects on LinkedIn. A company recruiter contacts her after seeing a post about her water-level sensor project.",
          mistakes: [
            "Unprofessional usernames.",
            "Public arguments.",
            "No proof of skills online.",
          ],
          practice: [
            "Write a professional bio.",
            "Post a project update.",
            "Clean up one social profile.",
          ],
        },
        [
          Q(
            "A strong professional bio includes…",
            ["What you do and for whom", "Only emojis", "Your ID number", "Complaints"],
            0,
            "Clarity.",
          ),
          Q(
            "When someone argues with you publicly…",
            [
              "Respond calmly or move to private",
              "Insult them",
              "Post screenshots of them",
              "Threaten",
            ],
            0,
            "Professionalism.",
          ),
          Q(
            "Posting project updates helps…",
            ["Build credibility and visibility", "Waste time only", "Nothing", "Get blocked"],
            0,
            "Proof of work.",
          ),
        ],
        writeLab(
          "Write a professional bio (max 220 characters) for LinkedIn or Instagram describing what you do and for whom.",
          [
            { type: "maxChars", n: 220, label: "220 characters or fewer" },
            {
              type: "any",
              words: [
                "student",
                "engineer",
                "developer",
                "designer",
                "technician",
                "founder",
                "freelancer",
              ],
              label: "States your role",
            },
            {
              type: "any",
              words: ["for", "help", "helping", "build"],
              label: "Says who you serve / what you do",
            },
          ],
          "Role | skills | who you help | proof.",
          {
            rows: 2,
            example:
              "Electrical engineering student at DIT | IoT & solar systems | Building ESP32 tools that help small businesses and farmers save energy | Co-founder, Aetherion Tech",
          },
        ),
      ),
      L(
        "com-notes",
        "Note-taking and summarising",
        8,
        "Good notes capture what matters so you can act on it later. Summarising shows you truly understood.",
        UL(
          "Write key points, not every word.",
          "Use headings, bullets and abbreviations.",
          "Mark actions, dates and numbers clearly.",
          "Cornell method: notes, cues, summary.",
          "Review notes within 24 hours.",
          "Summarise in your own words.",
        ),
        {
          about: [
            "The Cornell method splits a page into notes (right), cues/questions (left) and a summary (bottom). It turns notes into a revision tool.",
            "In meetings and calls, focus on decisions, actions, owners and deadlines. Everything else is supporting detail.",
            "A good summary is shorter than the original, keeps the main idea and key facts, and uses your own words. Test: can someone who missed the meeting act on it?",
          ],
          steps: [
            "Prepare headings before the session.",
            "Capture key points and actions.",
            "Highlight dates and numbers.",
            "Review the same day.",
            "Write a 3–5 sentence summary.",
          ],
          example:
            'After a 1-hour client call, a freelancer sends a 5-line summary: goals, pages, budget, deadline and next step. The client replies "Perfect, that\'s exactly it".',
          mistakes: [
            "Writing everything word for word.",
            "Never reviewing notes.",
            "Summaries that copy original sentences.",
          ],
          practice: [
            "Use Cornell notes in your next lecture.",
            "Summarise a 10-minute video in 4 sentences.",
            "Send a call summary to a client or teammate.",
          ],
        },
        [
          Q(
            "Cornell notes include…",
            ["Notes, cues and a summary", "Only drawings", "Only dates", "Audio only"],
            0,
            "Structured notes.",
          ),
          Q(
            "A good summary…",
            [
              "Is shorter and in your own words",
              "Copies the original",
              "Is longer",
              "Has no main idea",
            ],
            0,
            "Understanding.",
          ),
          Q(
            "In meeting notes, focus on…",
            ["Decisions, actions, owners, deadlines", "Jokes", "Every word", "Seating plan"],
            0,
            "Actionable.",
          ),
        ],
        writeLab(
          "Summarise this call in 3–5 sentences (max 70 words): The client wants a 5-page website for a solar shop: home, products, services, about and contact. Budget is TSh 900,000. They want WhatsApp ordering on product pages. Deadline is 20 January. You'll send a design draft on Monday.",
          [
            { type: "maxWords", n: 70, label: "70 words or fewer" },
            { type: "all", words: ["900,000", "20 january"], label: "Keeps budget and deadline" },
            { type: "any", words: ["whatsapp"], label: "Keeps the WhatsApp requirement" },
            {
              type: "any",
              words: ["monday", "next step", "draft"],
              label: "Includes the next step",
            },
          ],
          "Goal → scope → budget/deadline → next step.",
          {
            rows: 4,
            example:
              "Client needs a 5-page solar shop website (home, products, services, about, contact) with WhatsApp ordering on product pages. Budget: TSh 900,000. Deadline: 20 January. Next step: I send the design draft on Monday.",
          },
        ),
      ),
      L(
        "com-difficult",
        "Difficult conversations and bad news",
        9,
        "Delivering bad news or discussing sensitive topics requires preparation, honesty and empathy.",
        UL(
          "Prepare facts and your key message.",
          "Choose private time and place.",
          "Be direct but kind; don't delay the main point.",
          "Allow reactions; listen.",
          "Focus on next steps and support.",
          "Follow up.",
        ),
        {
          about: [
            "Avoid long build-ups: people sense bad news and become anxious. After a brief context, state it clearly: \"The project won't be ready for Friday's launch.\"",
            'Take responsibility for your part: "I underestimated the testing time." Blaming others damages trust.',
            'Offer options: "We can launch with core features Friday, or the full version on the 20th."',
          ],
          steps: [
            "Get the facts right.",
            "Plan the opening sentence.",
            "Deliver the news clearly.",
            "Listen and acknowledge feelings.",
            "Agree on next steps.",
          ],
          example:
            'A contractor tells a client: "The inverter delivery is delayed by 5 days because of port clearance. I\'m sorry. We can install a temporary unit tomorrow at no cost, or wait." The client appreciates the honesty.',
          mistakes: [
            "Hiding bad news until it's too late.",
            "Blaming others.",
            "No solutions offered.",
          ],
          practice: [
            "Script a bad-news message.",
            "Practise the opening sentence aloud.",
            "List options before the conversation.",
          ],
        },
        [
          Q(
            "Bad news should be delivered…",
            [
              "Early, clearly and with options",
              "As late as possible",
              "Through rumours",
              "Hidden in long emails",
            ],
            0,
            "Honesty.",
          ),
          Q(
            "Taking responsibility means…",
            [
              "Acknowledging your part honestly",
              "Blaming the team",
              "Blaming customers",
              "Ignoring it",
            ],
            0,
            "Trust.",
          ),
          Q(
            "After delivering bad news…",
            ["Listen and discuss next steps", "Leave immediately", "Change the topic", "Argue"],
            0,
            "Support.",
          ),
        ],
        writeLab(
          "Write a message (40–100 words) to a client explaining that their website launch will be 5 days late. Be direct, take responsibility and offer two options.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "any",
              words: ["late", "delay", "delayed", "won't be ready", "will not be ready"],
              label: "States the news clearly",
            },
            {
              type: "any",
              words: ["sorry", "apolog", "my mistake", "i underestimated", "we underestimated"],
              label: "Takes responsibility",
            },
            {
              type: "count",
              pattern: "option|or we can|alternatively|either",
              min: 1,
              label: "Offers options",
            },
          ],
          "Clear news → reason/responsibility → 2 options → next step.",
          {
            rows: 5,
            example:
              "Hello Mr. Ally, I need to let you know that the website launch will be 5 days late. We underestimated the time for payment integration testing, and I'm sorry. Option 1: we launch on Friday with products and contact pages, adding payments on the 20th. Option 2: we launch the full site on the 20th. Which do you prefer?",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      'A WhatsApp message "Meeting moved" caused half the team to go to the wrong place. Best fix?',
      [
        "Include time, place and ask for confirmation",
        "Send more emojis",
        "Call each person randomly",
        "Cancel meetings",
      ],
      0,
      "Complete info + feedback.",
    ),
    Q(
      "A customer is shouting about a faulty product.",
      [
        "Listen, acknowledge, apologise, solve",
        "Argue facts immediately",
        "Ignore them",
        "Raise your voice",
      ],
      0,
      "Emotion first; LAST.",
    ),
    Q(
      "Which email subject is best?",
      [
        '"Request: Meeting about project proposal – Neema Moshi"',
        '"Hi"',
        '"Urgent!!!"',
        "No subject",
      ],
      0,
      "Specific.",
    ),
    Q(
      "Explaining your IoT project to farmers, you should…",
      [
        "Use simple words and benefits",
        "Use technical jargon",
        "Show code",
        "Use only English acronyms",
      ],
      0,
      "Audience.",
    ),
    Q(
      "A teammate keeps submitting late. Best approach?",
      [
        "Private assertive I-statement with a clear request",
        "Complain in the group",
        "Do their work silently",
        "Report them without talking",
      ],
      0,
      "Assertive.",
    ),
    Q(
      'Best answer structure for "Tell me about a challenge you overcame"?',
      ["STAR", "Random story", "One sentence", "Ask them a question back"],
      0,
      "Behavioural questions.",
    ),
    Q(
      "A supplier quotes TSh 1,000,000; you need it cheaper.",
      [
        "Offer a trade, e.g. faster payment for a discount",
        "Accept immediately",
        "Insult them",
        "Walk away without talking",
      ],
      0,
      "Negotiation.",
    ),
    Q(
      "Feedback to a colleague whose charts lacked labels.",
      [
        "Situation, behaviour, impact, suggestion",
        '"Your work is bad"',
        "Say nothing",
        "Post it publicly",
      ],
      0,
      "SBI.",
    ),
    Q(
      "Your project will be late. When do you tell the client?",
      ["As soon as you know, with options", "On the deadline day", "After the deadline", "Never"],
      0,
      "Honesty and options.",
    ),
    Q(
      "Which question is open?",
      [
        '"How do you currently record sales?"',
        '"Do you record sales?"',
        '"Is it Monday?"',
        '"You agree, right?"',
      ],
      0,
      "Explores.",
    ),
    Q(
      "International supplier emails should avoid…",
      ["Slang and idioms", "Specific numbers", "Polite greetings", "Clear requests"],
      0,
      "Clarity.",
    ),
    Q(
      "Meeting decisions are useful only if…",
      [
        "Actions have owners and deadlines",
        "Everyone talked",
        "It lasted long",
        "There were snacks",
      ],
      0,
      "Accountability.",
    ),
  ],
};
