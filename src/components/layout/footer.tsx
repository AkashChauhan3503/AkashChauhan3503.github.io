import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { navItems } from "@/constants/nav";

const initials = siteConfig.name
  .split(" ")
  .map((w) => w[0])
  .join("");

export function Footer() {
  const year = 2026; // Static export — keep build deterministic.

  return (
    <footer className="relative border-t border-white/[0.06] py-14">
      <div className="container">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand + tagline */}
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[linear-gradient(130deg,#3b82f6,#8b5cf6)] text-xs font-bold text-white">
                {initials}
              </span>
              <span className="text-base font-semibold text-foreground">
                {siteConfig.name}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {siteConfig.role} building scalable, secure, and maintainable
              software. Based in {siteConfig.location}, working with clients
              worldwide.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Connect
            </span>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-xl glass text-muted transition-all hover:-translate-y-0.5 hover:text-foreground"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-xl glass text-muted transition-all hover:-translate-y-0.5 hover:text-foreground"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center rounded-xl glass text-muted transition-all hover:-translate-y-0.5 hover:text-foreground"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
