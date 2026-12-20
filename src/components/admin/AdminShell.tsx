import type { ComponentType, ReactNode } from "react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronRight,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  BookOpenCheck,
  FlaskConical,
  MailCheck,
  Megaphone,
  Newspaper,
  ImagePlus,
  MessagesSquare,
  Package,
  ServerCog,
  ShieldCheck,
  ShoppingBag,
  Users,
  Wrench,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

type NavItem = {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  exact?: boolean;
};

const NAV_MAIN: NavItem[] = [
  { to: "/admin", label: "Dashibodi", icon: LayoutDashboard, exact: true },
  { to: "/admin/users", label: "Watumiaji na Majukumu", icon: Users },
  { to: "/admin/moderation", label: "Udhibiti wa Jamii", icon: MessagesSquare },
  { to: "/admin/team-updates", label: "Habari za Timu", icon: Megaphone },
  { to: "/admin/library", label: "Maswali ya Maktaba", icon: BookOpenCheck },
  { to: "/admin/simulations", label: "Simulations", icon: FlaskConical },
];

const NAV_CONTENT: NavItem[] = [
  { to: "/admin/news", label: "Habari na Matukio", icon: Newspaper },
  { to: "/admin/projects", label: "Miradi", icon: Wrench },
  { to: "/admin/products", label: "Bidhaa / Duka", icon: ShoppingBag },
  { to: "/admin/equipment", label: "Picha za Vifaa", icon: ImagePlus },
  { to: "/admin/services", label: "Huduma", icon: ServerCog },
  { to: "/admin/service-requests", label: "Maombi ya Huduma", icon: Inbox },
  { to: "/admin/courses", label: "Academy", icon: BookOpen },
  { to: "/admin/enquiries", label: "Maombi na Maswali", icon: Package },
  { to: "/admin/subscribers", label: "Wanaojiandikisha", icon: MailCheck },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);

  const renderItem = (item: NavItem) => {
    const Icon = item.icon;
    return (
      <SidebarMenuItem key={item.to}>
        <SidebarMenuButton asChild isActive={isActive(item)} tooltip={t(item.label)}>
          <Link to={item.to} className="flex items-center gap-2">
            <Icon className="h-4 w-4" />
            <span className="truncate">{t(item.label)}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="border-b border-sidebar-border">
          <Link to="/admin" className="flex items-center gap-2 px-1 py-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="flex min-w-0 flex-col leading-tight group-data-[collapsible=icon]:hidden">
              <span className="font-display text-sm font-bold">SwiftTech Tz</span>
              <span className="text-[11px] text-sidebar-foreground/70">{t("Panel ya Admin")}</span>
            </span>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t("Usimamizi")}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{NAV_MAIN.map(renderItem)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>{t("Maudhui")}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{NAV_CONTENT.map(renderItem)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border">
          <div className="flex min-w-0 items-center gap-2 px-1 py-1 group-data-[collapsible=icon]:hidden">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium">{user?.email ?? t("Admin")}</p>
              <Badge variant="secondary" className="mt-1 text-[10px]">
                {t("Admin")}
              </Badge>
            </div>
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={t("Rudi kwenye tovuti")}>
                <Link to="/">
                  <ExternalLink className="h-4 w-4" />
                  <span>{t("Rudi kwenye tovuti")}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-6">
          <SidebarTrigger aria-label={t("Fungua au funga menyu")} />
          <Separator orientation="vertical" className="mr-1 h-5" />
          <nav
            aria-label={t("Njia ya ukurasa")}
            className="flex min-w-0 items-center gap-1 text-sm"
          >
            <Link to="/admin" className="text-muted-foreground hover:text-foreground">
              {t("Admin")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
            <span className="truncate font-medium">{t("Usimamizi wa tovuti")}</span>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
            <Button asChild variant="outline" size="sm" className="ml-1 hidden sm:inline-flex">
              <Link to="/">{t("Tovuti")}</Link>
            </Button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

/** Layout used by every /admin route. */
export function AdminLayout() {
  return (
    <AdminShell>
      <Outlet />
    </AdminShell>
  );
}
