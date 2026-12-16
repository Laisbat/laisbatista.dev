import type { Content } from "@/content/types";
import { Card, ChipList, PixelTag, Section, XpBar } from "@/components/ui";

export function Skills({ skills }: { skills: Content["skills"] }) {
  const { branches, levelLabel, buffsTitle, buffs, ...heading } = skills;
  return (
    <Section id="skills" heading={heading} className="bg-surface/40">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {branches.map((branch) => (
          <Card key={branch.name} className="flex flex-col gap-5">
            <h3 className="flex items-center gap-3 text-lg font-semibold">
              <span aria-hidden>{branch.icon}</span>
              {branch.name}
            </h3>
            <div className="flex flex-col gap-4">
              {branch.skills.map((skill) => (
                <XpBar key={skill.name} label={skill.name} level={skill.level} levelLabel={levelLabel} />
              ))}
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <PixelTag tone="accent-2">{buffsTitle}</PixelTag>
        <ChipList items={buffs} />
      </div>
    </Section>
  );
}
