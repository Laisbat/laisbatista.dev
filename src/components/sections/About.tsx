import type { Content } from "@/content/types";
import { Card, Section } from "@/components/ui";

export function About({ about }: { about: Content["about"] }) {
  const { paragraphs, attributes, ...heading } = about;
  return (
    <Section id="about" heading={heading}>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-text/90">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <ul className="grid gap-3">
          {attributes.map((attr) => (
            <li key={attr.title}>
              <Card interactive className="flex items-start gap-4 p-4 sm:p-4">
                <span aria-hidden className="text-2xl">
                  {attr.icon}
                </span>
                <div>
                  <p className="font-semibold">{attr.title}</p>
                  <p className="text-sm text-muted">{attr.description}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
