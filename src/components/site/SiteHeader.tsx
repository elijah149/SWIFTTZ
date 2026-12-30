import { Link } from "@tanstack/react-router";
import { useMyAvatar } from "@/lib/avatar";
import {
  ChevronDown,
  GraduationCap,
  LogOut,
  Menu,
  MessagesSquare,
  PackageSearch,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "@/lib/auth";
import { useRoles } from "@/lib/auth-roles";
import { useUnreadMessages } from "@/lib/classroom";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";
import { useUnseenOrders } from "@/lib/orders";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { InstallAppButton } from "@/components/site/InstallApp";
import { SiteSearch } from "./SiteSearch";

export const navItems = [
  { to: "/", label: "Mwanzo" },
  { to: "/sourcing", label: "Upatikanaji wa Vifaa" },
  { to: "/projects", label: "Miradi" },
  { to: "/academy", label: "Academy" },
  { to: "/library", label: "Maktaba" },
  { to: "/simulations", label: "Simulation" },
  { to: "/circuit-lab", label: "Circuit Lab" },
  { to: "/student-hub", label: "Kituo cha Mwanafunzi" },
  { to: "/services", label: "Huduma Zetu" },
  { to: "/news", label: "Habari" },
  { to: "/about", label: "Kuhusu" },
  { to: "/contact", label: "Mawasiliano" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { isAdmin, isStaff, dashboardPath } = useRoles();
  const unread = useUnreadMessages(!!user);
  const { t } = useI18n();
  const unseenOrders = useUnseenOrders(user?.id);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const logout = async () => {
    await signOut();
    setUserMenuOpen(false);
    toast.success(t("Umetoka kwenye akaunti."));
  };

  const avatarUrl = useMyAvatar(user?.id);
  const [avatarBroken, setAvatarBroken] = useState(false);
  useEffect(() => setAvatarBroken(false), [avatarUrl]);
  const displayName =
    user?.user_metadata?.["full_name"] || user?.email?.split("@")[0] || "Mtumiaji";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:gap-4 sm:px-4">
        <Logo />
        <div className="mx-4 hidden flex-1 lg:block">
          <SiteSearch />
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
          <LanguageSwitcher />
          <span className="hidden sm:contents">
            <ThemeToggle />
          </span>
          {user && (
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="relative hidden sm:inline-flex"
              aria-label={unread > 0 ? `${t("Ujumbe")} (${unread} ${t("mpya")})` : t("Ujumbe")}
            >
              <Link to="/messages">
                <MessagesSquare className="h-5 w-5" />
                {unread > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-background">
                    {unread > 99 ? "99+" : unread}
                  </span>
                )}
              </Link>
            </Button>
          )}
          {user ? (
            <div className="relative" ref={menuRef}>
              <Button
                variant="ghost"
                size="sm"
                className="relative px-2 sm:px-3"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-expanded={userMenuOpen}
                aria-label={t("Menu ya mtumiaji")}
              >
                {avatarUrl && !avatarBroken ? (
                  <img
                    src={avatarUrl}
                    alt=""
                    onError={() => setAvatarBroken(true)}
                    className="h-7 w-7 rounded-full object-cover ring-2 ring-primary/40"
                  />
                ) : (
                  <User className="h-5 w-5" />
                )}
                <span className="ml-2 hidden max-w-32 truncate sm:inline">{displayName}</span>
                <ChevronDown className="hidden h-4 w-4 sm:block" />
                {unread > 0 && (
                  <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-background sm:hidden" />
                )}
              </Button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-border bg-card p-2 shadow-lg">
                  <p className="px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {displayName}
                  </p>
                  <Link
                    to={dashboardPath}
                    onClick={() => setUserMenuOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-secondary"
                  >
                    {isAdmin
                      ? t("Dashibodi ya Admin")
                      : isStaff
                        ? t("Dashibodi ya Wafanyakazi")
                        : t("Kituo cha Mwanafunzi")}
                  </Link>
                  <Link
                    to="/messages"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-secondary"
                  >
                    <MessagesSquare className="h-4 w-4" /> {t("Ujumbe")}
                    {unread > 0 && (
                      <span className="ml-auto rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
                        {unread}
                      </span>
                    )}
                  </Link>
                  <Link
                    to="/my-orders"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-secondary"
                  >
                    <PackageSearch className="h-4 w-4" /> {t("Oda zangu")}
                  </Link>
                  {(isStaff || isAdmin) && (
                    <Link
                      to="/teach"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-secondary"
                    >
                      <GraduationCap className="h-4 w-4" /> {t("Kozi ninazofundisha")}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-destructive hover:bg-secondary"
                  >
                    <LogOut className="h-4 w-4" /> {t("Toka")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link to="/login">{t("Ingia")}</Link>
              </Button>
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link to="/signup">{t("Jisajili")}</Link>
              </Button>
            </>
          )}
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="relative"
            aria-label={user ? t("Oda zangu") : t("Upatikanaji wa Vifaa")}
          >
            <Link to={user ? "/my-orders" : "/sourcing"}>
              <PackageSearch className="h-5 w-5" />
              {unseenOrders && (
                <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-background" />
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={t("Menu")}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      <nav className="hidden border-t border-border lg:block" aria-label={t("Menu kuu")}>
        <ul className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4">
          {navItems.map((n) => (
            // Simulation Lab is linked from Library and Projects too, so it can drop off the
            // desktop row on narrower laptop screens where the row would overflow.
            <li key={n.to} className={n.to === "/simulations" ? "hidden xl:block" : undefined}>
              <Link
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="block whitespace-nowrap px-2 py-2.5 text-sm font-medium text-muted-foreground xl:px-3 transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary! border-b-2 border-primary" }}
              >
                {t(n.label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <nav
          className="animate-fade-up max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border lg:hidden"
          aria-label={t("Menu ya simu")}
        >
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 pt-4">
            <div className="min-w-0 flex-1">
              <SiteSearch big onDone={() => setOpen(false)} />
            </div>
            <span className="sm:hidden">
              <ThemeToggle />
            </span>
          </div>
          <ul className="mx-auto grid max-w-7xl gap-1 p-4 sm:grid-cols-2">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                >
                  {t(n.label)}
                </Link>
              </li>
            ))}
            <li className="sm:col-span-2">
              <InstallAppButton
                variant="secondary"
                size="default"
                className="w-full justify-center"
                label={t("Sakinisha app kwenye kifaa hiki")}
              />
            </li>
            {!user && (
              <>
                <li>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                  >
                    {t("Ingia")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                  >
                    {t("Jisajili")}
                  </Link>
                </li>
              </>
            )}
            {user && (
              <>
                <li>
                  <Link
                    to={dashboardPath}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                  >
                    {t("Dashibodi yangu")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/messages"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                  >
                    {t("Ujumbe")}
                    {unread > 0 && (
                      <span className="rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
                        {unread}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/my-orders"
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                  >
                    {t("Oda zangu")}
                  </Link>
                </li>
                {(isStaff || isAdmin) && (
                  <li>
                    <Link
                      to="/teach"
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 font-medium hover:bg-secondary"
                    >
                      {t("Kozi ninazofundisha")}
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="block w-full rounded-md px-3 py-2 text-left font-medium text-destructive hover:bg-secondary"
                  >
                    {t("Toka")}
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
