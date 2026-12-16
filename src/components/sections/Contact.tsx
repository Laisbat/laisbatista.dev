import type { Content } from "@/content/types";
import { ButtonLink, Section } from "@/components/ui";

export function Contact({ contact }: { contact: Content["contact"] }) {
  const { text, links, ...heading } = contact;
  return (
    <Section id="contact" heading={heading} className="border-t-2 border-border bg-surface/40">
      <p className="mb-8 max-w-2xl text-lg text-text/90">{text}</p>
      <div className="flex flex-wrap gap-4">
        {links.map((link, i) => (
          <ButtonLink key={link.label} href={link.href} variant={i === 0 ? "primary" : "secondary"}>
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </Section>
  );
}
