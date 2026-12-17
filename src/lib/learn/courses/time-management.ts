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
  slug: "time-management-productivity",
  app: "productivity",
  title: E("Time Management & Productivity"),
  tagline: E(
    "Take control of your time: goals, priorities, planning, focus, procrastination, energy, digital tools, study and work systems, team deadlines and balance, with a hands-on planning lab in every lesson.",
  ),
  chapters: [
    chapter("Foundations", "beginner", [
      L(
        "tm-why",
        "Why time management matters",
        7,
        "Everyone has 24 hours. Time management is choosing how to use them so that important things get done with less stress.",
        TABLE(
          ["Without a system", "With a system"],
          ["Last-minute rush", "Steady progress"],
          ["Forgotten deadlines", "Deadlines visible in advance"],
          ["Busy but unproductive", "Focused on what matters"],
          ["Stress and poor sleep", "Calmer, better rest"],
          ["Missed opportunities", "Time for growth and side projects"],
        ),
        {
          about: [
            "Time management isn't about doing more things; it's about doing the right things at the right time with enough energy.",
            "Small leaks add up: 30 minutes of unplanned scrolling a day equals over 180 hours a year, roughly a full month of working days.",
            "Good systems are simple: capture tasks, decide priorities, schedule them, focus while working, and review regularly.",
          ],
          steps: [
            "Track how you spend time for 2 days.",
            "Identify your biggest time leaks.",
            "Write your top 3 goals for this month.",
            "Choose one tool to capture tasks.",
            "Plan tomorrow tonight.",
          ],
          example:
            "A finalist tracks her time and finds 3 hours daily on social media in short bursts. Moving the apps off her home screen and checking them twice a day frees 2 hours for her project.",
          mistakes: [
            "Confusing busy with productive.",
            "No written tasks or plan.",
            "Ignoring small time leaks.",
          ],
          practice: ["Do a 2-day time log.", "List 3 time leaks.", "Plan tomorrow in 5 minutes."],
        },
        [
          Q(
            "Time management is mainly about…",
            [
              "Doing the right things at the right time",
              "Doing as much as possible",
              "Never resting",
              "Working at night only",
            ],
            0,
            "Priorities.",
          ),
          Q(
            "30 min/day for a year equals about…",
            ["180+ hours", "10 hours", "1,000 hours", "2 hours"],
            0,
            "Small leaks add up.",
          ),
          Q(
            "First step to improve?",
            [
              "Track how you currently spend time",
              "Buy an expensive planner",
              "Quit everything",
              "Sleep less",
            ],
            0,
            "Awareness.",
          ),
        ],
        calcLab(
          "Time leak maths.",
          [
            {
              label: "45 minutes of scrolling per day for 365 days = hours per year",
              answer: 273.75,
              tol: 0.001,
              unit: "h",
            },
            { label: "Equivalent 8-hour working days", answer: 34.22, tol: 0.002, unit: "days" },
            {
              label: "If you recover 30 min/day for a 15-week semester (105 days): hours",
              answer: 52.5,
              tol: 0.001,
              unit: "h",
            },
          ],
          "45 × 365 ÷ 60; ÷ 8; 30 × 105 ÷ 60.",
        ),
      ),
      L(
        "tm-goals",
        "Setting SMART goals",
        9,
        "Goals give direction. SMART goals are clear enough to act on and measure.",
        TABLE(
          ["Letter", "Meaning", "Example"],
          ["S", "Specific", "Build an ESP32 temperature logger"],
          ["M", "Measurable", "Logs every minute to a dashboard"],
          ["A", "Achievable", "Using parts I can afford"],
          ["R", "Relevant", "Supports my IoT career goal"],
          ["T", "Time-bound", "By 31 January"],
        ),
        {
          about: [
            'Vague goals ("study more", "get fit", "grow the business") are hard to act on. SMART goals tell you what to do next.',
            'Break yearly goals into quarterly milestones, then weekly actions. "Pass all exams" → "complete 2 past papers per subject per week".',
            'Outcome vs process goals: "get an A" (outcome) depends partly on others; "study 10 focused hours weekly" (process) is fully in your control. Use both.',
          ],
          steps: [
            "Write a vague goal.",
            "Make it SMART.",
            "Break it into milestones.",
            "List this week's actions.",
            "Schedule them.",
          ],
          example:
            '"Get better at Python" becomes "Complete the SwiftTech Python course (25 lessons) and build one data project by 28 February, studying 45 minutes daily Monday–Friday."',
          mistakes: ["Vague goals.", "Too many goals at once.", "No deadline."],
          practice: [
            "Write 3 SMART goals.",
            "Break one into weekly actions.",
            "Add a process goal for each.",
          ],
        },
        [
          Q("T in SMART means…", ["Time-bound", "Tough", "Technical", "Total"], 0, "Deadline."),
          Q(
            "Which is SMART?",
            [
              "Finish 25 Python lessons by 28 Feb, 45 min daily",
              "Learn Python",
              "Be a better coder",
              "Study more",
            ],
            0,
            "Specific and dated.",
          ),
          Q(
            "A process goal is…",
            [
              "An action fully within your control",
              "The final grade",
              "Luck",
              "Someone else's task",
            ],
            0,
            "Controllable.",
          ),
        ],
        writeLab(
          'Rewrite this vague goal as a SMART goal (20–60 words): "I want to improve my Excel skills."',
          [
            { type: "minWords", n: 20, label: "At least 20 words" },
            { type: "maxWords", n: 60, label: "No more than 60 words" },
            { type: "count", pattern: "\\d", min: 2, label: "Measurable numbers" },
            {
              type: "any",
              words: [
                "by ",
                "before",
                "deadline",
                "january",
                "february",
                "march",
                "april",
                "may",
                "june",
                "july",
                "august",
                "september",
                "october",
                "november",
                "december",
              ],
              label: "Time-bound",
            },
            {
              type: "any",
              words: [
                "pivot",
                "sumifs",
                "xlookup",
                "dashboard",
                "chart",
                "formula",
                "lessons",
                "course",
              ],
              label: "Specific skills or outputs",
            },
          ],
          "What exactly + how measured + by when + how often.",
          {
            rows: 3,
            example:
              "Complete the SwiftTech Excel course and build a sales dashboard with SUMIFS, XLOOKUP and a PivotTable by 31 January, practising 30 minutes a day, 5 days a week.",
          },
        ),
      ),
      L(
        "tm-priorities",
        "Prioritising with the Eisenhower Matrix",
        9,
        "Not all tasks are equal. The Eisenhower Matrix sorts tasks by urgency and importance.",
        TABLE(
          ["Quadrant", "Type", "Action"],
          ["1", "Urgent + important (crises, deadlines)", "Do now"],
          ["2", "Important, not urgent (planning, learning, health)", "Schedule"],
          ["3", "Urgent, not important (many interruptions)", "Delegate or limit"],
          ["4", "Neither (mindless scrolling)", "Eliminate"],
        ),
        {
          about: [
            "Quadrant 2 is where success is built: studying early, exercise, relationship building, skill development, preventive maintenance. Neglecting it creates Quadrant 1 crises later.",
            'Urgent feels important but often isn\'t: notifications, some calls and messages. Ask: "Does this move my goals forward?"',
            "Review daily: pick 1–3 most important tasks (MITs) and do them before less important ones.",
          ],
          steps: [
            "List all tasks.",
            "Sort into four quadrants.",
            "Do Q1 tasks.",
            "Schedule Q2 tasks in your calendar.",
            "Delegate/limit Q3 and remove Q4.",
          ],
          example:
            "A student spends evenings replying to group chats (Q3) and scrolling (Q4), then panics before exams (Q1). Scheduling 1 hour daily revision (Q2) removes the panic.",
          mistakes: [
            "Living in Quadrant 1 constantly.",
            "Treating all messages as urgent.",
            "Never scheduling Quadrant 2.",
          ],
          practice: [
            "Sort today's tasks into the matrix.",
            "Schedule two Q2 activities this week.",
            "Pick 3 MITs each morning.",
          ],
        },
        [
          Q(
            "Studying weeks before an exam is…",
            [
              "Important, not urgent (Q2)",
              "Urgent and important (Q1)",
              "Not important (Q4)",
              "Urgent, not important (Q3)",
            ],
            0,
            "Prevent crises.",
          ),
          Q(
            "Q4 tasks should be…",
            ["Eliminated", "Done first", "Scheduled daily", "Delegated to the boss"],
            0,
            "Waste.",
          ),
          Q(
            "MIT means…",
            [
              "Most Important Task",
              "Minimum Input Time",
              "Main Internet Tool",
              "Monthly Income Target",
            ],
            0,
            "Daily focus.",
          ),
        ],
        matchLab(
          "Place each task in the Eisenhower Matrix.",
          ["Do now (Q1)", "Schedule (Q2)", "Delegate/limit (Q3)", "Eliminate (Q4)"],
          [
            ["Assignment due in 3 hours", "Do now (Q1)"],
            ["Learning Python for your career", "Schedule (Q2)"],
            ["Most group-chat notifications", "Delegate/limit (Q3)"],
            ["Watching random videos for 2 hours", "Eliminate (Q4)"],
            ["Customer's broken order to fix today", "Do now (Q1)"],
            ["Weekly exercise", "Schedule (Q2)"],
            ["Someone asks you to forward a file others can send", "Delegate/limit (Q3)"],
            ["Re-checking social media every 5 minutes", "Eliminate (Q4)"],
          ],
          "Urgency × importance.",
        ),
      ),
      L(
        "tm-todo",
        "Task lists that work",
        8,
        "A good task list gets tasks out of your head and turns them into clear actions.",
        UL(
          "Capture everything in one trusted place.",
          'Write tasks as actions with verbs ("Email Dr. Mushi about meeting").',
          "Break big tasks into small next steps.",
          "Add deadlines and estimated time.",
          "Limit daily lists to what's realistic.",
          "Review and update daily.",
        ),
        {
          about: [
            "Your brain is for having ideas, not holding them (David Allen). Writing tasks reduces stress and forgetting.",
            '"Project report" isn\'t a task; it\'s a project. The next action might be "Outline report headings (20 min)".',
            "Tools: paper notebook, Google Tasks, Microsoft To Do, Todoist, Notion, or the SwiftTech Tasks artifact. The best tool is the one you consistently use.",
          ],
          steps: [
            "Brain dump everything onto one list.",
            "Rewrite vague items as actions.",
            "Add estimates and deadlines.",
            "Choose 3 MITs for today.",
            "Review at the end of the day.",
          ],
          example:
            'A freelancer\'s list says "website". Rewriting it as "Send homepage draft to client", "Fix mobile menu bug" and "Write invoice" makes it easy to start and finish.',
          mistakes: [
            "Tasks scattered across apps and papers.",
            "Vague items.",
            "Overloaded daily lists.",
          ],
          practice: [
            "Do a brain dump.",
            "Rewrite 5 vague tasks.",
            "Choose one tool and use it for a week.",
          ],
        },
        [
          Q(
            "Best task wording?",
            ['"Email Dr. Mushi to book a meeting"', '"Supervisor"', '"Project"', '"Stuff"'],
            0,
            "Actionable.",
          ),
          Q(
            "Why write tasks down?",
            [
              "Reduces stress and forgetting",
              "Wastes paper",
              "Required by law",
              "Makes tasks harder",
            ],
            0,
            "Trusted system.",
          ),
          Q(
            "A big project should be…",
            ["Broken into next actions", "Left as one item", "Ignored", "Delegated always"],
            0,
            "Small steps.",
          ),
        ],
        writeLab(
          'Break the vague task "Final-year project report" into at least 5 specific next actions (one per line, each starting with a verb).',
          [
            { type: "count", pattern: "\\n", min: 4, label: "At least 5 lines" },
            {
              type: "count",
              pattern:
                "(^|\\n)\\s*(\\d+\\.\\s*)?(Write|Draft|Outline|Collect|Email|Create|Read|Find|Analyse|Analyze|Book|Review|Edit|Send|Make|Prepare|List|Format|Check|Run|Plot|Add)",
              min: 5,
              label: "Each line starts with a verb",
            },
          ],
          "Outline → collect → draft → review → send.",
          {
            rows: 6,
            example:
              "Outline report headings (20 min)\nCollect sensor data from the logger\nDraft the methodology section\nCreate charts for results\nEmail draft to supervisor for feedback\nFormat references in IEEE style",
          },
        ),
      ),
      L(
        "tm-planning",
        "Daily and weekly planning",
        9,
        "Planning ahead turns intentions into scheduled action.",
        UL(
          "Weekly plan (Sunday): review goals, deadlines and commitments.",
          "Daily plan (evening before): 3 MITs and time blocks.",
          "Put fixed commitments first (lectures, work).",
          "Schedule deep work in your best hours.",
          "Leave buffers for surprises.",
          "Review: what got done, what moves?",
        ),
        {
          about: [
            "Weekly planning gives the big picture: exams, deadlines, meetings, family events. Daily planning decides what happens tomorrow.",
            "Plan for about 60–70% of your time. Interruptions, travel delays and power cuts happen; buffers protect your plan.",
            "Evening planning reduces morning decision fatigue: you wake up knowing exactly what to start.",
          ],
          steps: [
            "Every Sunday, list the week's deadlines and goals.",
            "Block fixed commitments.",
            "Add Q2 tasks and deep work.",
            "Each evening, choose tomorrow's MITs.",
            "Review progress weekly.",
          ],
          example:
            "A working student plans Sunday evening: lectures, 3 shifts, 2 study blocks per day, and one buffer evening. Her assignments are submitted on time all semester.",
          mistakes: [
            "Planning 100% of the day.",
            "No weekly review.",
            "Planning deep work at your low-energy times.",
          ],
          practice: [
            "Do a weekly plan this Sunday.",
            "Plan tomorrow tonight.",
            "Add one buffer block per day.",
          ],
        },
        [
          Q(
            "Plan roughly what % of your day?",
            ["60–70%", "100%", "10%", "150%"],
            0,
            "Leave buffers.",
          ),
          Q(
            "Best time for daily planning?",
            ["The evening before", "Never", "Midday only", "After the deadline"],
            0,
            "Ready to start.",
          ),
          Q(
            "Weekly planning helps you see…",
            ["Deadlines and the big picture", "Only today", "Nothing", "Weather"],
            0,
            "Perspective.",
          ),
        ],
        calcLab(
          "Plan a realistic day. You have 10 waking work hours available; lectures take 4 hours.",
          [
            { label: "Free hours after lectures", answer: 6, tol: 0, unit: "h" },
            {
              label: "Plan only 70% of free time: hours to schedule",
              answer: 4.2,
              tol: 0.001,
              unit: "h",
            },
            { label: "Buffer time left (hours)", answer: 1.8, tol: 0.001, unit: "h" },
          ],
          "10 − 4; 6 × 0.7; 6 − 4.2.",
        ),
      ),
      L(
        "tm-time-blocking",
        "Time blocking and calendars",
        9,
        "Time blocking means assigning tasks to specific time slots in your calendar, like appointments with yourself.",
        UL(
          "Block deep work (60–120 min) for hard tasks.",
          "Batch small tasks (emails, calls) in one block.",
          "Use colours by category.",
          "Protect blocks like meetings.",
          "Include breaks and travel.",
          "Adjust blocks when plans change.",
        ),
        {
          about: [
            "To-do lists say what; calendars say when. Without a when, important but non-urgent tasks keep slipping.",
            "Batching similar tasks saves switching time: answer all messages at 12:00 and 17:00 rather than all day.",
            'Google Calendar and Outlook support recurring blocks (e.g. "Python practice 7–7:45 am Mon–Fri") and reminders.',
          ],
          steps: [
            "List tomorrow's tasks with estimates.",
            "Place fixed events in the calendar.",
            "Block deep work in peak hours.",
            "Batch admin tasks.",
            "Add breaks and buffers.",
          ],
          example:
            "An engineer blocks 8–10 am for design work with notifications off, 12–12:30 for email and 4–5 pm for site calls. Her drawings finish 2 days earlier than before.",
          mistakes: [
            "Blocks without estimates.",
            "No breaks.",
            "Letting others book over your deep work.",
          ],
          practice: [
            "Time-block tomorrow.",
            "Create a recurring study block.",
            "Batch messages into 2 daily slots.",
          ],
        },
        [
          Q(
            "Time blocking means…",
            [
              "Scheduling tasks into specific time slots",
              "Blocking websites",
              "Avoiding calendars",
              "Working nonstop",
            ],
            0,
            "Calendar-based.",
          ),
          Q(
            "Batching is…",
            [
              "Grouping similar small tasks together",
              "Doing tasks randomly",
              "Skipping tasks",
              "Multitasking",
            ],
            0,
            "Less switching.",
          ),
          Q(
            "Deep work blocks should be scheduled…",
            [
              "In your peak energy hours",
              "Late at night when tired",
              "Between notifications",
              "Never",
            ],
            0,
            "Energy match.",
          ),
        ],
        orderLab(
          "Order the steps to time-block your day.",
          [
            "List tasks with time estimates",
            "Add fixed commitments (lectures, meetings)",
            "Block deep work in peak hours",
            "Batch small admin tasks",
            "Add breaks and buffers",
            "Review at the end of the day",
          ],
          "Tasks → fixed → deep → admin → buffers → review.",
        ),
      ),
      L(
        "tm-estimating",
        "Estimating time realistically",
        8,
        "We usually underestimate how long tasks take (the planning fallacy). Better estimates mean fewer missed deadlines.",
        UL(
          "Track actual time for common tasks.",
          "Break tasks into parts and estimate each.",
          "Add 25–50% buffer for new or complex work.",
          "Consider dependencies (waiting for others).",
          "Compare estimates with actuals.",
          "Re-estimate when scope changes.",
        ),
        {
          about: [
            "The planning fallacy: people predict best-case times even when past tasks took longer. Use your own history as evidence.",
            "Dependencies cause delays: data from a supervisor, parts from a supplier, approval from a client. Start those early.",
            'When a client or lecturer asks "How long?", give a range and assumptions: "5–7 days, assuming I get the content by Monday."',
          ],
          steps: [
            "Break the task into parts.",
            "Estimate each part.",
            "Add a buffer.",
            "Identify dependencies.",
            "Track actual time and compare.",
          ],
          example:
            "A team estimates 1 week to build a prototype. Breaking it down shows parts ordering (5 days), assembly (2), coding (3) and testing (2): realistically 12 days. They order parts immediately.",
          mistakes: [
            "Best-case estimates.",
            "Ignoring dependencies.",
            "Never learning from actuals.",
          ],
          practice: [
            "Estimate and track 5 tasks this week.",
            "Add buffers to your current project plan.",
            "Identify dependencies early.",
          ],
        },
        [
          Q(
            "The planning fallacy is…",
            [
              "Underestimating how long tasks take",
              "Planning too much",
              "Having no plan",
              "Over-buffering",
            ],
            0,
            "Optimism bias.",
          ),
          Q(
            "For a new complex task add…",
            ["A 25–50% buffer", "No buffer", "500% buffer", "Exactly 1 minute"],
            0,
            "Realistic.",
          ),
          Q(
            "When asked for a deadline, give…",
            ["A range with assumptions", "The fastest possible time", "No answer", "A random date"],
            0,
            "Transparent.",
          ),
        ],
        calcLab(
          "Estimate a prototype project.",
          [
            {
              label: "Parts 5 days + assembly 2 + coding 3 + testing 2 = total days",
              answer: 12,
              tol: 0,
              unit: "days",
            },
            { label: "With a 25% buffer (days)", answer: 15, tol: 0, unit: "days" },
            {
              label:
                "Your past tasks took 1.4× your estimates. Adjusted estimate for a 10-day plan",
              answer: 14,
              tol: 0,
              unit: "days",
            },
          ],
          "Sum; × 1.25; 10 × 1.4.",
        ),
      ),
      L(
        "tm-routines",
        "Routines and habits",
        8,
        "Routines reduce decisions and make good behaviours automatic.",
        UL(
          "Morning routine: start with a key task, not social media.",
          "Evening routine: plan tomorrow, prepare bag/clothes.",
          "Habit stacking: attach new habits to existing ones.",
          "Start small (2-minute version).",
          "Track habits visibly.",
          "Don't miss twice in a row.",
        ),
        {
          about: [
            "Habits form through cue → routine → reward. Make good habits obvious (study notes on your desk), easy (2 minutes to start) and satisfying (tick a tracker).",
            'Habit stacking: "After I make tea, I review my flashcards for 10 minutes." The existing habit becomes the cue.',
            "Consistency beats intensity: 30 minutes daily outperforms 5 hours once a week.",
          ],
          steps: [
            "Pick one habit to build.",
            "Choose a cue (existing habit).",
            "Start with a 2-minute version.",
            "Track it daily.",
            "Increase gradually.",
          ],
          example:
            "A student wants to learn typing. After dinner (cue) she does 10 minutes on keybr (habit) and marks a calendar (reward). After 6 weeks she types 45 WPM.",
          mistakes: [
            "Starting too big.",
            "Relying on motivation.",
            "Giving up after one missed day.",
          ],
          practice: [
            "Design one habit with a cue.",
            "Track it for 2 weeks.",
            "Create a 15-minute evening routine.",
          ],
        },
        [
          Q(
            "Habit stacking means…",
            [
              "Attaching a new habit to an existing one",
              "Doing many habits at once",
              "Stacking books",
              "Skipping habits",
            ],
            0,
            "Cue-based.",
          ),
          Q(
            "Better approach?",
            ["30 minutes daily", "5 hours once a month", "Only when motivated", "Never"],
            0,
            "Consistency.",
          ),
          Q(
            "If you miss a day…",
            ["Don't miss twice in a row", "Quit", "Double the habit forever", "Start a new habit"],
            0,
            "Recovery.",
          ),
        ],
        writeLab(
          'Design a habit using habit stacking: write "After I [current habit], I will [new habit] for [time]" and how you\'ll track it.',
          [
            { type: "any", words: ["after i"], label: 'Uses "After I…"' },
            { type: "any", words: ["i will"], label: "States the new habit" },
            {
              type: "count",
              pattern: "\\d+\\s?(min|minutes|hour)",
              min: 1,
              label: "Includes a duration",
            },
            {
              type: "any",
              words: ["track", "tick", "mark", "calendar", "app", "chart"],
              label: "Says how you'll track it",
            },
          ],
          "After I … , I will … for … minutes. I'll track it by …",
          {
            rows: 3,
            example:
              "After I finish dinner, I will practise Python in the SwiftTech course for 20 minutes. I'll track it by ticking a box on a calendar on my wall each day.",
          },
        ),
      ),
    ]),
    chapter("Focus and energy", "intermediate", [
      L(
        "tm-procrastination",
        "Beating procrastination",
        10,
        "Procrastination is delaying tasks despite knowing it causes problems. It's usually about emotions (fear, boredom, overwhelm), not laziness.",
        UL(
          "Start with the 2-minute rule or 5-minute start.",
          "Break tasks into tiny first steps.",
          "Remove distractions before starting.",
          "Use deadlines and accountability partners.",
          "Reward progress.",
          "Be kind to yourself; restart immediately.",
        ),
        {
          about: [
            "Common causes: task feels too big, unclear first step, fear of failure or perfectionism, boredom, or distractions nearby.",
            "The 5-minute start: commit to only 5 minutes. Starting reduces anxiety; often you continue.",
            "Accountability: tell a friend your goal and deadline, study together, or join study groups. Public commitments increase follow-through.",
          ],
          steps: [
            "Name why you're avoiding the task.",
            "Define the tiniest next step.",
            "Set a 5-minute timer.",
            "Remove the phone from reach.",
            "Reward yourself after a session.",
          ],
          example:
            'A student delays writing a literature review for 2 weeks because it feels huge. She commits to "find 3 papers in 10 minutes". That small start leads to a full outline the same day.',
          mistakes: [
            "Waiting to feel motivated.",
            "Vague huge tasks.",
            "Harsh self-criticism that increases avoidance.",
          ],
          practice: [
            "Use the 5-minute start on a delayed task.",
            "Find an accountability partner.",
            "Remove one distraction from your study space.",
          ],
        },
        [
          Q(
            "Procrastination is often caused by…",
            [
              "Emotions like fear or overwhelm",
              "Too much sleep only",
              "Good planning",
              "Fast internet",
            ],
            0,
            "Emotional avoidance.",
          ),
          Q(
            "The 5-minute start works because…",
            [
              "Starting reduces resistance",
              "5 minutes finishes everything",
              "It's a law",
              "No reason",
            ],
            0,
            "Momentum.",
          ),
          Q(
            "Best response after procrastinating?",
            ["Restart kindly and immediately", "Give up", "Punish yourself", "Wait until tomorrow"],
            0,
            "Self-compassion.",
          ),
        ],
        matchLab(
          "Match the procrastination cause to a fix.",
          ["Task too big", "Distractions", "Fear of imperfection"],
          [
            ['"Write the whole report" feels impossible', "Task too big"],
            ["Phone keeps buzzing", "Distractions"],
            ['"It has to be perfect or nothing"', "Fear of imperfection"],
            ["Don't know where to start on a project", "Task too big"],
            ["TV on while studying", "Distractions"],
            ["Rewriting the first paragraph 10 times", "Fear of imperfection"],
          ],
          "Break down, remove distractions, aim for a rough first draft.",
        ),
      ),
      L(
        "tm-focus",
        "Deep work and focus",
        9,
        "Deep work is focused, uninterrupted effort on demanding tasks. It produces high-quality results in less time.",
        UL(
          "Single-task: one task at a time.",
          "Phone in another room or Do Not Disturb.",
          "Close unnecessary tabs.",
          "Clear goal for the session.",
          "Work 60–90 min, then break.",
          "Same place and time builds the habit.",
        ),
        {
          about: [
            "Multitasking is really task switching, which costs time and accuracy. Each interruption can take many minutes to refocus.",
            "Notifications are designed to grab attention. Turn off non-essential ones; schedule message checks.",
            "Environment matters: a quiet corner, library, headphones with instrumental music or white noise, good lighting and water nearby.",
          ],
          steps: [
            "Define the session goal.",
            "Turn on Do Not Disturb.",
            "Close distractions.",
            "Work for 60–90 minutes.",
            "Take a real break.",
          ],
          example:
            "An engineering student writes a lab report in 4 scattered hours with constant WhatsApp checks. Next week he writes it in 90 focused minutes with the phone in another room.",
          mistakes: ["Phone on the desk face up.", "Many tabs and apps open.", "No session goal."],
          practice: [
            "Do one 60-minute deep work session daily.",
            "Turn off 5 non-essential notifications.",
            "Set up a dedicated study spot.",
          ],
        },
        [
          Q(
            "Multitasking usually…",
            [
              "Reduces speed and accuracy",
              "Doubles productivity",
              "Has no effect",
              "Is required for deep work",
            ],
            0,
            "Switching costs.",
          ),
          Q(
            "Best place for your phone during deep work?",
            ["Another room or DND", "In your hand", "Face up on the desk", "On loudspeaker"],
            0,
            "Remove temptation.",
          ),
          Q(
            "Deep work sessions typically last…",
            ["60–90 minutes", "1 minute", "8 hours nonstop", "10 seconds"],
            0,
            "Sustainable focus.",
          ),
        ],
        orderLab(
          "Order the setup for a deep work session.",
          [
            "Define the session goal",
            "Put the phone on Do Not Disturb in another room",
            "Close unrelated tabs and apps",
            "Prepare water and materials",
            "Set a 60–90 minute timer",
            "Take a real break when it ends",
          ],
          "Goal → remove distractions → prepare → focus → rest.",
        ),
      ),
      L(
        "tm-pomodoro",
        "The Pomodoro Technique",
        8,
        "Pomodoro uses short focused intervals with breaks: 25 minutes work, 5 minutes rest, and a longer break after four rounds.",
        UL(
          "Choose a task.",
          "Set a 25-minute timer.",
          "Work until it rings; no interruptions.",
          "5-minute break (stand, stretch, water).",
          "After 4 pomodoros: 15–30 minute break.",
          "Track completed pomodoros.",
        ),
        {
          about: [
            "Pomodoro works well for tasks you avoid: 25 minutes feels manageable. Breaks prevent fatigue.",
            "Interruptions: if an idea pops up, write it down and continue. If a real interruption happens, end the pomodoro and restart later.",
            "Adjust intervals to the task: 50/10 for deep technical work, 25/5 for revision or admin.",
          ],
          steps: [
            "Pick one task.",
            "Start a 25-minute timer.",
            "Work without switching.",
            "Take a 5-minute break.",
            "Repeat and log your pomodoros.",
          ],
          example:
            "A student revises circuit theory with 6 pomodoros per day for 2 weeks (84 focused sessions), tracking each. She feels less tired and better prepared than with marathon sessions.",
          mistakes: [
            "Checking the phone during breaks for 20 minutes.",
            "Skipping breaks.",
            "Using pomodoros for tasks that need long unbroken flow without adjusting.",
          ],
          practice: [
            "Do 4 pomodoros today.",
            "Try a 50/10 variation.",
            "Log your pomodoros for a week.",
          ],
        },
        [
          Q(
            "Classic Pomodoro interval?",
            [
              "25 min work + 5 min break",
              "2 hours + no break",
              "5 min work + 25 min break",
              "1 min + 1 min",
            ],
            0,
            "Standard.",
          ),
          Q(
            "After 4 pomodoros take…",
            ["A 15–30 minute break", "No break", "A 2-day break", "Another 4 immediately"],
            0,
            "Longer rest.",
          ),
          Q(
            "A new idea during a pomodoro?",
            [
              "Write it down and continue",
              "Switch tasks immediately",
              "Stop working for the day",
              "Ignore it forever",
            ],
            0,
            "Capture and stay focused.",
          ),
        ],
        calcLab(
          "Pomodoro planning (25 min work + 5 min break; 15 min long break after every 4).",
          [
            { label: "Focused minutes in 8 pomodoros", answer: 200, tol: 0, unit: "min" },
            {
              label: "Total clock time for 4 pomodoros including 3 short breaks",
              answer: 115,
              tol: 0,
              unit: "min",
            },
            {
              label: "Pomodoros needed for 10 hours of revision",
              answer: 24,
              tol: 0,
              unit: "pomodoros",
            },
          ],
          "8 × 25; 4 × 25 + 3 × 5; 600 ÷ 25.",
        ),
      ),
      L(
        "tm-energy",
        "Managing energy, not just time",
        9,
        "Time is useless without energy. Sleep, food, movement and rest determine how well you use your hours.",
        UL(
          "Sleep 7–9 hours with consistent times.",
          "Eat balanced meals; avoid heavy lunches before deep work.",
          "Drink water regularly.",
          "Move: short walks, stretching, exercise.",
          "Match tasks to energy peaks.",
          "Real breaks away from screens.",
        ),
        {
          about: [
            "Chronotypes differ: some people focus best early morning, others late morning or evening. Track your energy for a week and schedule hard tasks at your peaks.",
            "All-night study sessions reduce memory consolidation. Sleep after learning helps you remember.",
            "Caffeine helps short-term alertness but late-day caffeine harms sleep. Use it strategically, not as a substitute for rest.",
          ],
          steps: [
            "Rate your energy hourly for 3 days.",
            "Find your peak hours.",
            "Move hard tasks there.",
            "Set a consistent sleep schedule.",
            "Add short movement breaks.",
          ],
          example:
            "A student realises his best focus is 6–9 am. He moves Python practice and report writing to mornings and handles messages and admin in the afternoon slump. Productivity rises without more hours.",
          mistakes: [
            "Regular all-nighters.",
            "Skipping meals then crashing.",
            "Hard tasks at low-energy times.",
          ],
          practice: [
            "Track energy levels for 3 days.",
            "Set a fixed bedtime for a week.",
            "Add 3 movement breaks daily.",
          ],
        },
        [
          Q(
            "Hard tasks should be scheduled…",
            ["At your peak energy hours", "When most tired", "Randomly", "During meals"],
            0,
            "Energy match.",
          ),
          Q(
            "All-night studying before exams…",
            ["Hurts memory consolidation", "Improves memory", "Has no effect", "Is recommended"],
            0,
            "Sleep matters.",
          ),
          Q(
            "A real break means…",
            [
              "Stepping away, moving, resting eyes",
              "Scrolling social media",
              "Answering emails",
              "Starting another task",
            ],
            0,
            "Recovery.",
          ),
        ],
        matchLab(
          "High-energy or low-energy task?",
          ["Peak energy", "Low energy"],
          [
            ["Writing the methodology section", "Peak energy"],
            ["Replying to routine messages", "Low energy"],
            ["Debugging complex code", "Peak energy"],
            ["Filing receipts", "Low energy"],
            ["Studying a new difficult topic", "Peak energy"],
            ["Organising your desk", "Low energy"],
          ],
          "Demanding thinking at peaks; routine tasks in dips.",
        ),
      ),
      L(
        "tm-distractions",
        "Managing digital distractions",
        9,
        "Phones and apps compete for your attention. Design your environment so focus is the default.",
        UL(
          "Turn off non-essential notifications.",
          "Move social apps off the home screen.",
          "Use focus modes / Digital Wellbeing / Screen Time limits.",
          "Grayscale mode reduces temptation.",
          "Schedule check times for messages.",
          "Website blockers during study (e.g. browser extensions).",
        ),
        {
          about: [
            "Every notification is an interruption. Keep only essentials: calls from key contacts, calendar, banking alerts.",
            "Friction works: logging out of apps, moving them into folders and setting time limits reduce impulsive checking.",
            'Communicate your availability: "I check WhatsApp at 12 and 5 pm; call if urgent." Most people adapt.',
          ],
          steps: [
            "Check your screen time report.",
            "Turn off non-essential notifications.",
            "Set app limits.",
            "Set focus mode schedules.",
            "Tell key people when you check messages.",
          ],
          example:
            "A student's screen time shows 6 hours daily, 3.5 on social media. With app limits and notifications off, it drops to 2.5 hours, freeing time for gym and revision.",
          mistakes: [
            "All notifications on.",
            "Phone next to the bed.",
            "Relying on willpower alone.",
          ],
          practice: [
            "Review screen time stats.",
            "Set limits for 2 apps.",
            "Charge your phone outside the bedroom.",
          ],
        },
        [
          Q(
            "Most effective way to reduce checking?",
            [
              "Remove notifications and add friction",
              "Willpower only",
              "Bigger phone",
              "More apps",
            ],
            0,
            "Environment design.",
          ),
          Q(
            "Android tool for app limits?",
            ["Digital Wellbeing", "Calculator", "Gallery", "Contacts"],
            0,
            "Built-in.",
          ),
          Q(
            "Communicating check times helps…",
            ["Others know when you'll reply", "Nothing", "Annoy everyone", "Lose friends"],
            0,
            "Expectations.",
          ),
        ],
        calcLab(
          "Screen time analysis.",
          [
            {
              label: "Daily social media 3.5 h → 1.5 h. Hours saved per day",
              answer: 2,
              tol: 0,
              unit: "h",
            },
            { label: "Hours saved per week", answer: 14, tol: 0, unit: "h" },
            { label: "Hours saved over a 15-week semester", answer: 210, tol: 0, unit: "h" },
          ],
          "3.5 − 1.5; × 7; × 15.",
        ),
      ),
      L(
        "tm-8020",
        "The 80/20 rule and Parkinson's law",
        8,
        "Two powerful principles: a few actions produce most results (80/20), and work expands to fill the time available (Parkinson's law).",
        UL(
          "80/20: about 20% of efforts create about 80% of results.",
          "Identify your high-impact tasks and do them first.",
          "Parkinson's law: shorter deadlines force focus.",
          "Set personal deadlines earlier than official ones.",
          "Timebox tasks (e.g. 45 min for emails).",
          "Good enough beats perfect for low-impact tasks.",
        ),
        {
          about: [
            "Examples of 80/20: a few customers bring most revenue; a few topics carry most exam marks; a few bugs cause most crashes. Focus there first.",
            "Timeboxing applies Parkinson's law intentionally: \"I'll draft this section in 40 minutes\". The limit reduces perfectionism and drifting.",
            'Use judgement: high-stakes work (safety, final submissions) deserves careful checking; low-stakes tasks can be "good enough".',
          ],
          steps: [
            "List your tasks or activities.",
            "Identify the 20% with most impact.",
            "Schedule them first.",
            "Timebox low-impact tasks.",
            "Set earlier personal deadlines.",
          ],
          example:
            "A shop owner finds 3 products bring 70% of profit. She focuses stock and marketing on them and cuts time spent on slow items, increasing monthly profit.",
          mistakes: [
            "Treating every task as equally important.",
            "Perfecting low-value work.",
            "Open-ended tasks with no time limit.",
          ],
          practice: [
            "Find your 80/20 in one area.",
            "Timebox 3 tasks today.",
            "Set personal deadlines 2 days early.",
          ],
        },
        [
          Q(
            "80/20 suggests…",
            [
              "A small share of efforts gives most results",
              "All tasks are equal",
              "Work 80 hours a week",
              "Rest 20% of the day",
            ],
            0,
            "Pareto principle.",
          ),
          Q(
            "Parkinson's law says…",
            [
              "Work expands to fill available time",
              "Work shrinks with time",
              "Deadlines don't matter",
              "Work is impossible",
            ],
            0,
            "Use shorter deadlines.",
          ),
          Q(
            "Timeboxing means…",
            [
              "Giving a task a fixed time limit",
              "Putting tasks in a box",
              "Working without limits",
              "Avoiding tasks",
            ],
            0,
            "Focus.",
          ),
        ],
        calcLab(
          "80/20 analysis of sales. Total monthly profit TSh 2,000,000.",
          [
            {
              label: "Top 3 products bring 70% of profit: amount",
              answer: 1400000,
              tol: 0,
              unit: "TSh",
            },
            {
              label: "Remaining profit from other 17 products",
              answer: 600000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Average profit per top product", answer: 466666.67, tol: 0.001, unit: "TSh" },
          ],
          "2,000,000 × 0.7; − ; 1,400,000 ÷ 3.",
        ),
      ),
      L(
        "tm-saying-no",
        "Saying no and setting boundaries",
        8,
        "Every yes to something is a no to something else. Boundaries protect your priorities.",
        UL(
          "Check requests against your goals and capacity.",
          "Pause before saying yes.",
          "Say no politely with a reason.",
          "Offer alternatives (later, smaller, someone else).",
          "Set availability hours.",
          "Renegotiate when overloaded.",
        ),
        {
          about: [
            "People-pleasing leads to overload, late work and resentment. Saying no respectfully is professional.",
            'Templates help: "Thanks for thinking of me. I can\'t take this on this week because of exams, but I can help on Monday."',
            'At work, ask your manager to prioritise: "I have X and Y due Friday. Which should come first if I take on Z?"',
          ],
          steps: [
            "Pause before answering requests.",
            "Check your calendar and priorities.",
            "Decide yes, no or alternative.",
            "Respond clearly and kindly.",
            "Protect focus blocks.",
          ],
          example:
            "A student is asked to design posters for three clubs during exam month. She agrees to one after exams and recommends a classmate for the others. Her grades and relationships stay intact.",
          mistakes: [
            "Automatic yes.",
            'Vague answers ("maybe") that create confusion.',
            "Over-explaining or lying.",
          ],
          practice: [
            "Write a polite no template.",
            "Practise pausing before agreeing.",
            "Ask a manager/lecturer to help prioritise.",
          ],
        },
        [
          Q(
            "Every yes is also…",
            ["A no to something else", "Free", "Always good", "A promise to everyone"],
            0,
            "Opportunity cost.",
          ),
          Q(
            "A professional no includes…",
            ["A brief reason and possible alternative", "Anger", "Silence", "A lie"],
            0,
            "Respectful.",
          ),
          Q(
            "Overloaded at work?",
            [
              "Ask your manager to prioritise",
              "Work all night silently",
              "Do everything poorly",
              "Quit",
            ],
            0,
            "Renegotiate.",
          ),
        ],
        writeLab(
          "Write a polite message (25–70 words) declining a request to help with a club event during exam week, offering an alternative.",
          [
            { type: "minWords", n: 25, label: "At least 25 words" },
            { type: "maxWords", n: 70, label: "No more than 70 words" },
            { type: "any", words: ["thank", "appreciate"], label: "Thanks them" },
            {
              type: "any",
              words: ["can't", "cannot", "won't be able", "unable", "not able"],
              label: "Clearly declines",
            },
            {
              type: "any",
              words: [
                "after",
                "next week",
                "instead",
                "suggest",
                "could help",
                "can help",
                "recommend",
              ],
              label: "Offers an alternative",
            },
          ],
          "Thanks → clear no + reason → alternative.",
          {
            rows: 4,
            example:
              "Thank you for thinking of me for the tech club event! I can't help this week because I'm preparing for final exams. I could help with the next event after 20 December, and I suggest asking Juma, who has free time and good design skills.",
          },
        ),
      ),
      L(
        "tm-stress",
        "Stress, overwhelm and balance",
        8,
        "Some pressure motivates, but chronic stress harms health and performance. Time management supports balance.",
        UL(
          "Notice stress signals (poor sleep, irritability, headaches).",
          "Write everything down to reduce mental load.",
          "Prioritise and drop non-essentials.",
          "Break tasks into small steps.",
          "Protect sleep, exercise and social time.",
          "Talk to someone; seek support when needed.",
        ),
        {
          about: [
            "Overwhelm often comes from unclear, unorganised tasks. A brain dump and prioritisation can turn panic into a plan.",
            "Rest is productive: it restores energy and creativity. Schedule leisure and family time like other commitments.",
            "If stress feels unmanageable or persistent, talk to a trusted person, a counsellor or a health professional. Asking for help is a strength.",
          ],
          steps: [
            "Brain dump all worries and tasks.",
            "Separate what you can control.",
            "Pick the next small step.",
            "Schedule rest and connection.",
            "Reach out for support if needed.",
          ],
          example:
            "Facing 5 deadlines, a student feels frozen. She writes everything down, asks one lecturer for a short extension, and schedules 2 tasks per day. The pressure becomes manageable.",
          mistakes: [
            "Keeping everything in your head.",
            "Cutting sleep and social time first.",
            "Suffering silently.",
          ],
          practice: [
            "Do a 10-minute brain dump.",
            "Schedule one restful activity this week.",
            "Identify one person you can talk to.",
          ],
        },
        [
          Q(
            "Overwhelm often eases by…",
            [
              "Writing everything down and prioritising",
              "Ignoring tasks",
              "Working nonstop",
              "Avoiding everyone",
            ],
            0,
            "Clarity.",
          ),
          Q(
            "Rest is…",
            [
              "Productive for energy and creativity",
              "Laziness",
              "Wasted time",
              "Only for weekends",
            ],
            0,
            "Recovery.",
          ),
          Q(
            "Persistent overwhelming stress?",
            ["Talk to someone or a professional", "Hide it", "Work harder alone", "Stop sleeping"],
            0,
            "Support.",
          ),
        ],
        orderLab(
          "Order the steps to handle overwhelm.",
          [
            "Pause and breathe",
            "Brain dump all tasks and worries",
            "Separate what you can and can't control",
            "Prioritise with the Eisenhower Matrix",
            "Choose the next small step and start",
            "Schedule rest and talk to someone if needed",
          ],
          "Calm → capture → sort → act → recover.",
        ),
      ),
    ]),
    chapter("Systems for study, work and teams", "advanced", [
      L(
        "tm-study",
        "Time management for students",
        9,
        "University life mixes lectures, assignments, projects, exams, work and social life. A system prevents last-minute crises.",
        UL(
          "Semester calendar with all deadlines and exams.",
          "Weekly study blocks per course.",
          "Start assignments the week they're given.",
          "Active study: practice questions, teaching others.",
          "Spaced repetition before exams.",
          "Group work: clear roles and internal deadlines.",
        ),
        {
          about: [
            "At the start of each semester, collect every deadline from course outlines into one calendar. Count backwards to set start dates.",
            "Spaced repetition: reviewing material at increasing intervals (1 day, 3 days, 1 week, 2 weeks) improves long-term memory more than cramming.",
            "Group projects: set internal deadlines 3–5 days before the official one to allow review and merging.",
          ],
          steps: [
            "Build a semester deadline calendar.",
            "Plan weekly study blocks.",
            "Start assignments early.",
            "Use active study methods.",
            "Plan revision with spaced repetition.",
          ],
          example:
            "A student maps all 14 deadlines of the semester in week 1. She notices 4 due in the same week and starts two of them early, avoiding an all-nighter.",
          mistakes: [
            "Starting assignments the night before.",
            "Passive re-reading only.",
            "No internal deadlines for group work.",
          ],
          practice: [
            "Create your semester calendar.",
            "Plan a spaced revision schedule.",
            "Set internal deadlines for a group project.",
          ],
        },
        [
          Q(
            "Spaced repetition means…",
            [
              "Reviewing at increasing intervals",
              "Cramming once",
              "Never reviewing",
              "Reading the same page 20 times in a row",
            ],
            0,
            "Long-term memory.",
          ),
          Q(
            "Group project internal deadline should be…",
            ["Several days before the official deadline", "After it", "On the same minute", "None"],
            0,
            "Review time.",
          ),
          Q(
            "Best time to start an assignment?",
            ["The week it's given", "The night before", "After the deadline", "Never"],
            0,
            "Avoid crunch.",
          ),
        ],
        calcLab(
          "Plan backwards from a deadline: report due on day 30 of the month.",
          [
            {
              label: "Internal team deadline 4 days before (day)",
              answer: 26,
              tol: 0,
              unit: "day",
            },
            {
              label: "Draft due 7 days before internal deadline (day)",
              answer: 19,
              tol: 0,
              unit: "day",
            },
            {
              label: "Research must finish 5 days before draft (day)",
              answer: 14,
              tol: 0,
              unit: "day",
            },
          ],
          "30 − 4; 26 − 7; 19 − 5.",
        ),
      ),
      L(
        "tm-exams",
        "Exam preparation planning",
        9,
        "Good exam preparation is a planned campaign, not a panic.",
        UL(
          "List all exams, dates and topics.",
          "Assess strengths and weak topics.",
          "Allocate more time to weak and heavy subjects.",
          "Past papers under timed conditions.",
          "Mix subjects daily (interleaving).",
          "Sleep, food and rest before exams.",
        ),
        {
          about: [
            "Start 4–6 weeks before exams with a revision timetable. Each day includes 2–3 subjects and one practice test.",
            "Past papers show question styles and timing. Practise under exam conditions, then mark and review mistakes.",
            "The night before: light review, prepare materials (calculator, ID, pens), sleep well. Avoid learning new topics.",
          ],
          steps: [
            "List exams and topics.",
            "Rate confidence per topic.",
            "Build a revision timetable.",
            "Do timed past papers.",
            "Review mistakes and adjust.",
          ],
          example:
            "A student allocates 40% of revision time to Power Systems (her weakest) and does 6 timed past papers. Her score rises from a predicted C to a B+.",
          mistakes: [
            "Equal time for all subjects regardless of weakness.",
            "Only reading notes.",
            "All-nighters before exams.",
          ],
          practice: [
            "Make a topic confidence table.",
            "Build a 4-week revision timetable.",
            "Do one timed past paper this week.",
          ],
        },
        [
          Q(
            "Weak topics should get…",
            ["More revision time", "Less time", "No time", "Only the last night"],
            0,
            "Target gaps.",
          ),
          Q(
            "Past papers should be done…",
            ["Under timed conditions and reviewed", "Only read", "Never", "With answers open"],
            0,
            "Realistic practice.",
          ),
          Q(
            "Night before an exam?",
            [
              "Light review, prepare materials, sleep",
              "Learn new topics all night",
              "Party",
              "Skip sleep",
            ],
            0,
            "Readiness.",
          ),
        ],
        calcLab(
          "Revision allocation: 60 hours total. Confidence: Power Systems low (weight 4), Electronics medium (weight 3), Maths high (weight 2), Communication high (weight 1).",
          [
            { label: "Total weight", answer: 10, tol: 0, unit: "" },
            { label: "Hours for Power Systems (4/10 of 60)", answer: 24, tol: 0, unit: "h" },
            { label: "Hours for Communication (1/10 of 60)", answer: 6, tol: 0, unit: "h" },
          ],
          "4+3+2+1; 60 × 4/10; 60 × 1/10.",
        ),
      ),
      L(
        "tm-work",
        "Productivity at work",
        9,
        "At work, productivity means delivering valuable results reliably, not looking busy.",
        UL(
          "Clarify priorities with your manager.",
          "Plan weekly outputs.",
          "Manage email: batch, archive, templates.",
          "Meetings: attend only necessary ones, prepare.",
          "Document processes to save repeat work.",
          "Communicate progress and blockers early.",
        ),
        {
          about: [
            "Inbox zero isn't about zero emails; it's about processing each message once: delete, delegate, do (if under 2 minutes), defer (schedule) or archive.",
            "Templates and checklists save time on repeated work: quotations, reports, site inspections.",
            "Visible progress builds trust: a short weekly update (done, next, blockers) keeps managers informed without extra meetings.",
          ],
          steps: [
            "Agree weekly priorities.",
            "Batch email twice daily.",
            "Create templates for repeated work.",
            "Send weekly progress updates.",
            "Raise blockers early.",
          ],
          example:
            "A technician creates a site inspection checklist template. Reports that took 45 minutes now take 15, and quality is more consistent.",
          mistakes: [
            "Checking email constantly.",
            "Hiding problems until deadlines.",
            "Recreating the same documents each time.",
          ],
          practice: [
            "Create one template for a repeated task.",
            "Write a weekly progress update.",
            "Unsubscribe from 10 newsletters.",
          ],
        },
        [
          Q(
            'Email processing "4 Ds" include…',
            [
              "Delete, delegate, do, defer",
              "Draft, design, decide, delay",
              "Download, delete, deny, do",
              "None",
            ],
            0,
            "Process once.",
          ),
          Q(
            "Weekly update format?",
            ["Done, next, blockers", "Complaints only", "Long essay", "Nothing"],
            0,
            "Clear status.",
          ),
          Q(
            "When you hit a blocker…",
            ["Raise it early", "Wait silently", "Hide it", "Quit the task"],
            0,
            "Transparency.",
          ),
        ],
        writeLab(
          "Write a short weekly progress update (40–100 words) with three labelled parts: Done, Next, Blockers.",
          [
            {
              type: "all",
              words: ["done", "next", "blocker"],
              label: "Has Done, Next and Blockers",
            },
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            { type: "count", pattern: "\\d", min: 1, label: "Includes specifics (numbers/dates)" },
          ],
          "Done: … / Next: … / Blockers: …",
          {
            rows: 6,
            example:
              "Done: installed monitoring on 3 of 5 sites; fixed the dashboard login bug; sent the client draft report.\nNext: finish sites 4 and 5 by Thursday; add battery alerts to the dashboard.\nBlockers: still waiting for 2 CT sensors from the supplier (ordered 2 December). Can procurement follow up?",
          },
        ),
      ),
      L(
        "tm-projects",
        "Managing projects and deadlines",
        10,
        "Projects have goals, tasks, people and deadlines. Simple project management keeps them on track.",
        UL(
          "Define scope: what's in and out.",
          "Break into milestones and tasks.",
          "Assign owners and deadlines.",
          "Track status: To do, Doing, Done (Kanban).",
          "Identify risks and dependencies.",
          "Review weekly and adjust.",
        ),
        {
          about: [
            "Kanban boards (Trello, Notion, SwiftTech Tasks, a whiteboard) make work visible. Limit work in progress to avoid many half-finished tasks.",
            "Critical path: the sequence of dependent tasks that determines the earliest finish date. Delays on it delay the whole project.",
            "Scope creep: new requests add work without extra time. Write changes down and agree on new deadlines or trade-offs.",
          ],
          steps: [
            "Write the project goal and scope.",
            "List milestones.",
            "Break into tasks with owners.",
            "Set up a Kanban board.",
            "Hold a weekly 15-minute review.",
          ],
          example:
            "A 4-person final-year team uses a Trello board with clear owners and dates. They spot that PCB delivery is on the critical path and order early, finishing a week ahead.",
          mistakes: ["No owners.", "Ignoring dependencies.", "Accepting scope creep silently."],
          practice: [
            "Create a Kanban board for a project.",
            "Identify the critical path.",
            "Write a scope statement.",
          ],
        },
        [
          Q(
            "Kanban columns typically are…",
            ["To do, Doing, Done", "Yes, No, Maybe", "Red, Green, Blue", "Mon, Tue, Wed"],
            0,
            "Visual workflow.",
          ),
          Q(
            "Critical path means…",
            [
              "Dependent tasks that set the earliest finish",
              "The most fun tasks",
              "Optional tasks",
              "The budget",
            ],
            0,
            "Schedule driver.",
          ),
          Q(
            "Scope creep is…",
            [
              "Extra work added without adjusting time/resources",
              "A bug",
              "A tool",
              "Finishing early",
            ],
            0,
            "Manage changes.",
          ),
        ],
        orderLab(
          "Order a simple project plan.",
          [
            "Define goal and scope",
            "Identify milestones",
            "Break milestones into tasks",
            "Assign owners and deadlines",
            "Identify dependencies and risks",
            "Track on a board and review weekly",
          ],
          "Plan from goal down to tasks.",
        ),
      ),
      L(
        "tm-teams",
        "Team time management and collaboration",
        9,
        "Team productivity depends on clear roles, shared calendars and good communication.",
        UL(
          "Shared goals and deadlines.",
          "Clear roles (RACI: Responsible, Accountable, Consulted, Informed).",
          "Shared calendar and task board.",
          "Short regular check-ins.",
          "Agreed response times for messages.",
          "Celebrate progress.",
        ),
        {
          about: [
            'RACI clarifies who does the work (R), who owns the result (A), who gives input (C) and who just needs updates (I). It prevents "I thought you were doing it".',
            "Async communication: write clear updates so teammates can read when available, reducing meetings.",
            "Fair workload: make tasks visible and rebalance when someone is overloaded.",
          ],
          steps: [
            "Agree goals and deadlines.",
            "Assign roles with RACI.",
            "Set up shared tools.",
            "Hold short check-ins.",
            "Review and celebrate.",
          ],
          example:
            "A startup team uses RACI for a product launch: developer (R) for the app, founder (A), marketer (C) for messaging, investors (I). Launch tasks no longer fall through the cracks.",
          mistakes: ["Unclear ownership.", "Too many meetings.", "Unequal invisible workloads."],
          practice: [
            "Make a RACI chart for a project.",
            "Set up a shared calendar.",
            "Run a 10-minute check-in.",
          ],
        },
        [
          Q(
            "In RACI, A stands for…",
            ["Accountable", "Available", "Assistant", "Always"],
            0,
            "Owner of result.",
          ),
          Q(
            "Async communication helps…",
            ["Reduce unnecessary meetings", "Increase confusion", "Stop work", "Nothing"],
            0,
            "Flexibility.",
          ),
          Q(
            '"I thought you were doing it" is prevented by…',
            ["Clear roles and owners", "More WhatsApp groups", "Longer meetings", "No plan"],
            0,
            "Ownership.",
          ),
        ],
        matchLab(
          "Assign the RACI role for a website project.",
          ["Responsible", "Accountable", "Consulted", "Informed"],
          [
            ["Developer building the pages", "Responsible"],
            ["Client who approves the final site", "Accountable"],
            ["Marketing expert giving advice on content", "Consulted"],
            ["Shop staff told when it goes live", "Informed"],
            ["Designer creating the layouts", "Responsible"],
            ["Accountant notified about hosting costs", "Informed"],
          ],
          "Does it / owns it / advises / is told.",
        ),
      ),
      L(
        "tm-delegation",
        "Delegation and asking for help",
        8,
        "You can't do everything yourself. Delegating well frees time for your most important work and develops others.",
        UL(
          "Delegate tasks others can do well enough.",
          "Explain the outcome, deadline and standards.",
          "Give needed resources and authority.",
          "Check in at agreed points (not micromanaging).",
          "Recognise good work.",
          "Ask for help early when stuck.",
        ),
        {
          about: [
            "Delegation formula: What (task and outcome), Why (purpose), When (deadline and check-ins), How well (quality standard), Resources.",
            "In student teams and family businesses, delegating also builds skills in others. Accept that their way may differ from yours if results meet the standard.",
            "Outsourcing small paid tasks (printing, delivery, design) can be cheaper than your time when you have high-value work.",
          ],
          steps: [
            "List tasks only you can do.",
            "Identify tasks to delegate.",
            "Brief clearly with outcome and deadline.",
            "Agree check-in points.",
            "Review and thank.",
          ],
          example:
            "A small shop owner delegates daily stock counts to an assistant with a checklist and reviews weekly. She gains 6 hours a week to find new suppliers.",
          mistakes: [
            "Vague delegation.",
            "Micromanaging.",
            "Doing everything yourself out of perfectionism.",
          ],
          practice: [
            "Delegate one task this week.",
            "Write a clear delegation brief.",
            "Ask for help on one stuck task.",
          ],
        },
        [
          Q(
            "A good delegation brief includes…",
            [
              "Outcome, deadline, standards and resources",
              'Only "do it"',
              "No deadline",
              "Complaints",
            ],
            0,
            "Clarity.",
          ),
          Q(
            "Micromanaging means…",
            [
              "Controlling every small step",
              "Giving clear goals",
              "Checking in at milestones",
              "Trusting people",
            ],
            0,
            "Avoid it.",
          ),
          Q(
            "When stuck on a task…",
            ["Ask for help early", "Wait until the deadline", "Hide it", "Quit"],
            0,
            "Saves time.",
          ),
        ],
        writeLab(
          "Write a delegation message (40–100 words) asking a teammate to prepare the results charts, with outcome, deadline, quality standard and a check-in.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            { type: "any", words: ["chart", "graph"], label: "States the task/outcome" },
            { type: "any", words: ["by ", "deadline", "before"], label: "Gives a deadline" },
            {
              type: "any",
              words: ["label", "units", "title", "format", "standard", "style"],
              label: "Quality standard",
            },
            {
              type: "any",
              words: ["check", "review", "share a draft", "look at"],
              label: "Agrees a check-in",
            },
          ],
          "What + why + when + how well + check-in.",
          {
            rows: 5,
            example:
              "Hi Juma, could you prepare the results charts for our report? We need 3 line charts of predicted vs actual power for each month, with axis titles, units (kW) and a legend, in the report style. Please share a first draft by Wednesday 6 pm so we can review together, and final versions by Friday. Thanks!",
          },
        ),
      ),
      L(
        "tm-tools",
        "Digital productivity tools",
        8,
        "Tools support your system; they don't replace it. Choose a few and use them well.",
        TABLE(
          ["Need", "Tools"],
          ["Tasks", "Google Tasks, Microsoft To Do, Todoist, SwiftTech Tasks"],
          ["Calendar", "Google Calendar, Outlook"],
          ["Notes", "Google Keep, OneNote, Notion, Obsidian"],
          ["Projects", "Trello, Notion, Asana"],
          ["Focus", "Forest, Digital Wellbeing, focus modes"],
          ["Automation", "Templates, email filters, AI assistants"],
        ),
        {
          about: [
            "Simple stack: one task list, one calendar, one notes app. More tools mean more places to check.",
            "Sync across phone and computer so tasks captured anywhere appear everywhere.",
            "AI assistants help plan schedules, break down tasks and draft messages, but you still decide priorities.",
          ],
          steps: [
            "Choose one tool per need.",
            "Install on phone and computer.",
            "Move existing tasks into it.",
            "Set reminders and recurring tasks.",
            "Review weekly.",
          ],
          example:
            "A freelancer used 6 apps and still missed deadlines. Switching to Google Calendar + Todoist + Keep with a weekly review fixes it.",
          mistakes: ["Too many apps.", "Tools without a routine.", "Not syncing devices."],
          practice: [
            "Choose your 3-tool stack.",
            "Set up recurring tasks.",
            "Use AI to break down a project into tasks.",
          ],
        },
        [
          Q(
            "Best productivity stack?",
            [
              "A few well-used tools",
              "Every app available",
              "No tools ever",
              "Only paper for everything forever",
            ],
            0,
            "Simplicity.",
          ),
          Q(
            "Syncing helps because…",
            [
              "Tasks are available on all devices",
              "It deletes tasks",
              "It slows phones",
              "No reason",
            ],
            0,
            "Capture anywhere.",
          ),
          Q(
            "AI assistants can…",
            [
              "Help break tasks down and plan",
              "Decide your life goals for you",
              "Replace sleep",
              "Do everything without review",
            ],
            0,
            "Support.",
          ),
        ],
        matchLab(
          "Match the need to a tool type.",
          ["Task list", "Calendar", "Notes"],
          [
            ["Remember to buy resistors", "Task list"],
            ["Lecture every Tuesday at 10 am", "Calendar"],
            ["Ideas from a brainstorming session", "Notes"],
            ["Submit assignment by Friday", "Task list"],
            ["Meeting with supervisor on 15 Dec", "Calendar"],
            ["Wi-Fi settings and lab procedure steps", "Notes"],
          ],
          "Actions, time-specific events, reference information.",
        ),
      ),
      L(
        "tm-review",
        "Weekly review and continuous improvement",
        8,
        "A weekly review keeps your system trustworthy and helps you improve each week.",
        UL(
          "Clear inboxes and notes into your task list.",
          "Review last week: done, not done, why.",
          "Check upcoming deadlines (2–4 weeks).",
          "Choose next week's priorities.",
          "Update goals and habits.",
          "Reflect: what worked, what to change.",
        ),
        {
          about: [
            "Without review, task lists become outdated and untrusted, and you stop using them. 30 minutes weekly keeps everything current.",
            "Reflection questions: What gave the most progress? What wasted time? What will I do differently?",
            "Small improvements compound: improving by a little each week leads to big changes over a semester.",
          ],
          steps: [
            "Block 30 minutes every Sunday or Friday.",
            "Clear all inboxes.",
            "Review completed and pending tasks.",
            "Look ahead at deadlines.",
            "Set next week's top 3 priorities.",
          ],
          example:
            "A student's weekly review shows she lost hours to unplanned errands. She batches them into one Saturday block and gains 4 study hours per week.",
          mistakes: [
            "Skipping reviews when busy.",
            "No reflection.",
            "Ignoring upcoming deadlines.",
          ],
          practice: [
            "Do your first weekly review.",
            "Answer 3 reflection questions.",
            "Set next week's top 3 priorities.",
          ],
        },
        [
          Q(
            "Weekly reviews keep your system…",
            ["Trustworthy and current", "Messy", "Secret", "Longer"],
            0,
            "Maintenance.",
          ),
          Q(
            "How far ahead should you check deadlines?",
            ["2–4 weeks", "1 hour", "Never", "5 years only"],
            0,
            "Prepare early.",
          ),
          Q(
            "Reflection asks…",
            ["What worked and what to change", "Who to blame", "Nothing", "Only grades"],
            0,
            "Improvement.",
          ),
        ],
        orderLab(
          "Order a weekly review.",
          [
            "Collect notes and messages into your task list",
            "Review what you completed",
            "Review what's pending and why",
            "Look at the next 2–4 weeks' deadlines",
            "Choose next week's top 3 priorities",
            "Reflect on one improvement",
          ],
          "Collect → review → look ahead → decide → improve.",
        ),
      ),
      L(
        "tm-capstone",
        "Capstone: your personal productivity system",
        10,
        "Bring everything together into a personal system you can use every day.",
        UL(
          "Goals: 3 SMART goals for the next 3 months.",
          "Capture: one task list.",
          "Prioritise: Eisenhower + 3 MITs daily.",
          "Plan: weekly and daily planning with time blocks.",
          "Focus: deep work sessions and distraction rules.",
          "Review: weekly review and habit tracking.",
        ),
        {
          about: [
            "Your system should fit your life: student, employee, freelancer or entrepreneur. Start with the minimum and add only what helps.",
            "Write your system down on one page so you can follow and improve it.",
            "Measure results after 4 weeks: deadlines met, focused hours, stress level, goal progress.",
          ],
          steps: [
            "Write 3 SMART goals.",
            "Choose your tools.",
            "Define daily and weekly routines.",
            "Set focus rules.",
            "Run the system for 4 weeks and review.",
          ],
          example:
            "A finalist's one-page system: goals (project, exams, job applications), Todoist + Google Calendar, Sunday review, 2 deep work blocks daily, phone in another room. After a month, she has met every deadline.",
          mistakes: ["Over-complicated systems.", "Not writing it down.", "Not measuring results."],
          practice: [
            "Write your one-page system.",
            "Run it for 4 weeks.",
            "Review and improve it.",
          ],
        },
        [
          Q(
            "A good personal system is…",
            [
              "Simple, written and reviewed",
              "Complex with many apps",
              "Kept in your head",
              "Changed daily",
            ],
            0,
            "Sustainable.",
          ),
          Q(
            "Measure your system's success by…",
            [
              "Deadlines met, focus hours, stress, goal progress",
              "Number of apps",
              "Hours awake",
              "Likes",
            ],
            0,
            "Results.",
          ),
          Q(
            "When to review your system?",
            ["After about 4 weeks and regularly", "Never", "Every hour", "Only at graduation"],
            0,
            "Improve.",
          ),
        ],
        writeLab(
          "Write your one-page productivity system summary (60–150 words) covering: goals, tools, daily routine, weekly review and focus rules.",
          [
            { type: "minWords", n: 60, label: "At least 60 words" },
            { type: "maxWords", n: 150, label: "No more than 150 words" },
            { type: "any", words: ["goal"], label: "Goals" },
            {
              type: "any",
              words: ["calendar", "todoist", "to do", "tasks", "notion", "keep", "notebook"],
              label: "Tools",
            },
            {
              type: "any",
              words: ["daily", "every day", "each morning", "each evening"],
              label: "Daily routine",
            },
            { type: "any", words: ["weekly", "sunday", "friday"], label: "Weekly review" },
            {
              type: "any",
              words: ["phone", "focus", "deep work", "notifications", "pomodoro"],
              label: "Focus rules",
            },
          ],
          "Goals → tools → daily → weekly → focus.",
          {
            rows: 8,
            example:
              "Goals: finish my final-year project by March, pass all exams with B+ or higher, and apply to 20 solar companies by April.\nTools: Google Calendar for time blocks, Google Tasks for all to-dos, Keep for notes.\nDaily: each evening I choose 3 MITs and block 2 deep work sessions; mornings start with the hardest task.\nWeekly: Sunday 30-minute review of tasks, deadlines and habits.\nFocus rules: phone in another room during deep work, notifications off, WhatsApp checked at 12 pm and 6 pm, Pomodoro for revision.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Revising weeks before exams is in which Eisenhower quadrant?",
      ["Important, not urgent", "Urgent and important", "Urgent, not important", "Neither"],
      0,
      "Q2.",
    ),
    Q(
      "Which goal is SMART?",
      [
        "Complete 25 Python lessons by 28 Feb, 45 min daily",
        "Get better at coding",
        "Study more",
        "Be productive",
      ],
      0,
      "Specific, measurable, time-bound.",
    ),
    Q(
      "You keep delaying a big report.",
      [
        "Break it into a tiny first step and start for 5 minutes",
        "Wait for motivation",
        "Do it the night before",
        "Ignore it",
      ],
      0,
      "Beat procrastination.",
    ),
    Q(
      "Your plan fills 100% of the day and always fails.",
      ["Plan about 60–70% and add buffers", "Plan 120%", "Stop planning", "Work through the night"],
      0,
      "Realistic plans.",
    ),
    Q(
      "A task estimated at 10 days; your history shows 1.4× overruns.",
      ["Plan about 14 days", "Plan 7 days", "Plan 10 days exactly", "Don't estimate"],
      0,
      "Use evidence.",
    ),
    Q(
      "Best place for your phone during deep work?",
      ["Another room or Do Not Disturb", "On the desk face up", "In your hand", "On loud"],
      0,
      "Remove distractions.",
    ),
    Q(
      "Classic Pomodoro cycle?",
      [
        "25 min work, 5 min break",
        "2 h work, no break",
        "5 min work, 25 min break",
        "1 h break, 5 min work",
      ],
      0,
      "Standard.",
    ),
    Q(
      "Group report due on day 30. Sensible internal deadline?",
      ["Around day 26", "Day 30", "Day 31", "No internal deadline"],
      0,
      "Time to review.",
    ),
    Q(
      "In a RACI chart, who owns the final result?",
      ["Accountable", "Responsible", "Consulted", "Informed"],
      0,
      "A = owner.",
    ),
    Q(
      "Overloaded with requests during exams.",
      ["Decline politely with an alternative", "Say yes to everything", "Ignore messages", "Lie"],
      0,
      "Boundaries.",
    ),
    Q(
      "Hard thinking tasks should be scheduled…",
      ["At your peak energy hours", "When most tired", "During meals", "Randomly"],
      0,
      "Energy management.",
    ),
    Q(
      "Why do a weekly review?",
      [
        "Keep your system current and improve",
        "To waste time",
        "To delete goals",
        "Only for managers",
      ],
      0,
      "Maintenance.",
    ),
  ],
};
