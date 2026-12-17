-- ============================================================================
-- SwiftTech Tz — bilingual content (Kiswahili + English)
--   Base columns hold Kiswahili; *_en columns hold English.
--   Course categories and student teams get Kiswahili names (English is in the
--   website's translation dictionary).
-- Idempotent: rows are only filled while their English fields are still empty,
-- so admin edits are never overwritten.
-- ============================================================================

alter table public.courses add column if not exists title_en text;
alter table public.courses add column if not exists summary_en text;
alter table public.courses add column if not exists description_en text;
alter table public.courses add column if not exists duration_en text;
alter table public.courses add column if not exists skills_en jsonb not null default '[]'::jsonb;
alter table public.courses add column if not exists topics_en jsonb not null default '[]'::jsonb;
alter table public.courses add column if not exists exercises_en jsonb not null default '[]'::jsonb;

alter table public.services add column if not exists title_en text;
alter table public.services add column if not exists summary_en text;
alter table public.services add column if not exists description_en text;
alter table public.services add column if not exists offerings_en jsonb not null default '[]'::jsonb;

-- Courses
update public.courses set
  title = case when title = 'Microsoft Excel for Beginners' then 'Microsoft Excel kwa Wanaoanza' else title end,
  title_en = 'Microsoft Excel for Beginners', summary_en = 'Learn to use Excel to organise data, do calculations and build simple reports.', description_en = 'Learn to use Excel to organise data, do calculations and build simple reports. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '10 hours · 2 weeks',
  skills_en = '["Organising data in tables", "Using basic formulas", "Creating charts", "Printing clean reports"]'::jsonb, topics_en = '["The Excel interface and workbooks", "Entering and formatting data", "SUM, AVERAGE, COUNT, IF", "Sort and Filter", "Charts and printing"]'::jsonb, exercises_en = '["Build a monthly budget", "Sales record for a small shop", "Spending chart"]'::jsonb
where slug = 'microsoft-excel-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'Microsoft Word & Document Formatting' then 'Microsoft Word na Upangaji wa Nyaraka' else title end,
  title_en = 'Microsoft Word & Document Formatting', summary_en = 'Write and format professional documents — letters, reports and CVs — in Microsoft Word.', description_en = 'Write and format professional documents — letters, reports and CVs — in Microsoft Word. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Professional text formatting", "Using Styles and Headings", "Adding tables and images", "Automatic table of contents"]'::jsonb, topics_en = '["The Word interface", "Fonts, paragraphs and spacing", "Styles and headings", "Tables, images and page numbers", "Table of contents and printing"]'::jsonb, exercises_en = '["Write a formal letter", "Format a 5-page report", "Create a CV in Word"]'::jsonb
where slug = 'microsoft-word-document-formatting' and title_en is null;
update public.courses set
  title = case when title = 'PowerPoint Presentation Skills' then 'Ujuzi wa Mawasilisho kwa PowerPoint' else title end,
  title_en = 'PowerPoint Presentation Skills', summary_en = 'Create clean presentations and present confidently in class or at work.', description_en = 'Create clean presentations and present confidently in class or at work. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Structuring slides logically", "Using images and charts", "Animations in moderation", "Presenting with confidence"]'::jsonb, topics_en = '["What makes a good presentation", "Layouts, themes and fonts", "Images, icons and charts", "Transitions and animations", "Presentation techniques"]'::jsonb, exercises_en = '["Class project presentation", "8-slide business pitch", "Present for 5 minutes"]'::jsonb
where slug = 'powerpoint-presentation-skills' and title_en is null;
update public.courses set
  title = case when title = 'Google Workspace Essentials' then 'Misingi ya Google Workspace' else title end,
  title_en = 'Google Workspace Essentials', summary_en = 'Use Gmail, Google Drive, Docs, Sheets and Forms to work and collaborate online.', description_en = 'Use Gmail, Google Drive, Docs, Sheets and Forms to work and collaborate online. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Storing and sharing files", "Collaborating in Docs/Sheets", "Building Google Forms", "Organising email"]'::jsonb, topics_en = '["Gmail and labels", "Google Drive and sharing", "Docs and Sheets together", "Google Forms and responses", "Calendar and Meet"]'::jsonb, exercises_en = '["Event registration form", "Shared team folder", "Group schedule in Calendar"]'::jsonb
where slug = 'google-workspace-essentials' and title_en is null;
update public.courses set
  title = case when title = 'PDF & Digital Document Management' then 'PDF na Usimamizi wa Nyaraka za Kidijitali' else title end,
  title_en = 'PDF & Digital Document Management', summary_en = 'Create, merge, sign and organise PDF documents and digital files safely.', description_en = 'Create, merge, sign and organise PDF documents and digital files safely. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Converting files to PDF", "Merging and splitting PDFs", "Signing documents digitally", "Organising files and backups"]'::jsonb, topics_en = '["File types and PDF", "Merging, splitting and compressing PDFs", "Scanning with your phone", "Digital signatures", "Folder structure and backup"]'::jsonb, exercises_en = '["Scan and merge your certificates", "Sign a form on your phone", "Organise your document folders"]'::jsonb
where slug = 'pdf-digital-document-management' and title_en is null;
update public.courses set
  title = case when title = 'Canva for Beginners' then 'Canva kwa Wanaoanza' else title end,
  title_en = 'Canva for Beginners', summary_en = 'Design posters, flyers and social media posts in Canva with no prior experience.', description_en = 'Design posters, flyers and social media posts in Canva with no prior experience. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Using Canva templates", "Arranging text and colour", "A simple brand kit", "Exporting for different uses"]'::jsonb, topics_en = '["The Canva interface", "Templates and layouts", "Fonts, colours and images", "Brand kit", "Export: print and social media"]'::jsonb, exercises_en = '["Event poster", "3 Instagram posts", "Business card"]'::jsonb
where slug = 'canva-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'Graphic Design Fundamentals' then 'Misingi ya Ubunifu wa Michoro (Graphic Design)' else title end,
  title_en = 'Graphic Design Fundamentals', summary_en = 'Understand the principles of design: colour, typography, layout and brand identity.', description_en = 'Understand the principles of design: colour, typography, layout and brand identity. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '10 hours · 2 weeks',
  skills_en = '["Layout principles", "Colour theory", "Typography", "Branding basics"]'::jsonb, topics_en = '["Design principles", "Colour and emotion", "Typography and hierarchy", "Grids and alignment", "Logos and brand identity"]'::jsonb, exercises_en = '["Design a simple logo", "Flyer with clear hierarchy", "A mini brand guide"]'::jsonb
where slug = 'graphic-design-fundamentals' and title_en is null;
update public.courses set
  title = case when title = 'Video Editing with CapCut' then 'Uhariri wa Video kwa CapCut' else title end,
  title_en = 'Video Editing with CapCut', summary_en = 'Edit engaging videos on your phone or computer using CapCut.', description_en = 'Edit engaging videos on your phone or computer using CapCut. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Cutting and arranging clips", "Adding music and sound", "Text and subtitles", "Exporting for TikTok/YouTube"]'::jsonb, topics_en = '["The CapCut interface", "Cutting, trimming and transitions", "Music, voiceover and audio", "Text, captions and effects", "Export and video quality"]'::jsonb, exercises_en = '["A 30-second short video", "Product advert", "Video with subtitles"]'::jsonb
where slug = 'video-editing-with-capcut' and title_en is null;
update public.courses set
  title = case when title = 'Smartphone Photography' then 'Upigaji Picha kwa Simu Janja' else title end,
  title_en = 'Smartphone Photography', summary_en = 'Take better photos with your phone: light, composition and editing.', description_en = 'Take better photos with your phone: light, composition and editing. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Using light well", "Composition and angles", "Product photography", "Editing photos on your phone"]'::jsonb, topics_en = '["Phone camera and settings", "Natural and indoor light", "Rule of thirds and angles", "Product and people photos", "Editing with Snapseed/Lightroom"]'::jsonb, exercises_en = '["5 product photos", "Portrait with window light", "Before-and-after edit"]'::jsonb
where slug = 'smartphone-photography' and title_en is null;
update public.courses set
  title = case when title = 'Digital Marketing Basics' then 'Misingi ya Masoko ya Kidijitali' else title end,
  title_en = 'Digital Marketing Basics', summary_en = 'Learn to promote a business online and reach the right customers.', description_en = 'Learn to promote a business online and reach the right customers. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Understanding your customer", "A digital marketing plan", "Basic paid ads", "Measuring results"]'::jsonb, topics_en = '["Digital marketing basics", "Customer persona", "Content marketing", "Facebook/Instagram ads", "Measuring and improving"]'::jsonb, exercises_en = '["Your customer persona", "1-month marketing plan", "A test advert"]'::jsonb
where slug = 'digital-marketing-basics' and title_en is null;
update public.courses set
  title = case when title = 'Social Media Management' then 'Usimamizi wa Mitandao ya Kijamii' else title end,
  title_en = 'Social Media Management', summary_en = 'Manage business social media pages with a plan and creativity.', description_en = 'Manage business social media pages with a plan and creativity. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Content calendar", "Writing engaging captions", "Responding to customers professionally", "Reading insights"]'::jsonb, topics_en = '["Choosing the right platforms", "Content pillars and calendar", "Captions, hashtags and timing", "Online customer service", "Insights and growth"]'::jsonb, exercises_en = '["2-week post calendar", "10 product captions", "Insights report"]'::jsonb
where slug = 'social-media-management' and title_en is null;
update public.courses set
  title = case when title = 'Basic Bookkeeping with Excel' then 'Uhasibu wa Msingi kwa Excel' else title end,
  title_en = 'Basic Bookkeeping with Excel', summary_en = 'Keep income and expense records for a small business using Excel.', description_en = 'Keep income and expense records for a small business using Excel. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Recording income and expenses", "Tracking profit", "Simple stock records", "Monthly report"]'::jsonb, topics_en = '["Bookkeeping basics for small businesses", "Cash book in Excel", "Stock and sales", "Profit and loss", "Reports and charts"]'::jsonb, exercises_en = '["Monthly cash book", "Shop stock record", "Profit report"]'::jsonb
where slug = 'basic-bookkeeping-with-excel' and title_en is null;
update public.courses set
  title = case when title = 'Introduction to Freelancing' then 'Utangulizi wa Kazi Huria Mtandaoni (Freelancing)' else title end,
  title_en = 'Introduction to Freelancing', summary_en = 'Start earning online with the skills you have: profile, portfolio and clients.', description_en = 'Start earning online with the skills you have: profile, portfolio and clients. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Choosing a service to sell", "Profile and portfolio", "Writing proposals", "Pricing and payments"]'::jsonb, topics_en = '["What freelancing is", "Platforms: Upwork, Fiverr and others", "Portfolio and profile", "Proposals and communication", "Payments and safety"]'::jsonb, exercises_en = '["Write your profile", "A 3-piece portfolio", "A practice proposal"]'::jsonb
where slug = 'introduction-to-freelancing' and title_en is null;
update public.courses set
  title = case when title = 'Basic Computer Skills' then 'Ujuzi wa Msingi wa Kompyuta' else title end,
  title_en = 'Basic Computer Skills', summary_en = 'Use a computer with confidence: files, internet, email and basic safety.', description_en = 'Use a computer with confidence: files, internet, email and basic safety. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Using Windows/Ubuntu", "Organising files and folders", "Using the internet and email", "Caring for a computer"]'::jsonb, topics_en = '["Parts of a computer", "Desktop, files and folders", "Typing on a keyboard", "Internet, browser and email", "Safety and maintenance"]'::jsonb, exercises_en = '["Organise your folders", "Send an email with an attachment", "Find information online"]'::jsonb
where slug = 'basic-computer-skills' and title_en is null;
update public.courses set
  title = case when title = 'AI Tools for Everyday Productivity' then 'Zana za AI kwa Kazi za Kila Siku' else title end,
  title_en = 'AI Tools for Everyday Productivity', summary_en = 'Use AI tools to write, research, plan work and learn faster.', description_en = 'Use AI tools to write, research, plan work and learn faster. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Writing good prompts", "AI for writing and summaries", "AI for study and research", "Using AI safely"]'::jsonb, topics_en = '["What AI is and how it works", "Basic prompting", "Writing, translation and summaries", "Planning tasks and ideas", "Integrity and data safety"]'::jsonb, exercises_en = '["Summarise an article", "Weekly plan with AI help", "A work email"]'::jsonb
where slug = 'ai-tools-for-everyday-productivity' and title_en is null;
update public.courses set
  title = case when title = 'Python Programming for Beginners' then 'Programming ya Python kwa Wanaoanza' else title end,
  title_en = 'Python Programming for Beginners', summary_en = 'Learn programming with Python from zero to writing small programs.', description_en = 'Learn programming with Python from zero to writing small programs. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '16 hours · 4 weeks',
  skills_en = '["Thinking like a programmer", "Variables, loops and functions", "Working with files", "Small practical programs"]'::jsonb, topics_en = '["Installing Python", "Variables and data types", "Conditions and loops", "Functions and lists", "Files and a mini project"]'::jsonb, exercises_en = '["A simple calculator", "Number-guessing game", "A CSV-reading program"]'::jsonb
where slug = 'python-programming-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'Internet & Cybersecurity Awareness' then 'Uelewa wa Intaneti na Usalama Mtandaoni' else title end,
  title_en = 'Internet & Cybersecurity Awareness', summary_en = 'Protect yourself online: strong passwords, online scams and phone security.', description_en = 'Protect yourself online: strong passwords, online scams and phone security. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Recognising phishing scams", "Strong passwords and 2FA", "Phone and M-Pesa security", "Online privacy"]'::jsonb, topics_en = '["Common online threats", "Phishing and SMS scams", "Passwords and 2FA", "Phone and social media safety", "Backup and privacy"]'::jsonb, exercises_en = '["Review your passwords", "Turn on 2FA", "Spot a scam message"]'::jsonb
where slug = 'internet-cybersecurity-awareness' and title_en is null;
update public.courses set
  title = case when title = 'Effective Communication Skills' then 'Ujuzi wa Mawasiliano Bora' else title end,
  title_en = 'Effective Communication Skills', summary_en = 'Communicate clearly and confidently in writing, conversation and in front of people.', description_en = 'Communicate clearly and confidently in writing, conversation and in front of people. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Active listening", "Writing clearly", "Public speaking", "Workplace communication"]'::jsonb, topics_en = '["Communication basics", "Listening and asking questions", "Professional writing", "Public speaking", "Team communication"]'::jsonb, exercises_en = '["A 2-minute speech", "A work email", "Interview practice"]'::jsonb
where slug = 'effective-communication-skills' and title_en is null;
update public.courses set
  title = case when title = 'CV Writing & Job Application Skills' then 'Uandishi wa CV na Ujuzi wa Kuomba Kazi' else title end,
  title_en = 'CV Writing & Job Application Skills', summary_en = 'Write a CV and cover letter that stand out, and prepare for interviews.', description_en = 'Write a CV and cover letter that stand out, and prepare for interviews. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["A professional CV", "Cover letter", "LinkedIn profile", "Interview preparation"]'::jsonb, topics_en = '["What a good CV looks like", "Writing experience and skills", "Cover letter", "LinkedIn and job search", "Interview questions"]'::jsonb, exercises_en = '["Write your CV", "Cover letter for a real job", "Interview practice"]'::jsonb
where slug = 'cv-writing-job-application-skills' and title_en is null;
update public.courses set
  title = case when title = 'Time Management & Productivity' then 'Usimamizi wa Muda na Ufanisi' else title end,
  title_en = 'Time Management & Productivity', summary_en = 'Manage your time well for studies, work and personal life.', description_en = 'Manage your time well for studies, work and personal life. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Setting SMART goals", "Prioritising", "Beating procrastination", "Planning tools"]'::jsonb, topics_en = '["SMART goals", "Priority matrix", "The Pomodoro technique", "Planning your week", "Digital tools"]'::jsonb, exercises_en = '["Monthly goals", "Weekly schedule", "7-day challenge"]'::jsonb
where slug = 'time-management-productivity' and title_en is null;
update public.courses set
  title = case when title = 'Introduction to Electronics' then 'Utangulizi wa Elektroniki' else title end,
  title_en = 'Introduction to Electronics', summary_en = 'Understand voltage, current, resistance and the basic electronic components.', description_en = 'Understand voltage, current, resistance and the basic electronic components. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '10 hours · 2 weeks',
  skills_en = '["Understanding Ohm''s law", "Identifying basic components", "Reading simple circuits", "Electronics safety"]'::jsonb, topics_en = '["Voltage, current and resistance", "Ohm''s law and power", "Resistors, capacitors, diodes, LEDs", "Series and parallel circuits", "Lab safety"]'::jsonb, exercises_en = '["Ohm''s law calculations", "Light an LED with the right resistor", "Compare series and parallel"]'::jsonb
where slug = 'introduction-to-electronics' and title_en is null;
update public.courses set
  title = case when title = 'Using a Digital Multimeter' then 'Kutumia Digital Multimeter' else title end,
  title_en = 'Using a Digital Multimeter', summary_en = 'Measure voltage, current, resistance and continuity accurately and safely.', description_en = 'Measure voltage, current, resistance and continuity accurately and safely. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 2 days',
  skills_en = '["Choosing the right range", "Measuring voltage and current", "Measuring resistance and continuity", "Using a multimeter safely"]'::jsonb, topics_en = '["Parts of a multimeter", "Measuring DC/AC voltage", "Measuring current safely", "Resistance, continuity and diode test", "Common mistakes"]'::jsonb, exercises_en = '["Measure batteries and adapters", "Measure 5 resistors", "Find a broken wire"]'::jsonb
where slug = 'using-a-digital-multimeter' and title_en is null;
update public.courses set
  title = case when title = 'Breadboard & Basic Circuit Building' then 'Breadboard na Ujenzi wa Saketi za Msingi' else title end,
  title_en = 'Breadboard & Basic Circuit Building', summary_en = 'Build your first circuits on a breadboard without soldering.', description_en = 'Build your first circuits on a breadboard without soldering. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Understanding breadboard layout", "Building circuits from a diagram", "Neat wiring", "Testing and fixing circuits"]'::jsonb, topics_en = '["Breadboard layout", "Power rails and jumper wires", "LED and switch circuits", "Potentiometer and buzzer", "Finding mistakes"]'::jsonb, exercises_en = '["LED and switch", "Potentiometer dimmer", "Blinking lights circuit"]'::jsonb
where slug = 'breadboard-basic-circuit-building' and title_en is null;
update public.courses set
  title = case when title = 'Basic Electronics Soldering' then 'Soldering ya Msingi ya Elektroniki' else title end,
  title_en = 'Basic Electronics Soldering', summary_en = 'Learn clean, safe soldering of through-hole components and wires.', description_en = 'Learn clean, safe soldering of through-hole components and wires. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Using a soldering iron safely", "Clean, strong joints", "Desoldering", "Joining wires and headers"]'::jsonb, topics_en = '["Soldering tools", "Safety and fumes", "Good joint technique", "Through-hole components", "Desoldering and rework"]'::jsonb, exercises_en = '["Solder resistors on perfboard", "Join two wires", "Solder headers on a module"]'::jsonb
where slug = 'basic-electronics-soldering' and title_en is null;
update public.courses set
  title = case when title = 'Electronic Components Identification & Testing' then 'Kutambua na Kupima Vipengele vya Elektroniki' else title end,
  title_en = 'Electronic Components Identification & Testing', summary_en = 'Identify and test electronic components to know whether they are good.', description_en = 'Identify and test electronic components to know whether they are good. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Reading resistor colour codes", "Identifying capacitors and their values", "Testing diodes and transistors", "Reading datasheets"]'::jsonb, topics_en = '["Resistors and colour codes", "Capacitors and markings", "Diodes, LEDs and transistors", "ICs and packages", "Testing with a multimeter"]'::jsonb, exercises_en = '["Identify 10 resistors", "Test diodes and LEDs", "Find a faulty transistor"]'::jsonb
where slug = 'electronic-components-identification-testing' and title_en is null;
update public.courses set
  title = case when title = 'Basic Electronics Troubleshooting' then 'Utatuzi wa Hitilafu za Elektroniki' else title end,
  title_en = 'Basic Electronics Troubleshooting', summary_en = 'Find and fix faults in electronic circuits and devices step by step.', description_en = 'Find and fix faults in electronic circuits and devices step by step. It suits learners who know the basics and want to grow their skills through practical exercises.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["A step-by-step method", "Using measurements to find faults", "Spotting damaged components", "Writing a repair report"]'::jsonb, topics_en = '["The troubleshooting process", "Checking the power supply", "Signal tracing", "Common faults", "Safety and records"]'::jsonb, exercises_en = '["Fix a faulty circuit", "Inspect a broken adapter", "Repair report"]'::jsonb
where slug = 'basic-electronics-troubleshooting' and title_en is null;
update public.courses set
  title = case when title = 'Arduino for Beginners' then 'Arduino kwa Wanaoanza' else title end,
  title_en = 'Arduino for Beginners', summary_en = 'Program an Arduino to control LEDs, sensors and motors in your first projects.', description_en = 'Program an Arduino to control LEDs, sensors and motors in your first projects. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '12 hours · 3 weeks',
  skills_en = '["Using the Arduino IDE", "Digital and analog I/O", "Reading sensors", "Building a complete project"]'::jsonb, topics_en = '["Arduino Uno and the IDE", "Digital output and input", "Analog input and PWM", "Serial monitor", "Mini project"]'::jsonb, exercises_en = '["Traffic lights", "Temperature meter", "Door alarm"]'::jsonb
where slug = 'arduino-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'ESP32 for Beginners' then 'ESP32 kwa Wanaoanza' else title end,
  title_en = 'ESP32 for Beginners', summary_en = 'Use the ESP32 with Wi-Fi and Bluetooth to build modern devices.', description_en = 'Use the ESP32 with Wi-Fi and Bluetooth to build modern devices. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '12 hours · 3 weeks',
  skills_en = '["Setting up ESP32 in the Arduino IDE", "Wi-Fi and a web server", "Basic Bluetooth", "Showing sensor data online"]'::jsonb, topics_en = '["ESP32 and its pins", "Wi-Fi station and access point", "A small web server", "Bluetooth", "Power saving"]'::jsonb, exercises_en = '["Control an LED from your phone", "Temperature page over Wi-Fi", "Bluetooth switch"]'::jsonb
where slug = 'esp32-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'Sensors & Actuators Basics' then 'Misingi ya Sensa na Actuators' else title end,
  title_en = 'Sensors & Actuators Basics', summary_en = 'Understand the sensors and actuators used in automation projects.', description_en = 'Understand the sensors and actuators used in automation projects. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Choosing the right sensor", "Reading sensor data", "Controlling motors and relays", "Wiring safely"]'::jsonb, topics_en = '["Types of sensors", "Ultrasonic, PIR, DHT and LDR", "Motors, servos and relays", "Drivers and power", "Automation project"]'::jsonb, exercises_en = '["Distance meter", "Motion-activated light (PIR)", "Temperature-controlled fan"]'::jsonb
where slug = 'sensors-actuators-basics' and title_en is null;
update public.courses set
  title = case when title = 'Introduction to IoT' then 'Utangulizi wa IoT' else title end,
  title_en = 'Introduction to IoT', summary_en = 'Connect devices to the internet, send data to the cloud and control them from your phone.', description_en = 'Connect devices to the internet, send data to the cloud and control them from your phone. It suits learners who know the basics and want to grow their skills through practical exercises.',
  duration_en = '10 hours · 2 weeks',
  skills_en = '["Understanding IoT systems", "Sending data to the cloud", "Dashboards", "IoT device security"]'::jsonb, topics_en = '["What IoT is", "MQTT and HTTP", "Cloud platforms (ThingSpeak, Blynk)", "Dashboards and alerts", "IoT security"]'::jsonb, exercises_en = '["Weather station", "Sensor dashboard", "Phone notifications"]'::jsonb
where slug = 'introduction-to-iot' and title_en is null;
update public.courses set
  title = case when title = 'Proteus for Beginners' then 'Proteus kwa Wanaoanza' else title end,
  title_en = 'Proteus for Beginners', summary_en = 'Draw and test circuits and microcontrollers in Proteus before building them.', description_en = 'Draw and test circuits and microcontrollers in Proteus before building them. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Drawing schematics", "Simulating circuits", "Simulating Arduino", "Using virtual instruments"]'::jsonb, topics_en = '["The Proteus interface", "Placing components and wiring", "Analog simulation", "Arduino in Proteus", "Virtual oscilloscope and meters"]'::jsonb, exercises_en = '["Simulate an LED circuit", "Arduino and LCD in Proteus", "Measure a signal with a virtual scope"]'::jsonb
where slug = 'proteus-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'LTspice for Beginners' then 'LTspice kwa Wanaoanza' else title end,
  title_en = 'LTspice for Beginners', summary_en = 'Analyse analog circuits with LTspice simulation.', description_en = 'Analyse analog circuits with LTspice simulation. It suits learners who know the basics and want to grow their skills through practical exercises.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Drawing circuits in LTspice", "Transient and AC analysis", "Reading waveforms", "Comparing theory with simulation"]'::jsonb, topics_en = '["The LTspice interface", "DC operating point", "Transient analysis", "AC analysis and filters", "Reading results"]'::jsonb, exercises_en = '["RC filter", "Voltage divider under load", "Diode rectifier"]'::jsonb
where slug = 'ltspice-for-beginners' and title_en is null;
update public.courses set
  title = case when title = 'Introduction to PCB Design' then 'Utangulizi wa Usanifu wa PCB' else title end,
  title_en = 'Introduction to PCB Design', summary_en = 'From schematic to PCB: design your first board ready for manufacturing.', description_en = 'From schematic to PCB: design your first board ready for manufacturing. It suits learners who know the basics and want to grow their skills through practical exercises.',
  duration_en = '12 hours · 3 weeks',
  skills_en = '["Schematic capture", "PCB layout and routing", "Design rules", "Preparing Gerber files"]'::jsonb, topics_en = '["The PCB process", "Schematic in KiCad/EasyEDA", "Footprints and layout", "Routing and DRC", "Gerbers and ordering"]'::jsonb, exercises_en = '["LED blinker PCB", "A small sensor board", "Prepare manufacturing files"]'::jsonb
where slug = 'introduction-to-pcb-design' and title_en is null;
update public.courses set
  title = case when title = 'Reading Electronic Circuit Diagrams' then 'Kusoma Michoro ya Saketi za Elektroniki' else title end,
  title_en = 'Reading Electronic Circuit Diagrams', summary_en = 'Read and understand circuit diagrams, symbols and datasheets with ease.', description_en = 'Read and understand circuit diagrams, symbols and datasheets with ease. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Recognising circuit symbols", "Following a circuit''s flow", "Reading datasheets", "From diagram to breadboard"]'::jsonb, topics_en = '["Common symbols", "Power and ground", "Following the signal", "Circuit blocks", "Datasheets"]'::jsonb, exercises_en = '["Identify 20 symbols", "Explain a power-supply circuit", "Build a circuit from a diagram"]'::jsonb
where slug = 'reading-electronic-circuit-diagrams' and title_en is null;
update public.courses set
  title = case when title = 'DC Power Supply Basics' then 'Misingi ya DC Power Supply' else title end,
  title_en = 'DC Power Supply Basics', summary_en = 'Understand how power supplies turn AC into DC and how to choose the right one.', description_en = 'Understand how power supplies turn AC into DC and how to choose the right one. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["Transformers and rectifiers", "Voltage regulators", "Choosing the right adapter", "Power safety"]'::jsonb, topics_en = '["AC and DC", "Transformer and rectifier", "Filters and regulators (7805, LM317)", "Buck/boost converters", "Choosing and testing a power supply"]'::jsonb, exercises_en = '["Build a 5V regulator", "Measure ripple", "Choose an adapter for a project"]'::jsonb
where slug = 'dc-power-supply-basics' and title_en is null;
update public.courses set
  title = case when title = 'Solar Energy Fundamentals' then 'Misingi ya Nishati ya Jua' else title end,
  title_en = 'Solar Energy Fundamentals', summary_en = 'Solar system basics: panels, charge controllers, batteries and inverters.', description_en = 'Solar system basics: panels, charge controllers, batteries and inverters. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Parts of a solar system", "Estimating energy needs", "Choosing panels and batteries", "Installation safety"]'::jsonb, topics_en = '["How panels work", "Charge controllers (PWM/MPPT)", "Batteries and inverters", "Load estimation", "Installation and maintenance"]'::jsonb, exercises_en = '["Estimate a home''s needs", "Choose parts for a small system", "Solar system diagram"]'::jsonb
where slug = 'solar-energy-fundamentals' and title_en is null;
update public.courses set
  title = case when title = 'Batteries & Charging Basics' then 'Misingi ya Betri na Kuchaji' else title end,
  title_en = 'Batteries & Charging Basics', summary_en = 'Understand battery types, their capacity and how to charge them safely.', description_en = 'Understand battery types, their capacity and how to charge them safely. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Battery types", "Understanding mAh, Ah and C-rate", "Charging safely", "Battery care"]'::jsonb, topics_en = '["Lead-acid, Li-ion and LiFePO4", "Voltage, capacity and C-rate", "Chargers and BMS", "Series and parallel", "Safety and care"]'::jsonb, exercises_en = '["Calculate battery runtime", "Test battery health", "Choose a battery for a project"]'::jsonb
where slug = 'batteries-charging-basics' and title_en is null;
update public.courses set
  title = case when title = 'Basic Electrical Safety & Wiring Awareness' then 'Usalama wa Umeme na Uelewa wa Wiring' else title end,
  title_en = 'Basic Electrical Safety & Wiring Awareness', summary_en = 'Know the dangers of electricity and the basics of home wiring to protect yourself and others.', description_en = 'Know the dangers of electricity and the basics of home wiring to protect yourself and others. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Recognising electrical hazards", "Understanding breakers and earthing", "Home wiring basics", "First aid for electric shock"]'::jsonb, topics_en = '["Electricity and the human body", "Fuses, breakers and RCDs", "Earthing", "Home wiring basics", "First aid"]'::jsonb, exercises_en = '["Check a room''s safety", "Identify parts of a consumer unit", "First-aid practice"]'::jsonb
where slug = 'basic-electrical-safety-wiring-awareness' and title_en is null;
update public.courses set
  title = case when title = 'Wi-Fi & Router Configuration' then 'Usanidi wa Wi-Fi na Router' else title end,
  title_en = 'Wi-Fi & Router Configuration', summary_en = 'Configure home or office routers and Wi-Fi for security and good speed.', description_en = 'Configure home or office routers and Wi-Fi for security and good speed. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '4 hours · 3 days',
  skills_en = '["Logging in to a router", "Setting SSID and password", "Wi-Fi security", "Troubleshooting network problems"]'::jsonb, topics_en = '["Router, modem and access point", "Basic settings", "WPA2/WPA3 and guest network", "Coverage and channels", "Troubleshooting"]'::jsonb, exercises_en = '["Set up a new router", "Create a guest network", "Improve coverage"]'::jsonb
where slug = 'wifi-router-configuration' and title_en is null;
update public.courses set
  title = case when title = 'Basic LAN Networking' then 'Misingi ya Mtandao wa LAN' else title end,
  title_en = 'Basic LAN Networking', summary_en = 'Build a small office network: cables, a switch, IP addresses and file sharing.', description_en = 'Build a small office network: cables, a switch, IP addresses and file sharing. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '8 hours · 2 weeks',
  skills_en = '["Making Ethernet cables", "Basic IP addressing", "Using a switch", "Sharing files and printers"]'::jsonb, topics_en = '["LAN equipment", "Cat6 cables and crimping", "IP, subnet and DHCP", "Switches", "File and printer sharing"]'::jsonb, exercises_en = '["Crimp an Ethernet cable", "Connect 3 computers", "Share a printer"]'::jsonb
where slug = 'basic-lan-networking' and title_en is null;
update public.courses set
  title = case when title = 'Computer Networking Fundamentals' then 'Misingi ya Mitandao ya Kompyuta' else title end,
  title_en = 'Computer Networking Fundamentals', summary_en = 'Understand how networks work: OSI, TCP/IP, routing and network services.', description_en = 'Understand how networks work: OSI, TCP/IP, routing and network services. It suits learners who know the basics and want to grow their skills through practical exercises.',
  duration_en = '12 hours · 3 weeks',
  skills_en = '["Understanding OSI and TCP/IP", "Subnetting", "Basic routing", "DNS, DHCP and other services"]'::jsonb, topics_en = '["OSI and TCP/IP models", "IPv4 and subnetting", "Switching and VLANs", "Routing", "DNS, DHCP and NAT"]'::jsonb, exercises_en = '["Subnetting practice", "A network in Packet Tracer", "Fix a DNS problem"]'::jsonb
where slug = 'computer-networking-fundamentals' and title_en is null;
update public.courses set
  title = case when title = 'Introduction to Fiber Optics' then 'Utangulizi wa Fiber Optics' else title end,
  title_en = 'Introduction to Fiber Optics', summary_en = 'Fiber optics basics: how light carries data, cables, connectors and testing.', description_en = 'Fiber optics basics: how light carries data, cables, connectors and testing. This is a short, practical, beginner-friendly course that gives you skills you can use right away in your studies, work or business.',
  duration_en = '6 hours · 1 week',
  skills_en = '["How fiber works", "Cable and connector types", "Basic splicing", "Fiber testing"]'::jsonb, topics_en = '["Principles of fiber optics", "Single-mode and multi-mode", "Connectors and patch panels", "Splicing", "Power meter and OTDR"]'::jsonb, exercises_en = '["Identify connectors", "Clean and inspect a connector", "Calculate link loss"]'::jsonb
where slug = 'introduction-to-fiber-optics' and title_en is null;

-- Services
update public.services set
  title = case when title = 'Electronics Design & Simulation' then 'Usanifu na Simulation ya Elektroniki' else title end,
  title_en = 'Electronics Design & Simulation', summary_en = 'Electronic circuit design and simulation before you build.', description_en = 'We design circuits to your requirements and test them in simulation (Proteus, LTspice) to cut cost and mistakes before manufacturing.',
  offerings_en = '["Custom circuit design", "Simulation with Proteus and LTspice", "Analysis of existing circuits", "Component selection", "Technical drawings and documentation"]'::jsonb
where slug = 'electronics-design-simulation' and title_en is null;
update public.services set
  title = case when title = 'PCB Design & Fabrication' then 'Usanifu na Utengenezaji wa PCB' else title end,
  title_en = 'PCB Design & Fabrication', summary_en = 'From schematic to a manufactured, assembled PCB.', description_en = 'We draw professional PCBs, prepare manufacturing files and coordinate fabrication and assembly through our partners.',
  offerings_en = '["Schematic capture", "PCB layout and routing", "Design review and DRC", "Gerber files and BOM", "Fabrication coordination", "PCB assembly and testing"]'::jsonb
where slug = 'pcb-design-fabrication' and title_en is null;
update public.services set
  title = case when title = 'Electronics Repair & Troubleshooting' then 'Ukarabati na Utatuzi wa Hitilafu za Elektroniki' else title end,
  title_en = 'Electronics Repair & Troubleshooting', summary_en = 'Fault finding and repair of electronic devices.', description_en = 'We find and fix faults in electronic devices and boards with accurate measurements and a report of the work done.',
  offerings_en = '["Electronic board repair", "Power supplies and adapters", "Soldering and rework", "Component testing", "Preventive maintenance", "Repair report"]'::jsonb
where slug = 'electronics-repair-troubleshooting' and title_en is null;
update public.services set
  title = case when title = 'Electronics Components & Equipment Sourcing' then 'Upatikanaji wa Vipengele na Vifaa vya Elektroniki' else title end,
  title_en = 'Electronics Components & Equipment Sourcing', summary_en = 'Sourcing of components, modules and technical equipment.', description_en = 'We find and deliver electronic components, modules, tools and networking equipment from trusted suppliers, including special orders.',
  offerings_en = '["Electronic components", "Arduino, ESP32, Raspberry Pi and sensors", "Tools and test equipment", "Networking equipment", "STEM training kits", "Special and bulk orders"]'::jsonb
where slug = 'components-equipment-sourcing' and title_en is null;
update public.services set
  title = case when title = 'Engineering Project Development' then 'Uendelezaji wa Miradi ya Uhandisi' else title end,
  title_en = 'Engineering Project Development', summary_en = 'Turning an idea into a working prototype.', description_en = 'We work with you from idea and design to prototype and testing — for students, innovators and businesses.',
  offerings_en = '["Project idea consultation", "System design", "Prototype development", "Firmware and embedded programming", "IoT and automation", "Testing and project documentation"]'::jsonb
where slug = 'engineering-project-development' and title_en is null;
update public.services set
  title = case when title = 'Computer & Software Support' then 'Msaada wa Kompyuta na Programu' else title end,
  title_en = 'Computer & Software Support', summary_en = 'Computer and software support and maintenance.', description_en = 'We help install, configure and maintain computers and software for individuals, offices and institutions.',
  offerings_en = '["Installing Windows/Linux", "Installing and configuring software", "Virus removal and security", "Data backup and recovery", "Speeding up computers", "Technical support"]'::jsonb
where slug = 'computer-software-support' and title_en is null;
update public.services set
  title = case when title = 'Networking & Wi-Fi Solutions' then 'Suluhisho za Mitandao na Wi-Fi' else title end,
  title_en = 'Networking & Wi-Fi Solutions', summary_en = 'Wi-Fi and LAN networks for homes, offices and institutions.', description_en = 'We design, install and configure wired and Wi-Fi networks with good security, coverage and room to grow.',
  offerings_en = '["Network design", "Wi-Fi and access point installation", "Structured cabling (LAN)", "Router and switch configuration", "Network security", "Troubleshooting and maintenance"]'::jsonb
where slug = 'networking-wifi-solutions' and title_en is null;
update public.services set
  title = case when title = 'Graphic Design & Digital Content Creation' then 'Ubunifu wa Michoro na Maudhui ya Kidijitali' else title end,
  title_en = 'Graphic Design & Digital Content Creation', summary_en = 'Graphic design and digital content creation.', description_en = 'We create brand identities and engaging content for social media, adverts and documents.',
  offerings_en = '["Logo and brand identity", "Posters, flyers and banners", "Social media posts", "Short videos and motion", "Professional presentations", "Documents and brochures"]'::jsonb
where slug = 'graphic-design-digital-content' and title_en is null;
update public.services set
  title = case when title = 'Website Design & Development' then 'Usanifu na Utengenezaji wa Tovuti' else title end,
  title_en = 'Website Design & Development', summary_en = 'Modern websites for businesses, institutions and individuals.', description_en = 'We design and build websites that work well on phones and computers, with hosting and maintenance.',
  offerings_en = '["Business websites", "Portfolios and personal websites", "Online shops", "Web applications", "Domain and hosting", "Maintenance and updates"]'::jsonb
where slug = 'website-design-development' and title_en is null;
update public.services set
  title = case when title = 'Technology Training & Digital Skills' then 'Mafunzo ya Teknolojia na Ujuzi wa Kidijitali' else title end,
  title_en = 'Technology Training & Digital Skills', summary_en = 'Technology training for groups, schools and institutions.', description_en = 'We run tailored in-person or online training for teams, schools and institutions — our Academy courses are available to individuals.',
  offerings_en = '["Training for companies and institutions", "School and college workshops", "Electronics and IoT bootcamps", "Digital skills for staff", "Online training", "Certificates of participation"]'::jsonb
where slug = 'technology-training-digital-skills' and title_en is null;

-- Kiswahili wording for two offerings
update public.services set offerings = replace(offerings::text, '"Prototype development"', '"Utengenezaji wa prototype"')::jsonb
 where slug = 'engineering-project-development';
update public.services set offerings = replace(offerings::text, '"Digital skills kwa wafanyakazi"', '"Ujuzi wa kidijitali kwa wafanyakazi"')::jsonb
 where slug = 'technology-training-digital-skills';

-- Course categories: Kiswahili names
update public.course_categories set name = 'Ujuzi wa Kidijitali na Ofisi' where slug = 'digital-office' and name = 'Digital & Office Skills';
update public.course_categories set name = 'Ubunifu na Usanifu' where slug = 'creative-design' and name = 'Creative & Design Skills';
update public.course_categories set name = 'Biashara na Kazi Mtandaoni' where slug = 'business-online' and name = 'Business & Online Skills';
update public.course_categories set name = 'Teknolojia na Kompyuta' where slug = 'technology-computer' and name = 'Technology & Computer Skills';
update public.course_categories set name = 'Ujuzi Binafsi na wa Kikazi' where slug = 'personal-professional' and name = 'Personal & Professional Skills';
update public.course_categories set name = 'Elektroniki kwa Vitendo' where slug = 'electronics-practical' and name = 'Electronics & Practical Skills';
update public.course_categories set name = 'Arduino, Embedded Systems na IoT' where slug = 'arduino-iot' and name = 'Arduino, Embedded Systems & IoT';
update public.course_categories set name = 'Usanifu na Simulation ya Elektroniki' where slug = 'design-simulation' and name = 'Electronics Design & Simulation';
update public.course_categories set name = 'Umeme, Nishati na Nishati Jadidifu' where slug = 'power-energy' and name = 'Electrical, Power & Renewable Energy';
update public.course_categories set name = 'Mitandao na Mawasiliano' where slug = 'networking-telecom' and name = 'Networking & Telecommunications';

-- Student teams: Kiswahili names, and matching community names
update public.hub_interests set name = 'Elektroniki' where slug = 'electronics';
update public.hub_interests set name = 'Embedded na Arduino' where slug = 'embedded-arduino';
update public.hub_interests set name = 'IoT (Vifaa Mtandaoni)' where slug = 'iot';
update public.hub_interests set name = 'Programu na Tovuti' where slug = 'software-web';
update public.hub_interests set name = 'Programu za Simu' where slug = 'mobile-apps';
update public.hub_interests set name = 'Akili Bandia na Data' where slug = 'ai-data';
update public.hub_interests set name = 'Mitandao na Telecom' where slug = 'networking-telecom';
update public.hub_interests set name = 'Nishati Jadidifu' where slug = 'renewable-energy';
update public.hub_interests set name = 'Teknolojia ya Kilimo' where slug = 'agritech';
update public.hub_interests set name = 'Teknolojia ya Afya' where slug = 'healthtech';
update public.hub_interests set name = 'Teknolojia ya Fedha na M-Pesa' where slug = 'fintech-mpesa';
update public.hub_interests set name = 'Roboti' where slug = 'robotics';
update public.hub_interests set name = 'Ubunifu wa 3D na CAD' where slug = '3d-cad';
update public.hub_interests set name = 'Usalama wa Mitandao' where slug = 'cybersecurity';
update public.hub_interests set name = 'Cloud na DevOps' where slug = 'cloud-devops';
update public.hub_interests set name = 'Ubunifu wa UI/UX na Michoro' where slug = 'ui-ux-design';
update public.hub_interests set name = 'Usanifu wa PCB' where slug = 'pcb-design';
update public.hub_interests set name = 'Ufungaji wa Umeme' where slug = 'electrical-installation';
update public.hub_interests set name = 'Mekatroniki' where slug = 'mechatronics';
update public.hub_interests set name = 'Ukarabati wa Simu na Kompyuta' where slug = 'device-repair';
update public.hub_interests set name = 'Drones na Anga' where slug = 'drones';
update public.hub_interests set name = 'Elektroniki za Magari' where slug = 'automotive-electronics';
update public.hub_interests set name = 'Utengenezaji wa Michezo' where slug = 'game-dev';
update public.hub_interests set name = 'Biashara ya Teknolojia na Startups' where slug = 'tech-business';
update public.communities c
   set name = 'Timu ya ' || i.name,
       description = 'Mahali pa wanafunzi wa ' || i.name || ' kujadili miradi, maswali na fursa.'
  from public.hub_interests i
 where i.id = c.interest_id;

notify pgrst, 'reload schema';
