import {
  calcLab,
  chapter,
  deep,
  E,
  KEYS,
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
  slug: "basic-computer-skills",
  app: "computer",
  title: E("Basic Computer Skills"),
  tagline: E(
    "Use a computer confidently: hardware, Windows and Ubuntu, files and folders, keyboard shortcuts, typing, internet, email, cloud storage, printing, maintenance and troubleshooting, with a practice tool in every lesson.",
  ),
  chapters: [
    chapter("Getting to know the computer", "beginner", [
      lesson(
        "cs-parts",
        "Parts of a computer",
        8,
        "A computer takes input, processes it, stores it and gives output. Knowing the main parts helps you buy, use and fix computers.",
        [
          TABLE(
            ["Part", "What it does", "Example spec"],
            ["CPU (processor)", "Does calculations; the brain", "Intel Core i5, AMD Ryzen 5"],
            ["RAM (memory)", "Short-term working memory", "8 GB"],
            ["Storage", "Keeps files and programs", "256 GB SSD"],
            ["Motherboard", "Connects all parts", "—"],
            ["Screen", "Output display", '14" 1920×1080'],
            ["Keyboard, mouse, touchpad", "Input devices", "—"],
            ["Battery & charger", "Power", "6 hours"],
            ["Ports", "USB, HDMI, audio, charging", "USB-C, USB-A, HDMI"],
          ),
          ...deep({
            about: [
              "Input devices send information to the computer (keyboard, mouse, microphone, camera, scanner). Output devices show results (screen, speakers, printer). Storage keeps data when power is off; RAM is cleared when you shut down.",
              "When buying a laptop for school or work: an SSD (not HDD) makes the biggest speed difference; 8 GB RAM is a comfortable minimum for multitasking; a recent i3/i5 or Ryzen 3/5 handles office work, coding and light editing.",
              "Software is the instructions that run on hardware: the operating system (Windows, Ubuntu, macOS) and applications (browser, Word, VS Code).",
            ],
            steps: [
              "Find your computer's specs: Windows → Settings → System → About; Ubuntu → Settings → About.",
              "Note CPU, RAM and storage.",
              "Identify all ports on your laptop.",
              "List your input and output devices.",
              "Check free storage space.",
            ],
            example:
              "A student's laptop is very slow. Checking specs shows 4 GB RAM and a mechanical HDD. Replacing the HDD with an SSD (about TSh 70,000–120,000) makes it start in 20 seconds instead of 3 minutes.",
            mistakes: [
              "Buying by brand only, ignoring SSD/RAM.",
              "Confusing RAM with storage.",
              "Forcing cables into the wrong ports.",
            ],
            practice: [
              "Write down your computer's specs.",
              "Label the ports in a photo of your laptop.",
              "Compare two laptops online by CPU, RAM and SSD.",
            ],
          }),
        ],
        [
          Q(
            "Which part is short-term working memory?",
            ["RAM", "SSD", "CPU", "Monitor"],
            0,
            "Cleared when power is off.",
          ),
          Q(
            "Which upgrade usually speeds up an old laptop most?",
            ["HDD → SSD", "New wallpaper", "Bigger mouse", "New keyboard cover"],
            0,
            "Storage speed matters most.",
          ),
          Q(
            "A printer is an…",
            ["Output device", "Input device", "Storage device", "Processor"],
            0,
            "It outputs paper.",
          ),
        ],
        matchLab(
          "Sort each device.",
          ["Input", "Output", "Storage"],
          [
            ["Keyboard", "Input"],
            ["Monitor", "Output"],
            ["SSD", "Storage"],
            ["Webcam", "Input"],
            ["Speakers", "Output"],
            ["Flash drive", "Storage"],
          ],
          "Input sends in, output shows out, storage keeps data.",
        ),
      ),
      lesson(
        "cs-os",
        "Operating systems: Windows, Ubuntu and more",
        8,
        "The operating system (OS) manages hardware and lets you run programs. Most computers in Tanzania run Windows; many developers and schools use Ubuntu Linux.",
        [
          TABLE(
            ["OS", "Strengths", "Notes"],
            ["Windows 10/11", "Most software, games, office use", "Licence cost; frequent updates"],
            [
              "Ubuntu Linux",
              "Free, secure, great for programming",
              "Some apps differ (LibreOffice instead of MS Office)",
            ],
            ["macOS", "Design, video, stable", "Only on Apple computers"],
            ["ChromeOS", "Simple, browser-based", "Limited offline apps"],
            ["Android/iOS", "Phones and tablets", "Mobile apps"],
          ),
          ...deep({
            about: [
              "Every OS has similar ideas: a desktop, a taskbar/dock, a file manager, settings, an app store or installer, and user accounts. Learning one makes others easier.",
              "Ubuntu uses Activities (top-left) to search apps, Files as the file manager, and the Terminal for commands. Software installs from Ubuntu Software or with sudo apt install. Windows uses Start, File Explorer and installers (.exe) or the Microsoft Store.",
              "Keep the OS updated: updates fix security holes. Use genuine software; cracked software often contains malware.",
            ],
            steps: [
              "Identify your OS and version.",
              "Open the file manager and settings.",
              "Search for an app using Start (Windows) or Activities (Ubuntu).",
              "Check for updates.",
              "Create a separate user account for a family member.",
            ],
            example:
              "A computer lab switches old PCs to Ubuntu. Students use LibreOffice, Firefox, Python and Scratch for free, and virus problems drop sharply.",
            mistakes: [
              "Ignoring updates for months.",
              "Installing cracked software.",
              "Everyone using one administrator account.",
            ],
            practice: [
              "Find your OS version.",
              "Run updates on your computer.",
              "List 3 free apps you can use on Ubuntu.",
            ],
          }),
        ],
        [
          Q(
            "Which OS is free and popular with programmers?",
            ["Ubuntu Linux", "Windows 11 Pro", "macOS only", "None"],
            0,
            "Open source.",
          ),
          Q(
            "Why install updates?",
            [
              "Fix security problems and bugs",
              "Slow the computer",
              "Delete files",
              "Change wallpaper",
            ],
            0,
            "Security.",
          ),
          Q(
            "Ubuntu's app search is in…",
            ["Activities", "Start button only", "Control Panel", "BIOS"],
            0,
            "Top-left Activities.",
          ),
        ],
        matchLab(
          "Windows or Ubuntu equivalent?",
          ["Windows", "Ubuntu"],
          [
            ["File Explorer", "Windows"],
            ["Files (Nautilus)", "Ubuntu"],
            ["Start menu", "Windows"],
            ["Activities overview", "Ubuntu"],
            ["Microsoft Store / .exe installers", "Windows"],
            ["sudo apt install", "Ubuntu"],
          ],
          "Same ideas, different names.",
        ),
      ),
      lesson(
        "cs-keyboard",
        "Keyboard, mouse and touchpad skills",
        8,
        "Efficient use of keyboard and mouse saves hours every week. Shortcuts are the fastest way to work.",
        [
          KEYS(
            ["Ctrl + C / X / V", "Copy / cut / paste"],
            ["Ctrl + Z / Y", "Undo / redo"],
            ["Ctrl + S", "Save"],
            ["Ctrl + F", "Find"],
            ["Ctrl + A", "Select all"],
            ["Alt + Tab", "Switch windows"],
            ["Win + D / Super", "Show desktop / Activities"],
            ["Ctrl + Shift + T", "Reopen closed browser tab"],
          ),
          ...deep({
            about: [
              "Mouse skills: single click selects, double click opens, right click shows options (context menu), drag moves or selects, scroll wheel scrolls. On touchpads, two-finger scroll and two-finger tap (right click) are standard.",
              "Text selection shortcuts: Shift + arrows extends selection; Ctrl + Shift + arrows selects word by word; Home/End jump to line start/end; Ctrl + Home/End to document start/end.",
              "On Mac, Cmd replaces Ctrl for most shortcuts. On Ubuntu, the Super (Windows) key opens Activities.",
            ],
            steps: [
              "Practise copy, paste and undo in a text document.",
              "Use Alt + Tab to switch between apps.",
              "Select text word by word with Ctrl + Shift + arrows.",
              "Use right-click menus.",
              "Learn 5 new shortcuts this week.",
            ],
            example:
              "A secretary who copies addresses with the mouse takes 2 hours per report. Learning Ctrl + C/V, Ctrl + F and Alt + Tab cuts it to 40 minutes.",
            mistakes: [
              "Retyping text instead of copying.",
              "Hunting through menus for common actions.",
              "Forgetting Ctrl + Z exists.",
            ],
            practice: [
              "Copy a paragraph between two apps using only the keyboard.",
              "Reopen a closed tab with Ctrl + Shift + T.",
              "Practise touchpad gestures.",
            ],
          }),
        ],
        [
          Q("Undo is…", ["Ctrl + Z", "Ctrl + U", "Alt + Z", "Ctrl + Y"], 0, "Undo last action."),
          Q(
            "Switch between open windows with…",
            ["Alt + Tab", "Ctrl + Tab only", "Shift + Tab", "Win + L"],
            0,
            "Window switcher.",
          ),
          Q(
            "Right click usually opens…",
            ["A context menu", "The power menu", "The BIOS", "Nothing"],
            0,
            "Options for the item.",
          ),
        ],
        matchLab(
          "Match the shortcut to its action.",
          ["Ctrl + S", "Ctrl + F", "Ctrl + Shift + T"],
          [
            ["Save your document", "Ctrl + S"],
            ["Find a word on a page", "Ctrl + F"],
            ["Reopen the browser tab you just closed", "Ctrl + Shift + T"],
            ["Save before the power goes off", "Ctrl + S"],
            ['Search a long PDF for "invoice"', "Ctrl + F"],
            ["Get back an accidentally closed website", "Ctrl + Shift + T"],
          ],
          "S = save, F = find, Shift + T = reopen tab.",
        ),
      ),
      lesson(
        "cs-typing",
        "Touch typing",
        8,
        "Touch typing means typing without looking at the keyboard, using all fingers. It doubles or triples your speed and reduces errors.",
        [
          UL(
            "Home row: left fingers on A S D F, right fingers on J K L ;.",
            "F and J have bumps to find position without looking.",
            "Each finger has its own keys.",
            "Thumbs for the space bar.",
            "Accuracy first, speed later.",
            "Practise 15 minutes daily.",
          ),
          ...deep({
            about: [
              'Typing speed is measured in words per minute (WPM), where a "word" is 5 characters. Beginners type 15–25 WPM; office work comfortably needs 35–45 WPM; skilled typists reach 60+ WPM.',
              "Free practice sites: keybr.com, monkeytype.com, typing.com and TypingClub. Sit straight, keep wrists relaxed, screen at eye level.",
              "Accuracy matters more than raw speed: errors cost time to fix. Aim for 95%+ accuracy, then increase speed gradually.",
            ],
            steps: [
              "Place fingers on the home row.",
              "Learn one row at a time.",
              "Practise without looking down.",
              "Do 15 minutes daily for 4 weeks.",
              "Test WPM weekly and record progress.",
            ],
            example:
              "A student types 18 WPM using two fingers. After 4 weeks of daily keybr practice, she reaches 42 WPM, and writing assignments take half the time.",
            mistakes: [
              "Looking at the keyboard.",
              "Focusing on speed before accuracy.",
              "Practising irregularly.",
            ],
            practice: [
              "Take a 1-minute typing test and record WPM.",
              "Practise 15 minutes daily this week.",
              "Retest and compare.",
            ],
          }),
        ],
        [
          Q(
            "Home row for the left hand starts at…",
            ["A S D F", "Q W E R", "Z X C V", "1 2 3 4"],
            0,
            "Fingers rest there.",
          ),
          Q(
            "WPM counts a word as…",
            ["5 characters", "One letter", "10 characters", "A sentence"],
            0,
            "Standard measure.",
          ),
          Q(
            "What should improve first?",
            ["Accuracy", "Speed", "Volume", "Font size"],
            0,
            "Accuracy then speed.",
          ),
        ],
        calcLab(
          "Typing speed calculations (WPM = characters ÷ 5 ÷ minutes).",
          [
            {
              label: "You typed 1,000 characters in 5 minutes. WPM",
              answer: 40,
              tol: 0,
              unit: "WPM",
            },
            {
              label: "At 40 WPM, minutes to type a 1,200-word essay",
              answer: 30,
              tol: 0,
              unit: "min",
            },
            { label: "At 20 WPM, minutes for the same essay", answer: 60, tol: 0, unit: "min" },
          ],
          "1,000 ÷ 5 ÷ 5; 1,200 ÷ 40; 1,200 ÷ 20.",
        ),
      ),
      lesson(
        "cs-files",
        "Files, folders and file types",
        10,
        "Files store your work; folders organise them. Good organisation means you find anything in seconds.",
        [
          TABLE(
            ["Extension", "Type", "Opens with"],
            [".docx", "Word document", "Word, LibreOffice, Google Docs"],
            [".xlsx / .csv", "Spreadsheet / data", "Excel, Calc, Sheets"],
            [".pptx", "Presentation", "PowerPoint, Impress, Slides"],
            [".pdf", "Fixed document", "Browser, PDF reader"],
            [".jpg / .png", "Images", "Photos, browser"],
            [".mp4", "Video", "VLC, browser"],
            [".zip", "Compressed archive", "File manager"],
            [".exe / .deb", "Program installers", "Windows / Ubuntu"],
          ),
          ...deep({
            about: [
              "A file path shows where a file is: C:\\Users\\Asha\\Documents\\School\\Report.docx on Windows, /home/asha/Documents/School/Report.docx on Ubuntu. Understanding paths helps when uploading, coding and troubleshooting.",
              "Organise by purpose: Documents/School/2026/Semester1, Documents/Business/Invoices/2026-12. Use clear names with dates: 2026-12-11_Report_SolarProject_v2.docx.",
              "Show file extensions (Windows: View → Show → File name extensions). It helps you spot fake files like invoice.pdf.exe, a common malware trick.",
            ],
            steps: [
              "Create a folder structure for your work.",
              "Rename files with clear names.",
              "Show file extensions.",
              "Move files with drag or cut/paste.",
              "Search with the file manager.",
            ],
            example:
              'A student loses time finding "Document1.docx" among 200 files. After organising folders by course and naming files with dates, she finds anything in seconds.',
            mistakes: [
              "Saving everything on the Desktop.",
              'Names like "final final 2".',
              "Hidden extensions hiding malware.",
            ],
            practice: [
              "Create a folder tree for your studies.",
              "Rename 10 files using a naming rule.",
              "Find a file using search.",
            ],
          }),
        ],
        [
          Q(
            "Which file type is a spreadsheet?",
            [".xlsx", ".pptx", ".mp4", ".jpg"],
            0,
            "Excel workbook.",
          ),
          Q(
            "invoice.pdf.exe is likely…",
            ["A disguised program (possible malware)", "A real PDF", "A video", "A photo"],
            0,
            "Real extension is .exe.",
          ),
          Q(
            "A good file name is…",
            ["2026-12-11_Report_v2.docx", "Document1.docx", "final final.docx", "asdf.docx"],
            0,
            "Clear and sortable.",
          ),
        ],
        orderLab(
          "Order the folders from top level to the file (Ubuntu path).",
          ["/home", "asha", "Documents", "School", "2026", "Report_SolarProject.docx"],
          "Path goes from root to file.",
        ),
      ),
      lesson(
        "cs-install",
        "Installing and removing software safely",
        8,
        "Installing programs from trusted sources keeps your computer safe and stable.",
        [
          UL(
            "Use official sources: Microsoft Store, Ubuntu Software, the developer's official website.",
            "Avoid cracked software and random download sites.",
            "Read installer screens; untick extra toolbars/adware.",
            "Uninstall unused programs to free space.",
            "On Ubuntu: sudo apt install / apt remove, or Ubuntu Software.",
          ),
          ...deep({
            about: [
              "Many free, legal alternatives exist: LibreOffice (office), GIMP/Inkscape (graphics), VLC (media), Firefox/Chrome (web), VS Code (coding), 7-Zip (archives). Cracked software often contains malware that steals passwords or mobile money details.",
              "On Windows, uninstall from Settings → Apps. On Ubuntu, use Ubuntu Software, or sudo apt remove package. Restart if the installer asks.",
              "Administrator rights are needed to install software. Use a standard account for daily work and enter the admin password only when you trust the installer.",
            ],
            steps: [
              "Decide what software you need.",
              "Find the official download page.",
              "Install and read each screen.",
              "Test the program.",
              "Remove programs you no longer use.",
            ],
            example:
              'A shop computer gets slow and shows pop-up ads after someone installed a "free" video downloader from a random site. Removing it and installing VLC from the official site fixes the problem.',
            mistakes: [
              "Downloading from pop-up ads.",
              "Clicking Next without reading.",
              "Installing many similar programs.",
            ],
            practice: [
              "Install VLC or LibreOffice from the official site.",
              "Uninstall one unused program.",
              "On Ubuntu, install a package with apt.",
            ],
          }),
        ],
        [
          Q(
            "Safest place to download software?",
            [
              "Official store or developer site",
              "Pop-up ads",
              "Random forums",
              "Cracked software sites",
            ],
            0,
            "Trusted sources.",
          ),
          Q(
            "Free alternative to MS Office?",
            ["LibreOffice", "Photoshop", "WinRAR", "Zoom"],
            0,
            "Open-source office suite.",
          ),
          Q(
            "Ubuntu command to install a package?",
            ["sudo apt install", "install.exe", "Ctrl + I", "format c:"],
            0,
            "APT package manager.",
          ),
        ],
        matchLab(
          "Safe or risky?",
          ["Safe", "Risky"],
          [
            ["Installing VLC from videolan.org", "Safe"],
            ['"Free Office 2024 crack" download', "Risky"],
            ["Unticking a toolbar offer during install", "Safe"],
            ["Running an .exe from a WhatsApp group", "Risky"],
            ["sudo apt install python3-pip", "Safe"],
            ["Disabling antivirus to install a keygen", "Risky"],
          ],
          "Official sources and careful installs.",
        ),
      ),
      lesson(
        "cs-internet",
        "Using the internet and web browsers",
        9,
        "A browser (Chrome, Firefox, Edge) opens websites. Smart browsing saves time and keeps you safe.",
        [
          UL(
            "Address bar: type a website or search.",
            "Tabs: open many pages (Ctrl + T, Ctrl + W).",
            "Bookmarks: save important sites (Ctrl + D).",
            "History and downloads: Ctrl + H, Ctrl + J.",
            "Check https:// and the padlock on sites asking for data.",
            "Incognito/private mode doesn't make you anonymous; it only avoids saving history on that device.",
          ),
          ...deep({
            about: [
              'Good search queries are specific: "ESP32 DHT11 wiring diagram" beats "sensor help". Use quotes for exact phrases ("Dar es Salaam Institute of Technology"), site: to search one site (site:tra.go.tz VAT) and - to exclude words.',
              "Evaluate sources: official sites (.go.tz, .ac.tz), reputable organisations and recent dates are more reliable than anonymous blogs or forwarded WhatsApp messages.",
              "Save data: use Wi-Fi for big downloads, turn off auto-play videos, and use browser data-saver features when on mobile bundles.",
            ],
            steps: [
              "Open a browser and create 3 tabs.",
              "Search with quotes and site:.",
              "Bookmark a useful site.",
              "Check download history.",
              "Clear cache if a site behaves strangely.",
            ],
            example:
              'A student searching "TRA TIN registration" gets many ads. Searching site:tra.go.tz TIN registration goes straight to the official guide.',
            mistakes: [
              "Trusting the first result blindly.",
              "Entering passwords on non-https sites.",
              "Too many open tabs slowing the computer.",
            ],
            practice: [
              "Find official info using site:.",
              "Bookmark 5 sites into a folder.",
              "Compare two sources on the same topic.",
            ],
          }),
        ],
        [
          Q(
            "site:tra.go.tz TIN searches…",
            ["Only the TRA website", "All websites", "Images only", "Social media"],
            0,
            "Limits results to one site.",
          ),
          Q(
            "Incognito mode…",
            [
              "Doesn't save history on this device",
              "Makes you anonymous to everyone",
              "Blocks all viruses",
              "Speeds up internet",
            ],
            0,
            "Limited privacy.",
          ),
          Q(
            "Before entering a password check for…",
            ["https and the correct address", "Bright colours", "Many ads", "Pop-ups"],
            0,
            "Secure, genuine site.",
          ),
        ],
        writeLab(
          "Write a precise search query (max 80 characters) to find the official DIT website's admission requirements, using site: or quotes.",
          [
            { type: "maxChars", n: 80, label: "80 characters or fewer" },
            { type: "any", words: ["site:", '"'], label: "Uses site: or quotes" },
            {
              type: "any",
              words: ["admission", "requirements", "entry"],
              label: "Includes the topic keywords",
            },
          ],
          "Example pattern: site:example.ac.tz keyword keyword",
          { rows: 2, example: "site:dit.ac.tz admission requirements" },
        ),
      ),
      lesson(
        "cs-email",
        "Email basics",
        8,
        "Email is essential for school, jobs and business. A professional address and good habits make a strong impression.",
        [
          UL(
            "Professional address: firstname.lastname@gmail.com.",
            "Clear subject line.",
            "Greeting, short message, sign-off with your name.",
            "Attach files and mention them.",
            "Reply vs Reply all; Cc vs Bcc.",
            "Check spam folder for missing emails.",
          ),
          ...deep({
            about: [
              "Your email address is often the first impression: cool_boy99@… looks unprofessional in a job application. Create a simple professional address for school and work.",
              "Organise with folders/labels and archive. Unsubscribe from newsletters you don't read to keep your inbox useful.",
              "Phishing emails pretend to be banks, schools or companies to steal passwords. Check the sender's real address and never enter passwords from email links you didn't expect.",
            ],
            steps: [
              "Create a professional email address.",
              "Write an email with subject, greeting and sign-off.",
              "Attach a PDF.",
              "Create a label/folder.",
              "Mark a phishing email as spam.",
            ],
            example:
              'A job applicant writes Subject: "Application – IT Support Intern – Neema Moshi", a short message, and attaches a PDF CV. HR can find and file it easily.',
            mistakes: [
              "Empty subject lines.",
              "Forgetting attachments.",
              "Clicking login links in unexpected emails.",
            ],
            practice: [
              "Write a professional email to a lecturer.",
              "Set up a signature.",
              "Create 3 labels.",
            ],
          }),
        ],
        [
          Q(
            "Best email address for job applications?",
            ["neema.moshi@gmail.com", "sexy_girl22@…", "killer99@…", "xyz123@…"],
            0,
            "Simple and professional.",
          ),
          Q(
            "To hide recipients from each other use…",
            ["Bcc", "Cc", "To", "Reply all"],
            0,
            "Blind copy.",
          ),
          Q(
            "Missing email from a school? Check…",
            ["Spam folder", "Recycle bin only", "BIOS", "Printer"],
            0,
            "Filters may misclassify.",
          ),
        ],
        writeLab(
          'Write a short email (40–100 words) to a lecturer asking for an extension. Include a subject line starting with "Subject:", a greeting, the reason, a proposed new date and your name.',
          [
            { type: "any", words: ["subject:"], label: "Includes a Subject: line" },
            {
              type: "any",
              words: ["dear", "hello", "habari", "good morning"],
              label: "Has a greeting",
            },
            { type: "any", words: ["because", "due to", "since"], label: "Gives a reason" },
            {
              type: "any",
              words: [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "december",
                "january",
                "/",
              ],
              label: "Proposes a new date",
            },
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 110, label: "No more than 110 words" },
          ],
          "Subject → greeting → request + reason → new date → thanks → name.",
          {
            rows: 7,
            example:
              "Subject: Extension request – Solar project report – Neema Moshi\n\nDear Dr. Mushi,\nI kindly request a two-day extension for the solar project report because my laptop failed on Monday and I lost access to my data for a day. I have recovered the files and can submit by Friday, 13 December.\nThank you for your understanding.\nNeema Moshi, BEng ETE Year 3",
          },
        ),
      ),
      lesson(
        "cs-cloud",
        "Cloud storage and backups",
        8,
        "Cloud storage (Google Drive, OneDrive, Dropbox) keeps files online so they survive lost, stolen or broken devices.",
        [
          UL(
            "Free tiers: Google Drive 15 GB (shared with Gmail and Photos), OneDrive 5 GB, Dropbox 2 GB.",
            "Sync folders between PC and phone.",
            "Share links with view/comment/edit permissions.",
            "Backup rule 3-2-1: 3 copies, 2 types of storage, 1 off-site.",
            "Check backups by restoring a file occasionally.",
          ),
          ...deep({
            about: [
              "Sync and backup are different. Sync mirrors changes (if you delete a file, it disappears everywhere). Backup keeps separate copies so you can recover deleted or damaged files. Version history in Drive/OneDrive gives some protection.",
              "Data costs matter: large uploads use bundles. Upload big files on Wi-Fi, and choose which folders to sync.",
              "External drives and flash disks are good second copies but can be lost, broken or infected. Keep at least one copy in the cloud.",
            ],
            steps: [
              "Install Google Drive or OneDrive on your PC/phone.",
              "Move important folders into the synced folder.",
              "Share one file with view-only access.",
              "Copy a backup to an external drive.",
              "Test restoring a file.",
            ],
            example:
              "A student's laptop is stolen two weeks before final exams. Her notes and project were in Google Drive, so she continues on a library computer without losing work.",
            mistakes: [
              "Only one copy of important files.",
              'Sharing with "anyone can edit".',
              "Assuming sync is a backup.",
            ],
            practice: [
              "Set up cloud sync for your Documents.",
              "Make an external backup.",
              "Restore a file from version history.",
            ],
          }),
        ],
        [
          Q(
            "Sync vs backup: sync…",
            [
              "Mirrors deletions too",
              "Keeps old copies forever",
              "Is offline only",
              "Is the same as backup",
            ],
            0,
            "Backups keep separate copies.",
          ),
          Q(
            "3-2-1 rule means…",
            [
              "3 copies, 2 storage types, 1 off-site",
              "3 passwords, 2 phones, 1 laptop",
              "3 files only",
              "Backup every 3 years",
            ],
            0,
            "Robust backups.",
          ),
          Q(
            "Google Drive free storage is shared with…",
            ["Gmail and Google Photos", "WhatsApp", "Your SIM", "Nothing"],
            0,
            "15 GB total.",
          ),
        ],
        calcLab(
          "Storage planning.",
          [
            {
              label: "15 GB free; Gmail uses 3.2 GB and Photos 7.8 GB. GB left for Drive files",
              answer: 4,
              tol: 0.001,
              unit: "GB",
            },
            {
              label: "How many 250 MB project videos fit in that space? (1 GB = 1000 MB)",
              answer: 16,
              tol: 0,
              unit: "videos",
            },
            {
              label: "Uploading 4 GB at 2 MB/s takes how many minutes? (4000 MB)",
              answer: 33.33,
              tol: 0.002,
              unit: "min",
            },
          ],
          "15 − 3.2 − 7.8; 4000 ÷ 250; 4000 ÷ 2 ÷ 60.",
        ),
      ),
    ]),
    chapter("Everyday productivity", "intermediate", [
      lesson(
        "cs-office",
        "Office applications overview",
        8,
        "Office apps handle most school and work tasks: documents, spreadsheets, presentations and PDFs.",
        [
          TABLE(
            ["Task", "Microsoft", "Free alternatives"],
            ["Documents", "Word", "LibreOffice Writer, Google Docs"],
            ["Spreadsheets", "Excel", "LibreOffice Calc, Google Sheets"],
            ["Presentations", "PowerPoint", "LibreOffice Impress, Google Slides, Canva"],
            ["PDF", "Acrobat Reader", "Browser, Okular, PDF24"],
            ["Notes", "OneNote", "Google Keep, Obsidian"],
          ),
          ...deep({
            about: [
              "Skills transfer between apps: styles, formulas, slides and exporting to PDF work similarly everywhere. SwiftTech's Word, Excel, PowerPoint, PDF and Google courses go deeper.",
              "File compatibility: LibreOffice and Google can open and save .docx/.xlsx/.pptx, but complex formatting may shift. Export to PDF when sending final versions.",
              "Choose tools by context: Google Docs for collaboration, Word for complex reports, Excel for data, Canva for designed slides.",
            ],
            steps: [
              "Open a document, spreadsheet and presentation app.",
              "Create one file in each.",
              "Save in the native format.",
              "Export each as PDF.",
              "Open the files on another app to test compatibility.",
            ],
            example:
              "A student without Microsoft Office writes her report in LibreOffice Writer, uses Google Sheets for survey data and Canva for slides, then exports everything as PDF for submission.",
            mistakes: [
              "Sending editable files when a PDF is expected.",
              "Not checking formatting in other apps.",
              "Paying for software when free tools suffice.",
            ],
            practice: [
              "Install LibreOffice.",
              "Create and export a one-page PDF.",
              "Open a .docx in Google Docs and check formatting.",
            ],
          }),
        ],
        [
          Q(
            "Free alternative to Excel?",
            ["LibreOffice Calc", "Photoshop", "VLC", "Zoom"],
            0,
            "Spreadsheet app.",
          ),
          Q(
            "For final submissions, send…",
            ["PDF", "Editable draft", "Screenshot", "Text message"],
            0,
            "Fixed layout.",
          ),
          Q(
            "Best tool for real-time group writing?",
            ["Google Docs", "Notepad", "Paint", "Calculator"],
            0,
            "Live collaboration.",
          ),
        ],
        matchLab(
          "Pick the best app for each task.",
          ["Spreadsheet", "Document", "Presentation"],
          [
            ["Monthly budget with formulas", "Spreadsheet"],
            ["Internship application letter", "Document"],
            ["10-minute project defence", "Presentation"],
            ["Class marks and averages", "Spreadsheet"],
            ["Research report with references", "Document"],
            ["Startup pitch to judges", "Presentation"],
          ],
          "Numbers → spreadsheet; writing → document; talk → presentation.",
        ),
      ),
      lesson(
        "cs-print-scan",
        "Printing and scanning",
        8,
        "Printing and scanning are still common at school and work: reports, forms, IDs and certificates.",
        [
          UL(
            "Print preview before printing (Ctrl + P).",
            "Choose pages, copies, colour/black & white, double-sided.",
            "Print to PDF instead of paper when possible.",
            "Scan with a scanner or phone app (Adobe Scan, Microsoft Lens).",
            "Save scans as PDF; use 300 dpi for documents.",
          ),
          ...deep({
            about: [
              "Printing costs add up: black-and-white and double-sided printing save money and paper. Check page ranges (e.g. 1-3, 7) to avoid printing everything.",
              "Common printer problems: offline (check cable/Wi-Fi and set as default), paper jam (open covers gently, remove paper in the paper's direction), stuck queue (cancel all documents and restart the print spooler).",
              "Phone scanner apps crop and straighten pages automatically. Good light and a dark background give clean results.",
            ],
            steps: [
              "Open Print Preview.",
              "Choose printer, pages and copies.",
              "Select double-sided and black & white.",
              "Print or save as PDF.",
              "Scan a page with your phone and save as PDF.",
            ],
            example:
              "A student prints a 40-page report single-sided in colour by mistake: TSh 20,000. Printing double-sided in black and white with colour only for 4 chart pages costs about TSh 6,000.",
            mistakes: [
              "Printing without preview.",
              "Wrong page range.",
              "Blurry phone photos instead of proper scans.",
            ],
            practice: [
              "Print to PDF pages 2–3 of a document.",
              "Scan a form with a phone app.",
              "Clear a stuck print queue.",
            ],
          }),
        ],
        [
          Q(
            "Shortcut to print?",
            ["Ctrl + P", "Ctrl + R", "Alt + P", "Ctrl + Shift + P"],
            0,
            "Print dialog.",
          ),
          Q(
            "To print pages 1 to 3 and 7, type…",
            ["1-3, 7", "1 to 7", "3, 7", "All"],
            0,
            "Page ranges.",
          ),
          Q(
            "Recommended scan resolution for documents?",
            ["300 dpi", "10 dpi", "5000 dpi", "1 dpi"],
            0,
            "Clear and reasonable size.",
          ),
        ],
        calcLab(
          "Printing costs: B&W TSh 100 per side, colour TSh 500 per side.",
          [
            {
              label: "40-page report, all B&W single-sided: cost",
              answer: 4000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Same report with 4 colour pages: cost", answer: 5600, tol: 0, unit: "TSh" },
            {
              label: "Sheets of paper if double-sided (40 pages)",
              answer: 20,
              tol: 0,
              unit: "sheets",
            },
          ],
          "40 × 100; 36 × 100 + 4 × 500; 40 ÷ 2.",
        ),
      ),
      lesson(
        "cs-video-calls",
        "Video calls and online learning",
        8,
        "Zoom, Google Meet and Microsoft Teams are used for classes, interviews and meetings. Good setup and etiquette make a professional impression.",
        [
          UL(
            "Test camera, mic and internet before the call.",
            "Face a window or lamp; camera at eye level.",
            "Quiet place; mute when not speaking.",
            "Use headphones to avoid echo.",
            "Join a few minutes early.",
            "Share only the window you need.",
          ),
          ...deep({
            about: [
              "Data use: video calls use roughly 0.5–1.5 GB per hour depending on quality. Turn off video when bandwidth is poor, or use audio-only, and close other downloads.",
              "Etiquette: use your real name, raise your hand to speak, use chat for links, look at the camera when speaking, and avoid eating on camera.",
              "For interviews: test the link the day before, dress professionally, keep a printed CV and notes nearby, and have your phone ready as a backup.",
            ],
            steps: [
              "Install Zoom/Meet/Teams or use the browser.",
              "Test audio and video.",
              "Set your display name.",
              "Practise screen sharing a window.",
              "Join a test meeting with a friend.",
            ],
            example:
              "In an online interview, a candidate shares her entire screen and the interviewer sees personal WhatsApp messages. Next time she shares only the PowerPoint window.",
            mistakes: [
              'Joining with unclear name like "iPhone".',
              "Background noise unmuted.",
              "Sharing the whole screen with private notifications.",
            ],
            practice: [
              "Do a test call and check lighting.",
              "Practise sharing one window.",
              "Measure data use for a 30-minute call.",
            ],
          }),
        ],
        [
          Q(
            "Best lighting for video calls?",
            [
              "Light in front of you (window/lamp)",
              "Bright window behind you",
              "Total darkness",
              "Only screen light",
            ],
            0,
            "Face lit evenly.",
          ),
          Q(
            "To reduce echo use…",
            ["Headphones", "Louder speakers", "Two devices in one room", "No mic"],
            0,
            "Prevents feedback.",
          ),
          Q(
            "When presenting, share…",
            [
              "Only the needed window",
              "Your whole screen with notifications",
              "Your phone gallery",
              "Nothing",
            ],
            0,
            "Privacy.",
          ),
        ],
        orderLab(
          "Order the preparation for an online interview.",
          [
            "Test the meeting link the day before",
            "Charge laptop and phone",
            "Set up lighting and a quiet space",
            "Join 5 minutes early with real name",
            "Mute until introduced",
            "Share only the needed window when asked",
          ],
          "Prepare early, join professionally.",
        ),
      ),
      lesson(
        "cs-mobile",
        "Smartphone essentials for work",
        8,
        "Your smartphone is a powerful work tool: documents, scanning, email, calendar, hotspot and backups.",
        [
          UL(
            "Install official apps (Drive, Docs, Sheets, Office, Adobe Scan).",
            "Use a screen lock and enable Find My Device.",
            "Back up photos and contacts.",
            "Mobile hotspot to share internet with a laptop.",
            "Manage storage: clear WhatsApp media regularly.",
            "Update apps and Android/iOS.",
          ),
          ...deep({
            about: [
              "Find My Device (Android) or Find My (iPhone) lets you locate, lock or erase a lost phone. Set it up before you need it.",
              "Storage fills quickly with WhatsApp media. Settings → Storage and data in WhatsApp shows large files to delete; turn off auto-download for videos on mobile data.",
              "Hotspot uses phone data quickly with laptops (updates and cloud sync). Pause sync and set the laptop connection as metered.",
            ],
            steps: [
              "Set a strong screen lock.",
              "Enable Find My Device.",
              "Turn on contacts and photo backup.",
              "Install a scanner app.",
              "Clean WhatsApp storage.",
            ],
            example:
              "A sales agent loses her phone in a daladala. Because Find My Device was on, she locks it and erases data remotely, and restores contacts on a new phone from backup.",
            mistakes: [
              "No screen lock.",
              "Phone storage full, so apps crash.",
              "Hotspot without metered settings (huge data use).",
            ],
            practice: [
              "Enable Find My Device.",
              "Free 1 GB of storage.",
              "Set a laptop Wi-Fi connection as metered.",
            ],
          }),
        ],
        [
          Q(
            "Find My Device lets you…",
            [
              "Locate, lock or erase a lost phone",
              "Speed up the phone",
              "Get free data",
              "Change SIM",
            ],
            0,
            "Recovery and protection.",
          ),
          Q(
            "Why set a hotspot connection as metered on a laptop?",
            ["Reduce background data use", "Increase speed", "Block email", "Charge the battery"],
            0,
            "Saves data.",
          ),
          Q(
            "Common cause of a full phone?",
            ["WhatsApp media", "Contacts", "Alarm settings", "Wallpaper"],
            0,
            "Photos and videos pile up.",
          ),
        ],
        matchLab(
          "Match the problem to the fix.",
          ["Find My Device", "Clear WhatsApp media", "Cloud backup"],
          [
            ["Phone was stolen and you want to lock it", "Find My Device"],
            ['"Storage full" warning', "Clear WhatsApp media"],
            ["Need contacts on a new phone", "Cloud backup"],
            ["Want to erase data on a lost phone remotely", "Find My Device"],
            ["Gallery full of forwarded videos", "Clear WhatsApp media"],
            ["Keep photos safe if the phone breaks", "Cloud backup"],
          ],
          "Protect, clean, back up.",
        ),
      ),
      lesson(
        "cs-terminal",
        "Introduction to the Ubuntu terminal",
        10,
        "The terminal lets you control the computer with typed commands. It's essential for programming, servers and many technical jobs.",
        [
          TABLE(
            ["Command", "Meaning", "Example"],
            ["pwd", "Show current folder", "pwd"],
            ["ls", "List files", "ls -l"],
            ["cd", "Change folder", "cd Documents"],
            ["mkdir", "Make folder", "mkdir projects"],
            ["cp / mv", "Copy / move or rename", "mv a.txt b.txt"],
            ["rm", "Delete (no recycle bin!)", "rm old.txt"],
            ["sudo apt update && sudo apt upgrade", "Update software", "—"],
            ["man / --help", "Help for a command", "ls --help"],
          ),
          ...deep({
            about: [
              "Open the terminal with Ctrl + Alt + T on Ubuntu. The prompt shows user@computer:~$ where ~ means your home folder. Tab completes names; the up arrow repeats previous commands.",
              "sudo runs a command as administrator and asks for your password (it doesn't show while typing). Only use sudo for commands you understand.",
              "rm deletes permanently. Double-check before running it, especially with wildcards (rm *.txt). Never run commands from strangers that you don't understand (e.g. rm -rf /).",
            ],
            steps: [
              "Open the terminal (Ctrl + Alt + T).",
              "Run pwd and ls.",
              "Create a folder with mkdir and enter it with cd.",
              "Create, rename and remove a test file.",
              "Update software with sudo apt update.",
            ],
            example:
              "A student runs the SwiftTech website locally: cd ~/Downloads/swift-tech-main, then npm run dev. Knowing cd, ls and Tab completion makes it quick.",
            mistakes: [
              "Running rm with wildcards carelessly.",
              "Copy-pasting unknown commands with sudo.",
              "Typing paths with wrong capitals (Linux is case-sensitive).",
            ],
            practice: [
              "Create a projects folder in your home.",
              "Use Tab completion to enter a long folder name.",
              "Run ls --help and read it.",
            ],
          }),
        ],
        [
          Q(
            "Which command shows the current folder?",
            ["pwd", "ls", "cd", "rm"],
            0,
            "Print working directory.",
          ),
          Q(
            "rm file.txt…",
            [
              "Deletes permanently (no recycle bin)",
              "Moves to trash",
              "Renames the file",
              "Opens the file",
            ],
            0,
            "Be careful.",
          ),
          Q(
            "~ in the prompt means…",
            ["Your home folder", "The root folder", "An error", "The USB drive"],
            0,
            "/home/username.",
          ),
        ],
        orderLab(
          "Order the commands to create a folder, enter it, create a file and list it.",
          ["cd ~", "mkdir projects", "cd projects", "touch notes.txt", "ls -l"],
          "Home → make → enter → create → list.",
        ),
      ),
      lesson(
        "cs-shortcuts-pro",
        "Working faster: productivity habits",
        8,
        "Small habits save hours: organised desktop, search instead of browsing, templates, keyboard shortcuts and focus time.",
        [
          UL(
            "Use search (Win key / Activities) to open apps and files.",
            "Pin frequent apps to the taskbar/dock.",
            "Use virtual desktops for different tasks.",
            "Clipboard history (Win + V).",
            "Screenshots: Win + Shift + S / PrtSc on Ubuntu.",
            "Turn off non-essential notifications during work.",
          ),
          ...deep({
            about: [
              "Search-first habit: press the Windows/Super key and type the first letters of an app or file. It's faster than clicking through folders.",
              "Snap windows side by side (Win + ←/→ on Windows; Super + ←/→ on Ubuntu) to compare documents or copy between them.",
              "Batch similar tasks (all emails at set times), and use the Pomodoro method (25 minutes focus, 5 minutes break) to stay productive.",
            ],
            steps: [
              "Pin your top 5 apps.",
              "Practise opening apps with search.",
              "Snap two windows side by side.",
              "Take a screenshot of part of the screen.",
              "Try one 25-minute focus session.",
            ],
            example:
              "A data-entry clerk snaps the source PDF and the spreadsheet side by side and uses clipboard history to paste several items. Her output rises by 40%.",
            mistakes: [
              "Desktop covered with files.",
              "Constant notifications.",
              "Using the mouse for everything.",
            ],
            practice: [
              "Clean your desktop into folders.",
              "Use Win + V clipboard history.",
              "Do 4 Pomodoro sessions in a day.",
            ],
          }),
        ],
        [
          Q(
            "Snap a window to the left on Windows?",
            ["Win + ←", "Ctrl + ←", "Alt + L", "Shift + ←"],
            0,
            "Window snapping.",
          ),
          Q(
            "Clipboard history on Windows?",
            ["Win + V", "Ctrl + H", "Alt + V", "Win + C"],
            0,
            "Multiple copied items.",
          ),
          Q(
            "Pomodoro technique uses…",
            ["25 min focus + 5 min break", "5 hours nonstop", "Random breaks", "No breaks"],
            0,
            "Focus cycles.",
          ),
        ],
        calcLab(
          "Time savings from shortcuts.",
          [
            {
              label: "Saving 6 seconds per action, 300 actions a day: minutes saved per day",
              answer: 30,
              tol: 0,
              unit: "min",
            },
            { label: "Over 22 working days: hours saved", answer: 11, tol: 0, unit: "h" },
            {
              label: "4 Pomodoro sessions of 25 min: focused minutes",
              answer: 100,
              tol: 0,
              unit: "min",
            },
          ],
          "6 × 300 ÷ 60; × 22 ÷ 60; 4 × 25.",
        ),
      ),
      lesson(
        "cs-accessibility",
        "Accessibility and ergonomics",
        7,
        "Computers can be adapted for everyone's needs, and good posture prevents pain and fatigue.",
        [
          UL(
            "Zoom and text size settings.",
            "High contrast and dark mode.",
            "Screen readers (Narrator, NVDA, Orca on Ubuntu).",
            "Voice typing (Win + H, Google Docs Voice typing).",
            "Screen at eye level, arms at 90°, feet flat.",
            "20-20-20 rule: every 20 minutes look 20 feet away for 20 seconds.",
          ),
          ...deep({
            about: [
              "Accessibility features help people with low vision, hearing or motor difficulties, and they help everyone sometimes (voice typing when tired, captions in noisy places).",
              "Ergonomics: laptops encourage bending the neck. Raise the laptop with books and use an external keyboard/mouse when possible. Take short breaks every hour.",
              "Blue light filters (Night Light) reduce eye strain at night and may help sleep.",
            ],
            steps: [
              "Increase text size if reading is hard.",
              "Try voice typing for one paragraph.",
              "Turn on Night Light in the evening.",
              "Adjust your chair and screen height.",
              "Set an hourly break reminder.",
            ],
            example:
              "A student with eye strain sets text to 125%, enables Night Light and follows 20-20-20. Headaches during long study sessions reduce.",
            mistakes: [
              "Working hunched over a laptop for hours.",
              "Tiny text causing squinting.",
              "No breaks.",
            ],
            practice: [
              "Enable voice typing and dictate a paragraph.",
              "Adjust display scaling.",
              "Set up your workstation ergonomically.",
            ],
          }),
        ],
        [
          Q(
            "The 20-20-20 rule helps…",
            ["Reduce eye strain", "Charge batteries", "Speed up Wi-Fi", "Save files"],
            0,
            "Eye breaks.",
          ),
          Q(
            "Voice typing shortcut on Windows?",
            ["Win + H", "Win + V", "Ctrl + H", "Alt + V"],
            0,
            "Dictation.",
          ),
          Q(
            "Screen should be…",
            ["At eye level", "Far below eyes", "Behind you", "Very close"],
            0,
            "Neck health.",
          ),
        ],
        matchLab(
          "Match the need to the feature.",
          ["Screen reader", "Voice typing", "Night Light"],
          [
            ["A blind user wants text read aloud", "Screen reader"],
            ["Typing is painful after an injury", "Voice typing"],
            ["Eye strain when studying at night", "Night Light"],
            ["Hear webpage content on Ubuntu (Orca)", "Screen reader"],
            ["Dictate notes quickly", "Voice typing"],
            ["Reduce blue light after 8 pm", "Night Light"],
          ],
          "Read aloud, speak to type, warmer screen.",
        ),
      ),
      lesson(
        "cs-zip",
        "Compressing and sharing files (ZIP)",
        8,
        "ZIP files bundle many files into one smaller package, perfect for sending projects, photos or assignments.",
        [
          UL(
            "Windows: right-click → Compress to ZIP file; right-click → Extract All.",
            "Ubuntu: right-click → Compress…; double-click to open; unzip file.zip in the terminal.",
            "ZIP keeps folder structure.",
            "Images and videos are already compressed, so they shrink little.",
            "Email limit is usually 25 MB; use a Drive link for bigger files.",
            "Never open .exe files inside ZIPs from strangers.",
          ),
          ...deep({
            about: [
              "Compression finds repeated patterns and stores them efficiently. Text, spreadsheets and code compress a lot (often 50–90%); JPG, MP4 and PDF files with images compress very little.",
              "Extracting into the right place matters: unzip -o file.zip inside a project folder overwrites files with the same names (this is how SwiftTech updates are applied). Check where files will go before extracting.",
              "Password-protected ZIPs (7-Zip, AES) protect sensitive documents, but share the password through a different channel (e.g. phone call, not the same email).",
            ],
            steps: [
              "Select several files.",
              "Compress them into one ZIP.",
              "Compare original and ZIP sizes.",
              "Extract to a new folder.",
              "Share the ZIP via Drive link if larger than 25 MB.",
            ],
            example:
              "A team project folder with 120 code files (18 MB) becomes a 3 MB ZIP. The 900 MB video folder only shrinks to 870 MB, so it's shared via a Google Drive link instead.",
            mistakes: [
              "Expecting videos to shrink a lot.",
              "Extracting into the wrong folder and overwriting files.",
              "Running programs from unknown ZIPs.",
            ],
            practice: [
              "ZIP and unzip a folder.",
              "Compare compression of a text file vs a photo.",
              "Unzip a file using the Ubuntu terminal.",
            ],
          }),
        ],
        [
          Q(
            "Which compresses best?",
            ["Text and code files", "MP4 videos", "JPG photos", "Already zipped files"],
            0,
            "Repeated patterns.",
          ),
          Q(
            "unzip -o file.zip does…",
            [
              "Extracts and overwrites existing files",
              "Deletes the ZIP",
              "Encrypts files",
              "Emails the ZIP",
            ],
            0,
            "-o = overwrite.",
          ),
          Q(
            "A 300 MB folder should be shared by…",
            ["A cloud link", "Email attachment", "SMS", "Fax"],
            0,
            "Email limits ~25 MB.",
          ),
        ],
        calcLab(
          "Compression maths.",
          [
            {
              label: "18 MB folder becomes 3 MB. Space saved (%)",
              answer: 83.33,
              tol: 0.002,
              unit: "%",
            },
            {
              label: "Email limit 25 MB: how many 3 MB ZIPs fit in one email (whole number)?",
              answer: 8,
              tol: 0,
              unit: "files",
            },
            { label: "900 MB → 870 MB. Saved (%)", answer: 3.33, tol: 0.01, unit: "%" },
          ],
          "(18 − 3) ÷ 18 × 100; floor(25 ÷ 3); 30 ÷ 900 × 100.",
        ),
      ),
      lesson(
        "cs-usb",
        "Flash drives, external disks and memory cards",
        7,
        "Removable storage moves files between computers and keeps extra backups, but needs careful handling.",
        [
          TABLE(
            ["Device", "Typical size", "Best for"],
            ["Flash drive", "16–256 GB", "Moving documents, installers"],
            ["External SSD/HDD", "500 GB–4 TB", "Backups, large media"],
            ["microSD card", "32–512 GB", "Phones, cameras, Raspberry Pi"],
            ["Cloud", "15 GB+ (free tiers)", "Off-site backup and sharing"],
          ),
          ...deep({
            about: [
              "Always eject (safely remove) before unplugging. Removing a drive while writing can corrupt files or the whole drive.",
              "File systems: FAT32 works everywhere but limits single files to 4 GB; exFAT works on Windows, Mac and Ubuntu with large files; NTFS is Windows-native; ext4 is Linux-native. Formatting erases everything.",
              "Fake-capacity flash drives are common in markets (sold as 128 GB but really 8 GB). Buy from trusted sellers and test with tools like H2testw (Windows) or f3 (Ubuntu).",
            ],
            steps: [
              "Plug in a flash drive.",
              "Scan it for malware.",
              "Copy files to it.",
              "Eject safely.",
              "Check its file system in Properties/Disks.",
            ],
            example:
              'A 6 GB video won\'t copy to a new flash drive ("file too large"). The drive is FAT32; reformatting it to exFAT (after backing up) fixes it.',
            mistakes: [
              "Unplugging without ejecting.",
              "Formatting a drive with the only copy of files.",
              "Buying cheap fake-capacity drives.",
            ],
            practice: [
              "Safely eject a drive.",
              "Check a drive's file system.",
              "Make a second backup on an external disk.",
            ],
          }),
        ],
        [
          Q(
            "FAT32 can't store single files larger than…",
            ["4 GB", "4 MB", "40 GB", "No limit"],
            0,
            "FAT32 limit.",
          ),
          Q(
            "Formatting a drive…",
            ["Erases all data", "Speeds it up only", "Copies files", "Adds space"],
            0,
            "Back up first.",
          ),
          Q(
            "Before unplugging a drive…",
            ["Eject it safely", "Shut down the internet", "Rename it", "Nothing"],
            0,
            "Avoid corruption.",
          ),
        ],
        matchLab(
          "Which file system fits?",
          ["exFAT", "FAT32", "ext4"],
          [
            ["Share 6 GB videos between Windows and Mac", "exFAT"],
            ["Old car radio that only reads simple drives with small MP3s", "FAT32"],
            ["Ubuntu-only internal data partition", "ext4"],
            ["Large files on a drive used by Windows and Ubuntu", "exFAT"],
            ["Very old devices needing maximum compatibility", "FAT32"],
            ["Linux server disk", "ext4"],
          ],
          "exFAT for big cross-platform files; FAT32 for old devices; ext4 for Linux.",
        ),
      ),
    ]),
    chapter("Care, security and troubleshooting", "advanced", [
      lesson(
        "cs-maintenance",
        "Computer maintenance",
        9,
        "Regular maintenance keeps computers fast, safe and long-lasting.",
        [
          UL(
            "Install updates regularly.",
            "Keep at least 15–20% storage free.",
            "Uninstall unused programs; remove startup apps.",
            "Clean dust and vents; don't block airflow.",
            "Use a surge protector or UPS (power fluctuations are common).",
            "Care for the battery: avoid extreme heat; don't keep at 100% plugged in all day if the laptop offers battery-care settings.",
          ),
          ...deep({
            about: [
              "Heat damages electronics. Using a laptop on a bed or pillow blocks vents; use a hard surface or a cooling pad. Dust inside fans makes the computer loud and hot; professional cleaning once a year helps.",
              "Power quality in many areas is unstable. A UPS gives time to save work during outages and protects against surges; a surge protector is the minimum.",
              "Startup programs slow boot time. On Windows use Task Manager → Startup; on Ubuntu, Startup Applications.",
            ],
            steps: [
              "Run updates.",
              "Check storage and delete/move large files.",
              "Disable unnecessary startup apps.",
              "Clean the keyboard and screen safely.",
              "Plug into a surge protector or UPS.",
            ],
            example:
              "A lab's computers fail often after power surges. Installing UPS units and surge protectors stops the failures, saving repair costs.",
            mistakes: [
              "Laptop on beds blocking vents.",
              "Storage 99% full.",
              "Plugging directly into unstable sockets.",
            ],
            practice: [
              "Free up 5 GB of storage.",
              "Disable 3 startup apps.",
              "Check your computer's battery health.",
            ],
          }),
        ],
        [
          Q(
            "Why keep 15–20% storage free?",
            [
              "The system needs space for updates and temporary files",
              "To look nice",
              "It's required by law",
              "No reason",
            ],
            0,
            "Performance.",
          ),
          Q(
            "Best protection from power surges?",
            ["UPS or surge protector", "Unplugging the mouse", "Dark mode", "Antivirus"],
            0,
            "Electrical protection.",
          ),
          Q(
            "Laptop overheating cause?",
            ["Blocked vents and dust", "Too much RAM", "Dark wallpaper", "Fast internet"],
            0,
            "Airflow.",
          ),
        ],
        orderLab(
          "Order a monthly maintenance routine.",
          [
            "Back up important files",
            "Install system and app updates",
            "Uninstall unused programs",
            "Disable unnecessary startup apps",
            "Free up storage space",
            "Clean keyboard, screen and vents",
          ],
          "Backup first, then maintain.",
        ),
      ),
      lesson(
        "cs-security",
        "Basic computer security",
        9,
        "Simple habits protect you from most threats: strong passwords, updates, antivirus, careful downloads and backups.",
        [
          UL(
            "Unique, long passwords (passphrases) and a password manager.",
            "Two-factor authentication on important accounts.",
            "Keep OS, browser and apps updated.",
            "Use built-in antivirus (Microsoft Defender) and don't disable it.",
            "Don't plug in unknown flash drives.",
            "Lock your screen when away (Win + L / Super + L).",
          ),
          ...deep({
            about: [
              "Flash drives spread malware in shared computers (cyber cafés, labs, print shops). Scan drives, show hidden files, and don't run unknown programs from them.",
              "Phishing is the most common attack: fake emails, SMS or WhatsApp messages leading to fake login pages. Check addresses and never share OTPs or PINs.",
              "Backups protect against ransomware (malware that locks files and demands payment). With a recent offline or cloud backup, you can restore without paying.",
            ],
            steps: [
              "Enable automatic updates.",
              "Check that antivirus is active.",
              "Turn on 2FA for email.",
              "Set a screen lock timeout.",
              "Back up important files.",
            ],
            example:
              "A student's flash drive from a print shop shows her folders as shortcuts and her files disappear. A scan removes the malware, and unhiding files restores her documents.",
            mistakes: [
              "Same password everywhere.",
              "Disabling antivirus to install cracked software.",
              "Leaving computers unlocked in labs.",
            ],
            practice: [
              "Turn on 2FA for one account.",
              "Scan a flash drive.",
              "Lock your screen with Win + L.",
            ],
          }),
        ],
        [
          Q(
            "Lock your screen quickly with…",
            ["Win + L", "Ctrl + L", "Alt + F4", "Win + D"],
            0,
            "Locks the session.",
          ),
          Q(
            "Best defence against ransomware losses?",
            ["Recent backups", "Bigger screen", "More RAM", "Disabling updates"],
            0,
            "Restore without paying.",
          ),
          Q(
            "Unknown flash drive found in a lab. You should…",
            ["Not plug it in", "Open all files", "Run the .exe inside", "Share it"],
            0,
            "Possible malware.",
          ),
        ],
        matchLab(
          "Good security habit or risk?",
          ["Good habit", "Risk"],
          [
            ["Using a password manager", "Good habit"],
            ["Writing your PIN on the phone back", "Risk"],
            ["Enabling automatic updates", "Good habit"],
            ['Sharing an OTP with a "bank agent" on the phone', "Risk"],
            ["Locking the screen before leaving", "Good habit"],
            ["Opening .exe files from email attachments", "Risk"],
          ],
          "Protect accounts and devices.",
        ),
      ),
      lesson(
        "cs-troubleshoot",
        "Troubleshooting common problems",
        10,
        "Most computer problems can be solved with a calm, step-by-step approach before calling a technician.",
        [
          TABLE(
            ["Problem", "First checks"],
            ["Won't turn on", "Charger/socket, battery, hold power 15 s"],
            ["Very slow", "Task Manager/System Monitor, storage, startup apps, malware"],
            ["No internet", "Wi-Fi on? other devices? restart router; forget and reconnect"],
            ["No sound", "Volume/mute, output device, drivers"],
            ["App frozen", "Wait, then Task Manager (Ctrl + Shift + Esc) → End task"],
            ["Printer won't print", "Online? paper? queue? default printer?"],
          ),
          ...deep({
            about: [
              'The troubleshooting method: identify the problem precisely, check the simplest causes first, change one thing at a time, test, and note what worked. "Have you tried restarting?" solves many issues because it clears temporary states.',
              "Isolate the cause: if other devices have internet, the problem is your device; if none do, it's the router or provider. If a file opens on another computer, the problem is your software.",
              'Search the exact error message online; others have usually solved it. Be careful with "fixes" that require downloading unknown tools.',
            ],
            steps: [
              "Describe the problem precisely.",
              "Check power, cables and basic settings.",
              "Restart the app or computer.",
              "Isolate: test with another device/file.",
              "Search the exact error message.",
              "Ask for help with clear details.",
            ],
            example:
              "A laptop has no internet. Phones on the same Wi-Fi work, so the router is fine. Forgetting the network and reconnecting with the password solves it.",
            mistakes: [
              "Changing many settings at once.",
              "Ignoring error messages.",
              'Installing random "PC cleaner" tools.',
            ],
            practice: [
              "End a frozen app with Task Manager.",
              "Diagnose a no-internet problem using isolation.",
              "Write a clear help request with details.",
            ],
          }),
        ],
        [
          Q(
            "Task Manager shortcut?",
            ["Ctrl + Shift + Esc", "Ctrl + T", "Alt + Tab", "Win + E"],
            0,
            "Opens Task Manager.",
          ),
          Q(
            "Your phone has Wi-Fi but laptop doesn't. The problem is probably…",
            ["The laptop", "The router", "The internet provider", "The phone"],
            0,
            "Isolation.",
          ),
          Q(
            "Best first step for many problems?",
            ["Restart", "Reinstall Windows", "Buy a new PC", "Open the case"],
            0,
            "Clears temporary issues.",
          ),
        ],
        orderLab(
          'Order the troubleshooting steps for "No internet on my laptop".',
          [
            "Check if Wi-Fi is turned on",
            "Check if other devices have internet",
            "Restart the laptop's Wi-Fi",
            "Forget the network and reconnect",
            "Restart the router if no device works",
            "Contact the provider with details",
          ],
          "Simple → isolate → reset → escalate.",
        ),
      ),
      lesson(
        "cs-networks",
        "Wi-Fi, mobile data and hotspots",
        8,
        "Understanding connections helps you get online reliably and save data.",
        [
          UL(
            "Wi-Fi: wireless local network from a router.",
            "Mobile data: 3G/4G/5G from your SIM.",
            "Hotspot: phone shares mobile data with other devices.",
            "Speed (Mbps) vs data amount (GB).",
            "Metered connections limit background downloads.",
            "Public Wi-Fi: avoid banking; prefer HTTPS.",
          ),
          ...deep({
            about: [
              "Speed is like water pressure (Mbps), data is the amount of water (GB). A 10 Mbps connection downloads roughly 1.25 MB per second; a 1 GB file takes about 13–14 minutes.",
              "Data-hungry activities: video streaming (HD ~1.5–3 GB/hour), system updates, cloud sync. Light activities: email, messaging, browsing text.",
              "Public Wi-Fi (cafés, hotels) can be monitored. Use HTTPS sites, avoid sensitive logins, and turn off file sharing.",
            ],
            steps: [
              "Check your connection speed (speedtest).",
              "Set hotspot connections as metered.",
              "Pause cloud sync on mobile data.",
              "Download big files on Wi-Fi.",
              "Forget unused public networks.",
            ],
            example:
              "A student's 5 GB bundle disappears in one day after connecting a laptop to a hotspot. Windows updates and Google Drive sync were running. Setting the connection as metered stops it.",
            mistakes: [
              "Confusing Mbps (speed) with MB (size).",
              "Hotspot without metered settings.",
              "Banking on public Wi-Fi.",
            ],
            practice: [
              "Run a speed test.",
              "Calculate download time for a 2 GB file.",
              "Set your hotspot as metered.",
            ],
          }),
        ],
        [
          Q(
            "Mbps measures…",
            ["Speed", "Total data", "Storage", "Battery"],
            0,
            "Megabits per second.",
          ),
          Q(
            "Which uses the most data?",
            ["HD video streaming", "Text email", "WhatsApp text chat", "Reading a PDF offline"],
            0,
            "Video is heavy.",
          ),
          Q(
            "On public Wi-Fi avoid…",
            ["Sensitive logins like banking", "Reading news", "Checking the weather", "Maps"],
            0,
            "Possible monitoring.",
          ),
        ],
        calcLab(
          "Speed and data (1 byte = 8 bits; 1 GB = 1000 MB).",
          [
            { label: "At 8 Mbps, MB downloaded per second", answer: 1, tol: 0, unit: "MB/s" },
            {
              label: "Time to download a 1.8 GB file at 8 Mbps (minutes)",
              answer: 30,
              tol: 0,
              unit: "min",
            },
            { label: "2 hours of HD video at 2 GB/hour uses (GB)", answer: 4, tol: 0, unit: "GB" },
          ],
          "8 ÷ 8; 1800 MB ÷ 1 MB/s ÷ 60; 2 × 2.",
        ),
      ),
      lesson(
        "cs-digital-life",
        "Digital citizenship and online etiquette",
        8,
        "Being online responsibly means protecting your reputation, respecting others and thinking before sharing.",
        [
          UL(
            "Your posts can be seen by future employers.",
            "Think before forwarding: is it true, kind, necessary?",
            "Respect copyright: credit creators.",
            "Protect personal information (ID numbers, address, location).",
            "Report harassment and scams.",
            "Healthy screen time habits.",
          ),
          ...deep({
            about: [
              'Misinformation spreads quickly on WhatsApp and social media. Check facts with reliable sources before forwarding health tips, news or "urgent" warnings.',
              "Digital footprint: search your own name occasionally. Adjust privacy settings so only intended people see personal posts.",
              "Cyberbullying and harassment are serious. Block, report, keep evidence (screenshots) and tell someone you trust. Tanzania's Cybercrimes Act addresses various online offences.",
            ],
            steps: [
              "Review privacy settings on your social apps.",
              "Search your name online.",
              "Verify one forwarded message before sharing.",
              "Remove personal info from public profiles.",
              "Set a daily screen-time limit.",
            ],
            example:
              "A forwarded message claims a bank will close accounts unless people send their PIN. A student checks the bank's official page, confirms it's a scam and warns her family instead of forwarding it.",
            mistakes: [
              "Forwarding unverified messages.",
              "Posting your ID or exam results publicly.",
              "Sharing others' photos without permission.",
            ],
            practice: [
              "Update privacy settings on 2 apps.",
              "Fact-check one forwarded message.",
              "Write 3 personal rules for online behaviour.",
            ],
          }),
        ],
        [
          Q(
            "Before forwarding a message ask…",
            [
              "Is it true, kind and necessary?",
              "Is it long?",
              "Has it emojis?",
              "Who sent it first?",
            ],
            0,
            "Think before sharing.",
          ),
          Q(
            "Digital footprint means…",
            ["The traces you leave online", "Your keyboard", "Your password", "Your phone case"],
            0,
            "Online history.",
          ),
          Q(
            "If harassed online you should…",
            [
              "Block, report, keep evidence, tell someone",
              "Reply angrily",
              "Delete your phone",
              "Ignore forever",
            ],
            0,
            "Protect yourself.",
          ),
        ],
        writeLab(
          'Write a short, polite reply (30–80 words) to a family WhatsApp group explaining that a forwarded "bank PIN" message is a scam and what to do.',
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 80, label: "No more than 80 words" },
            {
              type: "any",
              words: ["scam", "fake", "uongo", "utapeli"],
              label: "Says it's a scam/fake",
            },
            {
              type: "any",
              words: ["pin", "password", "otp"],
              label: "Warns about sharing PIN/OTP",
            },
            {
              type: "any",
              words: ["official", "call the bank", "website", "rasmi"],
              label: "Points to an official source",
            },
          ],
          "Kind tone → it's fake → never share PIN/OTP → check official channel.",
          {
            rows: 5,
            example:
              "Hi family, please be careful: this message is a scam. Banks never ask for your PIN or OTP by WhatsApp or phone. Don't click the link or share any codes. If you're worried about your account, call the number on the back of your bank card or check the bank's official website.",
          },
        ),
      ),
      lesson(
        "cs-buying",
        "Choosing and buying a computer",
        8,
        "Buying the right computer for your budget and needs saves money and frustration for years.",
        [
          TABLE(
            ["User", "Minimum suggestion (2026)"],
            ["Office/school work", "Recent i3/Ryzen 3, 8 GB RAM, 256 GB SSD"],
            ["Programming", "i5/Ryzen 5, 8–16 GB RAM, 512 GB SSD"],
            ["Design/video editing", "i5/i7 or Ryzen 5/7, 16 GB RAM, 512 GB+ SSD, better GPU"],
            [
              "Engineering software (CAD, simulation)",
              "i5/i7, 16 GB RAM, dedicated GPU, check software requirements",
            ],
          ),
          ...deep({
            about: [
              "Used/refurbished business laptops (e.g. ThinkPad, EliteBook, Latitude) offer good value: strong build, replaceable parts. Check battery health, screen, keyboard, ports and charger, and ask for a warranty.",
              "Check: SSD (not HDD), RAM upgradeable, screen resolution (1920×1080 preferred), battery life, weight, and genuine OS. Test it in the shop: open several apps, connect to Wi-Fi, play sound, check the camera.",
              "Beware of fake specs and stolen devices: buy from reputable sellers, ask for receipts and check serial numbers.",
            ],
            steps: [
              "Define your needs and budget.",
              "Choose minimum specs from the table.",
              "Compare 3 options.",
              "Test the device before paying.",
              "Get a receipt and warranty.",
            ],
            example:
              "A student with TSh 900,000 buys a refurbished EliteBook with i5, 16 GB RAM and 512 GB SSD instead of a new low-end laptop with 4 GB RAM and HDD. It handles programming and design smoothly.",
            mistakes: [
              "Choosing by appearance only.",
              "Not testing before paying.",
              "No receipt or warranty.",
            ],
            practice: [
              "Write your needs and budget.",
              "Compare 3 laptops in a table.",
              "Make a pre-purchase test checklist.",
            ],
          }),
        ],
        [
          Q(
            "For programming, a good minimum RAM is…",
            ["8–16 GB", "2 GB", "512 MB", "64 GB always"],
            0,
            "Multitasking with tools.",
          ),
          Q(
            "Most important speed factor for storage?",
            ["SSD instead of HDD", "Colour of the case", "Keyboard lights", "Brand sticker"],
            0,
            "SSD is much faster.",
          ),
          Q(
            "Before paying for a used laptop…",
            [
              "Test it and get a receipt/warranty",
              "Pay first",
              "Skip testing",
              "Buy without charger",
            ],
            0,
            "Avoid problems.",
          ),
        ],
        calcLab(
          "Compare value: Laptop A TSh 950,000 (8 GB RAM, 256 GB SSD); Laptop B TSh 1,200,000 (16 GB RAM, 512 GB SSD).",
          [
            { label: "Price difference", answer: 250000, tol: 0, unit: "TSh" },
            { label: "Cost per GB of SSD for A", answer: 3710.94, tol: 0.001, unit: "TSh/GB" },
            { label: "Cost per GB of SSD for B", answer: 2343.75, tol: 0.001, unit: "TSh/GB" },
          ],
          "1,200,000 − 950,000; price ÷ storage.",
        ),
      ),
      lesson(
        "cs-career",
        "Computer skills for jobs and next steps",
        8,
        "Computer skills are required in almost every job. Show them clearly and keep learning.",
        [
          UL(
            'List specific skills on your CV (e.g. "Excel: SUMIFS, PivotTables").',
            "Get certificates where useful (ICDL, Microsoft, Google).",
            "Build a portfolio of documents, spreadsheets or projects.",
            "Practise typing speed and accuracy.",
            "Learn a specialised path: data, design, programming, IT support, networking.",
          ),
          ...deep({
            about: [
              'Employers prefer specific evidence: "Created a sales dashboard in Excel used by 5 managers" is stronger than "good computer skills".',
              "IT support is a common entry job: helping users, installing software, fixing printers and networks, managing accounts. Courses in networking and cybersecurity build on this foundation.",
              "SwiftTech Academy courses can form a learning path: Basic Computer Skills → Word/Excel/Google → Python or Networking → specialised courses.",
            ],
            steps: [
              "List your current computer skills specifically.",
              "Choose one path to deepen.",
              "Complete one course and its exam.",
              "Create one portfolio piece.",
              "Update your CV and LinkedIn.",
            ],
            example:
              'A graduate lists "Excel (PivotTables, XLOOKUP), Google Workspace, basic Python, touch typing 45 WPM" with a sample dashboard link. She is invited to two interviews in a week.',
            mistakes: [
              "Vague skill descriptions.",
              "No proof of skills.",
              "Stopping learning after basics.",
            ],
            practice: [
              "Rewrite your CV skills section.",
              "Choose your next course.",
              "Create one portfolio sample.",
            ],
          }),
        ],
        [
          Q(
            "Which CV skill line is strongest?",
            [
              "Excel: PivotTables, XLOOKUP; built a sales dashboard",
              "Good computer skills",
              "Computer literate",
              "Knows Microsoft",
            ],
            0,
            "Specific with evidence.",
          ),
          Q(
            "A common entry-level IT job is…",
            ["IT support", "CEO", "Pilot", "Doctor"],
            0,
            "Helping users and systems.",
          ),
          Q(
            "Best proof of skills?",
            [
              "A portfolio of real work",
              "Claims only",
              "Photos of a computer",
              "Long lists of buzzwords",
            ],
            0,
            "Show, don't tell.",
          ),
        ],
        writeLab(
          'Write a CV "Computer skills" section (30–80 words) with at least 4 specific skills and one measurable achievement.',
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 80, label: "No more than 80 words" },
            {
              type: "count",
              pattern: "excel|word|powerpoint|google|python|canva|typing|ubuntu|linux|networking",
              min: 4,
              label: "Names at least 4 specific tools/skills",
            },
            { type: "count", pattern: "\\d+", min: 1, label: "Includes a measurable achievement" },
          ],
          "Tool + specific feature + achievement with a number.",
          {
            rows: 5,
            example:
              "Excel: SUMIFS, PivotTables and dashboards (built a monthly sales dashboard used by 4 managers). Word: styles, TOC, mail merge. Google Workspace: Docs, Sheets, Forms. Python: basic scripts for data cleaning. Ubuntu Linux terminal basics. Touch typing at 45 WPM with 97% accuracy.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A laptop is very slow and has an HDD with 4 GB RAM. Best upgrade for the money?",
      [
        "Replace HDD with SSD (and add RAM if possible)",
        "New wallpaper",
        "Disable updates",
        "Install a PC cleaner from ads",
      ],
      0,
      "SSD gives the biggest boost.",
    ),
    Q(
      "A file is named report.pdf.exe. What do you do?",
      [
        "Don't open it; it's a program pretending to be a PDF",
        "Open it",
        "Forward it",
        "Rename it to .pdf",
      ],
      0,
      "Disguised malware.",
    ),
    Q(
      "Your phone has internet on Wi-Fi but your laptop doesn't.",
      [
        "Troubleshoot the laptop (forget/reconnect, restart Wi-Fi)",
        "Call the provider immediately",
        "Replace the router",
        "Buy a new laptop",
      ],
      0,
      "Isolation shows the laptop is the issue.",
    ),
    Q(
      "A 5 GB bundle disappears after connecting a laptop to a hotspot. Prevention?",
      [
        "Set the connection as metered and pause sync/updates",
        "Use brighter screen",
        "Turn off the phone",
        "Use incognito",
      ],
      0,
      "Background data.",
    ),
    Q(
      "Safest way to get LibreOffice?",
      [
        "From the official libreoffice.org site or Ubuntu Software",
        "From a pop-up ad",
        "From a WhatsApp group .exe",
        "From a cracked site",
      ],
      0,
      "Trusted sources.",
    ),
    Q(
      "Which terminal command deletes permanently?",
      ["rm", "mv", "ls", "cd"],
      0,
      "No recycle bin.",
    ),
    Q(
      "What's the difference between sync and backup?",
      [
        "Sync mirrors deletions; backups keep separate recoverable copies",
        "No difference",
        "Backup is only online",
        "Sync is offline only",
      ],
      0,
      "Recovery needs backups.",
    ),
    Q(
      "You must print pages 1–5 and 9 of a report.",
      ["Enter 1-5, 9 in the page range", "Print all", "Print 9 only", "Print 1-9"],
      0,
      "Page ranges save paper.",
    ),
    Q(
      "A frozen app won't close.",
      [
        "Task Manager (Ctrl + Shift + Esc) → End task",
        "Unplug the computer immediately",
        "Reinstall Windows",
        "Wait for a week",
      ],
      0,
      "Force-close safely.",
    ),
    Q(
      "Download time for 1.2 GB at 8 Mbps (1 MB/s)?",
      ["20 minutes", "2 minutes", "1.2 hours", "8 minutes"],
      0,
      "1200 s = 20 min.",
    ),
    Q(
      "Before buying a used laptop you should…",
      [
        "Test it and get a receipt and warranty",
        "Pay first and test later",
        "Check only the colour",
        "Skip the charger",
      ],
      0,
      "Avoid fraud and defects.",
    ),
    Q(
      'A "bank agent" calls asking for your OTP to "secure your account".',
      [
        "Refuse; it's a scam; contact the bank's official number",
        "Share the OTP",
        "Share your PIN only",
        "Send money to verify",
      ],
      0,
      "Never share OTPs.",
    ),
  ],
};
