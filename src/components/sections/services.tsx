import { ArrowRight } from "lucide-react";
import { servicesContent, services } from "@/content/services";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkButton } from "@/components/ui/link-button";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";

export function Services() {
  return (
    <Section id="services" divider>
      <SectionHeading
        index="02"
        eyebrow="Services"
        heading={servicesContent.heading}
        lede={servicesContent.subheading}
      />

      {/* A bordered grid — cells share hairlines, no floating cards. */}
      <RevealGroup className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <RevealItem key={service.title}>
              <div className="group relative h-full overflow-hidden bg-background p-6 transition-colors hover:bg-surface-2">
                {/* accent top bar reveals on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                />
                <Icon className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent" />
                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                  {service.points.map((p) => (
                    <li key={p} className="font-mono text-xs text-muted-2">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>

      {/* Quiet CTA line — not a glowing band */}
      <Reveal>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface p-6 shadow-card sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl text-foreground">
              Not sure which of these you need?
            </p>
            <p className="mt-1 text-sm text-muted">
              Tell me the problem — I&apos;ll recommend the most effective way
              forward.
            </p>
          </div>
          <LinkButton href="#contact" variant="primary" size="md" className="shrink-0">
            Start a conversation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </LinkButton>
        </div>
      </Reveal>
    </Section>
  );
}
