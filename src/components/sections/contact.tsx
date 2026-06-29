import { Mail, Github, Linkedin, MapPin, Clock, BadgeCheck } from "lucide-react";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/constants/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <Section id="contact">
      <div className="ring-gradient relative overflow-hidden rounded-[2rem] glass-strong p-6 shadow-soft sm:p-10 lg:p-14">
        {/* Ambient glow inside the panel */}
        <div
          aria-hidden
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-purple/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent-blue/15 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left: invitation + details */}
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-1 w-1 rounded-full bg-accent-purple" />
                {contactContent.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-balance text-display-sm font-semibold text-foreground">
                {contactContent.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                {contactContent.subheading}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 space-y-3">
                <ContactRow
                  icon={<Mail className="h-4.5 w-4.5" />}
                  href={`mailto:${siteConfig.email}`}
                  primary={siteConfig.email}
                  label="Email"
                />
                <ContactRow
                  icon={<Linkedin className="h-4.5 w-4.5" />}
                  href={siteConfig.social.linkedin}
                  primary="Connect on LinkedIn"
                  label="LinkedIn"
                  external
                />
                <ContactRow
                  icon={<Github className="h-4.5 w-4.5" />}
                  href={siteConfig.social.github}
                  primary="Follow on GitHub"
                  label="GitHub"
                  external
                />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 space-y-2.5 border-t border-white/[0.06] pt-6 text-sm text-muted">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent-cyan" />
                  {siteConfig.location}
                </p>
                <p className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  {contactContent.availability}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent-purple" />
                  {contactContent.responseNote}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1} className="lg:pl-2">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function ContactRow({
  icon,
  href,
  primary,
  label,
  external,
}: {
  icon: React.ReactNode;
  href: string;
  primary: string;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-accent-purple/30 hover:bg-white/[0.04]"
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] text-accent-purple ring-1 ring-white/10 transition-colors group-hover:text-accent-cyan">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-wider text-muted/70">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-foreground">
          {primary}
        </span>
      </span>
    </a>
  );
}
