import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { navItems } from "@/constants/nav";

const socials = [
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "GitHub", href: siteConfig.social.github, external: true },
  { label: "LinkedIn", href: siteConfig.social.linkedin, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Identity */}
          <div className="max-w-sm">
            <p className="font-display text-2xl text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {siteConfig.role} building reliable, secure, and maintainable
              software. Based in {siteConfig.location} — working with teams
              worldwide.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <p className="label mb-3 uppercase tracking-wider">Navigate</p>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="label mb-3 uppercase tracking-wider">Connect</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted">
            © 2026 {siteConfig.name}
          </p>
          <a
            href="#top"
            className="font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
