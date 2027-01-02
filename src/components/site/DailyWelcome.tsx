import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

const STUDY_PAGES = ["/academy", "/learn", "/student-hub", "/library", "/simulations"];

const MESSAGES = [
  "Great to have you here. Every lesson takes you one step further.",
  "Small steps every day build great engineers. Enjoy today’s session!",
  "Your future self will thank you for showing up today.",
  "Stay curious. The best ideas start with one good question.",
  "Learn it, build it, own it. Today is a good day to start.",
  "Progress beats perfection. Keep going!",
  "Consistency is your superpower. Let’s make today count.",
];

/** Local calendar day as a number, so consecutive days differ by exactly 1. */
function dayNumber(d: Date) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}

/** Welcomes a signed-in learner on their first study page of each day. */
export function DailyWelcome() {
  const { user } = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const studying = STUDY_PAGES.some((p) => path === p || path.startsWith(`${p}/`));

  useEffect(() => {
    if (!user || !studying) return;
    const key = `daily-welcome:${user.id}`;
    const today = dayNumber(new Date());
    let streak = 1;
    try {
      const last = JSON.parse(localStorage.getItem(key) ?? "null") as {
        day: number;
        streak: number;
      } | null;
      if (last?.day === today) return;
      if (last?.day === today - 1) streak = last.streak + 1;
      localStorage.setItem(key, JSON.stringify({ day: today, streak }));
    } catch {
      return; // without storage we cannot tell whether we already greeted today
    }

    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const name = String(user.user_metadata?.["full_name"] ?? "")
      .trim()
      .split(/\s+/)[0];
    const message = MESSAGES[today % MESSAGES.length];

    toast.success(
      `${greeting}${name ? `, ${name}` : ""}! ${streak > 1 ? "Welcome back" : "Welcome"} to learning 🎓`,
      {
        description: streak > 1 ? `🔥 ${streak}-day streak. ${message}` : message,
        duration: 8000,
      },
    );
  }, [user, studying]);

  return null;
}
