"use client";

import { useEffect, useState } from "react";
import { fetchGitHubData } from "@/lib/github";
import type { GitHubData } from "@/types";

type State =
  | { status: "loading"; data: null; error: null }
  | { status: "success"; data: GitHubData; error: null }
  | { status: "error"; data: null; error: string };

/**
 * Fetches GitHub profile data on mount (client-side). The fetch only fires
 * when the consuming component first becomes active, keeping it off the
 * critical path. Errors (e.g. rate limiting) degrade gracefully.
 */
export function useGitHub(active: boolean) {
  const [state, setState] = useState<State>({
    status: "loading",
    data: null,
    error: null,
  });

  useEffect(() => {
    if (!active) return;
    let cancelled = false;

    fetchGitHubData()
      .then((data) => {
        if (!cancelled) setState({ status: "success", data, error: null });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            status: "error",
            data: null,
            error: err instanceof Error ? err.message : "Failed to load",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [active]);

  return state;
}
