import { dictA } from "./i18n.en.a";
import { dictB } from "./i18n.en.b";
import { dictC } from "./i18n.en.c";
import { dictAdmin } from "./i18n.en.admin";
import { dictTeams } from "./i18n.en.teams";
import { dictAcademy } from "./i18n.en.academy";
import { dictContent } from "./i18n.en.content";
import { dictHub } from "./i18n.en.hub";
import { dictLearn } from "./i18n.en.learn";
import { dictSim } from "./i18n.en.sim";
import { dictClass } from "./i18n.en.class";
import { dictProjects } from "./i18n.en.projects";
import { dictCircuit } from "./i18n.en.circuit";

/**
 * Kamusi kuu ya English. Swahili ndio chanzo (key); English ndio tafsiri.
 * Maandishi yasiyokuwemo hapa yanaonyeshwa kama Swahili — hakuna ukurasa unaobaki bila maandishi.
 */
export const english: Record<string, string> = {
  // Msingi / site chrome
  "SwiftTech Tz": "SwiftTech Tz",
  Mwanzo: "Home",
  Duka: "Shop",
  Vipengele: "Components",
  Networking: "Networking",
  Miradi: "Projects",
  Academy: "Academy",
  "Kituo cha Mwanafunzi": "Student Hub",
  "Huduma za Uhandisi": "Engineering Services",
  Kuhusu: "About",
  Mawasiliano: "Contact",
  Ingia: "Log in",
  Jisajili: "Sign up",
  Toka: "Log out",
  "Dashibodi yangu": "My dashboard",
  "Dashibodi ya Admin": "Admin dashboard",
  "Dashibodi ya Wafanyakazi": "Staff dashboard",
  "Menu ya mtumiaji": "User menu",
  "Orodha ya matakwa": "Wishlist",
  Kikapu: "Cart",
  Menu: "Menu",
  "Menu kuu": "Main menu",
  "Menu ya simu": "Mobile menu",
  "Tafuta vipengele": "Search components",
  "Tafuta vipengele, miradi, mafunzo...": "Search components, projects, courses...",
  Mtumiaji: "User",
  "Ubunifu Bila Mipaka.": "Creativity Without Borders.",
  "Ubunifu Bila Mipaka": "Creativity Without Borders",
  "Umetoka kwenye akaunti.": "You have been logged out.",
  "Badilisha lugha": "Change language",
  "Badilisha hadi mwanga": "Switch to light theme",
  "Badilisha hadi giza": "Switch to dark theme",
  "SwiftTech Tz mwanzo": "SwiftTech Tz home",
  "Ingia kama mfanyakazi au admin": "Log in as staff or admin",
  "Ukurasa haukupatikana": "Page not found",
  "Ukurasa unaoutafuta haupo au umehamishwa.":
    "The page you are looking for does not exist or has been moved.",
  "Rudi mwanzo": "Back to home",
  "Ukurasa huu haukupakia": "This page did not load",
  "Kuna tatizo. Jaribu ku-refresh au rudi mwanzo.":
    "Something went wrong. Try refreshing or go back home.",
  "Jaribu tena": "Try again",
  "Vifaa vya elektroniki, networking, miradi na mafunzo kwa wahandisi wa Tanzania — na zaidi.":
    "Electronics, networking, projects and training for engineers in Tanzania — and beyond.",
  ...dictA,
  ...dictB,
  ...dictC,
  ...dictAdmin,
  ...dictTeams,
  ...dictAcademy,
  ...dictContent,
  ...dictHub,
  ...dictLearn,
  ...dictSim,
  ...dictClass,
  ...dictProjects,
  ...dictCircuit,
};
