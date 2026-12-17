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
  slug: "internet-cybersecurity-awareness",
  app: "security",
  title: E("Internet & Cybersecurity Awareness"),
  tagline: E(
    "Protect yourself, your family and your business online: passwords, 2FA, phishing, mobile money scams, malware, Wi-Fi, social media, backups, privacy, incident response and Tanzanian law, with a practical lab in every lesson.",
  ),
  chapters: [
    chapter("Foundations and accounts", "beginner", [
      L(
        "sec-why",
        "Why cybersecurity matters",
        8,
        "Cybercrime targets everyone: students, families, shops and big companies. Most attacks succeed because of simple human mistakes, which means simple habits stop most of them.",
        TABLE(
          ["Threat", "What happens", "Example"],
          [
            "Phishing / smishing",
            "Tricked into giving passwords or codes",
            "Fake bank SMS with a link",
          ],
          ["Mobile money fraud", "Money sent to scammers", '"Wrong transfer, please return it"'],
          [
            "Account takeover",
            "Criminal controls your account",
            "WhatsApp hijacked via shared code",
          ],
          [
            "Malware",
            "Harmful software steals or locks data",
            "Infected flash drive in a print shop",
          ],
          ["Data breach", "Company data leaked", "Customer list stolen"],
        ),
        {
          about: [
            "The CIA triad describes what security protects: Confidentiality (only the right people see data), Integrity (data isn't changed wrongly) and Availability (systems work when needed).",
            "Attackers usually go for the easiest targets: reused passwords, people who share OTPs, unpatched devices and open Wi-Fi. Raising your basic defences makes you a much harder target.",
            "In Tanzania, the Cybercrimes Act 2015 and the Personal Data Protection Act 2022 set rules on online offences and handling personal data. TCRA and the police cybercrime unit handle reports.",
          ],
          steps: [
            "List your important accounts (email, mobile money, bank, social).",
            "Note which share the same password.",
            "Check which have 2FA.",
            "Check if your phone and laptop are updated.",
            "Pick 3 improvements for this week.",
          ],
          example:
            "A shop owner's email password was reused on a leaked website. Criminals logged in, read invoices and sent customers fake bank details. Unique passwords and 2FA would have stopped it.",
          mistakes: [
            '"I\'m not important enough to be targeted."',
            "Reusing one password everywhere.",
            "Ignoring updates.",
          ],
          practice: [
            "Make a list of your accounts.",
            "Find which share passwords.",
            "Explain the CIA triad to a friend.",
          ],
        },
        [
          Q(
            "Most attacks succeed because of…",
            [
              "Simple human mistakes",
              "Super-advanced hacking only",
              "Bad weather",
              "Slow computers",
            ],
            0,
            "Basics stop most attacks.",
          ),
          Q(
            "Confidentiality means…",
            [
              "Only authorised people see data",
              "Data is always online",
              "Data is backed up",
              "Data is encrypted always",
            ],
            0,
            "CIA triad.",
          ),
          Q(
            "Tanzania's law on personal data is the…",
            [
              "Personal Data Protection Act 2022",
              "Road Traffic Act",
              "Income Tax Act",
              "Copyright Act",
            ],
            0,
            "PDPA 2022.",
          ),
        ],
        matchLab(
          "Match each situation to the CIA principle it affects.",
          ["Confidentiality", "Integrity", "Availability"],
          [
            ["Exam results leaked on WhatsApp", "Confidentiality"],
            ["Hacker changes invoice bank details", "Integrity"],
            ["Ransomware locks the shop computer", "Availability"],
            ["Someone reads your private emails", "Confidentiality"],
            ["Grades altered in the database", "Integrity"],
            ["Website down due to attack", "Availability"],
          ],
          "Seen by wrong people / changed wrongly / not usable.",
        ),
      ),
      L(
        "sec-passwords",
        "Strong passwords and passphrases",
        9,
        "Passwords protect your accounts. Long, unique passphrases are both strong and easy to remember.",
        UL(
          "Length beats complexity: 14+ characters.",
          "Passphrases: 4–5 random words (e.g. mango-radio-kilima-bluu).",
          "Unique password for every important account.",
          "Never share passwords or write them on the device.",
          "Change passwords after a breach.",
          "Avoid names, birthdays, phone numbers, 123456.",
        ),
        {
          about: [
            'Attackers use "credential stuffing": they take leaked email/password pairs from one site and try them on others. Unique passwords stop one leak from opening all your accounts.',
            'Password strength grows with length: each extra character multiplies possible combinations. A random 4-word passphrase is far stronger than "Asha@2003".',
            "Check if your email appears in known breaches at haveibeenpwned.com and change those passwords.",
          ],
          steps: [
            "Choose your most important account (email).",
            "Create a 4–5 word passphrase.",
            "Change the password.",
            "Repeat for mobile money/bank/social accounts.",
            "Check haveibeenpwned.com.",
          ],
          example:
            'Neema used "Neema1998" everywhere. After a leak, her Instagram was hijacked. She switched to unique passphrases with a password manager and enabled 2FA; no further takeovers.',
          mistakes: [
            "Birthdays and names in passwords.",
            "Same password on many sites.",
            "Sharing passwords with friends.",
          ],
          practice: [
            "Create 3 passphrases.",
            "Check your email on haveibeenpwned.",
            "Change one reused password today.",
          ],
        },
        [
          Q(
            "Strongest password?",
            ["kahawa-pikipiki-mvua-nyota-7", "Asha2003", "password123", "0712345678"],
            0,
            "Long random words.",
          ),
          Q(
            "Credential stuffing uses…",
            [
              "Leaked passwords tried on other sites",
              "Stuffed animals",
              "Strong passwords",
              "Fingerprints",
            ],
            0,
            "Why reuse is dangerous.",
          ),
          Q(
            "Most important factor in password strength?",
            ["Length", "One capital letter", "A birthday", "An emoji"],
            0,
            "Length multiplies combinations.",
          ),
        ],
        calcLab(
          "Password combinations (use powers).",
          [
            {
              label: "A 4-digit PIN: number of combinations (10^4)",
              answer: 10000,
              tol: 0,
              unit: "",
            },
            { label: "A 6-digit PIN (10^6)", answer: 1000000, tol: 0, unit: "" },
            {
              label: "How many times stronger is 6 digits than 4? (10^6 ÷ 10^4)",
              answer: 100,
              tol: 0,
              unit: "×",
            },
          ],
          "Each digit has 10 options; multiply.",
        ),
      ),
      L(
        "sec-managers",
        "Password managers",
        8,
        "A password manager stores all your passwords securely, so you only remember one strong master password.",
        UL(
          "Options: Bitwarden (free), 1Password, Google Password Manager, Apple Passwords.",
          "Generates strong unique passwords.",
          "Autofills only on the real website (helps against phishing).",
          "Syncs across phone and computer.",
          "Protect it with a strong master passphrase and 2FA.",
          "Save the recovery code safely.",
        ),
        {
          about: [
            "Password managers encrypt your vault with your master password; the provider can't read it. This is why the master password must be strong and never reused.",
            "Autofill is also a phishing detector: if the manager doesn't offer your password on a page that looks like your bank, the address may be fake.",
            "Keep emergency access: print recovery codes and keep them somewhere safe at home.",
          ],
          steps: [
            "Install a password manager.",
            "Create a strong master passphrase.",
            "Enable 2FA on the manager.",
            "Save passwords for 5 important accounts.",
            "Replace weak passwords using the generator.",
          ],
          example:
            "A freelancer manages 60 accounts with Bitwarden. Each has a unique 20-character password. When one site is breached, only that account needs a change.",
          mistakes: [
            "Weak master password.",
            "No recovery codes.",
            "Storing passwords in a notes app or WhatsApp chat.",
          ],
          practice: [
            "Install Bitwarden or use your browser's manager.",
            "Generate a 20-character password.",
            "Store your recovery code safely.",
          ],
        },
        [
          Q(
            "Why can autofill help against phishing?",
            [
              "It won't fill passwords on fake domains",
              "It deletes emails",
              "It blocks ads",
              "It speeds up Wi-Fi",
            ],
            0,
            "Domain matching.",
          ),
          Q(
            "Master password must be…",
            ["Strong and unique", "Your birthday", "Shared with friends", "Short"],
            0,
            "It protects everything.",
          ),
          Q(
            "Bad place to store passwords?",
            [
              "WhatsApp chat or notes app",
              "Password manager",
              "Memory (for master)",
              "Printed recovery code at home",
            ],
            0,
            "Unencrypted and exposed.",
          ),
        ],
        orderLab(
          "Order the steps to start using a password manager.",
          [
            "Install the password manager app",
            "Create a strong master passphrase",
            "Enable 2FA and save recovery codes",
            "Add your email and mobile money accounts",
            "Replace weak passwords with generated ones",
            "Install it on your phone and sync",
          ],
          "Install → protect → add → strengthen → sync.",
        ),
      ),
      L(
        "sec-2fa",
        "Two-factor authentication (2FA)",
        9,
        "2FA adds a second proof (a code, app or key) so a stolen password alone isn't enough.",
        TABLE(
          ["Method", "Security", "Notes"],
          ["SMS code", "Good", "Vulnerable to SIM swap"],
          ["Authenticator app (Google/Microsoft Authenticator)", "Better", "Works offline"],
          ["Passkeys / security keys", "Best", "Phishing-resistant"],
          ["WhatsApp two-step PIN", "Important", "Stops account hijacking"],
        ),
        {
          about: [
            "Even if a criminal gets your password, they also need your phone/app code. This blocks most account takeovers.",
            "WhatsApp takeovers happen when someone tricks you into sharing the 6-digit registration code. Enable two-step verification (Settings → Account → Two-step verification) and never share codes.",
            "Passkeys use your phone's fingerprint/face to log in and can't be phished. Use them when available (Google, Microsoft, many apps).",
          ],
          steps: [
            "Enable 2FA on your email first.",
            "Use an authenticator app if possible.",
            "Enable WhatsApp two-step verification.",
            "Save backup codes.",
            "Add a passkey where offered.",
          ],
          example:
            "A scammer gets Juma's Gmail password from a leak but can't log in because Juma's authenticator app code is required. Juma gets an alert and changes his password.",
          mistakes: [
            'Sharing 2FA codes with "support".',
            "No backup codes.",
            "Only enabling 2FA on unimportant accounts.",
          ],
          practice: [
            "Enable 2FA on email.",
            "Turn on WhatsApp two-step PIN.",
            "Save backup codes offline.",
          ],
        },
        [
          Q(
            "A caller asks for your 6-digit WhatsApp code. You…",
            ["Refuse; it's a takeover attempt", "Share it", "Share half", "Post it"],
            0,
            "Never share codes.",
          ),
          Q(
            "Most phishing-resistant 2FA?",
            ["Passkeys/security keys", "SMS", "Email codes", "Security questions"],
            0,
            "Bound to real site.",
          ),
          Q(
            "Which account should get 2FA first?",
            ["Email", "A game", "Weather app", "Calculator"],
            0,
            "Email resets others.",
          ),
        ],
        matchLab(
          "Rank each 2FA method.",
          ["Strongest", "Good", "Weak"],
          [
            ["Passkey with fingerprint", "Strongest"],
            ["Authenticator app code", "Good"],
            ['Security question "mother\'s name"', "Weak"],
            ["Hardware security key", "Strongest"],
            ["SMS code", "Good"],
            ["Password only", "Weak"],
          ],
          "Phishing-resistant > app/SMS codes > knowledge questions.",
        ),
      ),
      L(
        "sec-email-security",
        "Securing your email account",
        8,
        "Your email is the master key: it resets passwords for most other accounts. Protect it first.",
        UL(
          "Unique strong password + 2FA.",
          "Check recovery phone and email are yours.",
          "Review connected apps and devices.",
          "Check forwarding rules (attackers add hidden forwarding).",
          "Run Google Security Checkup / Microsoft security page.",
          "Sign out of shared computers.",
        ),
        {
          about: [
            "Attackers who access email often add forwarding rules or filters to secretly copy messages, even after you change your password. Check Settings → Forwarding and Filters.",
            "Security checkups list devices logged in, third-party apps with access and recent activity. Remove anything unknown.",
            "Public computers (cyber cafés, labs) may have keyloggers. Use private/guest mode and sign out; better, avoid logging into important accounts there.",
          ],
          steps: [
            "Run your email security checkup.",
            "Remove unknown devices and apps.",
            "Check forwarding and filters.",
            "Update recovery info.",
            "Enable 2FA.",
          ],
          example:
            "After a phishing incident, a business finds a hidden rule forwarding all invoices to an unknown address. Removing it and changing the password stops the leak.",
          mistakes: [
            "Old recovery phone number.",
            "Not checking forwarding rules.",
            "Staying logged in on lab computers.",
          ],
          practice: [
            "Do Google Security Checkup.",
            "Check forwarding rules.",
            "Sign out of all other sessions.",
          ],
        },
        [
          Q(
            "Why is email the master key?",
            [
              "It resets passwords for other accounts",
              "It's free",
              "It's fast",
              "It has many emails",
            ],
            0,
            "Password resets.",
          ),
          Q(
            "Attackers may hide access via…",
            ["Forwarding rules", "Dark mode", "Signatures", "Labels only"],
            0,
            "Silent copying.",
          ),
          Q(
            "On a cyber café computer…",
            [
              "Avoid important logins and sign out",
              "Save passwords",
              "Stay logged in",
              "Disable antivirus",
            ],
            0,
            "Keylogger risk.",
          ),
        ],
        orderLab(
          "Order the email security checkup.",
          [
            "Change to a strong unique password",
            "Enable 2FA",
            "Remove unknown devices",
            "Remove unknown connected apps",
            "Check forwarding rules and filters",
            "Update recovery phone and email",
          ],
          "Lock the door, then check for hidden access.",
        ),
      ),
      L(
        "sec-updates",
        "Updates and device security",
        8,
        "Updates fix security holes that attackers exploit. Keeping devices updated is one of the most effective defences.",
        UL(
          "Turn on automatic updates (OS, browser, apps).",
          "Update phones; replace devices that no longer get updates.",
          "Use built-in antivirus (Microsoft Defender).",
          "Use screen locks and device encryption.",
          "Install apps only from official stores.",
          "Remove unused apps.",
        ),
        {
          about: [
            "When a vulnerability is announced, attackers quickly create tools to exploit it. Unpatched devices remain open for months or years.",
            "Old Android phones that no longer receive security updates are risky for mobile money and banking. Consider a newer device for financial apps.",
            "Device encryption (BitLocker on Windows, default on modern phones, Ubuntu full-disk encryption) protects data if the device is stolen.",
          ],
          steps: [
            "Check OS version and updates.",
            "Enable automatic updates.",
            "Check antivirus status.",
            "Enable screen lock and encryption.",
            "Remove unused apps.",
          ],
          example:
            "An office running unpatched Windows is hit by ransomware exploiting a known flaw. A patched office next door using the same network is unaffected.",
          mistakes: [
            "Postponing updates for months.",
            "Using unsupported devices for banking.",
            "Sideloading APKs from unknown sources.",
          ],
          practice: [
            "Update all devices this week.",
            "Check your Android security patch date.",
            "Enable device encryption.",
          ],
        },
        [
          Q(
            "Updates mainly…",
            ["Fix security vulnerabilities", "Change wallpapers", "Delete files", "Slow devices"],
            0,
            "Patches.",
          ),
          Q(
            "An old phone without security updates…",
            ["Is risky for mobile money", "Is perfectly safe", "Is faster", "Can't install apps"],
            0,
            "Unpatched flaws.",
          ),
          Q(
            "Device encryption protects data when…",
            ["The device is stolen", "Internet is slow", "Battery is low", "Screen is dim"],
            0,
            "Unreadable without unlock.",
          ),
        ],
        matchLab(
          "Safe practice or risk?",
          ["Safe", "Risk"],
          [
            ["Automatic updates enabled", "Safe"],
            ["Installing APKs from WhatsApp", "Risk"],
            ["Microsoft Defender active", "Safe"],
            ["Android last updated in 2019 used for banking", "Risk"],
            ["Screen lock with PIN", "Safe"],
            ['"Remind me later" for 6 months', "Risk"],
          ],
          "Patch, protect, official sources.",
        ),
      ),
      L(
        "sec-mobile",
        "Mobile phone security",
        9,
        "Phones hold our money, messages and photos. Securing them is essential.",
        UL(
          "Strong screen lock (6-digit PIN or more, plus biometrics).",
          "Find My Device enabled.",
          "App permissions: review camera, mic, location, SMS access.",
          "SIM PIN to prevent SIM misuse.",
          "Don't root/jailbreak.",
          "Back up regularly.",
        ),
        {
          about: [
            "Apps requesting SMS or accessibility permissions can read OTPs or control the phone. Grant only what an app truly needs; a flashlight app doesn't need contacts.",
            "SIM swap fraud: criminals convince an agent to issue your number on a new SIM to receive your codes. Protect your ID details and report sudden loss of network immediately.",
            'Charging stations: use your own charger; avoid unknown USB cables/ports that might transfer data ("juice jacking").',
          ],
          steps: [
            "Set a strong screen lock.",
            "Review app permissions.",
            "Enable SIM PIN.",
            "Turn on Find My Device.",
            "Back up contacts and photos.",
          ],
          example:
            'A user installs a "loan app" that requests contacts, SMS and gallery access. It later harasses contacts. Checking permissions before installing would have revealed the risk.',
          mistakes: [
            "No screen lock.",
            "Granting all permissions.",
            'Ignoring sudden "No SIM" messages.',
          ],
          practice: ["Audit permissions of 5 apps.", "Set a SIM PIN.", "Test Find My Device."],
        },
        [
          Q(
            "A flashlight app asks for SMS access. You…",
            ["Deny it / uninstall", "Allow", "Allow all permissions", "Share OTPs"],
            0,
            "Unnecessary permission.",
          ),
          Q(
            'Your phone suddenly shows "No SIM" for hours…',
            [
              "Contact your network provider immediately (possible SIM swap)",
              "Ignore",
              "Buy airtime",
              "Restart forever",
            ],
            0,
            "SIM swap warning.",
          ),
          Q(
            "Juice jacking risk comes from…",
            [
              "Unknown USB charging ports",
              "Wall plugs with your own charger",
              "Solar chargers",
              "Power banks you own",
            ],
            0,
            "Data over USB.",
          ),
        ],
        matchLab(
          "Which permissions are reasonable?",
          ["Reasonable", "Suspicious"],
          [
            ["Camera for a scanner app", "Reasonable"],
            ["Contacts for a flashlight app", "Suspicious"],
            ["Location for a maps app", "Reasonable"],
            ["SMS for a game", "Suspicious"],
            ["Microphone for a voice recorder", "Reasonable"],
            ["Accessibility control for a wallpaper app", "Suspicious"],
          ],
          "Permissions should match the app's purpose.",
        ),
      ),
      L(
        "sec-wifi",
        "Wi-Fi and home network security",
        8,
        "Your router is the gate to your home or office network. Configure it securely.",
        UL(
          "Change the router's default admin password.",
          "Use WPA2 or WPA3 encryption with a strong Wi-Fi password.",
          "Update router firmware.",
          "Guest network for visitors and IoT devices.",
          "Disable WPS.",
          "On public Wi-Fi: use HTTPS, avoid sensitive logins, consider a VPN.",
        ),
        {
          about: [
            "Many routers ship with admin/admin passwords. Anyone on the network could change settings, redirect websites or lock you out. Change it on day one.",
            "A guest network isolates visitors and smart devices (cameras, TVs) from your main computers.",
            'Public Wi-Fi risks include fake hotspots ("Free_Airport_WiFi") and snooping. Confirm the network name with staff and use mobile data for banking.',
          ],
          steps: [
            "Log in to the router (often 192.168.1.1).",
            "Change admin password.",
            "Set WPA2/WPA3 and a strong Wi-Fi password.",
            "Create a guest network.",
            "Update firmware.",
          ],
          example:
            "A café's router still had default credentials; a customer changed DNS settings to redirect users to fake login pages. Changing the admin password and updating firmware closed the hole.",
          mistakes: [
            "Default admin password.",
            "WEP or open networks.",
            "Banking on unknown public Wi-Fi.",
          ],
          practice: [
            "Check your router's encryption type.",
            "Create a guest network.",
            "Forget old public Wi-Fi networks on your phone.",
          ],
        },
        [
          Q(
            "Best Wi-Fi encryption?",
            ["WPA3 (or WPA2)", "WEP", "Open", "None"],
            0,
            "Modern encryption.",
          ),
          Q(
            "Why a guest network?",
            ["Isolate visitors and IoT devices", "Faster speed", "Free data", "Hide the router"],
            0,
            "Segmentation.",
          ),
          Q(
            "First router task?",
            [
              "Change default admin password",
              "Change wallpaper",
              "Remove antenna",
              "Turn off forever",
            ],
            0,
            "Prevent takeover.",
          ),
        ],
        orderLab(
          "Order the router hardening steps.",
          [
            "Log in to the router admin page",
            "Change the default admin password",
            "Update firmware",
            "Set WPA2/WPA3 with a strong Wi-Fi password",
            "Disable WPS",
            "Create a guest network for visitors",
          ],
          "Secure admin first.",
        ),
      ),
    ]),
    chapter("Scams, malware and safe behaviour", "intermediate", [
      L(
        "sec-phishing",
        "Recognising phishing",
        10,
        "Phishing messages pretend to come from trusted organisations to steal passwords, codes or money.",
        UL(
          'Urgency: "Your account will be closed in 24 hours".',
          "Fake links: tigopesa-verify.xyz instead of the real domain.",
          "Requests for PIN, OTP or passwords.",
          "Unexpected attachments (.zip, .exe, .html).",
          "Too-good offers: prizes, jobs, loans.",
          "Spelling errors and generic greetings.",
        ),
        {
          about: [
            "Check the real domain: in https://secure-crdb.account-verify.com, the real domain is account-verify.com, not CRDB. Read the part just before the first single slash.",
            "Verify through a separate channel: call the official number on the card or website, not the number in the message.",
            "Spear phishing targets you personally using details from social media (your school, boss's name). Be extra careful with messages that seem to know you.",
          ],
          steps: [
            "Pause; don't click immediately.",
            "Check the sender address and domain.",
            "Hover/long-press links to preview.",
            "Verify via the official channel.",
            "Report and delete.",
          ],
          example:
            'An email from "DIT Registrar" asks students to log in at dit-ac-tz.portal-login.net to avoid deregistration. The real domain is portal-login.net. A student reports it to IT, who warns everyone.',
          mistakes: [
            "Clicking out of panic.",
            "Trusting display names.",
            "Calling numbers in the suspicious message.",
          ],
          practice: [
            "Find the real domain in 5 links.",
            "Report one phishing email.",
            "Teach a family member the PIN rule.",
          ],
        },
        [
          Q(
            "In https://login.nmb.co.tz.verify-now.com the real domain is…",
            ["verify-now.com", "nmb.co.tz", "login.nmb", "https"],
            0,
            "Read right to left before the path.",
          ),
          Q(
            "Safest way to verify a suspicious bank SMS?",
            [
              "Call the official number on your card",
              "Reply to the SMS",
              "Click the link",
              "Call the number in the SMS",
            ],
            0,
            "Independent channel.",
          ),
          Q(
            "Red flag in a message?",
            ["Urgent demand for your PIN", "Your friend's name", "A greeting", "Correct spelling"],
            0,
            "Never share PINs.",
          ),
        ],
        matchLab(
          "Phishing or legitimate?",
          ["Phishing", "Probably legitimate"],
          [
            ['"Your M-Pesa is blocked. Send PIN to 0688… to unlock"', "Phishing"],
            ["Bank app notification of a transaction you made", "Probably legitimate"],
            ['"You won TSh 5,000,000! Pay TSh 50,000 fee"', "Phishing"],
            ["Email from your lecturer's known address about class time", "Probably legitimate"],
            ["Link to tra-gov-tz.refunds.info", "Phishing"],
            [
              "Delivery SMS for an order you placed, no link or payment request",
              "Probably legitimate",
            ],
          ],
          "PIN requests, fees for prizes and odd domains are scams.",
        ),
      ),
      L(
        "sec-mobile-money",
        "Mobile money and banking scams",
        10,
        "Mobile money is central to life in Tanzania, so scammers target it constantly. Knowing their tricks protects your money.",
        TABLE(
          ["Scam", "How it works", "Defence"],
          [
            '"Wrong transfer"',
            "Fake SMS says money was sent to you; caller begs you to return it",
            "Check your real balance in the app/USSD",
          ],
          [
            "Fake agent/customer care",
            'Caller asks for PIN to "fix" account',
            "Providers never ask for your PIN",
          ],
          ["Prize/lottery", 'You "won" but must pay a fee', "No legitimate prize needs a fee"],
          [
            "Fake job/loan",
            "Pay a processing fee first",
            "Research the company; don't pay upfront",
          ],
          ["SIM swap", "Criminal takes your number", "Protect ID; report sudden SIM loss"],
        ),
        {
          about: [
            "Fake transaction SMS messages come from ordinary phone numbers, not the official sender name. Always check your balance through the official menu (*150*…# or the app) before believing any incoming payment.",
            'Scammers create urgency and emotion: a crying "relative", a threat of account closure. Slow down, hang up and call back through official numbers.',
            "If defrauded: immediately call your provider's official customer care to try to block the transaction, then report to the police cybercrime unit with screenshots and transaction IDs.",
          ],
          steps: [
            "Never share your PIN or OTP.",
            'Check balance via official menu before returning "wrong" money.',
            "Verify callers via official numbers.",
            "Set transaction limits/alerts if available.",
            "Report scams quickly.",
          ],
          example:
            'Mama Asha receives an SMS: "You have received TSh 80,000" followed by a call asking her to return it. She checks *150*…# and her balance hasn\'t changed. She ignores the caller and reports the number.',
          mistakes: [
            "Trusting SMS instead of balance.",
            'Sharing PIN with "customer care".',
            "Paying fees for prizes or loans.",
          ],
          practice: [
            'Teach the "check balance first" rule to 2 family members.',
            "Save your provider's official care number.",
            "Report a scam number.",
          ],
        },
        [
          Q(
            "You get an SMS that money was sent to you by mistake. First…",
            [
              "Check your balance in the official menu/app",
              "Send it back immediately",
              "Call the sender",
              "Share your PIN",
            ],
            0,
            "Fake SMS are common.",
          ),
          Q(
            "Does customer care ever need your PIN?",
            ["No, never", "Yes, always", "Only on weekends", "Only for big amounts"],
            0,
            "PIN is secret.",
          ),
          Q(
            "After being scammed, first call…",
            ["Your provider's official care line", "The scammer", "A friend only", "Nobody"],
            0,
            "Try to block quickly.",
          ),
        ],
        writeLab(
          'Write a short WhatsApp warning (30–80 words) to your family about the "wrong transfer" scam, explaining what to do.',
          [
            { type: "minWords", n: 30, label: "At least 30 words" },
            { type: "maxWords", n: 80, label: "No more than 80 words" },
            { type: "any", words: ["balance", "salio"], label: "Says to check the real balance" },
            {
              type: "any",
              words: ["pin", "otp", "namba ya siri"],
              label: "Warns not to share PIN/OTP",
            },
            {
              type: "any",
              words: ["scam", "fake", "utapeli", "matapeli"],
              label: "Names it as a scam",
            },
          ],
          "Describe the trick → check balance → never send back without confirming → never share PIN.",
          {
            rows: 5,
            example:
              "Family, beware of a scam: you get an SMS saying money was sent to you by mistake, then a call asking you to send it back. It's fake. Always check your real balance in the official menu or app first. Never send money back without confirming, and never share your PIN or OTP with anyone.",
          },
        ),
      ),
      L(
        "sec-social-eng",
        "Social engineering and phone scams",
        9,
        "Social engineering manipulates people instead of hacking computers: pretending to be bosses, IT staff, relatives or officials.",
        UL(
          'Pretexting: fake story ("I\'m from IT, I need your password").',
          'Authority: "This is the police/TRA".',
          "Urgency and fear.",
          "Friendship and sympathy.",
          "Baiting: free flash drives or downloads.",
          "Tailgating: following people into secure areas.",
        ),
        {
          about: [
            "Attackers research targets on social media to make stories believable: your school, workplace, boss's name, family events.",
            'Business email compromise: a fake "CEO" email asks the accountant to urgently pay a supplier\'s new account. Always verify payment changes by phone using known numbers.',
            "It's okay to say no and verify. Legitimate people accept verification; scammers push harder.",
          ],
          steps: [
            "Recognise pressure tactics.",
            "Pause and ask questions.",
            "Verify identity through a known channel.",
            "Never share credentials.",
            "Report attempts to your organisation.",
          ],
          example:
            "An accountant receives a WhatsApp from the \"director\" (new number, director's photo) asking for an urgent TSh 3,000,000 payment. She calls the director's known number; he knows nothing about it.",
          mistakes: [
            "Trusting profile photos.",
            "Skipping verification because of urgency.",
            "Oversharing work details online.",
          ],
          practice: [
            "Write a verification rule for payment changes.",
            "Review what your social profiles reveal.",
            "Role-play refusing a fake IT call.",
          ],
        },
        [
          Q(
            'A "boss" on a new WhatsApp number asks for urgent payment. You…',
            [
              "Call the boss's known number to verify",
              "Pay immediately",
              "Send half",
              "Ask for the PIN",
            ],
            0,
            "Verify.",
          ),
          Q(
            "Tailgating means…",
            [
              "Following someone into a secure area",
              "Fast driving",
              "Email spam",
              "Password reset",
            ],
            0,
            "Physical security.",
          ),
          Q(
            "Scammers use social media to…",
            ["Make stories believable", "Improve your privacy", "Pay you", "Update your phone"],
            0,
            "Research.",
          ),
        ],
        matchLab(
          "Name the tactic.",
          ["Urgency", "Authority", "Baiting"],
          [
            ['"Pay within 30 minutes or the deal is lost"', "Urgency"],
            ['"This is the police, send money to clear your name"', "Authority"],
            ['Free flash drive labelled "Salaries 2026" left in the car park', "Baiting"],
            ['"Your account closes today at 5 pm"', "Urgency"],
            ['"TRA officer: pay the fine to this number"', "Authority"],
            ['"Download free premium movies here"', "Baiting"],
          ],
          "Pressure of time, pretend power, tempting bait.",
        ),
      ),
      L(
        "sec-malware",
        "Malware and ransomware",
        9,
        "Malware is harmful software: viruses, trojans, spyware, ransomware and more. It spreads through downloads, attachments, flash drives and fake apps.",
        TABLE(
          ["Type", "What it does"],
          ["Virus/worm", "Spreads and damages files or systems"],
          ["Trojan", "Looks useful but hides harmful code"],
          ["Spyware/keylogger", "Steals passwords and activity"],
          ["Ransomware", "Encrypts files and demands payment"],
          ["Adware", "Floods you with ads"],
          ["Banking malware (Android)", "Steals OTPs and banking details"],
        ),
        {
          about: [
            "Common entry points: cracked software, fake app APKs, email attachments, shared flash drives and malicious ads.",
            "Signs of infection: pop-ups, slow device, unknown apps, files turned into shortcuts, browser redirects, battery drain, unexpected data usage.",
            "Ransomware recovery depends on backups. Paying doesn't guarantee recovery and funds criminals. Isolate infected devices and restore from clean backups.",
          ],
          steps: [
            "Keep antivirus on and updated.",
            "Avoid cracked software and unknown APKs.",
            "Scan flash drives.",
            "Back up important files offline/cloud.",
            "If infected: disconnect, scan, restore, change passwords.",
          ],
          example:
            "A print shop computer spreads a shortcut virus to customers' flash drives. Installing updates, enabling Defender and blocking autorun stops it; customers' files are restored by unhiding them.",
          mistakes: [
            "Installing cracked software.",
            "No backups.",
            "Paying ransom as first option.",
          ],
          practice: [
            "Run a full antivirus scan.",
            "Make an offline backup.",
            "Check apps for unknown installations.",
          ],
        },
        [
          Q(
            "Ransomware…",
            [
              "Encrypts files and demands payment",
              "Speeds up your PC",
              "Shows weather",
              "Backs up data",
            ],
            0,
            "Extortion malware.",
          ),
          Q(
            "Best ransomware protection?",
            [
              "Recent backups + updates",
              "Paying quickly",
              "Bigger screen",
              "Turning off antivirus",
            ],
            0,
            "Recovery without paying.",
          ),
          Q(
            "A trojan…",
            [
              "Disguises itself as useful software",
              "Is a firewall",
              "Is a password",
              "Is a router",
            ],
            0,
            "Hidden harm.",
          ),
        ],
        orderLab(
          "Order the response to a suspected malware infection.",
          [
            "Disconnect the device from the network",
            "Don't enter passwords on it",
            "Run a full antivirus scan",
            "Remove the malware or restore from clean backup",
            "Change passwords from a clean device",
            "Monitor accounts for unusual activity",
          ],
          "Isolate → clean → reset credentials → watch.",
        ),
      ),
      L(
        "sec-browsing",
        "Safe browsing and downloads",
        8,
        "Your browser is the front door to the internet. Use it safely.",
        UL(
          "Check https and the exact domain.",
          "Download from official sites.",
          "Avoid fake download buttons and pop-ups.",
          "Keep browser and extensions updated.",
          "Use few, trusted extensions.",
          "Block notifications from unknown sites.",
        ),
        {
          about: [
            "HTTPS means the connection is encrypted, not that the site is honest. Phishing sites can have padlocks too. The domain matters most.",
            "Malicious extensions can read everything you type. Remove extensions you don't need; install only well-reviewed ones from official stores.",
            'Notification spam: sites ask "Allow notifications" then push fake virus alerts. Block notifications in browser settings.',
          ],
          steps: [
            "Review installed extensions.",
            "Remove unused ones.",
            "Block site notifications.",
            "Enable safe browsing protection.",
            "Update the browser.",
          ],
          example:
            'A user clicks "Allow" on a video site and receives fake "Your phone has 3 viruses" alerts. Removing the site\'s notification permission stops them.',
          mistakes: [
            "Thinking the padlock means safe.",
            'Clicking big green "Download" ads.',
            "Too many extensions.",
          ],
          practice: [
            "Remove one unused extension.",
            "Turn off notifications for unknown sites.",
            "Identify the real download button on a software site.",
          ],
        },
        [
          Q(
            "The padlock (HTTPS) guarantees…",
            [
              "The connection is encrypted",
              "The site is honest",
              "No malware ever",
              "The site is government-owned",
            ],
            0,
            "Encryption only.",
          ),
          Q(
            "Fake virus alerts in notifications come from…",
            [
              "Sites you allowed to send notifications",
              "Your antivirus",
              "The OS updates",
              "Your bank",
            ],
            0,
            "Block them.",
          ),
          Q(
            "Browser extensions should be…",
            ["Few and trusted", "As many as possible", "From any website", "Never updated"],
            0,
            "They see your data.",
          ),
        ],
        matchLab(
          "Safe click or avoid?",
          ["Safe", "Avoid"],
          [
            ["Download button on videolan.org", "Safe"],
            ['"Your PC is infected! Click to clean" pop-up', "Avoid"],
            ["Official Chrome Web Store extension with many reviews", "Safe"],
            ['"Allow notifications to continue" on a movie site', "Avoid"],
            ["Updating your browser from its settings", "Safe"],
            ['Big flashing "DOWNLOAD NOW" ad', "Avoid"],
          ],
          "Official sources yes; pop-ups and ads no.",
        ),
      ),
      L(
        "sec-social-media",
        "Social media privacy and safety",
        9,
        "Social media connects us but also exposes personal information to strangers and scammers.",
        UL(
          "Set profiles to private where appropriate.",
          "Limit who sees phone number, email and birthday.",
          "Don't post location in real time.",
          "Think before sharing children's photos.",
          "Watch for fake accounts impersonating friends.",
          "Enable login alerts and 2FA.",
        ),
        {
          about: [
            "Information like your school, hometown, pet's name and birthday can answer security questions and make scams convincing. Share less publicly.",
            "Impersonation: scammers copy a friend's photos and ask for money or codes. Call the friend before acting.",
            "Digital footprint is permanent: employers and universities check online profiles. Posts can be screenshotted even if deleted.",
          ],
          steps: [
            "Review privacy settings on each app.",
            "Hide phone number and email.",
            "Turn off location tagging.",
            "Enable 2FA and login alerts.",
            "Clean up old public posts.",
          ],
          example:
            'A student posts "Travelling to Arusha for 2 weeks!" with home location visible. Thieves target the empty house. Posting after returning would have been safer.',
          mistakes: [
            "Public phone number and birthday.",
            "Real-time location posts.",
            "Accepting all friend requests.",
          ],
          practice: [
            "Do a privacy checkup on Facebook/Instagram.",
            "Search yourself online.",
            "Turn off location in camera app.",
          ],
        },
        [
          Q(
            "Safest time to post holiday photos?",
            [
              "After returning home",
              "While away with location on",
              "Before leaving with dates",
              "Never post anything",
            ],
            0,
            "Don't advertise empty homes.",
          ),
          Q(
            "A friend's account asks for money urgently…",
            [
              "Call the friend to verify",
              "Send immediately",
              "Share OTP",
              "Ignore everything forever",
            ],
            0,
            "Impersonation.",
          ),
          Q(
            "Why hide your birthday and pet's name?",
            [
              "They can answer security questions",
              "They're boring",
              "Law requires it",
              "No reason",
            ],
            0,
            "Account recovery attacks.",
          ),
        ],
        orderLab(
          "Order a social media privacy checkup.",
          [
            "Enable 2FA and login alerts",
            "Set profile visibility",
            "Hide phone number and email",
            "Turn off location tagging",
            "Review tagged photos settings",
            "Remove unknown followers/friends",
          ],
          "Secure login, then reduce exposure.",
        ),
      ),
      L(
        "sec-online-shopping",
        "Safe online shopping and payments",
        8,
        "Online shopping is convenient but fake shops and payment fraud are common.",
        UL(
          "Buy from reputable shops/platforms with reviews and physical address.",
          "Beware prices far below market.",
          "Prefer cash on delivery or protected payment methods for new sellers.",
          'Never pay via "agent number" to strangers on social media without verification.',
          "Keep receipts and chat records.",
          "Use virtual cards or limits for online payments.",
        ),
        {
          about: [
            "Fake Instagram shops use stolen product photos and fake reviews, ask for full payment via mobile money, then disappear. Check account age, real customer tags and ask for video calls or pickup.",
            'Marketplace scams: "Pay deposit to reserve" or overpayment cheques. If it\'s urgent and too cheap, be suspicious.',
            "Card safety: use 3-D Secure, enable transaction alerts, and consider a separate card/account with a low balance for online shopping.",
          ],
          steps: [
            "Research the seller.",
            "Compare prices.",
            "Choose a safe payment method.",
            "Keep records.",
            "Check delivery before final payment if possible.",
          ],
          example:
            "A student finds a laptop for TSh 400,000 (market TSh 1,200,000) on Instagram. The seller insists on full payment first. She checks and finds other victims' complaints, avoiding the scam.",
          mistakes: [
            "Paying full amount upfront to unknown sellers.",
            'Believing "too good to be true" prices.',
            "No records.",
          ],
          practice: [
            "Make a checklist for verifying sellers.",
            "Set transaction alerts.",
            "Compare 3 prices for an item.",
          ],
        },
        [
          Q(
            "A phone at 70% below market price from a new account…",
            ["Is likely a scam", "Is a great deal", "Is guaranteed", "Is a gift"],
            0,
            "Too good to be true.",
          ),
          Q(
            "Safest payment with a new seller?",
            [
              "Cash on delivery or protected method",
              "Full upfront mobile money",
              "Gift cards",
              "Bitcoin to stranger",
            ],
            0,
            "Reduce risk.",
          ),
          Q(
            "Why keep chats and receipts?",
            ["Evidence for disputes and reports", "Decoration", "Storage", "No reason"],
            0,
            "Proof.",
          ),
        ],
        calcLab(
          "Spot the scam with numbers. Market price: TSh 1,200,000.",
          [
            {
              label: "Seller price TSh 400,000: discount (%)",
              answer: 66.67,
              tol: 0.002,
              unit: "%",
            },
            { label: "Normal sale 10% off: price", answer: 1080000, tol: 0, unit: "TSh" },
            {
              label: "Difference between normal sale and scam price",
              answer: 680000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "(1.2M − 0.4M) ÷ 1.2M × 100; 1.2M × 0.9; 1,080,000 − 400,000.",
        ),
      ),
      L(
        "sec-privacy",
        "Personal data and privacy",
        8,
        "Personal data includes your name, phone, ID numbers, location, photos and habits. Companies and criminals both want it.",
        UL(
          "Share only what's necessary in forms.",
          "Protect NIDA/ID numbers and copies.",
          "Read app permissions and privacy policies.",
          "Know your rights under Tanzania's PDPA 2022.",
          "Shred or tear documents with personal info.",
          'Watermark ID copies ("For SIM registration only").',
        ),
        {
          about: [
            'ID copies are used for fraud (SIM registration, loans). When you must give a copy, write on it the purpose and date: "Copy for XYZ job application only, 11/12/2026".',
            "The Personal Data Protection Act 2022 gives people rights such as being informed, access and correction, and requires organisations to protect personal data. The Personal Data Protection Commission oversees it.",
            "Businesses collecting customer data should collect the minimum, protect it, and not share it without consent.",
          ],
          steps: [
            "List where you've shared ID copies.",
            "Watermark future copies.",
            "Review app permissions.",
            "Remove unnecessary personal info from profiles.",
            "Ask organisations how they use your data.",
          ],
          example:
            "Someone uses a photocopied ID left at a shop to register a SIM and commit fraud. Watermarking copies with purpose and date makes misuse harder.",
          mistakes: [
            "Leaving ID copies everywhere.",
            "Filling optional fields unnecessarily.",
            "Throwing documents in the trash intact.",
          ],
          practice: [
            "Watermark a sample ID copy.",
            "Delete one unused account.",
            "Read a privacy policy summary.",
          ],
        },
        [
          Q(
            "Watermarking ID copies helps…",
            [
              "Limit misuse for other purposes",
              "Make them colourful",
              "Speed up processing",
              "Nothing",
            ],
            0,
            "Purpose limitation.",
          ),
          Q(
            "Tanzania's personal data law is…",
            ["PDPA 2022", "Cybercrimes Act only", "Land Act", "Employment Act"],
            0,
            "Data protection.",
          ),
          Q(
            "Data minimisation means…",
            [
              "Collect only what's necessary",
              "Collect everything",
              "Delete all data",
              "Share with all",
            ],
            0,
            "Less is safer.",
          ),
        ],
        writeLab(
          "Write the watermark text you would put on an ID copy for a job application (include purpose, organisation placeholder and date).",
          [
            { type: "any", words: ["only", "pekee"], label: 'Limits use ("only")' },
            {
              type: "any",
              words: ["application", "job", "employment", "kazi"],
              label: "States the purpose",
            },
            { type: "count", pattern: "\\d+", min: 1, label: "Includes a date" },
          ],
          '"Copy for [purpose] at [organisation] only – date".',
          { rows: 2, example: "COPY FOR JOB APPLICATION AT [COMPANY] ONLY – 11/12/2026" },
        ),
      ),
      L(
        "sec-children",
        "Keeping children and family safe online",
        8,
        "Children and older relatives are often targeted online. Families can protect each other with simple rules and tools.",
        UL(
          "Age-appropriate apps and parental controls (Google Family Link, YouTube Kids).",
          "Devices in shared spaces for young children.",
          "Talk openly about strangers, bullying and scams.",
          "Teach: never share personal info or photos with strangers.",
          "Help older relatives with scam awareness.",
          "Know how to report and block.",
        ),
        {
          about: [
            "Open communication is the strongest protection: children who feel safe telling parents about upsetting experiences get help sooner.",
            "Parental controls can filter content, limit screen time and approve app installs, but they work best combined with conversations.",
            'Older relatives are frequent targets of mobile money scams. Teach the PIN rule and "check balance first" in your family WhatsApp group.',
          ],
          steps: [
            "Set up parental controls on children's devices.",
            "Agree family rules for screen time and sharing.",
            "Discuss what to do if something feels wrong.",
            "Teach older relatives top scam signs.",
            "Save reporting contacts.",
          ],
          example:
            'A child receives messages from a stranger asking for photos. Because the family has a "tell us anything" rule, she tells her mother immediately; they block, report and save evidence.',
          mistakes: [
            "Only relying on software.",
            "Punishing children for reporting problems.",
            "Assuming elders know scam tricks.",
          ],
          practice: [
            "Set up Family Link or YouTube Kids.",
            "Write 5 family online rules.",
            "Share a scam warning with relatives.",
          ],
        },
        [
          Q(
            "Strongest protection for children online?",
            [
              "Open communication plus controls",
              "Only software filters",
              "Taking all devices forever",
              "Nothing",
            ],
            0,
            "Trust and tools.",
          ),
          Q(
            "If a stranger asks a child for photos…",
            [
              "Block, report, save evidence, tell a trusted adult",
              "Reply",
              "Ignore silently",
              "Send a photo",
            ],
            0,
            "Protective steps.",
          ),
          Q(
            "Older relatives should learn…",
            [
              "Never share PIN/OTP; check balance first",
              "Share PIN with callers",
              "Reply to all SMS",
              "Click prize links",
            ],
            0,
            "Common scams.",
          ),
        ],
        writeLab(
          "Write 5 family online safety rules (one per line).",
          [
            { type: "count", pattern: "\\n", min: 4, label: "At least 5 lines" },
            {
              type: "any",
              words: ["pin", "password", "otp"],
              label: "Covers secrets (PIN/password/OTP)",
            },
            { type: "any", words: ["stranger", "unknown"], label: "Covers strangers" },
            {
              type: "any",
              words: ["tell", "talk", "report"],
              label: "Encourages telling/reporting",
            },
          ],
          "Secrets, strangers, sharing, screen time, telling an adult.",
          {
            rows: 6,
            example:
              "1. Never share PINs, passwords or OTPs with anyone.\n2. Don't chat with or send photos to strangers.\n3. Ask before installing new apps.\n4. No devices in bedrooms after 9 pm.\n5. Tell a parent or trusted adult if anything online feels wrong.",
          },
        ),
      ),
    ]),
    chapter("Protecting data, businesses and responding to incidents", "advanced", [
      L(
        "sec-backups",
        "Backups and recovery",
        8,
        "Backups are your safety net against ransomware, theft, broken devices and mistakes.",
        UL(
          "3-2-1 rule: 3 copies, 2 media, 1 off-site.",
          "Automate backups (Google Drive, OneDrive, phone backup).",
          "Keep one offline copy (external drive disconnected).",
          "Test restores regularly.",
          "Back up phones: contacts, photos, WhatsApp chats.",
          "Business: back up accounting and customer data daily.",
        ),
        {
          about: [
            "Ransomware can encrypt connected drives and synced folders. An offline backup (unplugged) or cloud version history lets you recover.",
            "Untested backups often fail when needed. Monthly restore tests confirm backups work.",
            "Retention: keep multiple versions (daily, weekly, monthly) so you can go back before an infection or mistake.",
          ],
          steps: [
            "Identify critical data.",
            "Enable automatic cloud backup.",
            "Make a weekly external drive backup and unplug it.",
            "Test restoring a file.",
            "Document the recovery steps.",
          ],
          example:
            "A pharmacy's computer is hit by ransomware. Because the owner kept a weekly offline backup and daily cloud sync with version history, she restores records in one day without paying.",
          mistakes: ["Only one copy.", "Backup drive always connected.", "Never testing restores."],
          practice: [
            "Set up phone backup.",
            "Make an offline backup.",
            "Restore one file as a test.",
          ],
        },
        [
          Q(
            "Why keep a backup offline?",
            ["Ransomware can't reach it", "It's faster", "It's prettier", "Required by law"],
            0,
            "Air gap.",
          ),
          Q(
            "Backups should be…",
            ["Tested regularly", "Never opened", "Deleted monthly", "Shared publicly"],
            0,
            "Verify recovery.",
          ),
          Q(
            "3-2-1 means…",
            [
              "3 copies, 2 media types, 1 off-site",
              "3 passwords, 2 phones, 1 PC",
              "Backup every 3 years",
              "3 GB minimum",
            ],
            0,
            "Resilience.",
          ),
        ],
        calcLab(
          "Backup planning: business data 40 GB, grows 2 GB per month.",
          [
            { label: "Data size after 12 months", answer: 64, tol: 0, unit: "GB" },
            {
              label: "Keeping 3 full copies after 12 months requires",
              answer: 192,
              tol: 0,
              unit: "GB",
            },
            {
              label:
                "External drive of 1 TB (1000 GB) can hold how many full 64 GB copies? (whole)",
              answer: 15,
              tol: 0,
              unit: "copies",
            },
          ],
          "40 + 12 × 2; × 3; floor(1000 ÷ 64).",
        ),
      ),
      L(
        "sec-encryption",
        "Encryption basics",
        8,
        "Encryption scrambles data so only people with the right key can read it. It protects messages, websites, devices and backups.",
        UL(
          "In transit: HTTPS, end-to-end messaging (WhatsApp, Signal).",
          "At rest: device encryption (BitLocker, phone encryption).",
          "Files: password-protected ZIP (AES), encrypted PDFs.",
          "Keys/passwords must be strong and kept safe.",
          "Lost key = lost data.",
          "Encryption doesn't stop phishing.",
        ),
        {
          about: [
            "End-to-end encryption means only the sender and recipient can read messages; not even the provider. But if someone accesses your unlocked phone, they can read everything.",
            "Hashing is different from encryption: it creates a fixed fingerprint of data (used to store passwords safely and verify downloads), and can't be reversed.",
            "For sending sensitive files, encrypt them and share the password through another channel (e.g. a phone call).",
          ],
          steps: [
            "Check that your phone is encrypted.",
            "Enable BitLocker/device encryption on laptops.",
            "Create an encrypted ZIP.",
            "Send the password separately.",
            "Store recovery keys safely.",
          ],
          example:
            "An HR officer emails payslips as encrypted PDFs; each employee's password is sent via SMS. A mistyped email address no longer exposes salary details.",
          mistakes: [
            "Sending password in the same email as the file.",
            "Losing encryption keys.",
            "Thinking encryption stops all attacks.",
          ],
          practice: [
            "Make an encrypted ZIP.",
            "Find your BitLocker recovery key.",
            "Explain E2E encryption to a friend.",
          ],
        },
        [
          Q(
            "End-to-end encryption means…",
            [
              "Only sender and recipient can read messages",
              "Anyone can read",
              "Only the provider reads",
              "Messages are deleted",
            ],
            0,
            "E2E.",
          ),
          Q(
            "Send the password for an encrypted file…",
            ["Through a different channel", "In the same email", "In the file name", "Publicly"],
            0,
            "Separation.",
          ),
          Q(
            "Hashing is…",
            [
              "A one-way fingerprint of data",
              "Reversible encryption",
              "A backup method",
              "A password manager",
            ],
            0,
            "Can't be reversed.",
          ),
        ],
        matchLab(
          "In transit or at rest?",
          ["In transit", "At rest"],
          [
            ["HTTPS website connection", "In transit"],
            ["BitLocker on a laptop", "At rest"],
            ["WhatsApp end-to-end messages", "In transit"],
            ["Encrypted external backup drive", "At rest"],
            ["VPN tunnel on public Wi-Fi", "In transit"],
            ["Phone storage encryption", "At rest"],
          ],
          "Moving data vs stored data.",
        ),
      ),
      L(
        "sec-business",
        "Cybersecurity for small businesses",
        10,
        "Small businesses are attractive targets because they often lack security basics. A few measures protect money and customer trust.",
        UL(
          "Separate admin and staff accounts.",
          "Unique passwords + 2FA for business email, mobile money, banking.",
          "Verify payment detail changes by phone.",
          "Back up accounting and customer data.",
          "Train staff on phishing.",
          "Limit access: staff only get what they need.",
        ),
        {
          about: [
            'Business email compromise is one of the costliest frauds: attackers impersonate suppliers or bosses to redirect payments. A simple "call-back" rule stops it.',
            "Least privilege: a cashier doesn't need admin access to the accounting system. Remove access immediately when staff leave.",
            "Customer data obligations under PDPA: collect only needed data, protect it, and respond properly to breaches.",
          ],
          steps: [
            "List business systems and who has access.",
            "Enable 2FA everywhere.",
            "Write a payment verification rule.",
            "Set up backups.",
            "Run a 30-minute staff phishing training.",
          ],
          example:
            'A hardware supplier emails "new bank details". The accountant follows the call-back rule using the number on file; the real supplier hasn\'t changed banks. TSh 12 million saved.',
          mistakes: [
            "Everyone using one shared admin password.",
            "No offboarding process.",
            "Paying on email instructions alone.",
          ],
          practice: [
            "Write a one-page security policy.",
            "Create an access list.",
            "Draft a staff offboarding checklist.",
          ],
        },
        [
          Q(
            "Supplier emails new bank details. You…",
            [
              "Call the supplier on the known number to verify",
              "Pay to the new account",
              "Reply asking if it's real",
              "Ignore all suppliers",
            ],
            0,
            "Call-back rule.",
          ),
          Q(
            "Least privilege means…",
            [
              "Staff get only access they need",
              "Everyone is admin",
              "No passwords",
              "Owners have no access",
            ],
            0,
            "Limit damage.",
          ),
          Q(
            "When an employee leaves…",
            [
              "Remove their access immediately",
              "Keep their account forever",
              "Share their password",
              "Do nothing",
            ],
            0,
            "Offboarding.",
          ),
        ],
        orderLab(
          "Order a staff offboarding security checklist.",
          [
            "Disable email and system accounts",
            "Remove access to mobile money/bank portals",
            "Change shared passwords they knew",
            "Collect devices, keys and access cards",
            "Transfer their files to a manager",
            "Record completion and date",
          ],
          "Cut access first, then clean up.",
        ),
      ),
      L(
        "sec-cloud-accounts",
        "Cloud, sharing and collaboration security",
        8,
        "Cloud tools (Google Drive, OneDrive) make sharing easy, but misconfigured links can expose private data.",
        UL(
          'Share with specific people, not "anyone with the link" for sensitive files.',
          "Use view-only where possible.",
          "Set expiry dates on shared links.",
          "Review sharing regularly.",
          "Remove access when projects end.",
          "Don't upload sensitive data to unknown apps.",
        ),
        {
          about: [
            '"Anyone with the link" links get forwarded, posted in groups and indexed. Treat them as public.',
            'Shared drive audits: Google Drive\'s "Shared" filter and OneDrive\'s "Manage access" show who can see what.',
            "Third-party apps connected to your Google/Microsoft account may read files. Remove apps you don't use.",
          ],
          steps: [
            "List files shared publicly.",
            "Change sensitive ones to specific people.",
            "Set link expiry.",
            "Remove ex-members.",
            "Review connected apps.",
          ],
          example:
            'A school shares a student marks spreadsheet with "anyone with the link". The link spreads on WhatsApp. Restricting access to staff accounts and re-sharing results individually fixes it.',
          mistakes: [
            "Public links for personal data.",
            "Edit access for everyone.",
            "Never reviewing sharing.",
          ],
          practice: [
            "Audit your shared files.",
            "Set an expiry on a link.",
            "Remove one unused connected app.",
          ],
        },
        [
          Q(
            '"Anyone with the link" should be treated as…',
            ["Public", "Private", "Encrypted", "Temporary always"],
            0,
            "Links spread.",
          ),
          Q(
            "Best for a confidential report?",
            [
              "Share with specific people, view-only",
              "Public edit link",
              "Post in group",
              "Email to all",
            ],
            0,
            "Minimal access.",
          ),
          Q(
            "When a project ends…",
            [
              "Remove access for people who no longer need it",
              "Make files public",
              "Do nothing",
              "Delete everything immediately",
            ],
            0,
            "Access hygiene.",
          ),
        ],
        matchLab(
          "Appropriate sharing setting?",
          ["Specific people", "Anyone with link (OK)"],
          [
            ["Staff salary spreadsheet", "Specific people"],
            ["Public event poster", "Anyone with link (OK)"],
            ["Customer phone list", "Specific people"],
            ["Free course brochure", "Anyone with link (OK)"],
            ["Exam marks", "Specific people"],
            ["Company product catalogue", "Anyone with link (OK)"],
          ],
          "Personal or confidential → named people only.",
        ),
      ),
      L(
        "sec-incident",
        "Responding to a security incident",
        10,
        "Acting quickly and calmly after an incident limits damage.",
        TABLE(
          ["Incident", "Immediate actions"],
          [
            "Hacked email/social account",
            "Recover via official process, change password, enable 2FA, check forwarding, warn contacts",
          ],
          [
            "Mobile money fraud",
            "Call provider's official line immediately, record transaction ID, report to police",
          ],
          ["Lost/stolen phone", "Find My Device lock/erase, block SIM, change passwords"],
          [
            "Malware infection",
            "Disconnect, scan, restore from backup, change passwords from clean device",
          ],
          [
            "Data leak at business",
            "Contain, assess what leaked, notify affected people/authorities as required",
          ],
        ),
        {
          about: [
            "Time matters: mobile money and bank transfers can sometimes be reversed if reported quickly. Write down transaction IDs, times and numbers.",
            "Evidence: screenshots of messages, numbers, emails and URLs help investigations. Don't delete them in anger.",
            "Reporting in Tanzania: your provider/bank, the police cybercrime unit, and TCRA for telecom-related issues. Businesses handling personal data may have notification duties under PDPA.",
          ],
          steps: [
            "Stay calm and act fast.",
            "Contain (lock, disconnect, block).",
            "Collect evidence.",
            "Report to provider and authorities.",
            "Recover and strengthen defences.",
          ],
          example:
            "Within 10 minutes of a fraudulent transfer, a victim calls the official provider line with the transaction ID. The receiving account is frozen and part of the money recovered.",
          mistakes: [
            "Waiting days to report.",
            "Deleting evidence.",
            "Recovering accounts using links from scammers.",
          ],
          practice: [
            "Write your personal incident checklist.",
            "Save official contacts in your phone.",
            "Practise Find My Device lock.",
          ],
        },
        [
          Q(
            "After mobile money fraud, first…",
            [
              "Call the provider's official line with the transaction ID",
              "Post on social media",
              "Wait a week",
              "Call the scammer",
            ],
            0,
            "Speed matters.",
          ),
          Q(
            "Why keep screenshots?",
            ["Evidence for reports", "Storage", "Decoration", "No reason"],
            0,
            "Investigation.",
          ),
          Q(
            "Lost phone: first actions?",
            [
              "Lock/erase with Find My Device and block SIM",
              "Buy airtime",
              "Post a photo",
              "Do nothing",
            ],
            0,
            "Contain.",
          ),
        ],
        orderLab(
          "Order the response to a hacked WhatsApp account.",
          [
            "Reinstall WhatsApp and verify your number to regain access",
            "Enable two-step verification PIN",
            "Log out of other linked devices",
            "Warn contacts not to send money",
            "Report to WhatsApp support",
            "Review what caused it (shared code?)",
          ],
          "Regain → lock → warn → report → learn.",
        ),
      ),
      L(
        "sec-law",
        "Cyber law and ethics in Tanzania",
        8,
        "Laws define online offences and protect people's data. Knowing them helps you stay safe and act responsibly.",
        UL(
          "Cybercrimes Act 2015: illegal access, data interference, cyber fraud, child pornography, cyberbullying-related offences and more.",
          "Personal Data Protection Act 2022: rules for collecting and processing personal data.",
          "Electronic Transactions Act 2015: electronic signatures and records.",
          "EPOCA and Online Content Regulations: online content rules.",
          "Report to police cybercrime unit, TCRA, PDPC.",
          "Ethical hacking requires written permission.",
        ),
        {
          about: [
            'Accessing someone\'s account or system without permission is illegal even if "just testing" or the password was easy to guess. Security professionals work with written authorisation.',
            "Sharing others' private information or images without consent can be an offence and causes real harm.",
            "Laws and regulations change; check official sources (government gazette, TCRA, PDPC websites) and consult legal professionals for specific cases.",
          ],
          steps: [
            "Read summaries of the key laws.",
            "Know where to report.",
            "Get written permission before any security testing.",
            "Respect consent when sharing.",
            "Follow your organisation's IT policy.",
          ],
          example:
            "A student finds a vulnerability in a school portal. Instead of exploring student records, he reports it responsibly to IT with details. The school fixes it and thanks him.",
          mistakes: [
            '"Testing" systems without permission.',
            "Sharing screenshots of private chats.",
            "Assuming online actions have no legal consequences.",
          ],
          practice: [
            "List 3 places to report cybercrime.",
            "Write a responsible disclosure message.",
            "Read your institution's IT policy.",
          ],
        },
        [
          Q(
            "Testing a website's security without permission is…",
            ["Potentially illegal", "Always fine", "Encouraged", "Required"],
            0,
            "Authorisation needed.",
          ),
          Q(
            "Personal data processing rules are in…",
            ["PDPA 2022", "Road Act", "Water Act", "None"],
            0,
            "Data protection.",
          ),
          Q(
            "Found a vulnerability in your school portal?",
            ["Report it responsibly to IT", "Exploit it", "Post it online", "Sell it"],
            0,
            "Responsible disclosure.",
          ),
        ],
        writeLab(
          "Write a short responsible disclosure email (40–100 words) reporting a security problem you noticed in a school portal, without exploiting it.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "any",
              words: ["did not", "didn't", "have not", "without accessing", "no data"],
              label: "States you didn't exploit it",
            },
            {
              type: "any",
              words: ["page", "url", "steps", "when", "noticed"],
              label: "Describes what you noticed",
            },
            {
              type: "any",
              words: ["fix", "resolve", "secure", "help"],
              label: "Offers help / asks for a fix",
            },
          ],
          "What you noticed, where, that you stopped, and an offer to help.",
          {
            rows: 6,
            example:
              "Subject: Security issue on the student results page\n\nDear IT team,\nWhile checking my results, I noticed that changing the number at the end of the page URL appears to show another student's results page. I stopped immediately and did not access or save any data. I'm reporting this so it can be fixed quickly. I'm happy to explain what I noticed.\nRegards, Asha J.",
          },
        ),
      ),
      L(
        "sec-vpn",
        "VPNs, public Wi-Fi and safe remote work",
        8,
        "A VPN encrypts your internet connection to a trusted server. It helps on public Wi-Fi and for remote access to work systems, but it isn't magic protection.",
        UL(
          "Use your organisation's VPN for work systems.",
          "Choose reputable VPN providers; avoid unknown free VPN apps.",
          "VPN doesn't stop phishing or malware.",
          "Lock screen in public places; use privacy screens.",
          "Don't leave laptops unattended.",
          "Separate work and personal accounts.",
        ),
        {
          about: [
            "Free VPN apps may sell your data or contain malware, which defeats the purpose. Prefer well-known providers or your employer's VPN.",
            "Remote work security: update devices, use 2FA, keep work files in approved cloud storage, and avoid family members using work laptops.",
            "Shoulder surfing: people nearby can see your screen or PIN in cafés, buses and banks. Cover PIN entry and position your screen carefully.",
          ],
          steps: [
            "Decide if you need a VPN (public Wi-Fi, work access).",
            "Install your organisation's or a reputable VPN.",
            "Connect before using public Wi-Fi.",
            "Lock screen when leaving.",
            "Keep work data in approved locations.",
          ],
          example:
            "A consultant working from hotel Wi-Fi connects through the company VPN before accessing client files. A fake hotspot in the lobby can't read her traffic.",
          mistakes: [
            "Unknown free VPN apps.",
            "Believing VPN stops all attacks.",
            "Unattended laptops in cafés.",
          ],
          practice: [
            "Check if your workplace/school offers a VPN.",
            "Review a VPN app's privacy policy.",
            "Practise locking your screen every time you stand up.",
          ],
        },
        [
          Q(
            "A VPN mainly…",
            [
              "Encrypts your connection to a trusted server",
              "Stops phishing emails",
              "Removes malware",
              "Gives free data",
            ],
            0,
            "Transport protection.",
          ),
          Q(
            "Risk of unknown free VPN apps?",
            [
              "They may sell data or contain malware",
              "They're too fast",
              "They cost too much",
              "None",
            ],
            0,
            "Untrusted provider.",
          ),
          Q(
            "Shoulder surfing is…",
            [
              "Someone watching your screen or PIN",
              "Surfing at the beach",
              "A virus",
              "Fast browsing",
            ],
            0,
            "Physical privacy.",
          ),
        ],
        matchLab(
          "Does a VPN help here?",
          ["VPN helps", "VPN doesn't help"],
          [
            ["Using café Wi-Fi to check work email", "VPN helps"],
            ["Clicking a phishing link", "VPN doesn't help"],
            ["Accessing the office file server from home", "VPN helps"],
            ["Installing a cracked app with malware", "VPN doesn't help"],
            ["Hiding traffic from a fake airport hotspot", "VPN helps"],
            ["Sharing your OTP with a scammer", "VPN doesn't help"],
          ],
          "VPNs protect the connection, not your decisions.",
        ),
      ),
      L(
        "sec-careers",
        "Cybersecurity careers and next steps",
        8,
        "Cybersecurity is a growing field with jobs in banks, telecoms, government, and companies across Africa.",
        TABLE(
          ["Role", "What they do", "Starting skills"],
          ["SOC analyst", "Monitor and respond to alerts", "Networking, Linux, logs"],
          [
            "Penetration tester",
            "Authorised hacking to find weaknesses",
            "Networking, Linux, web, scripting",
          ],
          ["GRC / compliance", "Policies, risk, audits, PDPA", "Communication, frameworks"],
          ["Security engineer", "Build secure systems", "Cloud, networking, coding"],
          ["IT support with security", "Secure devices and users", "OS, networking, awareness"],
        ),
        {
          about: [
            "Foundations first: networking (TCP/IP, DNS), Linux, Windows, and scripting (Python). SwiftTech's networking and Python courses build these.",
            "Certifications: CompTIA Security+, Cisco CCNA/CyberOps, (ISC)² CC (free entry level), Google Cybersecurity Certificate. Practice platforms: TryHackMe, Hack The Box (legal labs).",
            "Build a portfolio: lab write-ups, home lab notes, awareness training you delivered, CTF results. Always practise legally.",
          ],
          steps: [
            "Strengthen networking and Linux basics.",
            "Pick a starter certification.",
            "Practise on legal labs (TryHackMe).",
            "Document your learning publicly.",
            "Join local security communities.",
          ],
          example:
            "A graduate completes networking basics, Python, and TryHackMe paths, writes 10 blog write-ups and earns Security+. She gets a junior SOC analyst role at a bank.",
          mistakes: [
            "Skipping fundamentals.",
            "Practising on real systems without permission.",
            "No documentation of skills.",
          ],
          practice: [
            "Create a TryHackMe account and finish one room.",
            "Plan a 6-month learning path.",
            "Write one lab write-up.",
          ],
        },
        [
          Q(
            "Best foundation for cybersecurity?",
            ["Networking, Linux and scripting", "Only certificates", "Gaming", "Graphic design"],
            0,
            "Fundamentals.",
          ),
          Q(
            "Where to practise hacking legally?",
            [
              "TryHackMe / Hack The Box labs",
              "Your school portal",
              "Bank websites",
              "Neighbours' Wi-Fi",
            ],
            0,
            "Authorised labs.",
          ),
          Q(
            "A SOC analyst…",
            [
              "Monitors and responds to security alerts",
              "Designs logos",
              "Sells phones",
              "Writes novels",
            ],
            0,
            "Security operations.",
          ),
        ],
        orderLab(
          "Order a beginner cybersecurity learning path.",
          [
            "Computer and internet basics",
            "Networking fundamentals",
            "Linux command line",
            "Python scripting basics",
            "Security fundamentals certification",
            "Hands-on legal labs and write-ups",
          ],
          "Foundations before specialisation.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "An SMS says you received TSh 100,000 by mistake and a caller begs you to return it.",
      [
        "Check your balance in the official menu first",
        "Send it back immediately",
        "Share your PIN to reverse",
        "Call the number in the SMS",
      ],
      0,
      "Fake transaction SMS.",
    ),
    Q(
      "Which password is strongest?",
      ["mvua-kompyuta-ndizi-safari-42", "Neema1998!", "12345678", "password"],
      0,
      "Long random passphrase.",
    ),
    Q(
      "Which link is legitimate for CRDB online banking?",
      [
        "One whose real domain is crdbbank.co.tz",
        "crdbbank.co.tz.secure-login.net",
        "crdb-verify.xyz",
        "bit.ly/crdb-update",
      ],
      0,
      "Real domain.",
    ),
    Q(
      "Someone on WhatsApp asks for the 6-digit code you just received.",
      [
        "Never share it; it's an account takeover attempt",
        "Share it",
        "Share it if they're polite",
        "Post it in the group",
      ],
      0,
      "Registration code.",
    ),
    Q(
      "Supplier emails new bank details for a large payment.",
      [
        "Verify by calling their known number",
        "Pay to the new account",
        "Reply to the email to confirm",
        "Ask the bank to guess",
      ],
      0,
      "Business email compromise.",
    ),
    Q(
      "Ransomware locked your files. Best recovery?",
      ["Restore from a clean offline/cloud backup", "Pay immediately", "Delete Windows", "Ignore"],
      0,
      "Backups.",
    ),
    Q(
      "Your router still uses admin/admin.",
      [
        "Change the admin password and update firmware",
        "Leave it",
        "Share it",
        "Turn off Wi-Fi forever",
      ],
      0,
      "Default credentials.",
    ),
    Q(
      "A flashlight app requests SMS and contacts access.",
      ["Deny and uninstall", "Allow all", "Allow SMS only", "Share OTPs"],
      0,
      "Excessive permissions.",
    ),
    Q(
      "Which 2FA is most resistant to phishing?",
      ["Passkeys / security keys", "SMS codes", "Email codes", "Security questions"],
      0,
      "Bound to the real site.",
    ),
    Q(
      "A confidential customer list must be shared with an accountant.",
      [
        "Share with that person only, view-only",
        '"Anyone with the link"',
        "Post in staff WhatsApp group",
        "Email to all",
      ],
      0,
      "Least access.",
    ),
    Q(
      "You found a security flaw in your school portal.",
      [
        "Report it responsibly without exploiting it",
        "Download student data to prove it",
        "Post it online",
        "Sell it",
      ],
      0,
      "Legal and ethical.",
    ),
    Q(
      "Phone stolen with mobile money app.",
      [
        "Lock/erase via Find My Device, block SIM, change passwords",
        "Wait a week",
        "Buy a new phone only",
        "Post on Instagram",
      ],
      0,
      "Contain quickly.",
    ),
  ],
};
