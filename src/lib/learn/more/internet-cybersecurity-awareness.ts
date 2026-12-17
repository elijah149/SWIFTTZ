import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "sec-why": M(
    "Cybersecurity protects the confidentiality (only the right people see data), integrity (data is not altered) and availability (systems work when needed) of information, known as the CIA triad. Attackers range from opportunistic scammers sending mass phishing messages to organised groups targeting businesses. Most successful attacks exploit human behaviour, weak passwords or outdated software rather than advanced hacking.",
    "A small Tanzanian business loses access to its WhatsApp Business account after an employee shares a verification code with a caller pretending to be support. Customers receive fraudulent payment requests in the business's name.",
    [
      ["CIA triad", "Confidentiality, integrity, availability"],
      ["Threat", "Something that could cause harm"],
      ["Vulnerability", "A weakness that can be exploited"],
    ],
    "Security is a habit, not a product. Small daily practices protect you more than any single tool.",
  ),
  "sec-passwords": M(
    "Attackers guess passwords using lists of common passwords, leaked databases and automated tools that try billions of combinations. Length is the strongest defence: a passphrase of four or more random words is both long and memorable. Never reuse passwords; one leaked site then exposes all accounts (credential stuffing). Avoid personal information such as names, birthdays and phone numbers.",
    "A student uses the same password for a gaming forum and her email. When the forum is breached, attackers log into her email and reset her social media passwords.",
    [
      ["Passphrase", "Password made of several words"],
      ["Credential stuffing", "Trying leaked passwords on other sites"],
      ["Brute force", "Trying every possible combination"],
    ],
    "Check whether your email appears in known breaches at haveibeenpwned.com and change affected passwords.",
  ),
  "sec-managers": M(
    "A password manager (Bitwarden, 1Password, KeePass, browser built-ins) stores all passwords in an encrypted vault protected by one strong master password. It generates unique random passwords, autofills them on the correct sites (helping you avoid phishing sites) and syncs across devices. Protect the master password and enable two-factor authentication on the manager itself.",
    "An office switches to a password manager. Staff no longer write passwords on sticky notes, and when someone leaves, shared accounts are updated centrally.",
    [
      ["Vault", "Encrypted storage of passwords"],
      ["Master password", "The one password unlocking the vault"],
      ["Autofill", "Automatically entering saved credentials"],
    ],
    "If the password manager does not autofill on a site that looks familiar, check the address carefully; it may be a fake site.",
  ),
  "sec-2fa": M(
    "Two-factor authentication (2FA) requires something you know (password) plus something you have (phone, authenticator app, security key) or something you are (fingerprint). Even if a password leaks, an attacker cannot log in without the second factor. Authenticator apps and security keys are stronger than SMS codes, which can be intercepted through SIM swap fraud.",
    "An attacker steals a user's Gmail password through phishing but cannot log in because 2FA requires a code from the user's authenticator app.",
    [
      ["2FA / MFA", "Two- or multi-factor authentication"],
      ["Authenticator app", "App generating time-based codes"],
      ["Backup codes", "One-time codes for when your phone is unavailable"],
    ],
    "Never share a 2FA or OTP code with anyone, including people claiming to be from your bank or mobile network.",
  ),
  "sec-email-security": M(
    "Your email account is the key to most other accounts because password resets are sent there. Secure it with a strong unique password, 2FA, up-to-date recovery phone and email, and regular checks of recent activity and connected apps. Be cautious with forwarding rules; attackers sometimes add hidden rules to copy your mail.",
    "A business owner checks Gmail's security page and finds an unknown device logged in from another country. She signs it out, changes the password and enables 2FA.",
    [
      ["Recovery options", "Ways to regain access to an account"],
      ["Session", "An active login on a device"],
      ["Forwarding rule", "Setting that automatically sends emails elsewhere"],
    ],
    "Do a security check-up on your main email every three months.",
  ),
  "sec-updates": M(
    "Updates fix security vulnerabilities as well as bugs. Attackers often exploit known vulnerabilities in devices that have not been updated. Enable automatic updates for the operating system, browsers, apps and router firmware where possible. Devices that no longer receive updates (end of life) become increasingly risky and should be replaced or isolated.",
    "The WannaCry ransomware spread worldwide in 2017 through a Windows vulnerability that had already been patched; unpatched computers were infected.",
    [
      ["Patch", "Update fixing a vulnerability"],
      ["Zero-day", "Vulnerability unknown to the vendor or without a fix"],
      ["End of life", "Product no longer receiving updates"],
    ],
    "Restart your computer when updates ask. Many patches only take effect after a restart.",
  ),
  "sec-mobile": M(
    "Phones hold banking, mobile money, messages, photos and work accounts. Protect them with a strong screen lock, biometric unlock, automatic updates, apps only from official stores, careful app permissions, Find My Device features and encrypted backups. Set a SIM PIN to protect against misuse if the phone is stolen.",
    "A user's phone is stolen in town. Because it had a screen lock, Find My Device and a SIM PIN, she remotely locks it, contacts her mobile network and prevents access to her mobile money.",
    [
      ["Screen lock", "PIN, pattern or biometric protection"],
      ["SIM PIN", "Code required to use a SIM in any phone"],
      ["Sideloading", "Installing apps from outside official stores"],
    ],
    "Do not install APK files from links sent on WhatsApp. They are a common way to spread malware.",
  ),
  "sec-wifi": M(
    "Secure your home or office Wi-Fi with WPA2 or WPA3 encryption, a strong Wi-Fi password, a changed router admin password, updated firmware and WPS disabled. Use a guest network for visitors and smart devices. On public Wi-Fi, assume others can watch unencrypted traffic; use HTTPS sites, avoid sensitive transactions or use a VPN.",
    "A café's router still uses the default admin password printed on the label. A customer could log in and change settings. The owner updates the password and creates a separate guest network.",
    [
      ["WPA2/WPA3", "Wi-Fi encryption standards"],
      ["Router admin", "Settings page controlling the router"],
      ["Guest network", "Separate Wi-Fi for visitors"],
    ],
    "Check the list of connected devices on your router. Unknown devices may mean someone knows your password.",
  ),
  "sec-phishing": M(
    "Phishing messages imitate trusted organisations to steal passwords, money or personal data. Red flags include urgency or threats, unexpected attachments, requests for codes or passwords, spelling mistakes, generic greetings, mismatched sender addresses and links whose real destination differs from the text. Variants include smishing (SMS), vishing (voice) and spear phishing (targeted).",
    "A message says 'Your NMB account will be blocked in 24 hours, verify here' with a link to a fake site. A careful customer calls the bank's official number instead and confirms it is a scam.",
    [
      ["Phishing", "Fraudulent attempt to obtain sensitive information"],
      ["Spoofing", "Faking a sender's identity"],
      ["Smishing", "Phishing by SMS"],
    ],
    "Hover over (or long-press) links to see the real address before clicking. When in doubt, go to the official website yourself.",
  ),
  "sec-mobile-money": M(
    "Common mobile money scams include fake payment SMS ('Umepokea TSh 50,000...'), wrong-number refund requests, fake agents or customer care calls, prize or loan scams requiring a 'registration fee' and SIM swap fraud. Always check your actual balance in the official menu or app before releasing goods or refunding, never share your PIN and report suspicious numbers to your provider.",
    "A shopkeeper receives an SMS claiming payment of TSh 120,000. Checking the official app shows no transaction; the 'customer' leaves quickly when asked to wait.",
    [
      ["Fake SMS", "Message imitating a real transaction notification"],
      ["SIM swap", "Fraudulently moving your number to a new SIM"],
      ["PIN", "Secret code authorising transactions"],
    ],
    "Real transaction messages come from the official provider name, not a regular phone number. Always verify the balance.",
  ),
  "sec-social-eng": M(
    "Social engineering manipulates people rather than technology. Techniques include pretexting (inventing a believable story), impersonation (pretending to be IT, a boss or a relative), baiting (infected USB drives), tailgating (following someone into a secure area) and creating urgency or fear. Verification through a separate, known channel defeats most attacks.",
    "An accountant receives a WhatsApp message from the 'director' asking for an urgent payment to a new supplier. She calls the director's known number and discovers the message is fake.",
    [
      ["Pretexting", "Using a made-up scenario to gain trust"],
      ["Impersonation", "Pretending to be someone else"],
      ["Verification", "Confirming identity through a trusted channel"],
    ],
    "Agree on a call-back rule: any urgent payment or password request must be confirmed by phone using a known number.",
  ),
  "sec-malware": M(
    "Malware includes viruses, worms, trojans, spyware, adware and ransomware. It spreads through malicious attachments, cracked software, infected USB drives, fake updates and compromised websites. Ransomware encrypts files and demands payment; paying does not guarantee recovery. Defences include updates, antivirus, cautious downloading, least-privilege accounts and offline backups.",
    "A cyber café's computers are infected through a USB drive. Because it uses restore software and regular backups, the owner wipes and restores systems the same day.",
    [
      ["Ransomware", "Malware encrypting files for ransom"],
      ["Trojan", "Malware disguised as legitimate software"],
      ["Antivirus", "Software that detects and removes malware"],
    ],
    "Keep at least one backup disconnected from the computer. Ransomware can encrypt connected drives too.",
  ),
  "sec-browsing": M(
    "Safe browsing means checking for HTTPS and the correct domain, avoiding pop-ups claiming your device is infected, downloading only from official sites, keeping the browser updated and limiting extensions to trusted ones. Browser settings can block third-party cookies and dangerous downloads. Be careful with 'Allow notifications' prompts; scam sites use them to send fake alerts.",
    "A user sees a pop-up 'Your phone has 13 viruses! Install cleaner now'. She closes the tab instead of installing, avoiding adware.",
    [
      ["HTTPS", "Encrypted connection between browser and website"],
      ["Extension", "Add-on that changes browser behaviour"],
      ["Drive-by download", "Malware downloaded without user action"],
    ],
    "HTTPS means the connection is encrypted, not that the site is honest. Scam sites can have HTTPS too.",
  ),
  "sec-social-media": M(
    "Oversharing on social media helps attackers and scammers: birthdays, school names, location, travel plans and family details answer security questions and enable impersonation. Review privacy settings, limit who sees posts and contact details, enable 2FA and be cautious with friend requests, quizzes and links. Fake accounts often impersonate friends to ask for money.",
    "Someone creates a fake Facebook account using a student's photos and asks her friends for emergency money. Friends who call her directly discover the scam; she reports the fake profile.",
    [
      ["Privacy settings", "Controls over who sees your information"],
      ["Impersonation account", "Fake profile pretending to be someone"],
      ["Oversharing", "Posting too much personal information"],
    ],
    "Post travel photos after you return, not while your home is empty.",
  ),
  "sec-online-shopping": M(
    "Online shopping risks include fake shops, counterfeit goods, payment fraud and non-delivery. Use reputable platforms, check reviews and business contacts, compare prices (too good to be true usually is), prefer payment methods with buyer protection or cash on delivery for new sellers, and keep records of orders and conversations.",
    "A buyer finds a new iPhone at half price on Instagram. The seller insists on full payment first and refuses video verification. The buyer walks away; others later report the account as a scam.",
    [
      ["Buyer protection", "Payment feature refunding fraud or non-delivery"],
      ["Counterfeit", "Fake copy of a branded product"],
      ["Escrow", "Third party holding payment until delivery"],
    ],
    "For first purchases from unknown sellers, use cash on delivery or meet in a safe public place.",
  ),
  "sec-privacy": M(
    "Personal data includes names, phone numbers, ID numbers, locations, photos, health, financial and biometric data. Companies collect data through apps, forms, loyalty schemes and tracking. You can limit sharing, review app permissions, read privacy policies for important services and exercise rights under laws such as Tanzania's Personal Data Protection Act (2022), which regulates how organisations collect and use personal data.",
    "A loan app requests access to all contacts and photos. A user realises this could be used to shame borrowers and chooses a regulated lender instead.",
    [
      ["Personal data", "Information identifying a person"],
      ["Data minimisation", "Collecting only necessary data"],
      ["Data controller", "Organisation deciding how personal data is used"],
    ],
    "Before giving your phone number or ID, ask why it is needed and how it will be protected.",
  ),
  "sec-children": M(
    "Children face risks such as inappropriate content, cyberbullying, grooming, scams in games and oversharing. Protection combines open communication, age-appropriate rules, parental controls (Google Family Link, YouTube Kids), privacy settings, keeping devices in shared spaces and teaching children to tell a trusted adult if something feels wrong. Monitoring should respect age and build trust.",
    "A parent sets up Family Link on her son's phone, limits screen time and app downloads, and agrees that he will tell her if anyone online asks for photos or meetings.",
    [
      ["Parental controls", "Tools limiting content and usage for children"],
      ["Grooming", "Building trust with a child to exploit them"],
      ["Cyberbullying", "Bullying using digital technology"],
    ],
    "Talk regularly with children about their online life. Tools help, but trust is the strongest protection.",
  ),
  "sec-backups": M(
    "Backups protect against device loss, theft, failure, ransomware and accidental deletion. Follow 3-2-1: three copies, two different media, one off-site or offline. Automate backups, include phones and important cloud accounts, and test restoring files occasionally. Cloud sync alone is not enough because deleted or encrypted files can sync too; use version history or separate backups.",
    "A student's laptop hard drive fails a week before submitting her dissertation. She restores everything from an external drive and cloud backup within an hour.",
    [
      ["3-2-1 rule", "Three copies, two media, one off-site"],
      ["Restore test", "Checking that backups can actually be recovered"],
      ["Version history", "Earlier versions of files kept by cloud services"],
    ],
    "A backup you have never tested may not work. Restore one file every month to be sure.",
  ),
  "sec-encryption": M(
    "Encryption converts data into unreadable form without the key. Data in transit is protected by HTTPS, TLS and end-to-end encryption in apps like WhatsApp and Signal; data at rest is protected by device encryption (BitLocker, FileVault, Android/iOS encryption). Strong encryption means a stolen device or intercepted message reveals nothing useful without the key or password.",
    "An auditor's encrypted laptop is stolen from a car. Because BitLocker was enabled, client data remains protected and the firm avoids a data breach.",
    [
      ["Encryption", "Scrambling data so only key holders can read it"],
      ["End-to-end encryption", "Only sender and receiver can read messages"],
      ["Encryption at rest", "Protecting stored data on devices"],
    ],
    "Store recovery keys safely. If you lose the key to encrypted data, it may be gone forever.",
  ),
  "sec-business": M(
    "Small businesses are targeted because they often lack security measures. Key controls: unique accounts and strong passwords for staff, 2FA, updated devices, backups, antivirus, secured Wi-Fi, payment verification procedures, staff training, least-privilege access and an incident plan. Protect customer data, which is also a legal obligation under data protection law.",
    "A pharmacy introduces a rule that any change to supplier bank details must be confirmed by phone. It blocks a fraud attempt where criminals emailed new 'account details'.",
    [
      ["Least privilege", "Giving users only the access they need"],
      ["Business email compromise", "Fraud using hacked or fake business emails"],
      ["Security policy", "Written rules for protecting information"],
    ],
    "Remove access immediately when staff leave. Old accounts are a common entry point.",
  ),
  "sec-cloud-accounts": M(
    "Cloud services (Google Drive, OneDrive, Dropbox) make sharing easy but misconfigured sharing exposes data. Use specific people rather than 'anyone with the link' for sensitive files, set expiry dates and view-only access where possible, review shared files regularly and remove access when projects end. Protect cloud accounts with 2FA and monitor login activity.",
    "A school shares a folder of student records with 'anyone with the link'. The link is forwarded widely. Changing to named access and auditing shares prevents further exposure.",
    [
      ["Link sharing", "Access granted to anyone holding a link"],
      ["Permissions", "View, comment or edit rights"],
      ["Access review", "Regular check of who can access what"],
    ],
    "Use Drive's 'Shared with me' and 'Manage access' views quarterly to clean up old sharing.",
  ),
  "sec-incident": M(
    "If you suspect an incident (hacked account, malware, lost device, fraud): stay calm, contain the damage (disconnect from the network, change passwords from a clean device, freeze cards or mobile money), preserve evidence (screenshots, messages), notify affected parties, report to the platform, bank or mobile provider and police where appropriate, recover from backups and learn lessons.",
    "A business's Instagram is hacked. The owner uses the platform's recovery process, informs customers via WhatsApp not to pay the hacker, enables 2FA after recovery and reports the incident.",
    [
      ["Incident response", "Steps taken after a security event"],
      ["Containment", "Stopping an incident from spreading"],
      ["Evidence", "Records showing what happened"],
    ],
    "Prepare an emergency list now: bank, mobile money, email and social media recovery contacts.",
  ),
  "sec-law": M(
    "Tanzania's Cybercrimes Act (2015) criminalises offences such as illegal access, data interference, cyber fraud, child sexual abuse material, identity theft and publishing certain false information. The Electronic and Postal Communications Act and its online content regulations, and the Personal Data Protection Act (2022), also apply. Ethical hacking requires written permission; testing systems without permission is illegal even with good intentions.",
    "A student who finds a flaw in a website reports it responsibly to the owner without exploiting it, rather than testing further without permission.",
    [
      ["Cybercrimes Act", "Tanzanian law addressing computer crimes"],
      ["Unauthorised access", "Entering systems without permission"],
      ["Responsible disclosure", "Reporting vulnerabilities privately to owners"],
    ],
    "This is general awareness, not legal advice. Laws and regulations change; check official sources.",
  ),
  "sec-vpn": M(
    "A VPN creates an encrypted tunnel between your device and a VPN server, protecting traffic on untrusted networks and allowing secure access to company systems. It does not make you anonymous or protect against phishing or malware. Choose reputable VPNs; free VPNs may log or sell data. Safe remote work also includes secure devices, screen locks and avoiding sensitive work on public computers.",
    "An employee working from a hotel connects to the company VPN before accessing the finance system, protecting credentials on the shared hotel Wi-Fi.",
    [
      ["VPN", "Virtual private network: encrypted tunnel"],
      ["Remote access", "Connecting to work systems from outside the office"],
      ["Public Wi-Fi", "Shared networks in cafés, hotels, airports"],
    ],
    "Never log into banking or work systems on public computers; keyloggers may record your passwords.",
  ),
  "sec-careers": M(
    "Cybersecurity careers include security analyst (SOC), penetration tester, security engineer, incident responder, GRC (governance, risk and compliance) specialist, digital forensics and security awareness trainer. Foundations include networking, operating systems (especially Linux), scripting and security concepts. Entry certifications include CompTIA Security+, Cisco CyberOps and ISC2 CC; practice platforms include TryHackMe and Hack The Box.",
    "A networking graduate practises on TryHackMe, earns Security+ and joins a bank's security operations centre, monitoring alerts and investigating suspicious activity.",
    [
      ["SOC", "Security operations centre monitoring threats"],
      ["Penetration testing", "Authorised simulated attacks to find weaknesses"],
      ["GRC", "Governance, risk and compliance"],
    ],
    "Build a home lab with virtual machines to practise safely and legally.",
  ),
};
