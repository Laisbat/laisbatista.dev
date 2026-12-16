import type { Content } from "@/content/types";
import { ButtonLink, Card, Section } from "@/components/ui";

export function SideQuest({ sideQuest }: { sideQuest: Content["sideQuest"] }) {
  const { name, description, link, ...heading } = sideQuest;
  return (
    <Section id="side-quest" heading={heading}>
      <Card className="flex flex-col items-start gap-5 border-accent/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-2">
          <h3 className="text-xl font-bold">🧩 {name}</h3>
          <p className="text-text/80">{description}</p>
        </div>
        <ButtonLink href={link.href} variant="secondary" className="shrink-0">
          {link.label} ↗
        </ButtonLink>
      </Card>
    </Section>
  );
}
