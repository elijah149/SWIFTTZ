import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "tm-why": M(
    "Time is the one resource everyone gets equally: 168 hours a week. Time management is really self-management: choosing what matters, planning, protecting focus and following through. Poor time management leads to stress, missed deadlines, rushed work and lost opportunities; good time management creates space for rest, relationships and growth, not just more work.",
    "A student who tracks a typical week discovers 20 hours on social media and only 6 hours of focused study. Shifting just one hour a day from scrolling to study transforms her results.",
    [
      ["Time audit", "Recording how you actually spend time"],
      ["Productivity", "Results achieved relative to time and effort"],
      ["Self-management", "Controlling your own actions and choices"],
    ],
    "Track your time for three days before changing anything. Data reveals surprises.",
  ),
  "tm-goals": M(
    "SMART goals are Specific, Measurable, Achievable, Relevant and Time-bound. They turn vague wishes into clear targets you can plan for. Break big goals into milestones and weekly actions; review progress regularly. Outcome goals (pass with a B+) are supported by process goals (study maths 1 hour daily), which you control directly.",
    "'Get fit' becomes 'Walk 30 minutes five days a week for the next eight weeks and track it on my phone.' Progress is now measurable and realistic.",
    [
      ["SMART", "Specific, Measurable, Achievable, Relevant, Time-bound"],
      ["Milestone", "Checkpoint towards a goal"],
      ["Process goal", "Goal about actions you control"],
    ],
    "Write goals down and place them where you see them daily. Visible goals are more likely to be achieved.",
  ),
  "tm-priorities": M(
    "The Eisenhower Matrix sorts tasks by urgency and importance into four quadrants: Do (urgent and important), Schedule (important, not urgent), Delegate (urgent, not important) and Eliminate (neither). Quadrant 2 activities (planning, learning, relationships, health) prevent future crises, yet are easily neglected because they are not urgent.",
    "A manager spends her day answering messages (urgent, not important). By blocking two hours each morning for strategic planning (important, not urgent), crises decrease within a month.",
    [
      ["Urgent", "Requires immediate attention"],
      ["Important", "Contributes to long-term goals and values"],
      ["Quadrant 2", "Important but not urgent tasks"],
    ],
    "Ask 'What happens if I don't do this?' If the answer is 'nothing important', consider eliminating it.",
  ),
  "tm-todo": M(
    "Effective task lists capture everything in one trusted place, use clear action verbs ('Email Juma the budget' instead of 'Budget'), break big tasks into next actions, include deadlines and priorities and are reviewed daily. A long list of 40 items is overwhelming; choose three most important tasks (MITs) for each day.",
    "A student converts 'Research project' into specific actions: find five sources, write outline, draft introduction. Starting becomes easier because the next step is clear.",
    [
      ["Next action", "The very next physical step to progress a task"],
      ["MIT", "Most important task of the day"],
      ["Capture", "Recording tasks so you don't rely on memory"],
    ],
    "If a task takes less than two minutes, do it immediately instead of writing it down.",
  ),
  "tm-planning": M(
    "Weekly planning sets priorities and schedules key tasks; daily planning chooses today's focus and adjusts to reality. A weekly session (e.g. Sunday evening) reviews goals, calendar commitments and deadlines. Daily planning (10 minutes each morning or the night before) selects MITs and time blocks. Plans should include buffers for the unexpected.",
    "A small business owner plans each week on Sunday: supplier orders, marketing posts, bookkeeping and family time. Weekdays become calmer because decisions are already made.",
    [
      ["Weekly plan", "Overview of priorities and schedule for the week"],
      ["Buffer", "Spare time for unexpected events"],
      ["Daily review", "Short check of plans and progress"],
    ],
    "Plan tomorrow before ending today. You start the morning with clarity.",
  ),
  "tm-time-blocking": M(
    "Time blocking assigns specific calendar slots to tasks, turning a to-do list into a realistic schedule. Group similar tasks (batching), protect focus blocks for deep work, schedule breaks and leave buffers. Colour-coding blocks by category (study, work, personal) shows balance at a glance. When plans change, move blocks rather than abandoning the schedule.",
    "A freelancer blocks 08:00–11:00 for client work, 11:30–12:00 for messages, 14:00–16:00 for marketing and admin. Her output doubles because she no longer switches tasks constantly.",
    [
      ["Time block", "Calendar slot reserved for a task"],
      ["Batching", "Doing similar tasks together"],
      ["Context switching", "Moving between different tasks, losing focus"],
    ],
    "Treat focus blocks like meetings with yourself: decline other requests during them.",
  ),
  "tm-estimating": M(
    "People usually underestimate how long tasks take (the planning fallacy). Improve estimates by breaking tasks into smaller steps, using past data from time tracking, adding buffers (e.g. 25–50%) and considering interruptions. Three-point estimation (optimistic, most likely, pessimistic) gives realistic expectations for uncertain tasks.",
    "A student estimates two hours for an assignment. Tracking shows similar tasks took five hours, so she starts two days earlier and finishes without stress.",
    [
      ["Planning fallacy", "Tendency to underestimate time needed"],
      ["Buffer", "Extra time added to estimates"],
      ["Three-point estimate", "Optimistic, likely and pessimistic times"],
    ],
    "Compare estimates with actual time for a month. Your future plans become far more accurate.",
  ),
  "tm-routines": M(
    "Routines automate good behaviour, reducing decision fatigue. Habits form through cue, routine and reward; tiny habits (two minutes) are easier to start and grow. Habit stacking links a new habit to an existing one ('After morning tea, I review my plan'). Consistency matters more than intensity, and missing once is fine if you return quickly.",
    "A student builds a routine: after dinner, phone in another room, one hour of revision. After three weeks, studying feels automatic rather than a daily struggle.",
    [
      ["Habit", "Behaviour performed automatically"],
      ["Habit stacking", "Attaching a new habit to an existing one"],
      ["Decision fatigue", "Reduced decision quality after many choices"],
    ],
    "Make good habits easy and bad habits hard: put books on your desk, uninstall distracting apps.",
  ),
  "tm-procrastination": M(
    "Procrastination is usually emotional avoidance: tasks feel boring, difficult, unclear or anxiety-inducing. Strategies include breaking tasks into tiny steps, the 5-minute rule (start for just five minutes), removing distractions, setting deadlines with accountability, rewarding progress and being kind to yourself rather than self-critical.",
    "A student avoids writing her report. Committing to just write the first paragraph in five minutes gets her started, and she writes for an hour.",
    [
      ["Procrastination", "Delaying tasks despite negative consequences"],
      ["5-minute rule", "Starting a task for only five minutes"],
      ["Accountability", "Being answerable to someone for progress"],
    ],
    "Make the first step ridiculously small: 'open the document' is enough to begin.",
  ),
  "tm-focus": M(
    "Deep work is focused, distraction-free effort on cognitively demanding tasks, producing high-quality results faster. Shallow work (emails, routine admin) is easier but less valuable. Protect deep work with scheduled blocks, a quiet environment, notifications off, a clear goal for each session and recovery breaks. Attention is like a muscle that strengthens with practice.",
    "A programmer schedules two 90-minute deep work sessions daily with Slack closed. He completes features in days that previously took weeks.",
    [
      ["Deep work", "Focused work on demanding tasks"],
      ["Shallow work", "Low-focus, routine tasks"],
      ["Flow", "State of complete absorption in a task"],
    ],
    "Start deep work sessions with a clear written objective: 'Finish the methodology section'.",
  ),
  "tm-pomodoro": M(
    "The Pomodoro Technique uses 25-minute focused work sessions followed by 5-minute breaks, with a longer 15–30 minute break after four sessions. Timers create urgency and make starting easier, while breaks prevent fatigue. Adjust intervals to your task (e.g. 50/10 for deep work). Track completed pomodoros to measure effort.",
    "During exam revision, a student completes eight pomodoros daily and knows exactly how much study she has done, rather than vaguely 'studying all day'.",
    [
      ["Pomodoro", "A focused work interval, usually 25 minutes"],
      ["Short break", "Brief rest between sessions"],
      ["Interruption log", "Note of distractions to handle later"],
    ],
    "During breaks, move and rest your eyes instead of checking social media.",
  ),
  "tm-energy": M(
    "Energy, not just hours, determines productivity. Physical energy (sleep, nutrition, exercise, hydration), emotional energy, mental focus and sense of purpose all matter. Schedule demanding tasks at your peak energy times (often mornings for many people) and routine tasks during low-energy periods. Regular breaks restore attention.",
    "A worker notices she is sharpest from 08:00 to 11:00 and sluggish after lunch. She moves report writing to mornings and meetings to afternoons, improving both.",
    [
      ["Chronotype", "Natural tendency to be alert at certain times"],
      ["Energy management", "Planning work around energy levels"],
      ["Recovery", "Rest that restores energy"],
    ],
    "Sleep is a productivity tool. Seven to nine hours improves focus more than any app.",
  ),
  "tm-distractions": M(
    "Smartphones and notifications fragment attention; returning to focus after an interruption can take many minutes. Manage distractions by turning off non-essential notifications, using focus modes, keeping the phone out of sight, closing unused tabs, scheduling specific times for messages and using website blockers if needed.",
    "A student moves her phone to another room during study blocks and checks messages only at breaks. Her revision time becomes far more effective.",
    [
      ["Notification", "Alert from an app or device"],
      ["Focus mode", "Setting that limits distractions"],
      ["Attention residue", "Lingering thoughts from a previous task"],
    ],
    "Check your phone's screen-time report weekly to see where attention goes.",
  ),
  "tm-8020": M(
    "The Pareto Principle (80/20 rule) suggests roughly 80% of results come from 20% of efforts. Identify and prioritise high-impact tasks. Parkinson's Law states that work expands to fill the time available; shorter, firm deadlines can increase efficiency. Combining both means focusing on key tasks and setting tight but realistic time limits.",
    "A shop owner finds 20% of products produce 80% of profit. She stocks more of those and reduces slow items, freeing cash and shelf space.",
    [
      ["Pareto Principle", "80/20 distribution of causes and effects"],
      ["Parkinson's Law", "Work expands to fill available time"],
      ["High-leverage task", "Task with outsized impact"],
    ],
    "Set your own deadline earlier than the official one to finish with time to review.",
  ),
  "tm-saying-no": M(
    "Every yes uses time that could go to priorities. Setting boundaries means deciding what you will and will not do and communicating it respectfully. Techniques include delaying the answer ('Let me check my schedule'), offering alternatives ('I can help next week'), saying no to the task but not the person and explaining priorities.",
    "A student often agrees to help friends with assignments and falls behind. She starts saying, 'I can help Saturday afternoon after my study time,' protecting her own progress.",
    [
      ["Boundary", "Limit protecting your time and energy"],
      ["Assertiveness", "Clear, respectful communication of needs"],
      ["Opportunity cost", "What you give up by choosing something else"],
    ],
    "A polite 'no' now is better than a late, poor-quality 'yes'.",
  ),
  "tm-stress": M(
    "Stress rises when demands exceed resources. Signs of overwhelm include poor sleep, irritability, procrastination and difficulty concentrating. Responses include writing everything down, prioritising, breaking tasks into steps, asking for help, exercise, rest, social support and realistic expectations. Persistent stress or anxiety should be discussed with a trusted person or professional.",
    "Facing five deadlines, a student lists all tasks, discusses an extension with one lecturer, plans her week and schedules short walks. Stress becomes manageable.",
    [
      ["Overwhelm", "Feeling unable to cope with demands"],
      ["Work-life balance", "Healthy balance between responsibilities and rest"],
      ["Brain dump", "Writing down all thoughts and tasks"],
    ],
    "When overwhelmed, do a brain dump on paper. Your mind relaxes once tasks are captured.",
  ),
  "tm-study": M(
    "Students balance classes, assignments, revision, part-time work, family and social life. Effective strategies: a semester planner with all deadlines, weekly study blocks per subject, active learning methods (practice questions, teaching others, flashcards), starting assignments early and regular review to avoid cramming. Group study works when it is focused.",
    "A first-year student enters all assignment deadlines into Google Calendar at the start of the semester. She starts each assignment two weeks before it is due and never stays up all night.",
    [
      ["Semester planner", "Overview of deadlines and exams"],
      ["Active recall", "Testing yourself to strengthen memory"],
      ["Spaced repetition", "Reviewing material at increasing intervals"],
    ],
    "Review lecture notes within 24 hours; it dramatically improves retention.",
  ),
  "tm-exams": M(
    "Exam preparation starts weeks ahead: list subjects and topics, assess strengths and weaknesses, create a revision timetable, prioritise weak and high-mark topics, practise past papers under timed conditions and schedule reviews. In the final days, focus on revision, sleep and health rather than learning entirely new material.",
    "A Form Six student plans eight weeks of revision with past papers every weekend. Timed practice improves her exam technique and confidence.",
    [
      ["Revision timetable", "Schedule allocating time to subjects"],
      ["Past paper", "Previous exam used for practice"],
      ["Exam technique", "Strategies for answering under time pressure"],
    ],
    "Practise past papers with a timer; time management during the exam is a skill too.",
  ),
  "tm-work": M(
    "Workplace productivity involves clear priorities aligned with organisational goals, effective meetings, efficient email handling, documentation, collaboration tools and communicating progress. Batch similar tasks, schedule focus time, clarify expectations with managers and track deliverables. Productivity means valuable results, not looking busy.",
    "An administrative officer processes emails three times a day instead of constantly, uses templates for common replies and finishes daily tasks an hour earlier.",
    [
      ["Deliverable", "Output expected from work"],
      ["Email batching", "Handling emails at set times"],
      ["Template", "Reusable format for common tasks"],
    ],
    "Clarify the 'definition of done' with your manager before starting a task.",
  ),
  "tm-projects": M(
    "Projects have goals, tasks, timelines, resources and stakeholders. Break projects into tasks using a work breakdown structure, estimate durations, identify dependencies, set milestones and track progress with tools like Gantt charts or Kanban boards. Regular check-ins catch delays early. Plan for risks and keep stakeholders informed.",
    "A student team planning a tech exhibition uses a Trello board with columns To Do, Doing and Done. Everyone sees progress and blocked tasks are spotted quickly.",
    [
      ["Work breakdown structure", "Project divided into smaller tasks"],
      ["Dependency", "Task that relies on another"],
      ["Kanban", "Visual board tracking task progress"],
    ],
    "Identify the critical path: tasks that, if delayed, delay the whole project.",
  ),
  "tm-teams": M(
    "Teams waste time through unclear roles, poor communication, too many meetings and duplicated work. Good practices: shared goals, defined responsibilities (who owns what), shared calendars and task boards, agreed communication channels, efficient meetings with agendas and respect for others' focus time. Clear agreements reduce friction.",
    "A project team agrees that urgent issues go by phone, updates go in a shared channel and meetings are limited to 30 minutes with an agenda. Productivity and morale improve.",
    [
      ["RACI", "Responsible, Accountable, Consulted, Informed roles"],
      ["Shared calendar", "Calendar visible to team members"],
      ["Collaboration tool", "Software for teamwork, e.g. Trello, Slack"],
    ],
    "Agree response-time expectations for each channel so nobody feels pressured to reply instantly.",
  ),
  "tm-delegation": M(
    "Delegation assigns tasks to others with clear outcomes, deadlines, authority and support. It frees time for high-value work and develops others' skills. Choose the right person, explain the why, agree check-in points and avoid micromanaging. Asking for help is also a skill; it shows good judgement, not weakness.",
    "A shop owner delegates daily stock counts to an assistant with a checklist and weekly review. She gains five hours per week for supplier negotiations.",
    [
      ["Delegation", "Assigning responsibility for tasks"],
      ["Micromanagement", "Excessive control over others' work"],
      ["Check-in", "Scheduled progress review"],
    ],
    "Delegate outcomes, not just steps: 'Ensure shelves are stocked by 8:00' rather than 'Move boxes'.",
  ),
  "tm-tools": M(
    "Digital tools support planning and focus: calendars (Google Calendar, Outlook), task managers (Todoist, Microsoft To Do, Google Tasks), notes (Notion, OneNote, Keep), project boards (Trello, Asana), timers (Pomodoro apps) and focus tools (Forest, Focus mode). The best system is simple, synced across devices and used consistently. Too many tools create confusion.",
    "A student uses only Google Calendar for time blocks and Google Tasks for to-dos, synced between phone and laptop. Simplicity keeps her consistent.",
    [
      ["Sync", "Keeping data updated across devices"],
      ["Reminder", "Alert for a task or event"],
      ["Productivity system", "Combination of tools and habits"],
    ],
    "Choose one calendar and one task list. A single trusted system beats five half-used apps.",
  ),
  "tm-review": M(
    "A weekly review closes loops and improves your system: clear inboxes and notes, review completed and pending tasks, check goals and upcoming deadlines, reflect on what worked and what did not, and plan the next week. Continuous improvement means small adjustments each week, compounding into big gains over months.",
    "Every Friday afternoon, an employee spends 30 minutes reviewing her week. She notices meetings take too much time and proposes shorter ones, freeing several hours.",
    [
      ["Weekly review", "Regular reflection and planning session"],
      ["Continuous improvement", "Ongoing small improvements"],
      ["Reflection", "Thinking about experiences to learn from them"],
    ],
    "Ask three questions each week: What went well? What didn't? What will I change?",
  ),
  "tm-capstone": M(
    "A personal productivity system integrates goals, priorities, planning, tools, routines and reviews into a workflow you trust. Document it: where tasks are captured, how you plan weekly and daily, how you protect focus, how you manage energy and when you review. Test it for several weeks and refine based on results.",
    "A student documents her system: SMART semester goals, weekly Sunday planning, daily MITs, time blocks in Google Calendar, phone-free study and Friday reviews. Her grades and wellbeing improve together.",
    [
      ["Workflow", "Sequence of steps for getting work done"],
      ["System", "Integrated set of tools and habits"],
      ["Iteration", "Improving through repeated cycles"],
    ],
    "Keep your system simple enough to follow on busy, stressful weeks.",
  ),
};
