import type {
  GitHubData,
  GitHubRepo,
  GitHubUser,
  LanguageStat,
} from "@/types";
import { siteConfig } from "@/constants/site";

const GITHUB_API = "https://api.github.com";
const USERNAME = siteConfig.social.githubUsername;

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error ${res.status} for ${url}`);
  }
  return (await res.json()) as T;
}

/**
 * Fetch a profile snapshot for the configured GitHub user: account stats,
 * top public repositories (forks/archived removed), total stars and the
 * most-used languages. Runs client-side against the unauthenticated public
 * API (60 requests/hour per IP) — comfortably enough for a portfolio page.
 */
export async function fetchGitHubData(): Promise<GitHubData> {
  const [user, allRepos] = await Promise.all([
    getJSON<GitHubUser>(`${GITHUB_API}/users/${USERNAME}`),
    getJSON<GitHubRepo[]>(
      `${GITHUB_API}/users/${USERNAME}/repos?per_page=100&sort=updated`
    ),
  ]);

  const sourceRepos = allRepos.filter((r) => !r.fork && !r.archived);

  const totalStars = sourceRepos.reduce(
    (sum, r) => sum + r.stargazers_count,
    0
  );

  // Rank repos: stars first, then most recently pushed.
  const repos = [...sourceRepos]
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return (
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      );
    })
    .slice(0, 6);

  const languages = aggregateLanguages(sourceRepos);

  return { user, repos, totalStars, languages };
}

/** Count primary repo languages and convert to ranked percentages. */
function aggregateLanguages(repos: GitHubRepo[]): LanguageStat[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  if (total === 0) return [];

  return [...counts.entries()]
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

/** Brand-ish accent color per language for the language bars. */
export const languageColors: Record<string, string> = {
  "C#": "#9b6dff",
  JavaScript: "#f7df1e",
  TypeScript: "#3b82f6",
  HTML: "#e34c26",
  CSS: "#2965f1",
  Python: "#3572A5",
  Java: "#b07219",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  PLpgSQL: "#336791",
  TSQL: "#22d3ee",
};

export function colorForLanguage(name: string): string {
  return languageColors[name] ?? "#8b93a7";
}
