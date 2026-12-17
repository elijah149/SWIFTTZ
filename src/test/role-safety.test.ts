import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const sql = readFileSync(path.resolve(process.cwd(), "db/auth-and-roles.sql"), "utf8");

describe("Sign-up can never create an administrator", () => {
  it("keeps roles out of the profiles table", () => {
    const profiles = sql.match(/create table if not exists public\.profiles \(([\s\S]*?)\n\);/);
    expect(profiles, "profiles table definition is missing").toBeTruthy();
    expect(profiles![1]).not.toMatch(/\brole\b/);
  });

  it("never grants the roles table to anonymous visitors", () => {
    const anonGrants = sql
      .split("\n")
      .filter((line) => line.trimStart().startsWith("grant") && /user_roles/.test(line))
      .filter((line) => /\banon\b/.test(line));
    expect(anonGrants).toEqual([]);
  });

  it("assigns only the student role to a new account", () => {
    const start = sql.indexOf("create or replace function public.handle_new_user_role()");
    const end = sql.indexOf("drop trigger if exists");
    expect(start).toBeGreaterThan(-1);
    expect(end).toBeGreaterThan(start);
    const body = sql.slice(start, end);
    expect(body).toContain("'student'::public.user_role");
    expect(body).not.toContain("'admin'");
    expect(body).not.toContain("'staff'");
  });

  it("hides the role-check helpers from anonymous visitors", () => {
    expect(sql).toMatch(/create or replace function public\.has_role[\s\S]*?security definer/);
    expect(sql).toMatch(
      /revoke execute on function public\.has_role\(uuid, public\.user_role\) from public, anon/,
    );
    expect(sql).toMatch(/revoke execute on function public\.is_admin\(uuid\) from public, anon/);
  });
});
