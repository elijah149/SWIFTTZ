import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "cs-parts": M(
    "Every computer follows the same model: input (keyboard, mouse, microphone), processing (CPU), memory (RAM for active work), storage (SSD or HDD for files), and output (screen, speakers, printer). The motherboard connects everything and the power supply feeds it. Performance depends on balance: a fast CPU with too little RAM, or a slow hard disk, still feels slow.",
    "A student laptop with 4 GB RAM and a hard disk struggles with many browser tabs. Upgrading to 8 GB RAM and an SSD makes it feel like a new machine for a fraction of the price of replacing it.",
    [
      ["CPU", "Central processing unit: executes instructions"],
      ["RAM", "Temporary working memory, cleared when powered off"],
      ["SSD", "Fast storage using flash memory, no moving parts"],
    ],
    "When buying or upgrading, an SSD gives the biggest everyday speed improvement for most users.",
  ),
  "cs-os": M(
    "The operating system (OS) manages hardware, runs applications, controls files and provides the user interface. Windows dominates offices, macOS runs on Apple computers, Linux distributions such as Ubuntu power servers and many developer machines, and Android and iOS run phones. The OS also handles updates, user accounts and security permissions.",
    "A school revives old computers by installing Ubuntu, which runs well on modest hardware, is free and includes LibreOffice. Students learn both Windows and Linux skills.",
    [
      ["Operating system", "Software that manages the computer and runs apps"],
      ["Distribution (distro)", "A packaged version of Linux, e.g. Ubuntu"],
      ["User account", "A login with its own files and permissions"],
    ],
    "Install updates regularly. Most security problems target outdated systems.",
  ),
  "cs-keyboard": M(
    "Efficient input saves hours. Learn the modifier keys (Ctrl, Alt, Shift, Windows/Super), common shortcuts (Ctrl + C, V, X, Z, Y, S, A, F, P), text navigation (Ctrl + arrow keys, Home, End), selection with Shift, and mouse actions (single, double, right click, drag, scroll). On touchpads, two-finger scroll and right-click are standard.",
    "An office assistant who learns Ctrl + F, Ctrl + S and Shift + arrow selection finishes document edits much faster than a colleague who uses only the mouse and menus.",
    [
      ["Shortcut", "Key combination performing a command"],
      ["Modifier key", "Key used with others, e.g. Ctrl or Shift"],
      ["Context menu", "Menu that appears on right-click"],
    ],
    "Learn one new shortcut each day for a month. They quickly become automatic.",
  ),
  "cs-typing": M(
    "Touch typing means typing without looking at the keys, using all fingers from the home row (ASDF JKL;). Accuracy comes first; speed follows naturally. Average typists reach about 40 words per minute; professionals often exceed 60. Good posture, relaxed wrists and short daily practice sessions make the biggest difference.",
    "A data entry clerk improves from 25 to 55 words per minute after a month of 15-minute daily practice on a free typing website, doubling her productivity.",
    [
      ["Home row", "The middle row where fingers rest"],
      ["WPM", "Words per minute: typing speed"],
      ["Accuracy", "Percentage of correctly typed characters"],
    ],
    "Do not look down. Cover your hands with a cloth if necessary; your fingers will learn faster.",
  ),
  "cs-files": M(
    "Files are stored in folders arranged in a tree starting from a drive (C:\\ on Windows, / on Linux). File extensions (.docx, .pdf, .jpg, .xlsx, .mp4) tell the system which application opens them. Good organisation uses clear folder structures, consistent naming (2026-12-11_Invoice_ClientName.pdf) and regular clean-up. Show file extensions in settings to avoid confusion and some malware tricks.",
    "A small business sets up folders by year, then by category (Invoices, Receipts, Contracts). Any staff member can find last March's supplier invoice in seconds.",
    [
      ["Path", "The location of a file, e.g. Documents/Work/report.docx"],
      ["Extension", "Suffix showing file type, e.g. .pdf"],
      ["Directory", "Another word for folder"],
    ],
    "Start dates in file names with year-month-day. Files then sort in correct order automatically.",
  ),
  "cs-install": M(
    "Install software only from trusted sources: official websites, the Microsoft Store, Ubuntu Software or package managers (apt). During installation, read each screen and untick bundled extras. Remove unwanted programs through Settings → Apps (Windows) or the software centre/apt (Ubuntu). Pirated software often contains malware and offers no updates.",
    "A user downloads a 'free' cracked editing program and later finds his browser redirecting to scam pages. Uninstalling it, scanning for malware and switching to a free legitimate alternative solves the problem.",
    [
      ["Installer", "Program that copies software onto the computer"],
      ["Bundleware", "Unwanted extra software included in installers"],
      ["Package manager", "Tool that installs and updates software (e.g. apt)"],
    ],
    "Many excellent free tools exist: LibreOffice, GIMP, VLC, Inkscape, Audacity. You rarely need pirated software.",
  ),
  "cs-internet": M(
    "The web is accessed through browsers such as Chrome, Firefox and Edge. Effective search uses specific keywords, quotation marks for exact phrases, site: to search one website and minus (−) to exclude words. Evaluate sources: check the author, date, domain and whether other reliable sources agree. Bookmarks, tabs and history help organise browsing.",
    'A student searching for scholarships uses "scholarship" site:go.tz 2026 to find official government pages rather than scam sites.',
    [
      ["URL", "Web address, e.g. https://www.example.com"],
      ["HTTPS", "Encrypted connection to a website"],
      ["Search operator", "Symbol or word refining a search, e.g. site:"],
    ],
    "Before trusting a website, check the address carefully. Scam sites often use names that look almost correct.",
  ),
  "cs-email": M(
    "Email remains the professional communication standard. A good email has a clear subject, a greeting, a concise message, a polite closing and a signature with contact details. Use To for main recipients, CC for those who need to know and BCC to hide addresses in group emails. Attach files carefully and mention them in the message. Organise with folders, labels and filters.",
    "A job applicant sends a CV with the subject 'Application: Junior IT Officer – Asha Mwakyusa', a short professional message and a correctly named PDF attachment. The recruiter finds it easily among hundreds of emails.",
    [
      ["CC / BCC", "Copy / blind copy recipients"],
      ["Attachment", "File sent with an email"],
      ["Signature", "Contact details added at the end of emails"],
    ],
    "Use a professional address, such as firstname.lastname@..., for job applications.",
  ),
  "cs-cloud": M(
    "Cloud storage (Google Drive, OneDrive, Dropbox) keeps files on internet servers, accessible from any device and shareable with links. Syncing keeps local and cloud copies the same. Backups protect against loss; the 3-2-1 rule recommends three copies, on two types of media, with one off-site. Sync is not backup: deleting a synced file can delete it everywhere.",
    "A student's laptop is stolen the week before final project submission. Because her project folder was synced to Google Drive and backed up to a flash disk, she continues on a library computer without losing work.",
    [
      ["Sync", "Keeping files identical across devices"],
      ["Backup", "Separate copy kept for recovery"],
      ["Version history", "Ability to restore earlier versions of a file"],
    ],
    "Check sharing settings before sending links. 'Anyone with the link' means exactly that.",
  ),
  "cs-office": M(
    "Office applications cover most work tasks: word processing (Word, Google Docs, LibreOffice Writer), spreadsheets (Excel, Sheets, Calc), presentations (PowerPoint, Slides, Impress) and email/calendar. Files can usually be exchanged between suites, but complex formatting may shift. Saving as PDF preserves layout when sharing documents that should not be edited.",
    "An NGO uses Google Docs for collaborative proposals, Excel for budgets and PowerPoint for donor meetings, then exports final versions to PDF for submission.",
    [
      ["Office suite", "A package of productivity applications"],
      ["Compatibility", "Ability to open files from other programs"],
      ["PDF", "Fixed-layout document format"],
    ],
    "Learn the core skills once; they transfer between Microsoft, Google and LibreOffice tools.",
  ),
  "cs-print-scan": M(
    "To print, install the correct driver, choose the printer, set copies, pages, orientation, colour and paper size, and preview first. Scanners and multifunction printers create digital copies; save scans as PDF for documents and JPEG/PNG for photos. Phone apps (Google Drive scan, Microsoft Lens) create clean scans when no scanner is available.",
    "A student uses Microsoft Lens to scan signed forms into a single PDF and emails it within minutes, without visiting a stationery shop.",
    [
      ["Printer driver", "Software that lets the computer communicate with a printer"],
      ["Print preview", "View of how pages will print"],
      ["DPI", "Dots per inch: scan or print resolution"],
    ],
    "Scan documents at 200–300 DPI. Higher values create huge files with little visible benefit.",
  ),
  "cs-video-calls": M(
    "Video calls (Zoom, Google Meet, Microsoft Teams) need a stable connection, working camera and microphone, and good etiquette: join on time, mute when not speaking, use a neutral background, look at the camera and use chat for links and questions. Online learning platforms combine videos, quizzes and assignments; self-discipline and a study schedule are essential.",
    "A job interview over Zoom goes smoothly because the candidate tested audio beforehand, sat facing a window for good light and closed other apps that were using bandwidth.",
    [
      ["Mute", "Turning off your microphone"],
      ["Screen share", "Showing your screen to call participants"],
      ["Bandwidth", "Amount of data your connection can carry"],
    ],
    "If the connection is weak, turn off video and keep audio. Being heard matters most.",
  ),
  "cs-mobile": M(
    "Smartphones are powerful work tools: email, documents, scanning, mobile money, navigation, cloud storage and communication. Manage storage by clearing unused apps and backing up photos. Protect the phone with a screen lock, app updates and careful app permissions. Productivity apps such as Google Docs, Microsoft Office and calendar apps sync with computers.",
    "A field officer collects survey data on her phone, photographs receipts for expense claims and joins team meetings via Google Meet, all while travelling between villages.",
    [
      ["App permissions", "Access an app has to camera, location, contacts"],
      ["Storage management", "Freeing space and organising files"],
      ["Two-factor authentication", "Extra login verification, often via phone"],
    ],
    "Review app permissions regularly. A flashlight app does not need access to your contacts.",
  ),
  "cs-terminal": M(
    "The terminal is a text interface for controlling the computer with commands. Essential Ubuntu commands: pwd (where am I), ls (list), cd (change directory), mkdir (make folder), cp, mv, rm (copy, move, remove), cat and less (view files), sudo apt update/install (software) and man (manual). Commands are powerful and some, like rm, cannot be undone.",
    "A developer installs software, updates the system and organises project files from the terminal in seconds, tasks that would take many clicks in a graphical interface.",
    [
      ["Shell", "Program interpreting commands, e.g. Bash"],
      ["sudo", "Runs a command with administrator rights"],
      ["Tab completion", "Pressing Tab to auto-complete names"],
    ],
    "Use Tab to complete file names and the up arrow to repeat commands. Double-check before running rm or sudo commands.",
  ),
  "cs-shortcuts-pro": M(
    "Productivity comes from habits as much as tools: organised files, a clean desktop, keyboard shortcuts, text templates, clipboard history (Windows + V), window snapping (Windows + arrows), virtual desktops and focus modes. Reduce distractions by closing unused tabs and turning off non-essential notifications during focused work.",
    "An office worker uses window snapping to compare two documents side by side and clipboard history to paste several items, cutting a reporting task from an hour to twenty minutes.",
    [
      ["Clipboard history", "List of recently copied items"],
      ["Window snapping", "Arranging windows side by side quickly"],
      ["Focus mode", "Setting that silences notifications"],
    ],
    "Automate repeated text with templates or saved replies; small savings add up to hours each month.",
  ),
  "cs-accessibility": M(
    "Accessibility features help everyone, especially people with disabilities: screen readers (Narrator, NVDA, Orca), magnification, high contrast, captions, speech-to-text and keyboard-only navigation. Ergonomics prevents strain: screen at eye level, elbows at 90°, feet flat, good lighting and breaks every 30–60 minutes using the 20-20-20 rule for eyes.",
    "An office adjusts monitor heights and chairs and enables captions in meetings for a hearing-impaired colleague. Everyone reports less neck pain and better meetings.",
    [
      ["Screen reader", "Software that reads screen content aloud"],
      ["Ergonomics", "Designing work to fit the body"],
      ["20-20-20 rule", "Every 20 min, look 20 feet away for 20 s"],
    ],
    "Increase text size (Ctrl + plus) instead of squinting. Comfort improves productivity.",
  ),
  "cs-zip": M(
    "Compression reduces file size and bundles many files into one archive. ZIP is universally supported; 7z and RAR compress more but need extra software. Compress folders before emailing, and extract archives before editing files inside. Images and videos are already compressed, so zipping them saves little. Archives can be password-protected for privacy.",
    "A student zips a project folder of 40 files into one archive, making it easy to upload to the learning platform as a single submission.",
    [
      ["Archive", "A single file containing compressed files"],
      ["Extract", "Unpack files from an archive"],
      ["Compression ratio", "How much smaller the compressed file is"],
    ],
    "Be careful with ZIP files from unknown senders; they are a common way to deliver malware.",
  ),
  "cs-usb": M(
    "Removable storage includes flash drives, external hard disks, SSDs and memory cards. Capacity, speed (USB 2.0 vs 3.x) and file system (FAT32, exFAT, NTFS, ext4) affect compatibility and performance. Always use 'Safely remove' or 'Eject' to avoid corrupting data. Fake high-capacity flash drives are common; test them with tools like H2testw or f3.",
    "A photographer copies a 6 GB video to a flash drive formatted as FAT32 and gets an error. Reformatting as exFAT, which supports files over 4 GB, solves it.",
    [
      ["File system", "How data is organised on a drive"],
      ["exFAT", "File system compatible with Windows, Mac and many devices, supports large files"],
      ["Eject", "Safely disconnecting a storage device"],
    ],
    "Scan flash drives from shared computers for viruses before opening files.",
  ),
  "cs-maintenance": M(
    "Maintenance keeps computers fast and reliable: install updates, uninstall unused software, manage startup programs, keep at least 15–20% of storage free, clean dust from vents, check battery health and back up regularly. On Windows, Disk Cleanup and Storage Sense remove junk; on Ubuntu, sudo apt autoremove clears unused packages.",
    "An office laptop that took five minutes to start boots in one minute after disabling unnecessary startup apps and clearing 30 GB of temporary files.",
    [
      ["Startup programs", "Apps that launch automatically at boot"],
      ["Disk cleanup", "Removing temporary and unnecessary files"],
      ["Overheating", "High temperature that slows or damages hardware"],
    ],
    "Use laptops on hard surfaces. Beds and cushions block vents and cause overheating.",
  ),
  "cs-security": M(
    "Basic security protects your data and identity: strong, unique passwords (or a password manager), two-factor authentication, automatic updates, antivirus (Windows Defender is good), screen locks and caution with links and attachments. Phishing messages create urgency and imitate trusted brands. Back up important files so ransomware or theft is not a disaster.",
    "An employee receives an email 'from IT' asking her to reset her password through a link. She checks the sender address, sees it is fake and reports it instead of clicking.",
    [
      ["Phishing", "Fraudulent messages trying to steal information"],
      ["Password manager", "App that stores strong passwords securely"],
      ["Malware", "Malicious software"],
    ],
    "Use a passphrase of four random words plus numbers; it is long, strong and easier to remember.",
  ),
  "cs-troubleshoot": M(
    "Troubleshooting follows a method: identify the problem, ask what changed, try the simplest fixes first (restart, check cables, check power, update), isolate the cause by testing one change at a time, search error messages online and document the solution. Know when to escalate to a technician, especially for hardware failures or data recovery.",
    "A printer stops working. Instead of reinstalling everything, the user checks power, cable and paper, then the print queue, finding a stuck job. Clearing it fixes the problem in two minutes.",
    [
      ["Isolate", "Narrow down the cause by testing parts separately"],
      ["Error message", "Text describing what went wrong"],
      ["Escalate", "Pass a problem to someone more qualified"],
    ],
    "Copy the exact error message into a search engine. Someone has almost always solved it before.",
  ),
  "cs-networks": M(
    "Computers connect through Wi-Fi, Ethernet cables or mobile data (4G/5G, MiFi, phone hotspot). Wi-Fi speed depends on distance, walls and interference; 5 GHz is faster but shorter-range than 2.4 GHz. Mobile data is metered, so set connections as metered to limit background downloads. Public Wi-Fi is convenient but less secure; avoid sensitive tasks or use a VPN.",
    "A student working from home sets his laptop to treat the phone hotspot as a metered connection, preventing a 3 GB Windows update from consuming his bundle.",
    [
      ["Hotspot", "Sharing a phone's data connection with other devices"],
      ["Metered connection", "Setting that limits background data use"],
      ["Router", "Device that connects local devices to the internet"],
    ],
    "If Wi-Fi is slow, move closer to the router or connect by cable to test whether the problem is Wi-Fi or the internet line.",
  ),
  "cs-digital-life": M(
    "Digital citizenship means using technology responsibly: respectful communication, protecting privacy, verifying information before sharing, respecting copyright and understanding your digital footprint. What you post can be seen by employers and remain online for years. Report cyberbullying and harmful content, and know that Tanzanian laws such as the Cybercrimes Act apply online.",
    "Before sharing a shocking 'news' message in a WhatsApp group, a student checks reliable news sites and finds it is false, preventing panic among relatives.",
    [
      ["Digital footprint", "Trail of data you leave online"],
      ["Misinformation", "False information shared without intent to deceive"],
      ["Netiquette", "Polite behaviour online"],
    ],
    "Pause before posting: would you be comfortable if your future employer saw it?",
  ),
  "cs-buying": M(
    "Choose a computer by matching specifications to needs and budget: CPU (e.g. Intel Core i5/Ryzen 5 for general work), RAM (8 GB minimum, 16 GB for heavy work), storage (SSD, 256 GB or more), screen size and resolution, battery life, ports, weight and warranty. Refurbished business laptops can offer excellent value. Check reviews and buy from reputable sellers.",
    "A university student compares a new budget laptop with a refurbished business model with an i5, 16 GB RAM and SSD at the same price. The refurbished one is faster, more durable and comes with a warranty.",
    [
      ["Specifications", "Technical details of hardware"],
      ["Refurbished", "Previously used, repaired and tested device"],
      ["Warranty", "Seller's promise to repair or replace faults"],
    ],
    "Test the keyboard, screen, ports, Wi-Fi and battery before paying, especially for used computers.",
  ),
  "cs-career": M(
    "Computer skills are required in almost every job: office administration, banking, health, education, logistics and engineering. Valuable next steps include advanced Excel, typing speed, digital marketing, graphic design, programming, networking and IT support. Certifications such as ICDL, Microsoft Office Specialist, Google IT Support and CompTIA A+ add credibility.",
    "A school leaver completes computer and Excel courses, achieves 50 words per minute typing and gets a job as an office assistant, later moving into accounting support.",
    [
      ["Digital literacy", "Ability to use digital tools effectively"],
      ["Certification", "Formal proof of a skill"],
      ["Upskilling", "Learning new skills to grow your career"],
    ],
    "List your computer skills specifically on your CV, e.g. 'Excel: VLOOKUP, pivot tables, charts', not just 'computer literate'.",
  ),
};
