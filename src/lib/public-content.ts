import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import type { ContentRow, ContentTable, ProjectRow } from "@/lib/db";

type PublishedState<T> = {
  rows: T[];
  loading: boolean;
  /** True when the table has not been created yet (SQL not run). */
  unavailable: boolean;
};

function isUnavailable(message: string | undefined): boolean {
  return /does not exist|42P01|PGRST205|schema cache/i.test(message ?? "");
}

/** Published rows for products / services / courses. */
export function usePublishedContent(table: ContentTable): PublishedState<ContentRow> {
  const [state, setState] = useState<PublishedState<ContentRow>>({
    rows: [],
    loading: true,
    unavailable: false,
  });

  useEffect(() => {
    let active = true;
    setState((current) => ({ ...current, loading: true }));
    void db
      .from(table as "products")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setState({ rows: [], loading: false, unavailable: isUnavailable(error.message) });
          return;
        }
        setState({
          rows: (data ?? []) as ContentRow[],
          loading: false,
          unavailable: false,
        });
      });
    return () => {
      active = false;
    };
  }, [table]);

  return state;
}

/** Published projects, featured first. */
export function usePublishedProjects(): PublishedState<ProjectRow> {
  const [state, setState] = useState<PublishedState<ProjectRow>>({
    rows: [],
    loading: true,
    unavailable: false,
  });

  useEffect(() => {
    let active = true;
    void db
      .from("projects")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setState({ rows: [], loading: false, unavailable: isUnavailable(error.message) });
          return;
        }
        setState({
          rows: (data ?? []) as ProjectRow[],
          loading: false,
          unavailable: false,
        });
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
