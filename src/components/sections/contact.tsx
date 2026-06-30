import { ArrowUpRight } from "lucide-react";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/constants/site";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "./contact-form";

const channels = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  {
    label: "LinkedIn",
    value: "chauhan-akash",
    href: siteConfig.social.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: siteConfig.social.githubUsername,
    href: siteConfig.social.github,
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contact" divider>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        {/* Invitation + channels */}
        <div>
          <SectionHeading
            index="08"
            eyebrow="Contact"
            heading={contactContent.heading}
            lede={contactContent.subheading}
          />

          <Reveal delay={0.1}>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-foreground"
                >
                  <dt className="font-mono text-xs text-muted">{c.label}</dt>
                  <dd className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                    {c.value}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-foreground" />
                  </dd>
                </a>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-6 space-y-1.5">
              <p className="text-sm text-muted">{contactContent.availability}</p>
              <p className="font-mono text-xs text-muted-2">
                {contactContent.responseNote}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
