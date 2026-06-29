"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import {
  Github as GithubIcon,
  Star,
  GitFork,
  Users,
  FolderGit2,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { githubContent } from "@/content/github";
import { siteConfig } from "@/constants/site";
import { useGitHub } from "@/hooks/use-github";
import { colorForLanguage } from "@/lib/github";
import { formatCompact } from "@/lib/utils";
import type { GitHubRepo, LanguageStat } from "@/types";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/link-button";
import { Reveal } from "@/components/ui/reveal";

export function GitHub() {
  // Defer the network request until the section is near the viewport.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px" });
  const state = useGitHub(inView);

  return (
    <Section id="github">
      <SectionHeading
        eyebrow={githubContent.eyebrow}
        heading={githubContent.heading}
        subheading={githubContent.subheading}
      />

      <div ref={ref} className="mt-14">
        {state.status === "loading" && <GitHubSkeleton />}
        {state.status === "error" && <GitHubFallback />}
        {state.status === "success" && (
          <GitHubContent
            stats={[
              {
                icon: FolderGit2,
                label: "Repositories",
                value: state.data.user.public_repos,
              },
              {
                icon: Star,
                label: "Total stars",
                value: state.data.totalStars,
              },
              {
                icon: Users,
                label: "Followers",
                value: state.data.user.followers,
              },
            ]}
            languages={state.data.languages}
            repos={state.data.repos}
          />
        )}
      </div>
    </Section>
  );
}

/* --------------------------------- Success -------------------------------- */

function GitHubContent({
  stats,
  languages,
  repos,
}: {
  stats: { icon: typeof Star; label: string; value: number }[];
  languages: LanguageStat[];
  repos: GitHubRepo[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Left column: stats + languages + contribution graph */}
      <div className="flex flex-col gap-6">
        <Reveal>
          <div className="grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl glass p-4 text-center"
              >
                <s.icon className="mx-auto h-5 w-5 text-accent-cyan" />
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {formatCompact(s.value)}
                </p>
                <p className="mt-0.5 text-[11px] leading-tight text-muted">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {languages.length > 0 && (
          <Reveal delay={0.05}>
            <div className="rounded-2xl glass p-6">
              <h3 className="text-sm font-semibold text-foreground">
                Most used languages
              </h3>
              {/* Combined bar */}
              <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-white/[0.05]">
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    title={`${lang.name} · ${lang.percentage}%`}
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: colorForLanguage(lang.name),
                    }}
                  />
                ))}
              </div>
              {/* Legend */}
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center gap-2 text-xs text-muted"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: colorForLanguage(lang.name) }}
                    />
                    <span className="text-foreground/90">{lang.name}</span>
                    <span className="text-muted/70">{lang.percentage}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        <Reveal delay={0.1}>
          <ContributionGraph />
        </Reveal>
      </div>

      {/* Right column: pinned/top repos */}
      <div className="flex flex-col gap-3">
        {repos.length === 0 ? (
          <div className="rounded-2xl glass p-6 text-sm text-muted">
            No public repositories to show yet.
          </div>
        ) : (
          repos.map((repo, i) => (
            <Reveal key={repo.id} delay={Math.min(i * 0.04, 0.2)}>
              <RepoCard repo={repo} />
            </Reveal>
          ))
        )}

        <Reveal delay={0.2}>
          <div className="pt-1">
            <LinkButton
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              className="w-full"
            >
              <GithubIcon className="h-4 w-4" />
              {githubContent.viewProfile}
              <ExternalLink className="h-3.5 w-3.5" />
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="hover"
      className="ring-gradient group block rounded-2xl glass p-5 transition-transform duration-300 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <FolderGit2 className="h-4 w-4 text-accent-blue" />
          {repo.name}
        </h4>
        <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
      </div>

      {repo.description && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {repo.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colorForLanguage(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        <span className="inline-flex items-center gap-1">
          <Star className="h-3.5 w-3.5" />
          {repo.stargazers_count}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" />
          {repo.forks_count}
        </span>
      </div>
    </a>
  );
}

/**
 * Contribution graph via GitHub's public, server-rendered chart image.
 * Requires no API call and works on static hosting; if it fails to load we
 * simply hide it.
 */
function ContributionGraph() {
  const user = siteConfig.social.githubUsername;
  const src = `https://ghchart.rshah.org/8b5cf6/${user}`;

  return (
    <div className="rounded-2xl glass p-6">
      <h3 className="text-sm font-semibold text-foreground">
        Contribution activity
      </h3>
      <div className="mt-4 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${siteConfig.name} GitHub contribution graph`}
          loading="lazy"
          className="w-full opacity-90"
          onError={(e) => {
            (e.currentTarget.parentElement?.parentElement as HTMLElement)?.style.setProperty(
              "display",
              "none"
            );
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------- Loading/Empty ----------------------------- */

function GitHubSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 rounded-2xl glass shimmer-block" />
          ))}
        </div>
        <div className="h-40 rounded-2xl glass shimmer-block" />
        <div className="h-40 rounded-2xl glass shimmer-block" />
      </div>
      <div className="flex flex-col gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl glass shimmer-block" />
        ))}
      </div>
    </div>
  );
}

function GitHubFallback() {
  return (
    <div className="mx-auto max-w-xl rounded-3xl glass-strong p-8 text-center">
      <GithubIcon className="mx-auto h-8 w-8 text-muted" />
      <p className="mt-4 text-sm text-muted">{githubContent.emptyState}</p>
      <div className="mt-6 flex justify-center">
        <LinkButton
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
          variant="accent"
          size="md"
        >
          <GithubIcon className="h-4 w-4" />
          {githubContent.viewProfile}
        </LinkButton>
      </div>
    </div>
  );
}
